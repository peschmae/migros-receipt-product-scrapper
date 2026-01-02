import {runCommand} from '@oclif/test'
import {expect} from 'chai'

describe('product', () => {
  it('runs product cmd', async () => {
    const {stdout} = await runCommand('product')
    expect(stdout).to.contain('hello world')
  })

  it('runs product --name oclif', async () => {
    const {stdout} = await runCommand('product --name oclif')
    expect(stdout).to.contain('hello oclif')
  })
})
