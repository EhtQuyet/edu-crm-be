"use strict";

/**
 * @typedef {import('moleculer').ServiceSchema} ServiceSchema Moleculer's Service Schema
 * @typedef {import('moleculer').Context} Context Moleculer's Context
 * @typedef {import('moleculer-db').MoleculerDB} MoleculerDB  Moleculer's DB Service Schema
 */

const fs = require("fs");
const path = require("path");
const uploadDir = path.join(__dirname, "storage");

const reader = require('any-text');
const ffmpegPath = require('@ffmpeg-installer/ffmpeg').path;
const ffmpeg = require('fluent-ffmpeg');
ffmpeg.setFfmpegPath(ffmpegPath);
const { PDFExtract } = require('pdf.js-extract');

module.exports = {
  methods: {
    saveToLocalStorage(stream, filePath) {
      return new this.Promise((resolve, reject) => {
        //reject(new Error("Disk out of space"));
        const f = fs.createWriteStream(filePath);
        f.on("close", async () => {
          // File written successfully
          this.logger.info(`Uploaded file stored in '${ filePath }'`);
          resolve(filePath);
        });

        stream.on("error", (err) => {
          this.logger.info("File error received====================================1", err.message);
          reject(err);
          // Destroy the local file
          f.destroy(err);
        });

        f.on("error", (err) => {
          this.logger.info("File error received====================================2", err.message);
          // Remove the errored file.
          reject(err);
          fs.unlinkSync(filePath);
        });

        stream.pipe(f);
      });
    },
    createUniqueFileName(fileNameOrigin) {
      let fileName;
      if (fileNameOrigin) {
        let timeStamp = (new Date()).toISOString();
        timeStamp = timeStamp.replace(/:/g, '-');
        fileName = this.appendSuffix(fileNameOrigin, `_${ timeStamp }`);
      }
      return fileName;
    },
    appendSuffix(fileNameOrigin, suffix) {
      let fileName;
      if (fileNameOrigin) {
        let fileExtension = this.getFileExtension(fileNameOrigin);
        let name = path.parse(fileNameOrigin).name;
        fileName = fileExtension === '' ? `${ name }${ suffix }` : `${ name }${ suffix }.${ fileExtension }`;
      }
      return fileName;
    },
    appendFileName(fileNameOrigin, type = 'prefix', appendString) {
      if (!fileNameOrigin) return;

      const fileExtension = this.getFileExtension(fileNameOrigin);
      const name = path.parse(fileNameOrigin).name;

      const newName = type === 'prefix' ? `${ appendString }${ name }` : `${ name }${ appendString }`;
      return fileExtension === '' ? newName : `${ newName }.${ fileExtension }`;

    },
    getFileExtension(filename) {
      let ext = /^.+\.([^.]+)$/.exec(filename);
      return ext === null ? '' : ext[1];
    },
    getFilePath(fileName = '', filesDir = uploadDir) {
      if (!fileName) return null;
      return path.join(filesDir, fileName);
    },
    createFolderIfNotExist(folderPath) {
      if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
      }
    },
    getDirPath(dirName = "", rootPath = '') {
      const dirPath = path.resolve(rootPath, dirName);
      this.createFolderIfNotExist(dirPath);
      return dirPath;
    },
    async extractText(filePath) {
      try {
        return await reader.getText(filePath);
      } catch (err) {
        return this.extractText(filePath);
      }
    },
    async cuttingAudio(contentAudio, outputFilePath, cutStart, cutEnd) {
      return new Promise((resolve, reject) => {
        ffmpeg(contentAudio)
          .setStartTime(this.secondsToHMS(cutStart))
          .setDuration(this.secondsToHMS(cutEnd))
          .output(outputFilePath)
          .on('end', () => {
            resolve(outputFilePath);
            console.log('=======================================Audio extraction complete', outputFilePath);
          })
          .on('error', (err) => {
            reject(err);
            console.error('=====================================Error extracting audio:', err);
          })
          .run();
      });
    },
    async cuttingVideoAudio(videoContentStream, outputFilePath, cutStart, cutEnd) {
      return new Promise((resolve, reject) => {
        ffmpeg(videoContentStream)
          .audioCodec('libmp3lame') // Use MP3 codec
          .toFormat('mp3') // Output format
          .setStartTime(this.secondsToHMS(cutStart)) // Start time for trimming
          .setDuration(this.secondsToHMS(cutEnd)) // Duration to trim
          .on('error', (err) => console.error('An error occurred: ' + err.message))
          .on('end', () => {
            resolve(outputFilePath);
            console.log('=======================================Video Audio extraction complete', outputFilePath);
          })
          .on('error', (err) => {
            reject(err);
            console.error('=====================================Error extracting video audio:', err);
          })
          .saveToFile(outputFilePath); // Save the output file

      });
    },
    async writeStream(filePath) {
      const writeStream = fs.createWriteStream(filePath);
      return new Promise((resolve) => {
        writeStream.on("finish", () => {
          resolve();
        });
      });
    },
    async extractTextFromPDF(filePath, firstPage, lastPage) {
      const pdfExtract = new PDFExtract();
      const doc = await pdfExtract.extract(filePath, { firstPage, lastPage });
      const result = doc.pages.map((page) => page.content.map((item) => item.str).join(' ')).filter(i => !!i);
      return result.length > 0 ? result : null;
    },

    clearFolder(folderPath) {
      if (fs.existsSync(folderPath)) {
        fs.readdirSync(folderPath).forEach((file) => {
          const curPath = `${ folderPath }/${ file }`;
          if (fs.lstatSync(curPath).isDirectory()) {
            this.clearFolder(curPath);
          } else { // delete file
            fs.unlinkSync(curPath);
          }
        });
        fs.rmdirSync(folderPath);
      }
    }
  },
};
