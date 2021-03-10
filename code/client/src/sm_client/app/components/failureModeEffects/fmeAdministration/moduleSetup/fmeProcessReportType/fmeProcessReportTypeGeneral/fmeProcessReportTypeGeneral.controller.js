// LINT_TAG 331FC134543567654EEE055415B1B9B09E4BBCE4E74754B54857391DB50AD43C
'use strict';
import $log from 'hlog';
import FmeProcessReportTypeController from '../fmeProcessReportType.controller';

class FmeProcessReportTypeGeneralController extends FmeProcessReportTypeController {
    constructor(fmeProcessReportTypeGeneralService, dataService, $state, fmeProcessReportTypeDomain, $q, $scope, $timeout, fmeProcessReportTypeService, messageDialogBoxService) {
        super("fmeProcessReportTypeGeneral", fmeProcessReportTypeService, dataService, $state, fmeProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeProcessReportTypeGeneralService = fmeProcessReportTypeGeneralService;
    }
}

export default FmeProcessReportTypeGeneralController;