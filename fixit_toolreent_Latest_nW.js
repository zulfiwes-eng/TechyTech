var assert = require('assert');
const path = require("path");
     const fs = require("fs");
//const  TxOriginVictim = artifacts.require("TxOriginVictim")
//const TxOriginAttacker= artifacts.require("TxOriginAttacker")
//const  F5 = artifacts.require("F5")
//const ST5= artifacts.require("ST5")

module.exports = async function(callback) 
{
//TxOriginVictim.sol:cond=require( owner == msg.sender ); and attacker=TxOriginAttacker.sol
//TxOriginVictim1.sol:cond=require( tx.origin == owner);and attacker=TxOriginAttacker1.sol
//TxOriginVictimSafe.sol:cond=require( owner == msg.sender);and attacker=TxOriginAttackersafe.sol 
//TxOriginVictimNSafe.sol:cond=require( tx.origin == owner);and attacker=TxOriginAttackerNsafe.sol 
//TxOriginVictimS2.sol:cond = require(msg.sender == owner);and attacker = TxOriginAttackers2.sol
//TxOriginVictimNS2.sol:cond = require(tx.origin == owner);and attacker = TxOriginAttackerNs2.sol

             
   try {
          var ctr =0;//cnt of program statements stored in keyWordStr, note there can be multiple statements related to each keyWords, e.g there can be multiple functions
                     //hence ctr can be greater than number of keyWords i.e. 9
          const keyWordStr = [];
          const keyWordCntArr = [];
          const files = new Array(/*"A1.sol","A2.sol", "A3.sol",*//*"TxOriginVictim.sol","TxOriginVictim1.sol", "TxOriginVictimSafe.sol", "TxOriginVicNSafe.sol",*/ "TxOriginVictimS2.sol"/*,"TxOriginVictimNS2.sol"*/);
          const attFiles = new Array(/*"TxOriginAttacker.sol","TxOriginAttacker1.sol","TxOriginAttackersafe.sol", "TxOriginAttackerNsafe.sol",*/"TxOriginAttackers2.sol"/*,"TxOriginAttackerNs2.sol"*/);
          const keyWords = new Array(/*"pragma solidity",*/ "contract" ,"call.", "tx.origin",  "function", "address", "send(", "transfer(", "constructor");
          let f_linenum = [];
          let tx_linenum = 0
          let call_linenum =0
          let funcStr= []
          let keyWordFoundCnt = 0//This holds the Cnt of keyWords Found i.e., "function" keyword can come more than once 
          let reentrancy_found = false;
          let tx_origin_found = false;
          let function_keyword_search_starts = false;
          let function_keyword_start_ctr = -1
          let function_keyword_search_ends = false;
          let function_keyword_end_ctr = -1
          let funcCtr =0
          let argArr_TypeAndNameCombined = []//contains space separating argument type and name
          let argArr_TypeAndNameSeparated1 = ""
          let argArr_TypeAndNameSeparated2 = ""
          let transferFuncName = ""
          let argArray=""
          let argStrWithComma=""
          let argStrN=[[],[]]
          let result2 = -1
           
          for (let i = 0; i <files.length; i++) { 
             ctr =0;//cnt of program statements stored in keyWordStr, note there can be multiple statements relted to each keyWords, e.g there can be multiple functions
             //hence ctr can be greater than number of keyWords i.e. 9
             //keyWords = new Array(/*"pragma solidity",*/ "contract" ,"call.", "tx.origin",  "function", "address", "send(", "transfer(", "constructor");
             f_linenum = [];
             tx_linenum = 0
             call_linenum =0
             funcStr= []
             keyWordFoundCnt = 0//This holds the Cnt of keyWords Found i.e., "function" keyword can come more than once 
             reentrancy_found = false;
             tx_origin_found = false;
             function_keyword_search_starts = false;
             function_keyword_start_ctr = -1
             function_keyword_search_ends = false;
             function_keyword_end_ctr = -1
             funcCtr =0
             argArr_TypeAndNameCombined = []//contains space separating argument type and name
             argArr_TypeAndNameSeparated1 = ""
             argArr_TypeAndNameSeparated2 = ""
             transferFuncName = ""
             argArray=""
             argStrWithComma=""
             argStrN=[[],[]]
             result2 = -1
             const contractPath = path.resolve('/home/zulfi/Truffle_programs/txorigin_assertion_TechyTech_tool/','contracts',files[i]);
             console.log("1###file name = " + files[i])
             keyWordStr[ctr] = files[i]; 
             ctr++;
             const contractCode2 = fs.readFileSync(contractPath, "utf8");
             let lines =   contractCode2.split(/\r\n|\n/); //number of lines in file
             for (let keyWordCtr = 0; keyWordCtr <9; ++keyWordCtr){//processes keyWords array
                //console.log("!!KWCtr="+keyWordCtr)
                if(keyWordCtr === 3) {//In the keywords array, index of "call" is 1 and the index of "tx.origin" is 2, so at iteration#2 we know that tx.origin or reentrancy found or not
                   // reentrancy_found = check_reentrancy_found(); Note we can detect call and tx.origin using search(keyWords[keyWordCtr]) < 0 condition. No need for
                   // functions to detect reentrancy and tx.origin
                   //tx_origin_found = check_tx_origin_found();
                   function_keyword_search_starts = true;
                   function_keyword_start_ctr = ctr
                   if (!reentrancy_found && !tx_origin_found){
                      console.log("Both reentrancy and tx.origin not found in the file " +files[i]);
                      break;//process next SC
                   }
                   else if(reentrancy_found && tx_origin_found)
                      console.log("Both reentrancy and tx.origin maybe present")
                   else if (reentrancy_found && !tx_origin_found)
                      console.log("reentrancy maybe present but tx.origin not found")
        
                   else
                      console.log("reentrancy not found and tx.origin  found")     
                }//if(keyWordCtr === 3)
                //console.log("^^KWCtr="+keyWordCtr+"len(line) ="+lines.length)
                for(let line = 0; line < lines.length-1; line++){
                    //why ignoring KWctr 3 to 7, if there is no reentrancy and tx.origin vulnerability, we would go to next SC
                    //console.log("&&KWCtr= "+keyWordCtr+" line ="+line+"statement="+lines[line])
                   //search a string within parenthesis: https://stackoverflow.com/questions/39996539/search-inside-txt-file-using-javascript
                   //console.log(keyWords[keyWordCtr] + " " + keyWordCtr+ " " + lines[line]+ "search res=" + (lines[line].search(keyWords[keyWordCtr]) >= 0));
                   //if (lines[line].search(keyWords[keyWordCtr]) < 0)//Note replacing search by includes not working
                   if (lines[line].includes(keyWords[keyWordCtr]) == false){
                      //comparing all lines of SC with 1st keyword, then 2nd and so on 
                      //console.log("###??? kwctr= "+keyWordCtr+"kW= "+keyWords[keyWordCtr]+"Not found")
                      continue;
                   }
                   if(keyWordCtr==1)//found call, keyWordCtr is the index of Solidity reserve words in keywords arr,note if keywordCtr == 1 then we found the keyword, specified in keywords array
                      reentrancy_found = true;//but if not found then due to continue before this statement,we would go to the keywordCtr loop
                   else if(keyWordCtr == 2)//found tx.origin
                      tx_origin_found = true;
                   keyWordFoundCnt++;
                   if(keyWordCtr==0){
                       //console.log("??KWCtr="+keyWordCtr)
                       keyWordStr[ctr] = (lines[line].search(keyWords[keyWordCtr]) >= 0 ? line.toString()+" = " + " "+ keyWords[keyWordCtr] + " = "+" "+ lines[line] : false);
                   }
                   else{
                        //console.log("%%KWCtr="+keyWordCtr)
                       //keyWordStr[ctr] = (lines[line].search(keyWords[keyWordCtr]) >= 0 ? line.toString()+" = " + " "+ keyWords[keyWordCtr] + " = "+" "+ lines[line] : false);
                       //keyWordStr[ctr] = (lines[line].includes(keyWords[keyWordCtr]) ? line.toString() +" = " + " "+ keyWords[keyWordCtr] + " = "+" "+ lines[line] : false);
                       keyWordStr[ctr] = (lines[line].includes(keyWords[keyWordCtr]) ? line.toString() +" = " + " "+ keyWords[keyWordCtr] + " = "+" "+ lines[line] : false);
                   }
                   
                   //if ((keyWordCtr == 0 || keyWordCtr == 1)  && (lines[line].search(keyWords[keyWordCtr]) >= 0))
                   //break;
                   //keyword name, keyword index i.e. keyWordCtr, keyword's line# in the SC, count of keyword 
                   console.log("keyword found ="+ (keyWords[keyWordCtr]))
                   ctr++;
                }//for(let line = 0; line < lines.length-1; line++){
                /*if ((keyWordCtr == 1) && (!reentrancy_found))
                keyWordStr[2] = "-1" + " = " + " " + "call." + " = " + " NOT FOUND";
                else if((keyWordCtr ==2) && (!tx_origin_found)){
                   console.log("###??? Enters");
                   keyWordStr[3] = "-1" + " = " + " " + "tx.origin" + " = " + " NOT FOUND";
                }*/
                if (function_keyword_search_starts){
                   function_keyword_search_ends = true;
                   function_keyword_end_ctr = ctr
                   function_keyword_search_starts =false
                }
                keyWordCntArr[keyWordCtr] = keyWordFoundCnt;
                keyWordFoundCnt = 0;
                //console.log("**KWCtr= "+keyWordCtr)
             }//for (let keyWordCtr = 0; keyWordCtr <9; ++keyWordCtr){

             if (!reentrancy_found && !tx_origin_found){
                for(let k=0; k<ctr; k++)
                   keyWordStr[k]='';
                ctr=0
                continue;
             }
             console.log("Strings related to the found keywords");
             for(let k=0; k<ctr; k++)
                console.log("reaches HERE k= "+ k +" " + keyWordStr[k] );
             console.log("Before printing count of all keywords");
             for(let k=0; k<8; k++)
                console.log("k= "+ k +" " + keyWords[k] + " = "+keyWordCntArr[k]);
             for (let j = 0; j <ctr; j++) { 
                //let limit = j +  keyWordCntArr[j]
                console.log("beginning j= " +j+ " limit="+ " " +keyWordCntArr[j]); //keyWordCntArr means number of search counts for each element of keywords array
                //console.log("j= " + j +" "+keyWordStr[j]);
                //for (k=0; k<limit; ++k) {
                //}
                //at the end of loop j = limit;
                //j=0 contains filename   
                if(j==1 ) {
                   console.log("inside j==1");
                   //Not Required for function keyword
                   
                   contractStr = keyWordStr[j];
                   console.log("contractStr =" + contractStr);               
                   contractName = findContractName(contractStr);
                   console.log("!contractName =" + contractName);
                   //following is a running code, to be added once we detect the name of function containing "call", "send", "transfer", "tx.origin"
                   
                   /*const accounts = await web3.eth.getAccounts();
                   const acc2 = accounts[2];
                   acc2bal = await web3.eth.getBalance(acc2);
                   web3.utils.fromWei(acc2bal, "ether");
                   console.log('!acc2 balance', acc2bal, 'address',acc2);
                   const vic= artifacts.require(contractName);
                   const att= artifacts.require("TxOriginAttacker.sol");
                   const vicobj = await vic.new();
                   const attobj = await att.new();
                  
                   vicbal = await web3.eth.getBalance(vicobj.address)
                   web3.utils.fromWei(vicbal, "ether")
                   console.log(`Initial Victim:`,vicobj.address,` balance is ${vicbal}`)
                   attbal = await web3.eth.getBalance(attobj.address)
                   web3.utils.fromWei(attbal, "ether")
                   console.log(`Initial Attacker:`,attobj.address,` balance is ${attbal}`)
                   amount = '11'
                   result1 = await web3.eth.sendTransaction({to:vicobj.address, from:acc2, value: web3.utils.toWei(amount)})
                   console.log("receipt  : ", result1)
                   console.log("sender   : ", result1.from)
                   console.log("receiver : ", result1.to)
                   vicbal = await web3.eth.getBalance(vicobj.address)
                   web3.utils.fromWei(vicbal, "ether")
                   console.log(`Deposited ${amount} Ether from acc2:${acc2}, to victim:`, vicobj.address,` balance is ${vicbal}`)
                   amount = '6'
                   vicPrevBal = vicbal
                   result2 = await vicobj.transferTo(attobj.address, web3.utils.toWei(amount,"ether"), {from:accounts[0]})
                   console.log("receipt  : ", result2)
                   console.log("sender   : ", result2.from)
                   console.log("receiver : ", result2.to)
                   console.log(`Deposited ${amount} Ether to Attacker from victim:`, vicobj.address)
                   vicbal = await web3.eth.getBalance(vicobj.address)
                   web3.utils.fromWei(vicbal, "ether")
                   attbal = await web3.eth.getBalance(attobj.address)
                   web3.utils.fromWei(attbal, "ether")
                   console.log(`After deposit, Victim:`,vicobj.address,` balance is ${vicbal}`)
                   console.log(`After deposit, Attacker:`,attobj.address,` balance is ${attbal}`)*/

                   
                   //assert.equal(acc3bal,0 ,"acc3 balance after transfer is Zero");
                   
                       
                   //Attacker balance is not correct???
                   //https://www.programmersought.com/article/25227382926/
                   //result.receipt;
                   
                   /* correct code, commenting to complete the other parts
                   try{
                      assert.equal(vicbal,vicPrevBal ,"(1)Victim balance after transfer is Zero");
                   }catch(err){
                      console.log(err)
                   }
                   try{
                      assert.equal(vicobj.address, attobj.address, "(2)Victim address is not same as the receiver or attacker address");
                   }catch(err){
                      console.log(err)
                   }
                   */
                   //This assertion is not true therefore victim is not the beneficary  of the transaction
                   /*  try{
                          assert.equal(attbal, '0', "(3)After transfer Attacker Balance is same as Victim's balance before transfer"); 
                       }catch(err){
                          console.log(err)
                       }*/
                }/*if(j==1 && j<limit) {*/
                else if(j==2 ) {
                   console.log(" ! inside j==2 " + j +" call statement= " + keyWordStr[2] + " and reentrancy found=" + reentrancy_found); 
                   if( reentrancy_found) 
                      call_linenum= find_call_line_number(keyWordStr[2])
                   console.log("4### call_linenum=" + call_linenum +"????reentrancy foun= " )
                }
                else if(j==3  ) {
                   console.log(" ! inside j==3 " + j +" txorigin statement= " + keyWordStr[3] +"tx origin found =" + tx_origin_found);   
                   if(tx_origin_found)
                      tx_linenum = parseInt(find_txorigin_line_number(keyWordStr[3]))//COMEBACK1
                   x = tx_linenum+ 30//WHy 30???
                   console.log("5### tx_linenum=" + tx_linenum +"!x1=" + x)
                }
                else if(j>=function_keyword_start_ctr && j<function_keyword_end_ctr ) {
                   console.log("function_keyword_start_ctr="+function_keyword_start_ctr)
                   console.log("function_keyword_end_ctr="+function_keyword_end_ctr)
                   console.log(" ! Enters inside j== 4+ " + j +" function statement= " + keyWordStr[j]);  
                   if(!reentrancy_found){
                       console.log(" !r Enters reentrancy inside j== 4+ " + j +" function statement= " + keyWordStr[2]);  //if !reentrancy, then check if function string found at this index 
                       let position = keyWordStr[2].search("function");
                       if(position != -1){
                          console.log("Enters call not found, adding the function string maybe found at call's index i.e. 2 to funcStr")
                          /* see the problem:
                             reaches HERE k= 0 TxOriginVictimS2.sol
                             reaches HERE k= 1 1 =  contract =  contract TxOriginVictimS2 {
                             reaches HERE k= 2 8 =  call. =        (bool success,) = to.call.value(amount)("");
                             reaches HERE k= 3 6 =  function =     function transferTo(address to, uint amount) public { PROB:TX.ORIGIN NOT FOUND, FUNC STR OCCUPYING TX.ORIGIN POS 
                             reaches HERE k= 4 11 =  function =     function() external payable  {}
                             reaches HERE k= 5 2 =  address =     address owner;
                             reaches HERE k= 6 6 =  address =     function transferTo(address to, uint amount) public { 
                             reaches HERE k= 7 3 =  constructor =     constructor() public{  
                          */
                          
                          funcStr[funcCtr] = keyWordStr[2]
                          funcCtr++
                       }
                   }/* if(!reentrancy_found){*/
                   if(!tx_origin_found){
                       console.log(" !t Enters tx_origin inside j== 4+ " + j +" function statement= " + keyWordStr[3]);  //if !tx_origin_found, then check if function string found at this index 
                       let position = keyWordStr[3].search("function");
                      console.log ("After search===========================")
                          console.log ("1Before storing keyWordStr[3]=" +  keyWordStr[3])
                       if(position != -1){
                          console.log("Enters tx.origin not found, adding the function string maybe found at tx.origin's index i.e. 2 to funcStr")
                          /* see the problem:
                             reaches HERE k= 0 TxOriginVictimS2.sol
                             reaches HERE k= 1 1 =  contract =  contract TxOriginVictimS2 {
                             reaches HERE k= 2 8 =  call. =        (bool success,) = to.call.value(amount)("");
                             reaches HERE k= 3 6 =  function =     function transferTo(address to, uint amount) public { PROB:TX.ORIGIN NOT FOUND, FUNC STR OCCUPYING TX.ORIGIN POS 
                             reaches HERE k= 4 11 =  function =     function() external payable  {}
                             reaches HERE k= 5 2 =  address =     address owner;
                             reaches HERE k= 6 6 =  address =     function transferTo(address to, uint amount) public { 
                             reaches HERE k= 7 3 =  constructor =     constructor() public{  
                          */
                          
                          console.log ("===========================")
                          console.log ("2Before storing keyWordStr[3]" +  keyWordStr[3])
                          funcStr[funcCtr] = keyWordStr[3]
                          console.log ("After storing ==========================="+funcCtr +"!function string =" + funcStr[funcCtr] )
                          f_linenum[funcCtr] = find_function_line_number(keyWordStr[3])
                          console.log ("!After storing f_linenum, funcCtr="+funcCtr+" f_linenum[0]=" + f_linenum[funcCtr])
                          funcCtr++
                       }
                   }/* if(!tx_origin_found){*/
                   funcStr[funcCtr]  = keyWordStr[j]
                   console.log ("Outside not tx.origin block funcCtr="+funcCtr+" funcStr[funcCtr]=" +  funcStr[0])
                   f_linenum[funcCtr] = find_function_line_number(keyWordStr[j])
                   console.log ("After finding function linenum f_linenum[0]"+f_linenum[0] + "f_linenum[1]=" +  f_linenum[1])
                   funcCtr++
                }
                
                console.log ("###??After for let j loop "+funcCtr +"!function string =" + funcStr[funcCtr] )    
             }//for (let j = 0; j <ctr; j++) {   
             console.log ("###??After for let j loop "+funcCtr +"!function string =" + funcStr[funcCtr] ) 
             //find the function containing tx.origin and call
             x = tx_linenum+ 30
             console.log("Outside keywordStr analysis loop, tx_linenum="+tx_linenum+"!x2=" + x)
             //what is the difference between tx_linenum and tx_index, tx_index finds the index of function which contains tx_origin
             if(tx_origin_found)
                tx_index=find_the_tx_index_of_flinenum(tx_linenum, f_linenum, funcCtr)//tx_index finds the index of function which contains tx_origin
             else
                tx_index = -1 
             console.log("6### !tx_index = " +tx_index)
             if(reentrancy_found)
                call_index = find_the_call_index_of_flinenum(call_linenum, f_linenum, funcCtr)//call_index finds the index of func which conatins call 
             else
                call_index = -1
             console.log("### call_index = " +call_index)
             if((tx_index == -1) && (call_index == -1)){
                console.log("No reentrancy and tx.origin vulnerability,  END up")
                return
             }
             else if ((tx_index !=-1) && (call_index !=-1) && (tx_index != call_index)){
                console.log("We dont have separate functions containing tx.origin and call")
                return
             }             
             else if((tx_index == -1) && (call_index> 0)){//it could be when tx.origin and call not present, but it is actually used to indicate that call
                                         // and tx.origin are in the same function
                tx_index = call_index
             }
             console.log("tx_index =" + tx_index)
             tx_call_func_linenum = funcCtr[tx_index]
             tx_call_func_name = funcStr[funcCtr]
             //console.log("tx_index and call_index are same")
             console.log("7###func name is: " + funcStr[6])
             transferFuncName = extract_the_function_name_system(funcStr[tx_index])
             console.log("transferFuncName1=" + transferFuncName );
             argStrWithComma = extract_the_function_argument_with_comma(funcStr[tx_index], transferFuncName)
             var commacount = (argStrWithComma.match(/,/g) || []).length;
             console.log("commacount="+commacount);
             argStrN=separate_the_argument_name_and_type(argStrWithComma)
                //argStrN = extract_the_function_argument_system(funcStr[tx_index], transferFuncName)
                /*if(argLen){
                   console.log("Number of arguments is greater than 2. Not possible, skip this file");
                   continue;
                }*/
             
             //To start from here???
             type1 = argStrN[0][0]
             type2 = argStrN[1][0]
             console.log("outsideFunc argStrN[0][0]"+argStrN[0][0])
             console.log("outsideFunc argStrN[0][1]"+argStrN[0][1])
             console.log("outsideFunc argStrN[1][0]"+argStrN[1][0])
             console.log("outsideFunc argStrN[1][1]"+argStrN[1][1])
            
             //execute the function containing call and tx.origin  
             //function transferTo(address  to, uint amount) {....}
             const accounts = await web3.eth.getAccounts();
             const acc2 = accounts[2];
             acc2bal = await web3.eth.getBalance(acc2);
             web3.utils.fromWei(acc2bal, "ether");
             console.log('!acc2 balance', acc2bal, 'address',acc2);
             console.log("!contractName =" + contractName);
             //contractFileName = contractName + ".sol";
             const vic= artifacts.require(contractName);
             console.log("Here1");
             //const att= artifacts.require("TxOriginAttackersafe.sol");//IMP Change Attacker's file name
             const att= artifacts.require(attFiles[i]);//Attacker file Name
             console.log("Here2");
             const vicobj = await vic.new();
             const attobj = await att.new();
             //Error: TxOriginVictim error: contract binary not set. Can't deploy new instance. ERROR ERROR ERROR
             //Solution: Compile using"truffle compile"
             console.log("Here3");
             amount = '11'
             /*if(commacount===1){
                console.log("Firstargument matching")
                if (argStrN[0][0]==="address" && argStrN[1][0] === "uint"){
                   arg1 = attobj.address
                   arg2 = web3.utils.toWei(amount,"ether"), {from:accounts[0]}
                   result2 = await vicobj[transferFuncName](arg1, [arg2])
                }
             }*/


             //result2 = await vicobj[transferFuncName](attobj.address, web3.utils.toWei(amount,"ether"), {from:accounts[0]})  ???
             //The above will generate VMException because Victim does not have Ether at this point 
             /*const accounts = await web3.eth.getAccounts();
             const acc2 = accounts[2];
             acc2bal = await web3.eth.getBalance(acc2);
             web3.utils.fromWei(acc2bal, "ether");
             console.log('!acc2 balance', acc2bal, 'address',acc2);
             const vic= artifacts.require(contractName);
             const att= artifacts.require("TxOriginAttacker.sol");
             const vicobj = await vic.new();
             const attobj = await att.new();*/
             
             vicbal = await web3.eth.getBalance(vicobj.address)
             web3.utils.fromWei(vicbal, "ether")
             console.log(`Initial Victim:`,vicobj.address,` balance is ${vicbal}`)
             attbal = await web3.eth.getBalance(attobj.address)
             web3.utils.fromWei(attbal, "ether")
             console.log(`Initial Attacker:`,attobj.address,` balance is ${attbal}`)
             amount = '11'
             result1 = await web3.eth.sendTransaction({to:vicobj.address, from:acc2, value: web3.utils.toWei(amount)})
             console.log("receipt  : ", result1)
             console.log("sender   : ", result1.from)
             console.log("receiver : ", result1.to)
             vicbal = await web3.eth.getBalance(vicobj.address)
             web3.utils.fromWei(vicbal, "ether")
             console.log(`Deposited ${amount} Ether from acc2:${acc2}, to victim:`, vicobj.address,` balance is ${vicbal}`)//COMES HERE
             amount = '6'
             vicPrevBal = vicbal          
             if(commacount===1){
                console.log("Enters Here4")
                if((type1 === "address") && (type2 === "uint")){
                    arg1 = attobj.address
                    arg2 = web3.utils.toWei(amount,"ether")
                    try {
                       result2 = await vicobj[transferFuncName](arg1, arg2, {from:accounts[0]})//worked
                    //Note after changing the arguments here, we have to change the arguments of the victim SC, attacker Sc in the reentrant call, and the attacker SC's interface also
                    }catch(err){
                       console.log("Enters in the error block1, result2 = ${result2}") 
                       console.log(err)
                    }
                }
                else if((type1 === "uint") && (type2 === "address")){
                    console.log("Enters Here5")
                    arg2 = attobj.address
                    console.log("arg2=", arg2);
                    arg1 = web3.utils.toWei(amount,"ether")
                    console.log("arg1=", arg1);
                    try{
                       result2 = await vicobj[transferFuncName](arg1, arg2, {from:accounts[0]})//worked
                    }catch(err){
                       console.log("Enters in the error block2 ${result2}") 
                       console.log(err)
                    }
                }
             }
             //   console.log("Firstargument matching")
                
             //}
             //else
             //   console.log("transfer function not implemented for commas other than 1")
             console.log("!!!! receipt_result2=  :  ", result2)// if the SC is safe,i.e., "owner == msg.sender",  result2 == -1 and we would go to next SC
             if (result2 == -1){
                console.log("Before continue")//comes here using Victimsafe.sol and attackersafe.sol
                continue;
             }
             console.log("sender   : ", result2.from)
             console.log("receiver : ", result2.to)
             console.log(`Deposited ${amount} Ether to Attacker from victim:`, vicobj.address)
             vicbal = await web3.eth.getBalance(vicobj.address)
             web3.utils.fromWei(vicbal, "ether")
             attbal = await web3.eth.getBalance(attobj.address)
             web3.utils.fromWei(attbal, "ether")
             console.log(`After deposit, Victim:`,vicobj.address,` balance is ${vicbal}`)
             console.log(`After deposit, Attacker:`,attobj.address,` balance is ${attbal}`)
             try{
                   assert.equal(vicbal,vicPrevBal ,"(1)Victim balance after transfer is Zero");
                }catch(err){
                   console.log(err)
             }
             try{
                   assert.equal(vicobj.address, attobj.address, "(2)Victim address is not same as the receiver or attacker address");
                }catch(err){
                   console.log(err)
             }  
                   //This assertion is not true therefore victim is not the beneficary  of the transaction
             try{
                   assert.equal(attbal, '0', "(3)After transfer Attacker Balance is same as Victim's balance before transfer"); 
                }catch(err){
                   console.log(err)
             }
             ctr = 0
          }//for (let i = 0; i <1 /*files.length*/; i++) {
          console.log("i=??", i)
       }//try
       catch (error) {
          console.log(error)
       }
   callback();
   

   function extract_the_function_argument_with_comma(funcStr, transferFuncName){
      console.log("!!Inside extract the function argument Function Name String="+funcStr+"tfunName="+transferFuncName);  
      let words =   funcStr.split(transferFuncName); //step 1, split the function string using function name
      let argStr = ""
      console.log("words length=" + words.length)
      for(let i=0; i<2; ++i){//This will not be greater than 2 
         word = words[i]
         if(word.includes('(') && word.includes(')')){//Now find the string containing parenthesis, which would contain arguments
            console.log("word ="+ word)
            strbwParen = word.substring( word.indexOf( '(' ) + 1, word.indexOf( ')' ) );
            console.log ("strbwParenthesis="+strbwParen)
            //console.log("strbwp[0]="+strbwParen[0][0]+" strbwP[2]="+strbwParen[2][0])
            break
         }
         
      }
      return strbwParen
   }
   function separate_the_argument_name_and_type(strbwParen){
   /*function extract_the_function_argument_system(funcStr, transferFuncName){
      //https://stackoverflow.com/questions/8594097/javascript-split-string-into-2d-array
      console.log("Inside extract the function argument Function Name String="+funcStr+"tfunName="+transferFuncName);  
      let words =   funcStr.split(transferFuncName); //step 1, split the function string using function name
      let argStr = ""
      console.log("words length=" + words.length)
      for(let i=0; i<2; ++i){//This will not be greater than 2 
         word = words[i]
         if(word.includes('(') && word.includes(')')){//Now find the string containing parenthesis, which would contain arguments
            console.log("word ="+ word)
            strbwParen = word.substring( word.indexOf( '(' ) + 1, word.indexOf( ')' ) );
            console.log ("strbwParenthesis="+strbwParen)
            //console.log("strbwp[0]="+strbwParen[0][0]+" strbwP[2]="+strbwParen[2][0])
            break
         }
         
      }**/
      //https://stackoverflow.com/questions/44399184/javascript-how-to-get-string-between-brackets
      //const areThereAnyCommas = text.includes(',');
      
      strbwParen = strbwParen.split(",").map((x) => x.split(" ").filter((s) => s !== ''));
      console.log("!!strbwParen=",strbwParen)
      //var comma_count = (text.match(/,/g) || []).length; 
      //if (comma_count==0)
         
      return strbwParen






      /*argArray = strbwParen.split(",");
      let argArrayLen = argArray.length
      if (argArray.length === 0){
         console.log("Transfer function has no arguments")
         return 0
      }*/
      //for (let i = 0; i < argArray.length; i++) {
         //argArray[i] = argArray[i].split(" ");
      /*   argArray[i] = argArray[i].split(" ").filter(s => s !== '') 
      }
      for (let i = 0; i < argArray.length; i++) {*/
         //if (argArray[i] == null)
         //   continue;
         //else
         /*console.log("argArr["+i+"]="+argArray[i])
      } 
      console.log("argArr[0][0]"+argArray[0][0])
      console.log("argArr[0][1]"+argArray[0][1])
      console.log("argArr[1][0]"+argArray[1][0])
      console.log("argArr[1][1]"+argArray[1][1])*/
      /*console.log("arg="+argStr)
      argArr_TypeAndNameCombined = argStr.split(',');//Now finding the individual arguments
      if (argArr_TypeAndNameCombined.length > 2){
          console.log("Number of arguments is greater than 2, tool does not handle it")
          return false;
      }
         
      for(let i=0; i<argArr_TypeAndNameCombined.length; ++i){
         val[i] = argArr_TypeAndNameCombined.split(' ')
         console.log("argument"+argArr_TypeAndNameCombined[i])
        // let argArr_TypeAndNameSeparated[i] = argArr_TypeAndNameCombined[i].split(' ')
      }*/
      //return argArrayLen;
   }
   function extract_the_function_name_system(funcStr){
      let funcfoundCtr = 0
      let fNameCtr = 0
      let fName = []
      let retrieve_func_Name =false
      console.log("Function Name String="+funcStr);   
      let words =   funcStr.split(' ');  
      for (let i = 0; i <words.length; i++) { 
         word= words[i]
         console.log("word =" + word)
         if(word === "function"){//Note we can't use null for ''
            console.log("Found the function keyword");
            funcfoundCtr++;
            if(funcfoundCtr==2){
               retrieve_func_Name = true;
               funcfoundCtr = 0
               continue
            }
         }
         if(retrieve_func_Name ===true){
               fName[fNameCtr] =  words[i]
               fNameCtr++;
            
         }
      }
      retfName = getName(fName[0]); 
      //retfName = retfName.join("")
      console.log("!ret_fName = " + retfName.join(""))//removes comma in individual characters
      for (let i=0; i<fName.length; i++)
         console.log("function Name strings " + fName[i])
      return retfName.join("");
      
   }
   function getName(str){
      fName = []
      console.log("Inside getName str="+str)
      for(let i=0;i<str.length;i++){  
         if(str[i] == ' ' || str[i] =='(')
            break;
         fName[i] = str[i]
      }
      return fName;
   }
   
function find_the_call_index_of_flinenum(call_linenum, f_linenum, funcCtr) {
      let index = -1
      let i=0
      console.log("$Inside find_the_call_index_of_flinenum, call_linenum="+call_linenum+"funcCtr="+funcCtr)
      console.log("$Inside find_the_call_index_of_flinenum[0] ="+ f_linenum[0])
      console.log("$Inside find_the_call_index_of_flinenum[1] ="+ f_linenum[1])
      console.log("$Inside find_the_call_index_of_flinenum[2] ="+ f_linenum[2])
      console.log("$Inside find_the_index_of call_linenum ="+ call_linenum)
      for( i =0; i<funcCtr; ++i){
         console.log("!Inside for find_the_index_of_flinenum["+i+"]="+f_linenum[i]+" i ="+i +"call_linenum ="+call_linenum )
         
         //if(call_linenum > f_linenum[i]){
         console.log("!Again call_linenum="+call_linenum+"f_linenum["+i+"]="+f_linenum[i])
         x=call_linenum + 10
         console.log("x="+x)
         //if(tx_linenum > f_linenum[i]){
         //x= tx_linenum
         //y = f_linenum[i]
         //tx_linenum = 10
//call is contained in the function which has smaller f_linenum as compared to call_linenum
         if(call_linenum > parseInt(f_linenum[i])){//Note we have to make sure that both operands are strings
            console.log("call is greater")
            //index = i
            index =parseInt(f_linenum[i])
            console.log("func line num="+f_linenum[i])
         }
      }
      return index
   }

   function find_the_tx_index_of_flinenum(tx_linenum, f_linenum, funcCtr) {
      let index = -1
      let i=0
      console.log("$Inside find_the_tx_index_of_flinenum, tx_linenum="+tx_linenum+"funcCtr="+funcCtr)
      console.log("$Inside find_the_tx_index_of_flinenum[0] ="+ f_linenum[0])
      console.log("$Inside find_the_tx_index_of_flinenum[1] ="+ f_linenum[1])
      console.log("$Inside find_the_tx_index_of_flinenum[2] ="+ f_linenum[2])
      console.log("$Inside find_the_index_of tx_linenum ="+ tx_linenum)
      for( i =0; i<funcCtr; ++i){
         console.log("!Inside for find_the_index_of_flinenum["+i+"]="+f_linenum[i]+" i ="+i +"tx_linenum ="+tx_linenum )
         
         //if(tx_linenum > f_linenum[i]){
         console.log("!Again tx_linenum="+tx_linenum+"f_linenum["+i+"]="+f_linenum[i])
         x=tx_linenum + 10
         console.log("x="+x)
         //if(tx_linenum > f_linenum[i]){
         //x= tx_linenum
         //y = f_linenum[i]
         //tx_linenum = 10
//tx_origin is contained in the function which has smaller f_linenum as compared to call_linenum
         if(tx_linenum > parseInt(f_linenum[i])){//Note we have to make sure that both operands are strings
            console.log("tx is greater")
            index = i
            console.log("func line num="+f_linenum[i])
         }
      }
      return index
   }
   function find_function_line_number(keywordStr){
      //! inside j==2 2 call statement= 11 =  call. =        (bool success,) = to.call.value(amount)("");
      //11 =  call. =        (bool success,) = to.call.value(amount)("");
      //https://stackoverflow.com/questions/1623221/how-to-find-a-number-in-a-string-using-javascript
      var r = /\d+/;
      //The expression \d+ means "one or more digits". Regular expressions by default are greedy meaning they'll grab as much as they can. Also, this:
      var s = keywordStr;
     
      console.log("function string ="+ keywordStr)


      let words =   keywordStr.split(' '); //number of lines in file
      for (let i = 0; i <words.length; i++) { 
         word= words[i]
         console.log("word =" + word)
         //NaN = not a number
         if(!isNaN(word) && word!=''){//Note we can't use null for ''
            console.log("numeric string = " + word)
            return word
         }
      }
   }
   function find_call_line_number(keywordStr){
       //! inside j==2 2 call statement= 11 =  call. =        (bool success,) = to.call.value(amount)("");
       //11 =  call. =        (bool success,) = to.call.value(amount)("");
      //https://stackoverflow.com/questions/1623221/how-to-find-a-number-in-a-string-using-javascript
      var r = /\d+/;
      //The expression \d+ means "one or more digits". Regular expressions by default are greedy meaning they'll grab as much as they can. Also, this:
      var s = keywordStr;
     
      console.log("call string ="+ keywordStr)


      let words =   keywordStr.split(' '); //number of lines in file
      for (let i = 0; i <words.length; i++) { 
         word= words[i]
         console.log("word =" + word)
         //NaN = not a number
         if(!isNaN(word) && word!=''){//Note we can't use null for ''
            console.log("numeric string = " + word)
            return word
         }
      }
             
   }
   function find_txorigin_line_number(keywordStr){//HERE txfunc
       //! inside j==2 2 call statement= 11 =  call. =        (bool success,) = to.call.value(amount)("");
       //11 =  call. =        (bool success,) = to.call.value(amount)("");
      //https://stackoverflow.com/questions/1623221/how-to-find-a-number-in-a-string-using-javascript
      var r = /\d+/;
      //The expression \d+ means "one or more digits". Regular expressions by default are greedy meaning they'll grab as much as they can. Also, this:
      var s = keywordStr;
     
      console.log("3###txorigin string ="+ keywordStr)


      let words =   keywordStr.split(' '); //number of lines in file
      for (let i = 0; i <words.length; i++) { 
         word= words[i]
         console.log("word =" + word)
         //NaN = not a number
         if(!isNaN(word) && word!=''){//Note we can't use null for ''
            console.log("numeric string = " + word)
            return word
         }
      }
             
   }
   function findContractName(contractStr){
        var ctr =0;
        const lineStr = [];
        let len = 0;
        let ch ='';
        let l = 0;
        let k=0;
        //lineStr[0] = "A1.sol";
        //lineStr[1] = "pragma solidity ^0.5.9";
        //lineStr[2] = "contract =  contract contractName {";       
        //len = lineStr[2].length;
        let valid_char_starts = false;
        let is_equal_to_found = false;
        let contract_Name_found = false;
        let firstcontract_Word_found = false;
        let secondcontract_Word_found = false;
        let secondcontract_Word_started = false;
        let secondcontract_Word_finished = false;
        let space_after_is_equal_found = false;
        let space_after_2nd_contract_Word_found = false;
        let space_after_contract_Name_found = false;
        let contract_Name_finished = false;
        let contract_Name_started = false;
        let strcontractName = [ ];
        let str1stContractWord = [ ]; 
        let str2ndContractWord = [ ];
        let result ="";
        const str2 = contractStr;//lineStr[2].slice();//copy
        len = str2.length;//lineStr[2].length;
        console.log("Inside findContractName() str2=" + str2 +"len =" + len);//ContractName string contains the line# also
        for (j=0; j<len; j++){
           //if (book_Name_finished)
                 //break;
           ch = str2.charAt(j);
           //console.log("!!ch = " + ch);
           if(ch=='{')
              console.log("curly bracket found");
              //Note we would focus on 3 characters, '='. space, '{' and Characters a- 
              //z and 0-9 
              //"contract =  contract contractName {"
           if(ch=='=' && !is_equal_to_found){//string should have only one '='
              is_equal_to_found = true;
              //console.log("debug: '=' found");
              continue;
           }
           else if(ch == ' ') {
              if(!is_equal_to_found){
                 continue;
              }
              else if(is_equal_to_found && !secondcontract_Word_started){
                 //console.log("Message 1: Space found after = and not 2nd contract word started");
                 continue;
              }
              else if (secondcontract_Word_started && !secondcontract_Word_finished){
                 secondcontract_Word_finished = true;
                 //console.log("space after second contract word finished found");
                 continue;
              }
              else if(secondcontract_Word_finished && !contract_Name_started){
                 //console.log("More space after second book word finished found");
                 continue;
              }
              else if(contract_Name_started){
                 contract_Name_finished = true;
                 space_after_contract_Name_found = true;
                 //console.log("!space after contract Name finished found");
                 continue;
              }
              //else if (secondcontract_Word_found && !contract_Name_started)
              //   continue;
              else if(contract_Name_finished){
                   //console.log("More space after contract Name finished");
                   continue;
              }
           }  
           else if(ch == '{') {
              //console.log("!Curly bracket found");
              if(contract_Name_started && !contract_Name_finished){
                    //console.log("contract Name finished");
                    contract_Name_finished= true;
              }
              break;
           }
           else if(ch!=' ' && ch!= '{' && ch!= '=') {
              if(!is_equal_to_found)
                 continue;//This corresponds to 1st contract word
              else if (is_equal_to_found && !secondcontract_Word_finished) {
                 if(!secondcontract_Word_started){
                    //console.log("second contract Word started");
                    secondcontract_Word_started = true;
                 }
                 str2ndContractWord[k]=ch;
                 k++;
                 //console.log("1curly bracket after contract Name found");
              }
              else if (secondcontract_Word_finished && !contract_Name_finished) {
                 if(!contract_Name_started){ 
                    //console.log("contract Name started");
                    contract_Name_started = true;
                 }
                 strcontractName[l]=ch;
                 l++;
                 //console.log("2curly bracket after book Name found" + strcontractName);
              }
           }  
        }//for(j=0;...)
        if (contract_Name_finished){
           //console.log("!strbookName=" + strcontractName);
           result = strcontractName.join("");
           console.log("result = " + result);
            //break;
        }
        return result;
   }//function ends   
   
  }

/* Note result2 = -1



:~/Truffle_programs/txorigin_assertion_TechyTech_tool$ truffle exec toolreent.js
Using network 'development'.

file name = TxOriginVictimSafe.sol
keyword found =contract
keyword found =call.
reentrancy maybe present but tx.origin not found
keyword found =function
keyword found =function
keyword found =function
keyword found =address
keyword found =address
keyword found =address
keyword found =constructor
Strings related to the found keywords
k= 0 TxOriginVictimSafe.sol
k= 1  contract =  contract TxOriginVictimSafe {
k= 2 11 =  call. =        (bool success,) = to.call.value(amount)("");
k= 3 6 =  function =     function getBalance() public view returns(uint) {
k= 4 9 =  function =     function transferTo(uint amount, address  to ) public {  
k= 5 14 =  function =     function() external payable  {}
k= 6 2 =  address =     address owner;
k= 7 7 =  address =          return address(this).balance;
k= 8 9 =  address =     function transferTo(uint amount, address  to ) public {  
k= 9 3 =  constructor =     constructor() public{  
Before printing count of all keywords
k= 0 contract = 1
k= 1 call. = 1
k= 2 tx.origin = 0
k= 3 function = 3
k= 4 address = 3
k= 5 send( = 0
k= 6 transfer( = 0
k= 7 constructor = 1
beginning j= 0 limit= 1
beginning j= 1 limit= 1
inside j==1
contractStr = contract =  contract TxOriginVictimSafe {
Inside findContractName() str2= contract =  contract TxOriginVictimSafe {len =42
curly bracket found
result = TxOriginVictimSafe
!contractName =TxOriginVictimSafe
beginning j= 2 limit= 0
 ! inside j==2 2 call statement= 11 =  call. =        (bool success,) = to.call.value(amount)("");
call string =11 =  call. =        (bool success,) = to.call.value(amount)("");
word =11
numeric string = 11
call_linenum=11
beginning j= 3 limit= 3
 ! inside j==3 3 txorigin statement= 6 =  function =     function getBalance() public view returns(uint) {
txorigin string =6 =  function =     function getBalance() public view returns(uint) {
word =6
numeric string = 6
tx_linenum=6!x1=36
beginning j= 4 limit= 3
function_keyword_start_ctr=3
function_keyword_end_ctr=6
 ! Enters inside j== 4+ 4 function statement= 9 =  function =     function transferTo(uint amount, address  to ) public {  
function string =9 =  function =     function transferTo(uint amount, address  to ) public {  
word =9
numeric string = 9
beginning j= 5 limit= 0
function_keyword_start_ctr=3
function_keyword_end_ctr=6
 ! Enters inside j== 4+ 5 function statement= 14 =  function =     function() external payable  {}
function string =14 =  function =     function() external payable  {}
word =14
numeric string = 14
beginning j= 6 limit= 0
beginning j= 7 limit= 1
beginning j= 8 limit= 0
beginning j= 9 limit= undefined
Outside keywordStr analysis loop, tx_linenum=6!x2=36
$Inside find_the_index_of_flinenum, tx_linenum=6funcCtr=2
$Inside find_the_index_of_flinenum[0] =9
$Inside find_the_index_of_flinenum[1] =14
$Inside find_the_index_of_flinenum[2] =undefined
$Inside find_the_index_of tx_linenum =6
!Inside for find_the_index_of_flinenum[0]=9 i =0tx_linenum =6
!Again tx_linenum=6f_linenum[0]=9
x=16
!Inside for find_the_index_of_flinenum[1]=14 i =1tx_linenum =6
!Again tx_linenum=6f_linenum[1]=14
x=16
!tx_index = -1
$Inside find_the_index_of_flinenum, tx_linenum=11funcCtr=2
$Inside find_the_index_of_flinenum[0] =9
$Inside find_the_index_of_flinenum[1] =14
$Inside find_the_index_of_flinenum[2] =undefined
$Inside find_the_index_of tx_linenum =11
!Inside for find_the_index_of_flinenum[0]=9 i =0tx_linenum =11
!Again tx_linenum=11f_linenum[0]=9
x=1110
tx is greater
func line num=9
!Inside for find_the_index_of_flinenum[1]=14 i =1tx_linenum =11
!Again tx_linenum=11f_linenum[1]=14
x=1110
call_index = 0
outsideFunc argStrN[0][0]undefined
outsideFunc argStrN[0][1]undefined
outsideFunc argStrN[1][0]undefined
outsideFunc argStrN[1][1]undefined
!acc2 balance 44997896000000000000 address 0x34eeDF91b1a13237B302D6d246D1b0B0e8079Fd9
Initial Victim: 0x54979cF9e826C38016fCBbf83e1EA6Bc32B55605  balance is 0
Initial Attacker: 0xd2037f8957a56470933b8d7d1F0a2743A6a0Ea74  balance is 0
receipt  :  { transactionHash:
   '0xecc737bd8c08dd997b58687e8202af5d752ca0e0e8389500945a8fcb7ecb788b',
  transactionIndex: 0,
  blockHash:
   '0xb8d41032a9623312a21dca8106f396c6d785f28b4795135e48801e8a7b8bce3e',
  blockNumber: 22,
  from: '0x34eedf91b1a13237b302d6d246d1b0b0e8079fd9',
  to: '0x54979cf9e826c38016fcbbf83e1ea6bc32b55605',
  gasUsed: 21040,
  cumulativeGasUsed: 21040,
  contractAddress: null,
  logs: [],
  status: true,
  logsBloom:
   '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000' }
sender   :  0x34eedf91b1a13237b302d6d246d1b0b0e8079fd9
receiver :  0x54979cf9e826c38016fcbbf83e1ea6bc32b55605
Deposited 11 Ether from acc2:0x34eeDF91b1a13237B302D6d246D1b0B0e8079Fd9, to victim: 0x54979cF9e826C38016fCBbf83e1EA6Bc32B55605  balance is 11000000000000000000
receipt_result2=  :   -1//////ERROR To SEARCH
sender   :  undefined
receiver :  undefined
Deposited 6 Ether to Attacker from victim: 0x54979cF9e826C38016fCBbf83e1EA6Bc32B55605
After deposit, Victim: 0x54979cF9e826C38016fCBbf83e1EA6Bc32B55605  balance is 11000000000000000000
After deposit, Attacker: 0xd2037f8957a56470933b8d7d1F0a2743A6a0Ea74  balance is 0
{ AssertionError [ERR_ASSERTION]: (2)Victim address is not same as the receiver or attacker address
    at module.exports (/home/zulfi/Truffle_programs/txorigin_assertion_TechyTech_tool/toolreent.js:376:27)
    at process._tickCallback (internal/process/next_tick.js:68:7)
  generatedMessage: false,
  name: 'AssertionError [ERR_ASSERTION]',
  code: 'ERR_ASSERTION',
  actual: '0x54979cF9e826C38016fCBbf83e1EA6Bc32B55605',
  expected: '0xd2037f8957a56470933b8d7d1F0a2743A6a0Ea74',
  operator: '==' }
zulfi@lc2530hz:~/Truffle_programs/txorigin_assertion_TechyTech_tool$ 
==
pragma solidity ^0.5.8;
contract TxOriginVictim {
   address owner;
   constructor() public{  
      owner = msg.sender;
   }
   function getBalance() public view returns(uint) {
        return address(this).balance;
   }
   function transferTo(uint amount, address  to ) public {  
      //require( tx.origin == owner);  
      require( owner == msg.sender );  //For normal execution we have to comment this
      (bool success,) = to.call.value(amount)("");
      require(success);
   }
   function() external payable  {}
}

Aug 17: Both the SC TxOriginvictim.sol and TxOriginVictimSafe.sol are executing and giving errors, we have to check that they using correct attackers.
Aug 18: We have to create the objectof Attacker by passing it the name of Victim SC and the name of Ether transferring function (Required) 

*/

