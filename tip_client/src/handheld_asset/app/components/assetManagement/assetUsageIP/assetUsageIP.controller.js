'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
//import GridController from '../../grid/grid.controller';
//import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
import controller from '../../../app.controller';

class AssetUsageIPController extends AssetManagementController {
    constructor(assetUsageIPService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('assetUsageIP', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);
        
        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("AssetUsageIPController!");
        this.assetUsageIPService = assetUsageIPService;

        this.businessUnit ='';
        this.loginId = '';
        this.workOrder = '';
        this.stepOrder = '';
        this.operationCode = '';
        this.stepOrderSub = '';
        this.toolNumbers =[];

        this.criteriaMap = {};
        this.selectedCriteria = [];
        this.criteria = []; 

        this.ipsn = '';
        this.ipsns = [];

        this.userMessage = '';

        this.activate();

        $('#stepOrderFieldIP').on('keydown', (e) => {
        var keyCode = e.keyCode || e.which;
        
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault();
                // alert("tabed");
                if(this.stepOrder != '' ? !isNaN(this.stepOrder) : false){
                    this.getHandHeldToolUsageOperationAndIpSn();
                }
                else{
                    this.showMessage("Step Order has to be Number");
                    this.stepOrder = '';
                    this.errorCause == "dataTypeOfStepOrder";
                }
            }
        });

        $("#toolListIP").delegate("input", "change", function(e){
            let elementIdNumber = parseInt(e.target.id.substring(4));
            console.log('elementIdNumber',elementIdNumber);
            $("#submitButton").prop("disabled",false);
            if(elementIdNumber >= 1){
               e.preventDefault();
               let temp = elementIdNumber + 3;
                if($("#tool"+temp).length == 0){
                    $("#toolListIP").append('<input placeholder="Scan Tool '+temp+'" id="tool'+temp+'" class="big-cancel form-control placeholder-center uppercase">')
                }
            }
        });
    };
    
    initVars(){
        this.stepOrder = '';
        this.operationCode = '';
        this.stepOrderSub = '';
        this.toolNumbers =[];

        this.criteriaMap = {};
        this.selectedCriteria = [];
        this.criteria = []; 

        this.ipsn = '';
        this.ipsns = [];

    }

    loginIdChanged(){
        this.businessUnit ='';
        this.workOrder ='';
        this.initVars();
    }

    getHandHeldToolUsageOperationAndIpSn() {
        
        let operationRequest = {
                loginId: this.loginId,
                workOrder: angular.uppercase(this.workOrder),
                stepOrder: this.stepOrder
            };

        this.assetUsageIPService.getHandHeldToolUsageOperationAndIpSn(operationRequest).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                    this.initVars();
                    $("#loginIdFieldIP").focus();
                } else {
                    this.operationCode = data.operationCode;
                    this.stepOrderSub =  data.stepOrderSub;
                    this.businessUnit = data.businessUnit;
                    this.loginId = data.loginId;
                    this.ipsns = data.usageIpSNs;
                    this.criteriaMap = data.criteria;
                };
            }
        });
    };



    validateWorkOrder() {
        if (this.workOrder === "") {
            return;
        };
    };

    containsAsset(anAssetName) {
        return (this.assets.filter(
                    function(e) { return e.toolNum == anAssetName; })
                .length > 0);
    };

    onWorkOrderChange() {
        if (this.workOrder === "") {
            
        }
        this.initVars();
    };

    onSequenceChange() {
        if (this.criteriaMap[this.ipsn]) {
            this.criteria = this.criteriaMap[this.ipsn].ipCriteria;
        } else {
            this.criteria = [];
        }
    }

    clickSave() {
        this.saveAssets();
    };
    

    
    removeAsset(anAssetName) {
        this.assets = this.assets.filter(function(ary){return ary.toolNum !== anAssetName});
    };
    
    submitToolInfo() {
            this.toolNumbers = [];
            let numberOfTools = $("#toolListIP input").length;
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
                let critCodeTemp = [];
                let critTypeTemp = [];
                let critSnTemp = [];
                for (let criterion of this.selectedCriteria) {
                    let crit = this.criteria.filter(function(e) {return e.critCode == criterion});
                    critCodeTemp.push(crit[0].critCode);
                    critTypeTemp.push(crit[0].critType);
                    critSnTemp.push(crit[0].critSn);
                }
                let assetUpdateIPObject = {
                    toolNumbers: this.toolNumbers,
                    loginId: this.loginId,
                    businessUnit: this.businessUnit,
                    moduleSn: this.ipsn,
                    workOrder: angular.uppercase(this.workOrder),
                    critCodeList: critCodeTemp,
                    critTypeList: critTypeTemp,
                    critSnList: critSnTemp,
                    operation: angular.uppercase(this.operationCode),
                    whoModified: this.loginId,
                    stepOrder: angular.uppercase(this.stepOrder),
                    stepOrderSub: angular.uppercase(this.stepOrderSub)
                }
                this.assetUsageIPService.handHeldUpdateAssetsUsageIP(assetUpdateIPObject).then(data => {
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

   
    clickOperation() {
        this.getWorkOrderOperations();
        
        angular.element("#selectOperation").modal("show");
    }

    operationSubmit() {
        let rowData = gridGetSelectedRowsData(this.gridContainerOperation);

        this.operationData.operationCode = rowData.operationCode; 
        this.operationData.stepOrder = rowData.stepOrder;
        this.operationData.stepOrderSub = rowData.stepOrderSub;

        angular.element("#selectOperation").modal("hide");

        this.getSequences();
    }

    getSequences() {
        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let request = {
                workOrder: angular.uppercase(this.workOrder),
                businessUnit: businessUnit, 
                operationCode: this.operationData.operationCode,
                stepOrder: this.operationData.stepOrder,
                subStepOrder: this.operationData.stepOrderSub  
            };

        this.assetUsageIPService.getAssetUsageIpSns(request).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                    this.ipsns = data.usageIpSNs;
                    this.criteriaMap = data.criteria;
                };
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
        if(this.errorCause === "dataTypeOfStepOrder"){
            $("#stepOrderFieldIP").focus();
        }else{
            $("#loginIdFieldIP").focus();
        }
        this.errorCause ='';
    };

    cancelToolUsageIP(){
       if(this.loginId && this.businessUnit){
            let request = {
                loginId: this.loginId,
                businessUnit: this.businessUnit
             };
            this.assetUsageIPService.handHeldLogOut(request).then(data => {
                
            });
        }
        this.$state.go("app.assetmanagement.assethome");
    }

}

export default AssetUsageIPController;
