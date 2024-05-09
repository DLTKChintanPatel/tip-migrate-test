'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
import GridController from '../../grid/grid.controller';
import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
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

        this.locationCodes = [];
        this.initVars();

        this.gridContainer = 'usageWOGridContainer';
        this.gridConfiguration = this.RenderGrid();

        this.gridContainerOperation = 'operationGridContainer';
        this.gridConfigurationOperation = this.RenderGridOperation();

        this.activate();
    };
    
    initVars() {              
        this.userMessage = "";
        this.focusId = "";
        
        this.workOrder = "";
        
        this.operationData = {operationCode: "", stepOrder: "", stepOrderSub: ""};
        this.operationDataList = [];

        this.ipsn = "";
        this.ipsns = [];
        
        this.criteriaMap = {};
        this.selectedCriteria = [];
        this.criteria = [];
        
        this.assets = [];
        this.assetName = "";
        
        this.loginId = this.dataService.getUser().getUserData().loginId;
        this.requestingEmployee = this.loginId;
        this.requestingPassword = "";

        this.gridIndex = 0;

        this.isPlusDisabled = () => {
            return !(this.workOrder !== "" && this.workOrder !== undefined &&
                    this.assetName !== "" && this.assetName !== undefined &&
                    this.operationData.operationCode !== "" && this.operationData.operationCode !== undefined);
        };

        this.isMinusDisabledbled = () => {return this.assets.length == 0;};
        this.isSaveDisabled = () => {return this.isMinusDisabledbled();};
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
            this.initVars();
        }
    };

    onSequenceChange() {
        if (this.criteriaMap[this.ipsn]) {
            this.criteria = this.criteriaMap[this.ipsn].ipCriteria;
        } else {
            this.criteria = [];
        }
    }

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
        
        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let assetRequest = {toolNum: this.assetName,
                            businessUnit: businessUnit,
                            requestingEmployee: this.requestingEmployee,
                            loginId: this.loginId, 
                            transactionType: "NONE"    
                        };

        this.assetUsageIPService.getAsset(assetRequest).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                    for (let criterion of this.selectedCriteria) {
                        let crit = this.criteria.filter(function(e) {return e.critCode == criterion});
                        let assetResponse = {
                                        toolNum: data.toolNum, 
                                        toolNumDesc: data.toolNumDesc, 
                                        workOrder: angular.uppercase(this.workOrder),
                                        ipsn: this.ipsn,
                                        operationCode: angular.uppercase(this.operationData.operationCode),
                                        stepOrder: angular.uppercase(this.operationData.stepOrder),
                                        stepOrderSub: angular.uppercase(this.operationData.stepOrderSub),
                                        critCode: crit[0].critCode,
                                        critType: crit[0].critType,
                                        critSn: crit[0].critSn,
                                        gtStatusCode: data.gtStatusCode,
                                        loginId: this.loginId
                                    };
                        this.addAsset(assetResponse);
                    }
                };
            }
        });

        this.assetName = "";
        $("#txtToolNumber").focus();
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
        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let saveReq = {assetUsages: []};

        for (let asset of this.assets) {
            let saveAsset = {};
            
            saveAsset.toolNum = asset.toolNum;
            saveAsset.module = 'IP';
            saveAsset.loginid = this.loginId;
            saveAsset.businessUnit = businessUnit;
            saveAsset.moduleSn = asset.ipsn;
            saveAsset.workOrder = angular.uppercase(asset.workOrder);
            saveAsset.critCode = asset.critCode;
            saveAsset.critType = asset.critType;
            saveAsset.critSn = asset.critSn;
            saveAsset.operation = asset.operation;
            saveAsset.whoModified = this.loginId;
            saveAsset.stepOrder = asset.stepOrder;
            saveAsset.stepOrderSub = asset.stepOrderSub;

            saveReq.assetUsages.push(saveAsset);
        };

        this.assetUsageIPService.updateAssetsUsageIP(saveReq).then(data => {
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

    getWorkOrderOperations() {
        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let operationRequest = {
                workOrder: angular.uppercase(this.workOrder),
                businessUnit: businessUnit  
            };

        this.assetUsageIPService.getWorkOrderOperations(operationRequest).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                    this.operationDataList = data.workOrderOperations;
                };
            }
        });
    };

    activate() {
        $('#changeBU').attr('disabled',false);
        this.vari = this.dataService.returnLanguage();
        this.$scope.$parent.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });

        $("#txtWorkOrder").focus(); 
    };

    RenderGrid(){
        let result = new GridController().getGridDefaultConfig();
        result['bindingOptions'] = {
                dataSource: 'vm.results' 
        }

        result['columns'] = this.assetUsageIPService.getAssetUsageIPColumns();
        result['selection'] = {mode: 'single'}               
        result['paging'] = {pageSize: 6}
        result['searchPanel'] = {visible: true, placeholder: 'Type to search...', width: 200}
        result['columnChooser'] = {enabled: true}
        result['height'] = 251
        result['wordWrapEnabled'] = false
        result['showRowLines'] = true
        result['showColumnLines'] = true
        result['showBorders'] = true

        result['onInitialized'] = (e) => {
            $log.info('Setting assetUsageIP gridInstanceOperation to ', e.component);
            this.gridInstanceOperation = e.component;
        }
        result['headerFilter'] = {
                visible: false
        }
        result['onContentReady'] = () => {
            this.onGridContentReady()
        }

        return result;
    };

    RenderGridOperation(){
        let result = new GridController().getGridDefaultConfig();
        result['bindingOptions'] = {
                dataSource: 'vm.results' 
        }

        result['columns'] = this.assetUsageIPService.getOperationColumns();
        result['selection'] = {mode: 'single'}               
        result['paging'] = {pageSize: 7}
        //result['searchPanel'] = {visible: true, placeholder: 'Type to search...', width: 200}
        //result['columnChooser'] = {enabled: true}
        result['height'] = 200
        result['wordWrapEnabled'] = false
        result['showRowLines'] = true
        result['showColumnLines'] = true
        result['showBorders'] = true

        result['onInitialized'] = (e) => {
            $log.info('Setting assetUsageIP gridInstance to ', e.component);
            this.gridInstance = e.component;
        }
        result['headerFilter'] = {
                visible: false
        }
        result['onContentReady'] = () => {
            this.onGridContentReady()
        }
        result['onRowClick'] = (info) => {
            $('#submitOperation').removeClass("disabled");
        }

        return result;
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
        if (aMessage !== "") {
            this.userMessage = aMessage;
            angular.element('#userMessage').modal('show');                            
        }
    };

    clickHideMessage() {
        angular.element('#userMessage').modal('hide');
        this.userMessage = "";
        if (this.focusId) {       
            $('#'+this.focusId).focus();
            this.focusId = "";
        }
    };

}

export default AssetUsageIPController;
