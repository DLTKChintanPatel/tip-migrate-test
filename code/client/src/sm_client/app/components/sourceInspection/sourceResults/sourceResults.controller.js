'use strict';
import $log from 'hlog';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SourceResultsController extends SourceInspectionController {
    constructor(sourceResultsService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location) {
        super('sourceResults', dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.sourceResultsService = sourceResultsService;
        this.sourceResultsGridContainer = 'sourceResultsGridContainer';
        this.sourceResultsGridConfig = this.listGridConfig();
        this.ssourceResultsgridCanEdit = this.gridCanEdit;
        this.loadSICriteriaGrid();
        
    }

    
    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.sourceResultsService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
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

    loadSICriteriaGrid() {
        this.siCritGridData = this.domain.getDomainData().siCriteriaDTO;
    }

}

export default SourceResultsController;
