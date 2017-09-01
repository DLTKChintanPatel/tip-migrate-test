'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';

class SupplierQueryController extends SupplierMasterController {
    constructor(supplierQueryService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('supplierQuery', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.supplierQueryService = supplierQueryService;
        this.fromState = $stateParams.fromState;
        var self = this;
        this.parent = SupplierMasterController;
        this.fromState = $stateParams.fromState;
        this.activate();
        
    }
    
    activate() {
        super.activate();
        this.getGrid()

         
    }
    getGrid(){
        let request = {
            businessUnit: this.userData.businessUnit
        }
        this.supplierQueryService.getSupplierBySiteCode(request)
        .then(data => {
            this.setGrid(data);
        });

    }

    setGrid(data){

               
        this.gridConfig = new GridController().getGridDefaultConfig();
        

        if(data.getSupplierBySiteCode == "T"){
            this.gridConfig['columns'] = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0]);
        }
        else{
            this.gridConfig['columns'] = this.supplierQueryService.getSupplierQueryGridColumnsF(this.vari[0]);
        }
        
         this.gridConfig['columnResizingMode'] = 'widget';

         this.gridConfig['bindingOptions'] =  {
             dataSource: 'vm.results',
             'editing.allowDeleting': 'vm.gridcanedit', 
             'editing.allowAdding': 'vm.gridcanedit', 
         }
        this.gridConfig['columnAutoWidth'] = true;
        this.gridConfig['wordWrapEnabled'] = true;
        //this.gridConfig['scrolling'] = true;
        this.gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }

    }

    applyQuery(){

            this.loadSupplierList();

    }


    loadSupplierList() {
        this.supplierQueryGridData = this.supplierQueryService.getSupplierListData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.supplierQueryGridData = data.supplierListResponseDTO;
                if(this.supplierQueryGridData){
                    this.domain.setSupplierList(this.supplierQueryGridData);
                }
                $log.info('RESULTS: ', this.supplierQueryGridData);
            });

            
    }
}

export default SupplierQueryController;
