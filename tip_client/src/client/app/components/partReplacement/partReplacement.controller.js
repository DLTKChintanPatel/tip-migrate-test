'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../components.controller';
const REST = new WeakMap();

class PartReplacementController extends ComponentController {
    constructor (dataService, $state, $stateParams, $q, PartReplacementService, $scope, $element){
        super('partreplacement', dataService, $state, $q, $scope);
        
        REST.set(this, dataService);   
        $log.info('PartReplacementService',PartReplacementService);
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.name = 'partreplacement';
        this.partreplacementservice = PartReplacementService;     
        this.navFromPartReplacement = false;   
        this.$state = $state;           
        this.uniqSnPn = false;                  
        super.activate();
        this.ulSn = "";
        this.ulPn = "";
        this.removedSn = "";
        this.removedPn = "";
        this.replacementSn = "";
        this.replacementPn = "";
        this.llPk = "";
        this.isValidConfig = false;
        $("#tc").addClass("active");
        $("#woList").removeClass("active");
        this.closePartReplacement  = () =>{
            this.ulPn = "";
            this.ulSn = "";
            this.removedPn = "";
            this.removedSn = "";
            this.replacementSn = "";
            this.replacementPn = "";
            this.llPk = "";
            // $element.trigger('CLOSE_PART_REPLACEMENT', {});
        }
        this.objectToUpdate = {};
        this.activate();
        this.bindTabKey();    
     }   

     navToTCDetailConfig (){
         this.navFromPartReplacement = true;
         if(this.ulPn =='' || this.ulSn == ''){
            this.userMessage = "Please enter upper level serial number and part number to view configuration.";
            angular.element('#userMessage').modal('show');
         }else{
             let params = [{
             navFromPartReplacement :this.navFromPartReplacement,
             partNumber: this.ulPn.toUpperCase(),
             serialNumber: this.ulSn.toUpperCase(),
             businessUnit: this.dataService.getUser().getUserData().businessUnit
            }];
            this.ulPn = "";
            this.ulSn = "";
            this.removedPn = "";
            this.removedSn = "";
            this.replacementSn = "";
            this.replacementPn = "";
            this.llPk = "";
            this.$state.go("app.traceableconfiguration.tcdetailconfiguration",{data: params});
         }
     }
    bindTabKey(){
        $(document).delegate('#partReplacement', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                // e.preventDefault();
                // if(this.uniqSnPn){
                //     if(this.ulPn){
                //         this.getPnBySn();
                //     }
                    
                // }
                if(this.ulSn != "" && this.ulPn != "" && this.removedSn != "" && this.removedPn != ""){
                    this.getRecordToChangePart();
                }
            }
        });
    }

    getRecordToChangePart(){
            let businessUnit = this.dataService.getUser().getUserData().businessUnit;
            let request = {
                            ulSerialNumber: this.ulSn.toUpperCase() ,
                            ulPartNumber: this.ulPn.toUpperCase(),
                            llSerailNumber: this.removedSn.toUpperCase(),
                            llPartNumber: this.removedPn.toUpperCase(),
                            businessUnit: businessUnit
                        };
            this.dataService.getRecordToChangePart(request).then(result => { 
            let data = result.data;
            console.log('getRecordToChangePart ', data);
            if(data.messageType == 'INFO'){
                if(data.message == '1'){
                    this.llPk = data.lowerLevelPK;
                    this.isValidConfig = true;
                }else if(data.message == '2'){
                    this.isValidConfig = false;
                    this.userMessage = "Duplicate records found. Please Enter peoper data.";
                    angular.element('#userMessage').modal('show');
                }else if(data.message == '0'){
                    this.isValidConfig = false;
                    this.userMessage = "No records found!";
                    angular.element('#userMessage').modal('show');
                }
            }
        });
    }

    updateRecordToChangePart(operation){
            let businessUnit = this.dataService.getUser().getUserData().businessUnit;
            let request = { 
                            ulSerialNumber: this.ulSn.toUpperCase() ,
                            ulPartNumber: this.ulPn.toUpperCase(),
                            llSerailNumber: this.removedSn.toUpperCase(),
                            llPartNumber: this.removedPn.toUpperCase(),
                            llPk: this.llPk,
                            newLLSerialNumber: this.replacementSn.toUpperCase(),
                            newLLPartNumber: this.replacementPn.toUpperCase(),
                            businessUnit: businessUnit 
                        };
            if(this.ulSn == '' || this.ulPn == '' || this.removedSn == '' || this.removedPn == '' || this.llPk == '' || this.replacementSn == '' || this.replacementPn == ''){
                if(operation == 'view'){
                    if(this.replacementSn != '' || this.replacementPn != ''){
                        if(this.removedPn.toUpperCase() != this.replacementPn.toUpperCase()){
                            this.showMessage("Removed unit and replacement unit's part number does not match.");
                        }else{
                            this.showMessage("Invalid data. Please fill all fields");
                        }
                    }else{ 
                        this.navToTCDetailConfig();
                    }
                }else{
                    if(this.removedPn.toUpperCase() != this.replacementPn.toUpperCase()){
                        this.showMessage("Removed unit and replacement unit's part number does not match.");
                    }else{
                        this.showMessage("Invalid data. Please fill all fields");
                    }
                }
            }else{
                if(this.removedPn.toUpperCase() != this.replacementPn.toUpperCase()){
                    this.showMessage("Removed unit and replacement unit's part number does not match.");
                }else{
                    this.dataService.updateRecordToChangePart(request).then(result => { 
                        let data = result.data;
                        console.log('updateRecordToChangePart ', data);
                        if(operation == 'view'){
                            this.navToTCDetailConfig();
                        }else{
                            this.closePartReplacement();
                        }
                    });
                }
            }    
    }

    getllPnByllSn(){
        let businessUnit = this.dataService.getUser().getUserData().businessUnit;
            let request = {
                            serialNumber: this.removedSn.toUpperCase() ,
                            businessUnit: businessUnit    
                        };
            // this.partreplacementservice.getSnParameter(request).then(data => {
                this.dataService.getllPnByllSn(request).then(result => { 
                let data = result.data;
                console.log('getllPnByllSn ', data);
                if(data.partNumber){
                    this.removedPn = data.partNumber;
                    if(this.ulSn != "" && this.ulPn != "" && this.removedSn != "" && this.removedPn != ""){
                        this.getRecordToChangePart();
                    }
                }else{
                    this.userMessage = "Invalid serial number.";
                    angular.element('#userMessage').modal('show');
                }
        });
    }

     getPnBySn(){
        let businessUnit = this.dataService.getUser().getUserData().businessUnit;
            let request = {
                            serialNumber: this.ulSn.toUpperCase() ,
                            businessUnit: businessUnit    
                        };
            // this.partreplacementservice.getSnParameter(request).then(data => {
                this.dataService.getPnBySn(request).then(result => { 
                let data = result.data;
                console.log('getPnBySn ', data);
                if(data.partNumber){
                    this.ulPn = data.partNumber;
                    if(this.ulSn != "" && this.ulPn != "" && this.removedSn != "" && this.removedPn != ""){
                        this.getRecordToChangePart();
                    }
                }else{
                    this.userMessage = "Invalid serial number.";
                    angular.element('#userMessage').modal('show');
                }
        });
    }

    activate() {
            let businessUnit = this.dataService.getUser().getUserData().businessUnit;
            let request = {
                            businessUnit: businessUnit    
                        };
            // this.partreplacementservice.getSnParameter(request).then(data => {
                this.dataService.getSnParameter(request).then(result => { 
                let data = result.data;
                console.log('snParameter ', data);
                if (data.uniqSnParameter) {
                    if(data.uniqSnParameter == 'P'){
                        this.uniqSnPn = false;
                    }else if(data.uniqSnParameter == 'S'){
                        this.uniqSnPn = true;
                    }
                }
            });

            $("#ulSn").focus(); 
        };

        showMessage(message){
            this.userMessage = message;
            angular.element('#userMessage').modal('show');
        }

        clickHideMessage(){
            angular.element('#userMessage').modal('hide');
            this.userMessage = "";
        }
    }

export default PartReplacementController;
