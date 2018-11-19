// LINT_TAG 7EF026C5AFFA78A953F19C27E5F6F8206C7C6D3D6F892AC84E6522B621A5E1EE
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