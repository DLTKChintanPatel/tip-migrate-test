'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';


class IpInspectInspectController extends IpInspectController{
    constructor(ipInspectInspectService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipInspectInspect', dataService, ipinspectdomain, ipInspectInspectService, $state, $stateParams, $q, $scope, $timeout);

    }

}

export default IpInspectInspectController;
    