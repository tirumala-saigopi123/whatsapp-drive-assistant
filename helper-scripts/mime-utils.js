module.exports = {
  isSupportedMime: (mimeType) => {
    const supported = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    return supported.includes(mimeType);
  }
};
