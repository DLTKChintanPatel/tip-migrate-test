'use strict';
import $log from 'hlog';
import SfeIPInspectController from '../sfeIPInspect.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';


class SfeIPInspectIdentController extends SfeIPInspectController{
    constructor(sfeIPInspectIdentService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeIPInspectIdent', dataService, shopfloorexecutiondomain, sfeIPInspectIdentService, $state, $stateParams, $q, $scope, $timeout);

    }

}

export default SfeIPInspectIdentController;
    