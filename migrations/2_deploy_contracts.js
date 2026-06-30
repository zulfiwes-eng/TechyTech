const TxOriginVictim = artifacts.require("TxOriginVictim");
const MyContract = artifacts.require("MyContract");
const ERC20Token = artifacts.require("ERC20Token");
const TxUserWallet = artifacts.require("TxUserWallet");
const Phishable  = artifacts.require("Phishable");
const UserWallet = artifacts.require("UserWallet");
const TxWallet = artifacts.require("TxWallet");
const TxUserWallet2 = artifacts.require("TxUserWallet2");
const SimpleSuicide = artifacts.require("SimpleSuicide");
const Suicide1 = artifacts.require("Suicide1");
const StartStopUpdateExample =  artifacts.require("StartStopUpdateExample");
const Mortal =  artifacts.require("Mortal");
const MortalS = artifacts.require("MortalS");
const MortalSR = artifacts.require("MortalSR");
const A = artifacts.require("A");
const SSUE2 = artifacts.require("SSUE2");
const Normal = artifacts.require("Normal")
const Destroyable = artifacts.require("Destroyable")

const TxOriginAttacker = artifacts.require("TxOriginAttacker");
const MyContractAtt = artifacts.require("MyContractAtt");
const ERC20TokenAtt = artifacts.require("ERC20TokenAtt");
const TxUserWalletAtt = artifacts.require("TxUserWalletAtt");
const PhishableAtt  = artifacts.require("PhishableAtt");
const UserWalletAtt = artifacts.require("UserWalletAtt");
const TxWalletAtt = artifacts.require("TxWalletAtt");
const OwnableWallet = artifacts.require("OwnableWallet");
const OwnableWallet2 = artifacts.require("OwnableWallet2");
const ownable = artifacts.require("ownable");
const TxOriginAttacker1 =  artifacts.require("TxOriginAttacker1");
const TxOriginAttacker2 =  artifacts.require("TxOriginAttacker2");
const TxOriginAttacker3 =  artifacts.require("TxOriginAttacker3");
const payoutSC = artifacts.require("payoutSC");
const Wallet = artifacts.require("Wallet");
const Mallory = artifacts.require("Mallory");
const AddressReg = artifacts.require("AddressReg");
const LockedEther1 = artifacts.require("LockedEther");
const badMarketPlace = artifacts.require("badMarketPlace");
module.exports = function(deployer) {

deployer.deploy(TxOriginVictim);
deployer.deploy(TxOriginAttacker);
deployer.deploy(MyContract);
deployer.deploy(MyContractAtt);
deployer.deploy(ERC20Token)
deployer.deploy(ERC20TokenAtt);
deployer.deploy(TxUserWallet);
deployer.deploy(TxUserWalletAtt);
deployer.deploy(Phishable);
deployer.deploy(PhishableAtt);
deployer.deploy(UserWallet);
deployer.deploy(UserWalletAtt);
deployer.deploy(TxWallet);
deployer.deploy(TxWalletAtt);
deployer.deploy(TxUserWallet2);
deployer.deploy(SimpleSuicide);
deployer.deploy(Suicide1)
deployer.deploy(StartStopUpdateExample);
deployer.deploy(Mortal);
deployer.deploy(MortalS);
deployer.deploy(MortalSR);
deployer.deploy(A);
deployer.deploy(SSUE2);
deployer.deploy(Normal);
deployer.deploy(Destroyable);
deployer.deploy(ownable);
deployer.deploy(OwnableWallet);
deployer.deploy(OwnableWallet2);
deployer.deploy(payoutSC);
deployer.deploy(TxOriginAttacker1);
deployer.deploy(TxOriginAttacker2);
deployer.deploy(TxOriginAttacker3);
deployer.deploy(Wallet);
deployer.deploy(Mallory);
deployer.deploy(AddressReg);
deployer.deploy(LockedEther);
deployer.deploy(badMarketPlace);
};

