// LINT_TAG 78AA957F88D2B5E73C0D0FC97436792286829AB0295B2274AD8C64E5A5093F63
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
    constructor(dataService, businessUnitSetupDomain, businessUnitInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitInterface', dataService, businessUnitSetupDomain, businessUnitInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }
}

export default businessUnitInterfaceController;
