'use strict';
import $log from 'hlog';
import SfeIPInspectController from '../sfeIPInspect.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';


class SfeIPInspectResultController extends SfeIPInspectController{
    constructor(sfeIPInspectResultService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeIPInspectResult', dataService, shopfloorexecutiondomain, sfeIPInspectResultService, $state, $stateParams, $q, $scope, $timeout);

    }

}

export default SfeIPInspectResultController;
    