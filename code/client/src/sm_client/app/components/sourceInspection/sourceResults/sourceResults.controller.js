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
        this.defectCodes = [];
        this.operationStatus = [];
        this.sourceResultsGridContainer = 'sourceResultsGridContainer';
        this.sourceResultsGridConfig = this.listGridConfig();
        this.sourceResultsgridCanEdit = true;
        this.loadSICriteriaGrid();
       
    }

    
    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        var self = this;

        gridConfig['columns'] = this.sourceResultsService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'cell'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);           
        }
        gridConfig['customizeColumns'] = (columns) =>  {
              $.each(columns, function (index, col) {
                    if (col.dataField === 'defectCode') {
                        col.lookup = {
                            dataSource: self.defectCodes,
                            valueExpr: 'defectCode',
                            displayExpr: 'defectCode'
                        }
                    }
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
                    if (col.dataField === 'dfltCritStatus') {
                        col.lookup = {
                            dataSource: self.operationStatus,
                            valueExpr: 'statusCode',
                            displayExpr: 'statusCode'
                        }
                    }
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
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            //e.component.selectRows(e.key, false);
            //e.component.selectRowsByIndexes(e.component.getRowIndexByKey(e.key));
            self.warningMessage = "";
            let rowData = e.data;
            if (rowData.skillLevel) {
                if (rowData.skillLevel != ""){
                    var hasSkill = this.employeeSkills.some(skill =>{
                        return skill.skillLevel === rowData.skillLevel;
                    })                    
                    if (!hasSkill) {              
                        this.warningMessage = "You have not been assigned the required Skill Level (".concat(rowData.skillLevel).concat(") or the required Skill Level has expired.");
                        angular.element('#warningMess').modal('show');
                        var dataGrid = getGridInstance(this.gridContainer);   
                        e.cancel = true;                  
                    }
                }
            }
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
        gridConfig['paging'] = {pageSize: 5}
        
        return gridConfig;   
    }

    loadSICriteriaGrid() {
        this.siCritGridData = this.domain.getResultData().siCriteriaDTO;
        this.defectCodes =  this.domain.getResultData().defectCodeList;
        this.operationStatus = this.domain.getResultData().gOperationStatusList;
        this.employeeSkills =  this.domain.getResultData().gSkillsToEmpList;
    }

}

export default SourceResultsController;
