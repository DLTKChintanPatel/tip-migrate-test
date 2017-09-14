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
        gridConfig['customizeColumns'] = (columns) =>  {
              $.each(columns, function (index, col) {
                    // if (col.dataField === 'defectCode') {
                    //     col.lookup = {
                    //         dataSource: grid.defectCode,
                    //         valueExpr: 'defectCode',
                    //         displayExpr: 'defectCode'
                    //     }
                    // }
                    // if (col.dataField === 'serialNumber') {
                    //     $log.info('grid.serialDisplayList' + grid.serialDisplayList);
                    //     col.lookup = {
                    //         dataSource: grid.serialDisplayList,
                    //         valueExpr: 'serialNum',
                    //         displayExpr: 'serialNum'
                    //     }
                    // }
                    if (col.dataField === 'pfCode') {
                    col.lookup = {
                        dataSource: [
                            { key: 'PASS', value: 'PASS' },
                            { key: 'FAIL', value: 'FAIL' },
                            { key: '', value: '' }],
                        valueExpr: 'key',
                        displayExpr: 'value'
                    }
                    }
                    // if (col.dataField === 'operationStatus') {
                    //     col.lookup = {
                    //         dataSource: grid.operationStatus,
                    //         valueExpr: 'statusCode',
                    //         displayExpr: 'statusCode'
                    //     }
                    // }
                    // // Find the column in the list of columns (state) returned from 
                    // // the most recent saved state (for this user).   
                    // if (grid.gridLayout && grid.gridLayout.columns) {
                    //     let matchingCol = grid.gridLayout.columns.find(item => item.dataField == col.dataField);
                    //     if (matchingCol) {
                    //         //Override the visibleIndex and width to the user's settings
                    //         col.visibleIndex = matchingCol.visibleIndex;
                    //         col.width = matchingCol.width || col.width;
                    //         col.sortIndex = matchingCol.sortIndex || col.sortIndex;
                    //         col.sortOrder = matchingCol.sortOrder || col.sortOrder;
                    //     }
                    // }
                });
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
