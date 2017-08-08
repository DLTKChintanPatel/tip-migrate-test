'use strict';
import $log from 'hlog';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SourceListController extends SourceInspectionController {
    constructor(sourceListService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location) {
        super('sourceList', dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.sourceListService = sourceListService;
        this.sourceListGridContainer = 'sourceListGridContainer';
        this.sourceListGridConfig = this.listGridConfig();
        this.sourceListgridCanEdit = this.gridCanEdit;
        if(this.domain.getSIAuth()){
            this.siUserAuth = this.domain.getSIAuth();
        }
        if(this.domain.getSIList().length > 0){
            this.siListGridData = this.domain.getSIList();
        }else{
            this.loadSIListGrid();
    }
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.sourceListService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);           
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);            
        }
        return gridConfig;   
    }


    loadSIListGrid() {
        this.siListGridData = this.sourceListService.getSIListData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.siListGridData = data.siRecords;
                this.riPwadmin = data.riPwadmin;
                this.domain.setSIAuth(this.riPwadmin);
                if(this.siListGridData){
                    this.domain.setSIList(this.siListGridData);
                }
                this.siUserAuth = this.domain.getSIAuth();
                $log.info('RESULTS: ', this.siListGridData);
            });
    }

     createSI(){
        angular.element('#SiCreate').modal('show');     
    };

}

export default SourceListController;
