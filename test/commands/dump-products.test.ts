import {runCommand} from '@oclif/test'
import {expect} from 'chai'

describe('dump-products', () => {
  it('runs dump-products cmd', async () => {
    const {stdout} = await runCommand('dump-products')
    expect(stdout).to.contain('hello world')
  })

  it('runs dump-products --name oclif', async () => {
    const {stdout} = await runCommand('dump-products --name oclif')
    expect(stdout).to.contain('hello oclif')
  })
})
