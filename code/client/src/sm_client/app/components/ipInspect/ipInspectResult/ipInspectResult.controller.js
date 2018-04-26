'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';


class IpInspectResultController extends IpInspectController{
    constructor(ipInspectResultService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipInspectResult', dataService, ipinspectdomain, ipInspectResultService, $state, $stateParams, $q, $scope, $timeout);

    }

}

export default IpInspectResultController;
    