// LINT_TAG D7AA6851B67D31DFC86296E489BE443DB4178FA601C10E834194BC381FBAD3AB
'use strict';
import CmProcessReportTypeController from './cmProcessReportType.controller';

class CmProcessReportTypeStateController extends CmProcessReportTypeController {
    constructor(dataService, cmProcessReportTypeDomain, cmProcessReportTypeService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('cmProcessReportType', cmProcessReportTypeService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CmProcessReportTypeStateController;
