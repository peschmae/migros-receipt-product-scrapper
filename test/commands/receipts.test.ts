import {runCommand} from '@oclif/test'
import {expect} from 'chai'

describe('receipts', () => {
  it('runs receipts cmd', async () => {
    const {stdout} = await runCommand('receipts')
    expect(stdout).to.contain('hello world')
  })

  it('runs receipts --name oclif', async () => {
    const {stdout} = await runCommand('receipts --name oclif')
    expect(stdout).to.contain('hello oclif')
  })
})
