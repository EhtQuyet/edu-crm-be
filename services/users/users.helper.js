const bcrypt = require('bcryptjs');

exports.encryptPassword = (plainText) => {
  const salt = bcrypt.genSaltSync(10);
  return bcrypt.hashSync(plainText, salt);
}
exports.comparePassword = (plainText, encrypedPassword) => {
  return bcrypt.compareSync(plainText, encrypedPassword);
}



