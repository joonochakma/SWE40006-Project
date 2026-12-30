// Fail closed until an authenticated server issues narrowly scoped,
// short-lived upload URLs. Do not put AWS credentials in browser code.
export const uploadToS3 = async () => {
  throw new Error('Cloud uploads are temporarily disabled pending a security update.')
}
