'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
import GridController from '../../grid/grid.controller';
//import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
import controller from '../../../app.controller';

class UpdateLocationController extends AssetManagementController {
    constructor(updateLocationService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('updateLocation', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);
        
        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("UpdateLocationController!");
        this.updateLocationService = updateLocationService;
        this.userMessage = '';
        this.locationCode='';
        this.loginId='';
        this.toolNumbers = [];
        this.isSubmitDisable = false;  
        var self = this; 
        $("#submitButton").prop("disabled",true);
        $("#toolListUpdateLocation").delegate("input", "change", function(e){
            let elementIdNumber = parseInt(e.target.id.substring(4));
            console.log('elementIdNumber',elementIdNumber);
            $("#submitButton").prop("disabled",false);
            if(elementIdNumber >= 7){
               e.preventDefault();
               let temp = elementIdNumber + 3;
                if($("#tool"+temp).length == 0){
                    $("#toolListUpdateLocation").append('<input placeholder="Scan Tool '+temp+'" id="tool'+temp+'" class="big-cancel form-control placeholder-center">')
                }
            }
        });


        this.activate();
    };

    submitToolInfo(){
            this.toolNumbers = [];
            let numberOfTools = $("#toolListUpdateLocation input").length;
            console.log('numberOfTools',numberOfTools);
            for(let i=1;i<=numberOfTools;i++){
                if($("#tool"+i).val().trim() != "" && $("#tool"+i).val() != undefined){
                    this.toolNumbers.push(angular.uppercase($("#tool"+i).val()));
                }
            }
            console.log("this.toolNumbers",this.toolNumbers);
            if(this.toolNumbers.length == 0){
                this.userMessage = "No tool is scanned. Please scan atleast one tool."
                angular.element('#userMessage').modal('show'); 
            }
            else{
                let updateLocatinObject = {
                    loginId : this.loginId,
                    locationCode: angular.uppercase(this.locationCode),
                    toolNumbers: this.toolNumbers
                }
                this.updateLocationService.handHeldUpdateLocations(updateLocatinObject).then(data => {
                if (data) {
                        if ((data.message) && data.message !== "") {
                            //Show the error message if either non-tool related error or just one tool failed.
                            //No message if error occurred processing more than 1 tool.
                            if (!data.assetsFailedList || data.assetsFailedList.length <= 1) {
                                this.showMessage(data.message);
                            }
                            if (data.assetsFailedList && data.assetsFailedList.length > 0) {
                                for(let i=1;i<=numberOfTools;i++){
                                    $("#tool"+i).val("");
                                }    
                                for(let i=1;i<=data.assetsFailedList.length;i++){
                                    $("#tool"+i).val(data.assetsFailedList[i-1]);
                                    $("#tool"+i).addClass("invalid-label");
                                }    
                            }
                        } else {
                            this.$state.go("app.assetmanagement.assethome");
                        };
                    };
                });

            }
    }
    
    validateLocationCode() {
        if (this.locationCode === "") {
            return;
        };
        
        this.locationCode = angular.uppercase(this.locationCode);
        if (!this.containsLocationCode(this.locationCode)) {
            this.locationCode = "";
            this.focusId = "txtLocationCode";
            this.showMessage("Location code not found."); 
        };
    };

    loginIdChanged(){
        if(!this.loginId){
            $("#submitButton").prop("disabled",true);
            this.locationCode = '';
        }
        else{
            if(this.locationCode){
                $("#submitButton").prop("disabled",false);
            }
        }
    }

    locationCodeChanged(){
        if(!this.locationCode){
            $("#submitButton").prop("disabled",true);
        }
         else{
            $("#submitButton").prop("disabled",false);
        }
    }

    containsAsset(anAssetName) {
       
    };


    

    onLocationChange() {
        if (this.locationCode === "") {
            this.assetName = "";
        }
    };


    clickSave() {
        this.saveAssets();
    };
    
    clickPlus() {
        this.assetName = angular.uppercase(this.assetName);
        
        if (this.containsAsset(this.assetName)) {
            this.assetName = "";
            this.focusId = "txtToolNumber";
            this.showMessage("Asset already added to grid.");
            return;
        };
        
        // let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let assetRequest = {toolNum: this.assetName,
                            businessUnit: businessUnit,
                            requestingEmployee: this.requestingEmployee, 
                            requestingPassword: this.requestingPassword,
                            loginId: this.loginId,
                            transactionType: "NONE"    
                        };

        this.updateLocationService.getAsset(assetRequest).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    if (data.message.indexOf("password") !== -1 && this.passwordAttempts < 3) {
                        this.getEmployeePassword(data.message);
                    } else {
                        this.showMessage(data.message);
                    }
                } else {
                let assetResponse = {toolNum: data.toolNum, 
                                    toolNumDesc: data.toolNumDesc, 
                                    calDueDate: data.calDueDate,
                                    locationCode: angular.uppercase(this.locationCode),
                                    gtStatusCode: data.gtStatusCode,
                                    requestingEmployee: angular.lowercase(this.requestingEmployee),
                                    loginId: this.loginId
                                };
                    this.addAsset(assetResponse);
                    this.assetName = "";
                    this.passwordAttempts = 0;
                    $("#txtToolNumber").focus();
                };
            }
        });
    };
    
    
    
    addAsset(anAsset) {
        let lengthOfAssets = this.assets.push(anAsset);
        this.gridIndex = lengthOfAssets - 1;
        $('#changeBU').attr('disabled',true);
    };
    
    removeAsset(anAssetName) {
        this.assets = this.assets.filter(function(ary){return ary.toolNum !== anAssetName});
        if(this.assets.length <= 0 ){
            $('#changeBU').attr('disabled',false);
        }else{
            $('#changeBU').attr('disabled',true);
        }
    };
    
    saveAssets() {
        // let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let saveReq = {saveRequests: []};

        for (let asset of this.assets) {
            let saveAsset = {};
            saveAsset.locationCode = asset.locationCode;
            saveAsset.toolNum = asset.toolNum;
            saveAsset.requestingEmployee = asset.requestingEmployee;
            saveAsset.gtStatusCode = asset.gtStatusCode;
            saveAsset.toolCriticality = "";
            saveAsset.priority = null;
            saveAsset.stockRoomLocation = "";
            saveAsset.businessUnit = businessUnit;
            saveAsset.loginId = this.loginId;

            saveReq.saveRequests.push(saveAsset);
        };

        this.updateLocationService.handHeldUpdateLocations(saveReq).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                    this.initVars();
                    this.$state.go("app.assetmanagement.assethome");
                };
            };
        });
    };

    activate() {
        this.vari = this.dataService.returnLanguage();
        this.$scope.$parent.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });

        //let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();


        $("#loginIdUpdateLocation").focus(); 
    };

    

    showMessage(aMessage) {
        this.userMessage = '';
        if (aMessage !== "") {
            this.userMessage = aMessage;
            angular.element('#userMessage').modal('show');                            
        }
    };

    clickHideMessage() {
        angular.element('#userMessage').modal('hide');
        $('#loginIdUpdateLocation').focus();  
    };

    cancelUpdate(){
        this.$state.go("app.assetmanagement.assethome");
    }

}

export default UpdateLocationController;
