'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
//import GridController from '../../grid/grid.controller';
//import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
import controller from '../../../app.controller';

class AssetCheckInController extends AssetManagementController {
    constructor(assetCheckInService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('assetCheckIn', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);
        
        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("AssetCheckInController!");
        this.assetCheckInService = assetCheckInService;

        
        this.locationCodes = [];
        this.elementId = 1;
        this.maxElementId = 6;
        // this.initVars();

        this.loginId = '';
        this.businessUnit = '';

        this.locationCode = ''

        this.priority = '';
        this.priorities = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

        this.toolCriticality = '';
        this.toolCriticalities = [];

        this.toolStatus = "IE";
        this.toolStatuses = [];

        this.stockRoomLocations = [];
        this.stockRoomLocation = '';
        this.stockRoomLocationTempSelected = '';

        this.defaultToolCriticalities = {};
        this.defaultToolCriticality = '';

        this.assetName = '';
        this.assetResponse = {};
        this.userMessage = '';
        this.isAssetValidated = false;
        this.isLoginIdValid = true;
        this.gtType;
        $('#loginIdFieldCheckIn').focus();

        $('#loginIdFieldCheckIn').on('keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault();
                // alert("tabed");
                this.getBusinessUnitForCheckIn();
            }
        });
        

        // $('#txtToolNumberCheckIn').on('keydown', (e) => {
        //     var keyCode = e.keyCode || e.which;
        //     if (keyCode == 9 || keyCode == 13) {
        //         e.preventDefault();
        //         // alert("tabed");
        //         // this.getAsset(this.assetName);
        //     }
        // });

        $("#toolListCheckIn").delegate("input", "change", function(e){
            let elementIdNumber = parseInt(e.target.id.substring(4));
            e.preventDefault();
            this.addInputElement(elementIdNumber);
        });
        // this.activate();
    };

    initVars(){
        this.businessUnit = '';
         this.priority = '';
        this.priorities = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

        this.toolCriticality = '';
        this.toolCriticalities = [];

        this.toolStatus = "IE";
        this.toolStatuses = [];

        this.stockRoomLocations = [];
        this.stockRoomLocation = '';
        this.stockRoomLocationTempSelected = '';

        this.defaultToolCriticalities = {};
        this.defaultToolCriticality = '';

        this.assetName = '';
        this.assetResponse = {};

        this.userMessage = '';
        this.isAssetValidated = false;
        this.isLoginIdValid = true;
    }

    addInputElement(elementIdNumber){
            console.log('elementIdNumber',elementIdNumber);
            $("#submitButton").prop("disabled",false);
            if(elementIdNumber >= 1){              
               let temp = elementIdNumber + 3;
                if($("#tool"+temp).length == 0){
                    this.maxElementId = temp;
                    $("#toolListCheckIn").append('<input placeholder="Tool '+temp+' details" id="tool'+temp+'" class="big-cancel form-control placeholder-center">')
                }
            }
    }

    loginIdChanged(){
        this.initVars();
    }


    getBusinessUnitForCheckIn(){
        let queryParams = {
            loginId: this.loginId
        }
        var self = this;
        this.assetCheckInService.getBusinessUnitForCheckIn(queryParams).then(data =>{
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                    
                    this.loginId = data.loginId;
                    this.businessUnit = data.businessUnit;
                    let queryParams ={
                        businessUnit: this.businessUnit
                    }

                this.assetCheckInService.getGtStatuses(queryParams).then(data => {
                if (data.statuses && data.statuses.length) {
                    let codes = [];
                    for (let i = 0; i < data.statuses.length; i++) {
                        codes.push(data.statuses[i]);
                    }
                    this.toolStatuses = codes;
                    this.toolStatus = "IE";
                    }
                });

                this.getCriticalities();



                };
            };
        });
    }

    validateAsset() {
        if (this.assetName == this.assetResponse.toolNum) {
            return;
        }
        
        this.getAsset(this.assetName); 
    };

    containsAsset(anAssetName) {
        return (this.assets.filter(
                    function(e) { return e.toolNum == anAssetName; })
                .length > 0);
    };

    onAssetChange() {
        if (this.assetName.length == 0) {
            // this.initVars();
            // this.getCriticalities();
            return;
        }
        
        this.assetName = angular.uppercase(this.assetName);
    };

    onCriticalityChange() {
        let currentToolCriticality = this.toolCriticality;
        // let foundCriticality;
        // foundCriticality = this.toolCriticalities.filter(
        //     function(e) { 
        //         return e.toolCriticalityCode = defaultToolCriticality;
        //     }
        // );
        let defaultPriority = this.defaultToolCriticalities[currentToolCriticality];
        console.log("defaultPriority",defaultPriority);
        if (defaultPriority) {
            this.priority = defaultPriority;
        }
    }

        
    getAsset() {
        if (this.assetName.length == 0) {
            return;
        }
        
        
        let assetRequest = {toolNum: angular.uppercase(this.assetName),
                            businessUnit: this.businessUnit,
                            requestingEmployee: this.loginId,
                            requestingPassword: '',
                            loginId: this.loginId, 
                            transactionType: "CHECK_IN_EMPLOYEE",
                            isFromHandHeld: true  
                        };

        this.assetCheckInService.getAsset(assetRequest).then(data => {
            if (data) {
                if (data.message && data.messageType == 'ERROR') {
                    if (data.message.indexOf("password") !== -1  && this.passwordAttempts < 3) {
                        this.showMessage(data.message);
                        $('#txtToolNumber').focus();
                    } else {
                        this.showMessage(data.message);
                        this.assetResponse = {};
                        this.isAssetValidated = false;
                        this.assetName = '';
                    }
                } else {
                    if (this.isAssetValidated) {
                        return; //already fetched data, don't overwrite changes. Checking for requesting employee password.
                    }
                    console.log("getAsset data",data);
                    this.assetResponse = {
                            toolNum: data.toolNum, 
                            toolNumDesc: data.toolNumDesc, 
                            locationCode: angular.uppercase(this.locationCode),
                            gtStatusCode: data.gtStatusCode,
                            requestingEmployee: angular.lowercase(this.requestingEmployee),
                            loginId: this.loginId,
                            toolCriticalityCode: data.toolCriticalityCode,
                            priority: data.priority,
                            gType: data.gtype,
                            stockRoom: data.stockRoom,
                            stockRoomLocation: data.stockRoomLocation
                    };
                    this.stockRoomLocation = data.stockRoomLocation;
                    this.locationCode = this.assetResponse.locationCode;
                    if(this.toolCriticality == '' && this.priority == ''){
                         this.toolCriticality = this.assetResponse.toolCriticalityCode;
                        console.log("priority: "+this.assetResponse.priority);
                        this.priority = this.assetResponse.priority;
                    }
                    this.getStockRoomLocations();
                };
            }
        });
    };

    getStockRoomLocations() {

        let locationRequest = {
            businessUnit: this.businessUnit,
            gType: this.assetResponse.gType,
            stockRoom: this.assetResponse.stockRoom
        };

        this.assetCheckInService.getStockRoomLocations(locationRequest).then(data => {
            if (data.stockRoomLocations && data.stockRoomLocations.length) {
                let codes = [];
                for (let i = 0; i < data.stockRoomLocations.length; i++) {
                    codes.push(data.stockRoomLocations[i]);
                }
                this.stockRoomLocations = codes;
                this.stockRoomLocation = this.stockRoomLocation? this.stockRoomLocation:this.assetResponse.stockRoomLocation;
            }
        });
    }

    addToolInList(){
        let inputString = this.toolStatus+"|"+this.toolCriticality+"|"+this.priority+"|"+angular.uppercase(this.assetName)+"|"+this.stockRoomLocation+"|"+this.assetResponse.gType;
        if($('#tool'+this.elementId)){
            $('#tool'+this.elementId).val(inputString);
            this.elementId++;
            $('#tool'+this.elementId).focus();
        }
        this.addInputElement(this.elementId);
    }

    nextToolInfo(){
        if(this.maxElementId > this.elementId){
            this.elementId++;
            $('#tool'+this.elementId).focus();
            let toolInfo = $('#tool'+this.elementId).val();
            if(toolInfo){
                this.getToolInfoDiv(toolInfo);
            }
        }
    }

    prevToolInfo(){
        if(this.elementId > 1){
            this.elementId--;
            $('#tool'+this.elementId).focus()
            let toolInfo = $('#tool'+this.elementId).val();
            if(toolInfo){
                this.getToolInfoDiv(toolInfo);
            }
        }
    }

    getToolInfoDiv(toolInfoObj){
        let arrayOfToolInfo = toolInfoObj.split("|");
        if(arrayOfToolInfo.length > 0){
            this.toolStatus = arrayOfToolInfo[0];
            this.toolCriticality = arrayOfToolInfo[1]
            this.priority = this.priorities[arrayOfToolInfo[2]];
            this.assetName = arrayOfToolInfo[3]
            this.stockRoomLocation = arrayOfToolInfo[4];
            this.gtType = arrayOfToolInfo[5];
        }
    }

    addAsset(anAsset) {
        let lengthOfAssets = this.assets.push(anAsset);

        this.gridIndex = lengthOfAssets - 1;
    };
    
    removeAsset(anAssetName) {
        this.assets = this.assets.filter(function(ary){return ary.toolNum !== anAssetName});
    };
    
    submitToolInfo() {
            let saveReq = {saveRequests: []};
            let numberOfTools = $("#toolListCheckIn input").length;
            console.log('numberOfTools',numberOfTools);
            for(let i=1;i<=numberOfTools;i++){
                if($("#tool"+i).val().trim() != "" && $("#tool"+i).val() != undefined){
                    let eachToolInfoTemp = $("#tool"+i).val().split("|");
                    let saveAsset = {};

                    saveAsset.locationCode = this.locationCode;
                    saveAsset.toolNum = angular.uppercase(eachToolInfoTemp[3]);
                    saveAsset.requestingEmployee = this.loginId;
                    saveAsset.gtStatusCode = eachToolInfoTemp[0];
                    saveAsset.toolCriticality = eachToolInfoTemp[1];
                    saveAsset.priority = eachToolInfoTemp[2];
                    saveAsset.stockRoomLocation = eachToolInfoTemp[4];
                    saveAsset.businessUnit = this.businessUnit;
                    saveAsset.loginId = this.loginId;
                    saveAsset.checkInComment = null;

                    saveReq.saveRequests.push(saveAsset);
                }
            }
            console.log("saveReq.saveRequests",saveReq.saveRequests);
            if(saveReq.saveRequests.length == 0){
                this.userMessage = "No tool is scanned. Please scan atleast one tool."
                angular.element('#userMessage').modal('show'); 
            }
            else{
                this.assetCheckInService.handHeldAssetCheckIn(saveReq).then(data => {
                if (data) {
                        if ((data.message) && data.message !== "") {
                            this.showMessage(data.message);
                        } else {
                            this.$state.go("app.assetmanagement.assethome");
                        };
                    };
                });

            }

    };

    activate() {
        $('#changeBU').attr('disabled',false);
        this.vari = this.dataService.returnLanguage();
        this.$scope.$parent.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });

        // let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        // let statusRequest = {businessUnit: businessUnit};

        // this.assetCheckInService.getGtStatuses(statusRequest).then(data => {
        //     if (data.statuses && data.statuses.length) {
        //         let codes = [];
        //         for (let i = 0; i < data.statuses.length; i++) {
        //             codes.push(data.statuses[i]);
        //         }
        //         this.toolStatuses = codes;
        //         this.toolStatus = "";
        //     }
        // });

        // this.getCriticalities();

        $("#txtToolNumber").focus();
    };

    getCriticalities() {
        
        let criticalityRequest = {businessUnit: this.businessUnit};

        this.assetCheckInService.getGtToolCriticalities(criticalityRequest).then(data => {
            if (data.toolCriticalities && data.toolCriticalities.length) {
                let codes = [];
                console.log('criticalityResp: ', data);
                for (let i = 0; i < data.toolCriticalities.length; i++) {
                    codes.push(data.toolCriticalities[i]);
                    this.defaultToolCriticalities[data.toolCriticalities[i].toolCriticalityCode] =  data.toolCriticalities[i].priority;
                    if(data.toolCriticalities[i].isDefault == 'T'){
                        this.toolCriticality = data.toolCriticalities[i].toolCriticalityCode;
                        this.priority = data.toolCriticalities[i].priority;
                    }
                }
                this.toolCriticalities = codes;
                // this.toolCriticality = "";
            }
        });
    }


    showMessage(aMessage) {
        this.userMessage = '';
        if (aMessage !== "") {
            this.userMessage = aMessage;
            angular.element('#userMessage').modal('show');                            
        }
    };

    clickHideMessage() {
        angular.element('#userMessage').modal('hide');
        $('#loginIdFieldCheckIn').focus();
    };
    
    cancelCheckIn(){
        if(this.loginId && this.businessUnit){
            let request = {
                loginId: this.loginId,
                businessUnit: this.businessUnit
             };
            this.assetCheckInService.handHeldLogOut(request).then(data => {
                
            });
        }
        this.$state.go("app.assetmanagement.assethome");
        
    }

}

export default AssetCheckInController;
