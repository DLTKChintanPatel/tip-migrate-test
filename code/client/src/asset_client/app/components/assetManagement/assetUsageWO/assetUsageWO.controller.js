'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
import GridController from '../../grid/grid.controller';
import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
import controller from '../../../app.controller';
import lodash from 'lodash';

class AssetUsageWOController extends AssetManagementController {
    constructor(assetUsageWOService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('assetUsageWO', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);
        
        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("AssetUsageWOController!");
        this.assetUsageWOService = assetUsageWOService;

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
        this.assetName = lodash.upperCase(this.assetName);
        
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

        this.assetUsageWOService.getAsset(assetRequest).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                let assetResponse = {toolNum: data.toolNum, 
                                    toolNumDesc: data.toolNumDesc, 
                                    workOrder: lodash.upperCase(this.workOrder),
                                    operationCode: lodash.upperCase(this.operationData.operationCode),
                                    stepOrder: lodash.upperCase(this.operationData.stepOrder),
                                    stepOrderSub: lodash.upperCase(this.operationData.stepOrderSub),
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
            saveAsset.workOrder = lodash.upperCase(asset.workOrder);
            saveAsset.toolNum = asset.toolNum;
            saveAsset.operation = asset.operationCode;
            saveAsset.stepOrder = asset.stepOrder;
            saveAsset.stepOrderSub = asset.stepOrderSub;
            saveAsset.businessUnit = businessUnit;
            saveAsset.whoModified = this.loginId;
            saveAsset.loginid = this.loginId;

            saveReq.assetUsages.push(saveAsset);
        };

        this.assetUsageWOService.updateAssetsUsageWO(saveReq).then(data => {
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
                workOrder: lodash.upperCase(this.workOrder),
                businessUnit: businessUnit  
            };

        this.assetUsageWOService.getWorkOrderOperations(operationRequest).then(data => {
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

        result['columns'] = this.assetUsageWOService.getAssetUsageWOColumns();
        result['selection'] = {mode: 'single'}               
        result['paging'] = {pageSize: 7}
        result['searchPanel'] = {visible: true, placeholder: 'Type to search...', width: 200}
        result['columnChooser'] = {enabled: true}
        result['height'] = 285
        result['wordWrapEnabled'] = false
        result['showRowLines'] = true
        result['showColumnLines'] = true
        result['showBorders'] = true

        result['onInitialized'] = (e) => {
            $log.info('Setting assetUsageWO gridInstanceOperation to ', e.component);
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

        result['columns'] = this.assetUsageWOService.getOperationColumns();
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
            $log.info('Setting assetUsageWO gridInstance to ', e.component);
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
        $("#txtToolNumber").focus();       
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

export default AssetUsageWOController;
