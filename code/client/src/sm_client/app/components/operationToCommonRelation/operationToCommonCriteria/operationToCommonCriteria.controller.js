'use strict';
import $log from 'hlog';
import OperationToCommonRelationController from '../operationToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class OperationToCommonCriteriaController extends OperationToCommonRelationController {
    constructor(operationToCommonCriteriaService, dataService, $state, operationtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationToCommonCriteria', dataService, operationtocommonrelationdomain, operationToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.operationToCommonCriteriaService = operationToCommonCriteriaService;
        this.domain = operationtocommonrelationdomain;
        this.queryButton = false;
        this.operationToCommonCriteriaGridContainer = this.enums.OPERATION_TO_COMMON_CRITERIA_GRID_CONTAINER;
        this.operationToCommonCriteriaGenericName = this.enums.OPERATION_TO_COMMON_CRITERIA_GENERIC_NAME;
        this.operationToCommonCriteriaGridCanEdit = false;
        this.operationToCommonCriteriaGridData =[];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.loadData();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
        $scope.$on('OPERATION_RECORD_CHANGED', function(event,arg){
            self1.loadOpCommonCriteriaList();
         });
        
    }

    loadData(){
        this.loadOpCommonCriteriaList();
        this.operationToCommonCriteriaGridConfig = this.operationCodeToCommonCriteriaSetGridConfig(this);
    }

    loadOpCommonCriteriaList(){
        if(this.domain.currentSelectedOperationRecord){
            let params={
                operation : this.domain.currentSelectedOperationRecord.operationCode,
                businessUnit : this.userData.businessUnit,
                allowQueryLbuCodeMaint : this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
            }
            this.operationToCommonCriteriaService.getOperationToCommonCriteria(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message;
                    angular.element("warningModal").modal("show");
                }else{
                    if(data.criteriaList){
                        this.operationToCommonCriteriaGridData = data.criteriaList;
                    }
                    else{
                        this.originalOperationToCommonCriteriaGridData = angular.copy(this.operationToCommonCriteriaGridData);
                    }
                }
            });
        }
    }

    operationCodeToCommonCriteriaSetGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.operationToCommonCriteriaService.getCriteriaGridColumns(this.vari[0]);
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            enabled: true
        }
        gridConfig['scrolling'] = {
            mode: 'infinite'
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            e.component.selectRowsByIndexes(0);            
        }  

        return gridConfig;
    }
}

export default OperationToCommonCriteriaController;