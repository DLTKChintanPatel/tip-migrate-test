'use strict';
import $log from 'hlog';
import SfeIPInspectController from '../sfeIPInspect.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';


class SfeIPInspectInspectController extends SfeIPInspectController{
    constructor(sfeIPInspectInspectService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeIPInspectInspect', dataService, shopfloorexecutiondomain, sfeIPInspectInspectService, $state, $stateParams, $q, $scope, $timeout);

    }

}

export default SfeIPInspectInspectController;
    