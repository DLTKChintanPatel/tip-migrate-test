'use strict';
import $log from 'hlog';
import GridController from '../grid/grid.controller';
import ComponentController from '../components.controller';

class BidCalculatorController extends ComponentController{
    constructor(dataService, bidCalculatorService, bidcalculatordomain, $state, $stateParams, $q, $scope){
        super('bidCalculator', dataService, $state, $q, $scope);
        this.domain = bidcalculatordomain;        
        this.dataService = dataService;   
        this.bidCalculatorService = bidCalculatorService;   
        this.vari = this.dataService.returnLanguage();  
        this.partNumber = "";
        this.partNumberDescription = "";
        this.commodityCode = "";
        this.supplierList = [];      
        this.supplierBidsAndData = [];
        this.gridContainer = 'gridContainer';
        this.gridConfig = this.listGridConfig(this);
        this.gridcanedit = true;
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    listGridConfig(scope){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.bidCalculatorService.getGridColumns();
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

       /* gridConfig['customizeColumns'] = (columns) =>  {
            $.each(columns, function (index, col) {
                if (col.dataField === 'siteCode' && scope.siteCodeList) {
                    col.lookup = {
                        dataSource: bound.siteCodeList,
                        valueExpr: 'id',
                        displayExpr: 'name'
                    }
                }
            });
        }*/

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

        return gridConfig;   
    }

    loadSupplierList() {
        
        
        if (this.partNumber && this.partNumber.length > 1){
            getSupplierInfo(this.supplierList);
        } 
    }

    getSupplierInfo(suppliers){
        let params = this.getParamBase();
        params.supplierList = this.suppliers;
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

    clearGrid(){
        this.supplierBidsAndData = {};
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "partNumber" : this.partNumber
        } 
    }
    
}

export default BidCalculatorController;
