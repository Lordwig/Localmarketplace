const replaceTemplate = (template, product) => {
  let output = template.replace(/{%PRODUCT_NAME%}/g, product.name);
  output = output.replace(/{%PRODUCT_ID%}/g, product.id);
  output = output.replace(/{%PRODUCT_PRICE%}/g, product.price);
  output = output.replace(/{%PRODUCT_CATEGORY%}/g, product.category);
  output = output.replace(/{%PRODUCT_DESCRIPTION%}/g, product.description);
  output = output.replace(/{%PRODUCT_SELLER%}/g, product.seller);
  
  const firstLetter = product.seller ? product.seller[0] : '?';
  output = output.replace(/{%PRODUCT_SELLER_FIRST%}/g, firstLetter);
  
  return output;
};

module.exports = replaceTemplate;