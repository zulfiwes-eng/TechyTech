var assert = require('assert');
const  TxOriginVictim = artifacts.require("TxOriginVictim")
//const  TxOriginVictimSafe = artifacts.require("TxOriginVictimSafe")
//const  TxOriginVictimS2 = artifacts.require("TxOriginVictimS2")
const TxOriginAttacker= artifacts.require("TxOriginAttacker")

module.exports = async function(callback) {
try {
    // Fetch accounts from wallet - these are unlocked
    const accounts = await web3.eth.getAccounts()
    // Set up account to transferEther to Victim
    const acc2 = accounts[2]
    acc2bal = await web3.eth.getBalance(acc2)
    web3.utils.fromWei(acc2bal, "ether")
    console.log('acc2 balance', acc2bal, 'address',acc2)
    // Fetch the deployed exchange
    const victim = await TxOriginVictim.new()
    //const victim = await TxOriginVictimSafe.new()
    //const victim = await TxOriginVictimS2.new()
    console.log('Victim SC deployed', victim.address)
    const attacker = await TxOriginAttacker.new()
    console.log('Attacker SC deployed', attacker.address)
    vicbal = await web3.eth.getBalance(victim.address)
    web3.utils.fromWei(vicbal, "ether")
    console.log(`Initial Victim:`,victim.address,` balance is ${vicbal}`)
    attbal = await web3.eth.getBalance(attacker.address)
    web3.utils.fromWei(attbal, "ether")
    console.log(`Initial Attacker:`,attacker.address,` balance is ${attbal}`)
    amount = '11'
    result1 = await web3.eth.sendTransaction({to:victim.address, from:acc2, value: web3.utils.toWei(amount)})
    console.log("receipt  : ", result1)
    console.log("sender   : ", result1.from)
    console.log("receiver : ", result1.to)
    vicbal = await web3.eth.getBalance(victim.address)
    web3.utils.fromWei(vicbal, "ether")
    console.log(`Deposited ${amount} Ether from acc2:${acc2}, to victim:`, victim.address,` balance is ${vicbal}`)
    amount = '6'
    vicPrevBal = vicbal
    attPrevBal = attbal
    result2 = await victim.transferTo(attacker.address, web3.utils.toWei(amount,"ether"), {from:accounts[0]})
    console.log("receipt  : ", result2)
    console.log("sender   : ", result2.from)
    console.log("receiver : ", result2.to)
    console.log(`Deposited ${amount} Ether to Attacker from victim:`, victim.address)
    vicbal = await web3.eth.getBalance(victim.address)
    web3.utils.fromWei(vicbal, "ether")
    attbal = await web3.eth.getBalance(attacker.address)
    web3.utils.fromWei(attbal, "ether")
    console.log(`After deposit, Victim:`,victim.address,` balance is ${vicbal}`)
    console.log(`After deposit, Attacker:`,attacker.address,` balance is ${attbal}`)
    //https://www.programmersought.com/article/25227382926/
    //result.receipt;
    try{
       assert.equal(vicbal,vicPrevBal ,"(1)Victim balance after transfer is Zero");
     }catch(err){
       console.log(err)
    }
    try{
       assert.equal(victim.address, attacker.address, "(2)Victim address is not same as the receiver or attacker address");
     }catch(err){
       console.log(err)
    }
    //This assertion is not true therefore victim is not the beneficary  of the transaction
    try{
       assert.equal(attbal, attPrevBal, "(3)After transfer Attacker Balance is not same as Attacker's balance before transfer");
     }catch(err){
       console.log(err)
    }
    //Before transfer attacker balance was zero but this assertion is not true. This means that after transfer attacker balance is not zero.    Therefore attacker has received the transferred money.
}
  catch(error) {
    console.log(error)
  }

  callback()
}

