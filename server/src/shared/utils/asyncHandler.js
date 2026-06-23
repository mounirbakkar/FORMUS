const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default asyncHandler;
// بدل ما اعمل try catch بكل endPoint خلص هيدا بيلقط اي error و بيزتو لل middeleware