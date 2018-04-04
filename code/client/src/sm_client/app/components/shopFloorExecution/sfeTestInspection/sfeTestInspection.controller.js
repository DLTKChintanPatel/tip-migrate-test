'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';

class SfeTestInspectionController extends ShopFloorExecutionController {
    constructor(sfeTestInspectionService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeTestInspection', dataService, shopfloorexecutiondomain, sfeTestInspectionService, $state, $stateParams, $q, $scope, $timeout, $location);
        $log.info("sfeTestInspection");
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sfeTestInspectionService = sfeTestInspectionService;

        this.parentScope = $scope.$parent.$parent.vm;
        


    }
}
export default SfeTestInspectionController;
