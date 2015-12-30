'use strict';
import $log from 'hlog';

class NcCreateController {
    constructor($state, $stateParams, NCCreateService) {
        if($stateParams.ncCreateObj == null){
            this.name = 'nccreate';
            this.$state = $state;
            this.$stateParams = $stateParams;
            this.ncCreateService = NCCreateService;
            this.fromNCList = this.$state.previousState.name === "app.nonconformance.nclist",
            this.fromNCSerial = this.$state.previousState.name === "app.nonconformance.ncserialnumbersallocatecreate",
            this.fromIP = this.$state.previousState.name === "app.nonconformance.nclist",
            this.ncList = $stateParams.ncList;
            this.businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
            this.currentNumber = 0;
            this.currentLetter = this.getLetterFromNumber();
            this.ncData = $stateParams.ncData;
            //Initial data
            this.ncData = this.fromIP ? {
                    "businessUnit": "T91",
                    "ncType": "PD",
                    "ncTypeRev": 0,
                    "ncStatus": "NEW",
                    "ncFactoryCode": "FACT",
                    "modLinkFrom": "IP",
                    "modLinkSN": 1,
                    "partNumber": "XA1000",
                    "partRev": "A",
                    "orderNum": "158150",
                    "lotQty": 2,
                    "qtyInsp": 2,
                    "ncQtyNc": 2,
                    "stepOrder": 30,
                    "stepOrderSub": 1,
                    "serialized": true,
                    "lotControlled": true,
                    "ncPnCost": 123,
                    "loginId": "lgh",
                    "ncWhoResp": "lgh",
                    "traceableElements": [
                        /*
                        {
                            "businessUnit": "T91",
                            "serialNumber": "A1",
                            "quantity": 1,
                            "modLinkFrom": "IP",
                            "modLinkTransactSn": 1
                        },
                        {
                            "businessUnit": "T91",
                            "serialNumber": "A2",
                            "quantity": 1,
                            "modLinkFrom": "IP",
                            "modLinkTransactSn": 1
                        }
                        */
                    ],
                    "defects": [
                        /*                        
                        {
                            "defectLocation": "FUA314",
                            "failQty": 1,
                            "measurementText": "This is about measurements",
                            "remarks": "This is a remark!",
                            "instructions": "This is an instruction.",
                            "serials": ["A1", "A2"]
                        }
                        */
                    ]
                }
                :
                {
                    "message":null,
                    "ncsn":1,
                    "ncnumber":"PD00000001",
                    "businessUnit":"T91",
                    "ncType":"PD",
                    "ncTypeRev":3,
                    "ncStatus":"NEW",
                    "modLinkFrom":"IP",
                    "modLinkSn":1,
                    "revision":1,
                    "ncPn":"XA1000",
                    "ncPnRev":"A",
                    "workOrder":"158150",
                    "operationCode":null,
                    "stepOrder":null,
                    "stepOrderSub":null,
                    "ncDrawRev":null,
                    "ncDrawNum":null,
                    "ncLotQty":2,
                    "ncQtyInsp":2,
                    "ncQtyNc":2,
                    "seralized":true,
                    "ncFactoryCode":"FACT",
                    "ncLocation":null,
                    "ncProgramcode":null,
                    "ncPartCriticality":null,
                    "ncSupPn":null,
                    "ncBuyer":null,
                    "ncSummary":null,
                    "customerNumber":null,
                    "ncCommodity":null,
                    "ncContract":null,
                    "ncProject":null,
                    "ncPriority":null,
                    "ncPnCost":null,
                    "workCenter":null,
                    "lotControlled":false,
                    "whoModified":"lgh",
                    "loginId": "lgh",
                    "ncWhoResp": "lgh",
                    "serialMaster":[
                        /*                        
                        {
                            "businessUnit":"T91",
                            "transactSn":1,
                            "serialNumber":"A1",
                            "dateCode":null,
                            "heatCode":null,
                            "lotCode":null,
                            "traceCode":null,
                            "quantity":1,
                            "modLinkTransactSn":1,
                            "modLinkFrom":"IP"
                        },
                        {
                            "businessUnit":"T91",
                            "transactSn":2,
                            "serialNumber":"A2",
                            "dateCode":null,
                            "heatCode":null,
                            "lotCode":null,
                            "traceCode":null,
                            "quantity":1,
                            "modLinkTransactSn":1,
                            "modLinkFrom":"IP"
                        }
                        */
                    ],
                    "ncline":[
                        /*
                        {
                            "ncsn":1,
                            "ncLetter":"A",
                            "businessUnit":"T91",
                            "revision":1,
                            "defectCode":"hi",
                            "loginid": "lgh",
                            "description":"This is an instruction.\r\n\r\nThis is a remark!\r\n\r\nThis is about measurements?",
                            "defectQty":1,
                            "descriptionMtsn":9,
                            "attachmentGrp":0,
                            "dispPn":null,
                            "dispPnSn":null,
                            "referenceDesignator":"updateRef",
                            "defectLocation": "Hell",
                            "modLinkFrom": "IP",
                            "modLinkSN": 1,
                            "serials":["A1","A2"]
                        }
                        */
                    ],
                    "serialCreate":[
                        /*
                        {
                            "ncsn":1,
                            "ncLetter":"A",
                            "businessUnit":"T91",
                            "ncTransactSN":1,
                            "quantity":1,
                            "serialNumber":"A1"
                        },
                        {
                            "ncsn":1,
                            "ncLetter":"A",
                            "businessUnit":"T91",
                            "ncTransactSN":2,
                            "quantity":1,
                            "serialNumber":"A2"
                        }
                        */
                    ]
                    
                };
            this.assignedTo = this.ncData.loginId;                           
            if(!this.fromNCList){
                this.ncData.ncnumber = "PD-NEW";
                this.ncData.ncQtyNc = this.$stateParams.serialNumbers.length;
                this.ncData.ncStatus = "NEW";
                this.assignedTo = this.$state.$current.locals.globals.user.getLoginId();                
                if(this.fromIP){
                    
                }
                else if(this.fromNCSerial){
                    for(var num in $stateParams.serialNumbers){
                        this.ncData.serialMaster.push({                            
                            "businessUnit":this.businessUnit,
                            "transactSn":this.ncData.serialMaster.length,
                            "serialNumber":num,
                            "dateCode":null,
                            "heatCode":null,
                            "lotCode":null,
                            "traceCode":null,
                            "quantity":1,
                            "modLinkTransactSn":null,
                            "modLinkFrom":null
                        });
                    }
                }
            }
            else{
                this.ncRequestDTO = {
                    "businessUnit" : this.businessUnit,
                    "loginId" : this.$state.$current.locals.globals.user.getLoginId(),
                    "ncnumber" : this.ncData.ncnumber
                }
                this.getNCData();
            }
        }
        else{
            for(var obj in $stateParams.ncCreateObj){
                this[obj] = $stateParams.ncCreateObj[obj];
            }
        }
    }

    clickReassign() {
        $log.info("clickReassign");
        this.$state.go("app.nonconformance.ncreassign", {ncCreateObj: this});
    }

    clickShowHeader() {
        $log.info("clickShowHeader");
        this.$state.go("app.nonconformance.ncheader", {ncCreateObj: this});
    }

    clickSave() {
        $log.info("showclickSaveHeader");
        if(this.ncStatus === "NEW"){
            if(this.fromIP){
                this.createNCDataFromLinked();
            }
            else{
                this.createNCData();
            }
        }
        else{
            this.saveExistingNCData();
        }
        this.unlockNC();
        this.$state.go("app.nonconformance.nclist");
    }

    clickProcess() {
        $log.info("clickProcess");
        this.$state.go("app.nonconformance.ncsecuritygrouploginid", {ncData : this.ncData});
    }

    clickAllocateDeallocate() {
        $log.info("clickAllocateDeallocate");
        this.$state.go("app.nonconformance.ncserialnumbersallocatecreate");
    }

    clickFirst() {
        $log.info("clickFirst");
    }

    clickPrevious() {
        if(this.currentNumber > 0){
            this.currentNumber--;
        }
        this.currentLetter = this.getLetterFromNumber();
        $log.info("clickPrevious");
    }

    clickNext() {
        if(this.currentNumber < 701){
            this.currentNumber++;
        }
        this.currentLetter = this.getLetterFromNumber();
        $log.info("clickNext");
    }

    clickLast() {
        $log.info("clickLast");
    }

    clickAdd() {
        $log.info("clickAdd");
        this.ncData.ncline.push({
                            "ncsn":1,
                            "ncLetter": this.currentLetter,
                            "businessUnit": this.businessUnit,
                            "revision":1,
                            "defectCode":"hi",
                            "loginid": this.assignedTo,
                            "description":this.description,
                            "defectQty":1,
                            "descriptionMtsn":9,
                            "attachmentGrp":0,
                            "dispPn":null,
                            "dispPnSn":null,
                            "referenceDesignator":"updateRef",
                            "defectLocation": "Hell",
                            "modLinkFrom": "IP",
                            "modLinkSN": 1,
                            "serials":["A1","A2"]
                            });
    }

    clickDelete() {
        $log.info("clickDelete");
    }

    clickCancel() {
        $log.info("clickCancel");
    }
    
    getNCData(){
        return this.ncCreateService.getNonConformances(this.ncRequestDTO).then(data => {
                this.ncData = data;
        });
    }
    
    createNCData(){
        return this.ncCreateService.saveNewNonConformance(this.ncRequestDTO).then(data => {
                this.ncData = data;
        });
    }

    createNCDataFromLinked(){
        return this.ncCreateService.saveNewNonConformanceFromLinked(this.ncData).then(data => {
                this.ncData = data;
        });
    }
    
    saveExistingNCData(){
        return this.ncCreateService.saveExistingNonConformance(this.ncData).then(data =>{
            this.ncData = data;
        });
    }
    
    unlockNC(){
        this.ncRequestDTO = {
            "businessUnit" : this.businessUnit,
            "loginId" : this.$state.$current.locals.globals.user.getLoginId(),
            "ncsn" : this.ncData.sn.split("-")[0]
        }
        this.ncCreateService.unlock(this.ncRequestDTO);
    }
    getLetterFromNumber(){
        var firstLetter = "";
        var secondLetter = "";
        if(this.currentNumber / 26 < 1){
            firstLetter = "";
        }
        else{
            firstLetter = String.fromCharCode((this.currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((this.currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }
    getNumberFromLetter(){
        
    }
}
    

export default NcCreateController;
