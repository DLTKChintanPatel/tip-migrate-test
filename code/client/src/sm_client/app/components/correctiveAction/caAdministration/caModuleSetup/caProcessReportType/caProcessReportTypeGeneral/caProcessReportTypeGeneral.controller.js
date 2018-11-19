// LINT_TAG AEC288B9ABE6E1E98C148902363A3952594482A4962E1B5F1EBFB6B47EB4EB7A
'use strict';
import $log from 'hlog';
import CaProcessReportTypeController from '../caProcessReportType.controller'

class CaProcessReportTypeGeneralController extends CaProcessReportTypeController {
    constructor(caProcessReportTypeGeneralService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, caProcessReportTypeService, messageDialogBoxService) {
        super("caProcessReportTypeGeneral", caProcessReportTypeService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caProcessReportTypeGeneralService = caProcessReportTypeGeneralService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default CaProcessReportTypeGeneralController;