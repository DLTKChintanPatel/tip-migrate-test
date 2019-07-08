// LINT_TAG CF95C81273C03EB30EA7FA4F4AF3E222B4C12AE3A2C3F87AE99B370EFD875E7
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

import TreeListController from '../../../treeList/treeList.controller';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
var inputElem = null;

class businessUnitInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitInterface', dataService, businessUnitSetupDomain, businessUnitInterfaceService, $state, $stateParams, $q, $scope, $timeout);
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }
}

export default businessUnitInterfaceController;
