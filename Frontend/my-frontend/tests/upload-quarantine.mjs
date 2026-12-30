import assert from 'node:assert/strict'
import { test } from 'node:test'
import { uploadToS3 } from '../src/services/s3Upload.js'

test('quarantined uploads fail explicitly without reading file contents', async () => {
  const file = {
    arrayBuffer() {
      throw new Error('File contents must not be read')
    },
  }
  await assert.rejects(uploadToS3(file), {
    message: 'Cloud uploads are temporarily disabled pending a security update.',
  })
})
