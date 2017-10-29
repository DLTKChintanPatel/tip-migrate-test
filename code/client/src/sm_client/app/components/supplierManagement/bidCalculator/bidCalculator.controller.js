'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class BidCalculatorController extends ComponentController{
    constructor(dataService, bidCalculatorService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super('bidCalculator', dataService, $state, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;   
        this.bidCalculatorService = bidCalculatorService;
        this.activate();   
        this.userData = this.dataService.getUser().getUserData();    
        this.vari = this.dataService.returnLanguage();  
        this.qyeryButton =(this.userData.restrictSupplier == null? true:false);
        if (!this.vari){
            this.initLanguage($timeout);
        }
        this.isBidCalcViewOnly = false;  
        this.partNumber = "";
        this.partNumberDescription = "";
        this.commodityCode = "";
        this.supplierList = [];      
        this.supplierBidsAndData = [];
        this.gridContainer = 'gridContainer';
        this.supplierBidsGenericName = this.enums.SUPPLIER_BID_CALCULATOR_GENERIC_NAME;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = true;
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });
        this.applyMenuItemAccess();
                          
    }

        
    activate() {
        super.activate();
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.bidCalculatorService.getGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] =  { mode: 'cell'};
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }

        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit' 
        }

        gridConfig['onEditorPreparing'] = (e) => {
            if(angular.isArray(e.row.data.siteCodeList)){
                if (e.parentType === 'dataRow' && e.dataField === 'siteCode' && e.row.data.siteCodeList.length > 1) {
                    e.editorElement.dxSelectBox({
                        dataSource: e.row.data.siteCodeList,
                        value: e.value,
                       // valueExpr: 'id',
                        valueExpr: 'name',
                        displayExpr: 'name',
                        onValueChanged: function (ea) { e.setValue(ea.value); }
                    });
                    e.cancel = true;
                }
            }
           
        }

        gridConfig['rowUpdating'] = (e) => {
            if (e.oldData.supplierId != e.newData.supplierId && e.newData.supplierId.length > 0){
                 //TODO remove from old from this.supplierList
                 // add new supplierId to this.supplierList
                 // can they change the supplier Id? NO, not once siteCode has been selected.
                 
                 var sup = { id : e.newData.supplierId, siteCode : null };
                 var supData = getSupplierInfo(sup); 
                 //Bind data to row.

            }
            if (e.oldData.siteCode != e.newData.siteCode){
                // update supplierList
                var sup = { id : e.newData.supplierId, siteCode : e.newData.siteCode };
                var supData = getSupplierInfo(sup); 
            }
            if (e.oldData.bidPrice != e.newData.bidPrice){
                //Do the calculations.s
            }
            e.cancel;
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.supplierBidsGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.supplierBidsGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);

        return gridConfig;   
    }

    loadSupplierList() {
        if (this.partNumber && this.partNumber.length > 1){
            this.getSupplierInfo(this.supplierList);
        } 
    }

    getSupplierInfo(suppliers){
        let params = this.getParamBase();
        params.supplierList = suppliers;
        this.supplierBidsAndData = this.bidCalculatorService.getSupplierData(params)
        /*   .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.supplierBidsAndData = data.amTypes;
               $log.info('RESULTS: ', this.supplierBidsAndData);
           })*/;
    }

    loadPartNumber(){
        
        let params = this.getParamBase();
        var part = this.bidCalculatorService.getPartInfo(params)
        /*   .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }
            */
            this.partNumber = part.partNumber;
            this.partNumberDescription = part.partNumberDescription;
            this.commodityCode = part.commodityCode;
            if (this.supplierList.length > 0){
                loadSupplierList();
            }
            /*
            $log.info('RESULTS: ', part);
        })*/;
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSRBidCalc3.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isBidCalcViewOnly = true;
        this.gridcanedit = false;
    }
            

    clearGrid(){
        this.supplierBidsAndData = {};
    }

    getParamBase(){
        return {
                "loginId" : this.userData.loginId,
                "businessUnit" : this.userData.businessUnit,
                "partNumber" : this.partNumber
        } 
    }
    
}

export default BidCalculatorController;
