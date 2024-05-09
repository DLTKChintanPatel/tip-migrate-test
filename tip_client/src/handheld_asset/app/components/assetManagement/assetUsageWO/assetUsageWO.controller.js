'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
// import GridController from '../../grid/grid.controller';
// import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
import controller from '../../../app.controller';

class AssetUsageWOController extends AssetManagementController {
    constructor(assetUsageWOService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('assetUsageWO', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);
        
        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("AssetUsageWOController!");
        this.assetUsageWOService = assetUsageWOService;

        this.locationCode;
        this.businessUnit='';
        this.activate();
        this.loginId = '';
        this.workOrder = '';
        this.stepOrder = '';
        this.stepOrderSub = '';
        this.operationCode = '';
        this.userMessage = '';
        this.toolNumbers = [];
        this.errorCause ='';

        $('#stepOrderFieldWO').on('keydown', (e) => {
        var keyCode = e.keyCode || e.which;
        if (keyCode == 9 || keyCode == 13) {
            e.preventDefault();
            // alert("tabed");
            // this.getHandHeldToolUsageOperation();
            if(this.stepOrder != '' ? !isNaN(this.stepOrder) : false){
                let operationRequest = {
                    loginId: this.loginId,
                    workOrder: angular.uppercase(this.workOrder),
                    stepOrder: this.stepOrder
                };

                this.assetUsageWOService.getHandHeldToolUsageOperations(operationRequest).then(data => {
                    if (data) {
                        if ((data.message) && data.message !== "") {
                            this.showMessage(data.message);
                            this.initVars();
                        } else {
                            this.operationCode = data.operationCode;
                            this.loginId = data.loginId;
                            this.businessUnit = data.businessUnit;
                            this.stepOrderSub = data.stepOrderSub;
                        };
                    }
                });
            }
            else{
                this.showMessage("Step Order has to be Number");
                this.stepOrder = '';
                this.errorCause = 'dataTypeOfStepOrder';
            }
          }
        });

         $("#toolListWO").delegate("input", "change", function(e){
            let elementIdNumber = parseInt(e.target.id.substring(4));
            console.log('elementIdNumber',elementIdNumber);
            $("#submitButton").prop("disabled",false);
            if(elementIdNumber >= 4){
               e.preventDefault();
               let temp = elementIdNumber + 3;
                if($("#tool"+temp).length == 0){
                    $("#toolListWO").append('<input placeholder="Scan Tool '+temp+'" id="tool'+temp+'" class="big-cancel form-control placeholder-center uppercase">')
                }
            }
        });


        this.getHandHeldToolUsageOperation = () => {
        
        
    };
    };

    initVars(){
        this.stepOrder = '';
        this.stepOrderSub = '';
        this.operationCode = '';
        this.toolNumbers = [];
    }

    validateWorkOrder() {
        if (this.workOrder === "") {
            return;
        };
    };

   loginIdChanged(){
       this.businessUnit ='';
       this.workOrder = '';
       this.initVars();
   }

    onWorkOrderChange() {
        if (this.workOrder === "") {
            
        }
        this.initVars();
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
                            loginId: this.loginId, 
                            transactionType: "NONE"    
                        };

        this.assetUsageWOService.getAsset(assetRequest).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                let assetResponse = {toolNum: data.toolNum, 
                                    toolNumDesc: data.toolNumDesc, 
                                    workOrder: angular.uppercase(this.workOrder),
                                    operationCode: angular.uppercase(this.operationData.operationCode),
                                    stepOrder: angular.uppercase(this.operationData.stepOrder),
                                    stepOrderSub: angular.uppercase(this.operationData.stepOrderSub),
                                    gtStatusCode: data.gtStatusCode,
                                    loginId: this.loginId
                                };
                    this.addAsset(assetResponse);
                };
            }
        });

        this.assetName = "";
        $("#txtToolNumber").focus();
    };
    
    
    
submitToolInfo() {
            this.toolNumbers = [];
            let numberOfTools = $("#toolListWO input").length;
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
                let assetUsageWOObject = {
                    workOrder: angular.uppercase(this.workOrder),
                    operation: this.operationCode,
                    stepOrder: this.stepOrder,
                    stepOrderSub: this.stepOrderSub,
                    businessUnit: this.businessUnit,
                    whoModified: this.loginId,
                    loginId: this.loginId,
                    requestingEmployee: this.loginId,
                    toolNumbers: this.toolNumbers
                }
                this.assetUsageWOService.updateAssetsUsageWO(assetUsageWOObject).then(data => {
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
        };



    activate() {
        $('#changeBU').attr('disabled',false);
        this.vari = this.dataService.returnLanguage();
        this.$scope.$parent.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });

        $("#loginIdFieldIP").focus(); 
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
        if(this.errorCause === "dataTypeOfStepOrder"){
            $("#stepOrderFieldWO").focus();
        }else{
            $("#loginIdFieldWO").focus();
        }
        this.errorCause ='';
    };

    cancelToolUsageWO(){
       if(this.loginId && this.businessUnit){
            let request = {
                loginId: this.loginId,
                businessUnit: this.businessUnit
             };
            this.assetUsageWOService.handHeldLogOut(request).then(data => {
                
            });
        }
        this.$state.go("app.assetmanagement.assethome");
    }

}

export default AssetUsageWOController;
