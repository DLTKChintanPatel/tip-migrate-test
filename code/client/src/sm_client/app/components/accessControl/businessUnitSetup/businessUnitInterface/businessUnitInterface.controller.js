// LINT_TAG F4BCCBD45E6AD05EB598F015F1867B97E34089D91A94D9A5139999F449D19392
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
