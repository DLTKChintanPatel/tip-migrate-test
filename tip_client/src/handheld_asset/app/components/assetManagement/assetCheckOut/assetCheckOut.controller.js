'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
//import GridController from '../../grid/grid.controller';
//import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
import controller from '../../../app.controller';

class AssetCheckOutController extends AssetManagementController {
    constructor(assetCheckOutService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('assetCheckOut', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);
        
        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("AssetCheckOutController!");
        this.assetCheckOutService = assetCheckOutService;
        this.userMessage = '';
        this.activate();
        this.locationCode='';
        this.loginId='';
        
        this.isSubmitDisable = true;  
        var self = this; 
        $("#submitButton").prop("disabled",true);
        $("#toolListCheckOut").delegate("input", "change", function(e){
            let elementIdNumber = parseInt(e.target.id.substring(4));
            console.log('elementIdNumber',elementIdNumber);
            $("#submitButton").prop("disabled",false);
            if(elementIdNumber >= 7){
               e.preventDefault();
               let temp = elementIdNumber + 3;
                if($("#tool"+temp).length == 0){
                    $("#toolListCheckOut").append('<input placeholder="Scan Tool '+temp+'" id="tool'+temp+'" class="big-cancel form-control placeholder-center uppercase">')
                }
            }
        });
        
    };
    
    submitToolInfo(){
            this.toolNumbers = [];
            let numberOfTools = $("#toolListCheckOut input").length;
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
                let checkOutToolObject = {
                    loginId : this.loginId,
                    locationCode: angular.uppercase(this.locationCode),
                    toolNumbers: this.toolNumbers
                }
                this.assetCheckOutService.handHeldCheckOutTools(checkOutToolObject).then(data => {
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
    
    

    containsLocationCode(aLocationCode) {
        return (this.locationCodes.filter(
                function(e) { return e.locateCode == aLocationCode; })
            .length > 0);
    };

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
        return (this.assets.filter(
                    function(e) { return e.toolNum == anAssetName; })
                .length > 0);
    };

    onLocationChange() {
        if (this.locationCode === "") {
            this.assetName = "";
        }
    };

        onEmployeeChange() {
        this.requestingPassword = "";
        this.passwordAttempts = 0;
    };

    onGridContentReady(){
        $log.info("onGridContentReady");
        if (this.jumpToPage) {
            let dataGrid = getGridInstance(this.gridContainer);
            this.jumpToPage = false;
            let totalCount = dataGrid.totalCount() + 1;
            let pageSize = dataGrid.pageSize();
            let pageCount = Math.floor(totalCount / pageSize);
            if (pageCount && totalCount % pageSize) {
                dataGrid.pageIndex(pageCount);
            }
        }

        gridSelectRowsByIndexes(this.gridContainer, [this.gridIndex]);
        this.gridIndex = 0;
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
                            transactionType: "CHECK_OUT_EMPLOYEE"    
                        };

        this.assetCheckOutService.getAsset(assetRequest).then(data => {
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
    
    clickMinus() {
        let rowData = gridGetSelectedRowsData(this.gridContainer);

        let rowAssetName = rowData.toolNum; 

        this.removeAsset(rowAssetName); 
    };
    
    addAsset(anAsset) {
        let lengthOfAssets = this.assets.push(anAsset);

        this.gridIndex = lengthOfAssets - 1;
    };
    
    removeAsset(anAssetName) {
        this.assets = this.assets.filter(function(ary){return ary.toolNum !== anAssetName});
    };
    
    saveAssets() {
        // let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let saveReq = {saveRequests: []};

        for (let asset of this.assets) {
            let saveAsset = {};
            saveAsset.locationCode = asset.locationCode;
            saveAsset.toolNum = asset.toolNum;
            saveAsset.requestingEmployee = asset.requestingEmployee;
            saveAsset.gtStatusCode = 'OE';  //njp: As per jmw comment
            saveAsset.toolCriticality = "";
            saveAsset.priority = null;
            saveAsset.stockRoomLocation = "";
            saveAsset.businessUnit = businessUnit;
            saveAsset.loginId = this.loginId;

            saveReq.saveRequests.push(saveAsset);
        };

        this.assetCheckOutService.checkOut(saveReq).then(data => {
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
        $('#changeBU').attr('disabled',false);
        this.vari = this.dataService.returnLanguage();
        this.$scope.$parent.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });

        $("#loginIdCheckOut").focus(); 
    };

    RenderGrid(){
        let result = new GridController().getGridDefaultConfig();
        result['bindingOptions'] = {
                dataSource: 'vm.results' 
        }

        result['columns'] = this.assetCheckOutService.getAssetCheckOutColumns();
        result['selection'] = {mode: 'single'}               
        result['paging'] = {pageSize: 9}
        result['searchPanel'] = {visible: true, placeholder: 'Type to search...', width: 200}
        result['columnChooser'] = {enabled: true}
        result['height'] = 322
        result['wordWrapEnabled'] = false
        result['showRowLines'] = true
        result['showColumnLines'] = true
        result['showBorders'] = true

        result['onInitialized'] = (e) => {
            $log.info('Setting assetCheckOut gridInstance to ', e.component);
            this.gridInstance = e.component;
        }
        result['headerFilter'] = {
                visible: false
        }
        result['onContentReady'] = () => {
            this.onGridContentReady()
        }

        return result;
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
        $('#loginIdCheckOut').focus();     
    };

    cancelCheckOut(){
        this.$state.go("app.assetmanagement.assethome");
    }

}

export default AssetCheckOutController;
