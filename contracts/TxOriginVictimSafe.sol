pragma solidity ^0.5.8;
contract TxOriginVictimS2 {
   address owner;
   constructor() public{  
      owner = msg.sender;
   }
   function transferTo(address to, uint amount) public {  
      require(tx.origin == msg.sender);  
      (bool success,) = to.call.value(amount)("");
      require(success);
   }
   function() external payable  {}
}
