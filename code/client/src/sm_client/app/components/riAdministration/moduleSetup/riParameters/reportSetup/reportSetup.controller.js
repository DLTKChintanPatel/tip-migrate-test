// LINT_TAG F80B21FB4F2DF341ABF23BA17F454E0AE03586CEAB8496C5A31B3EEC33820CAC
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import {
    openZoomMemoForm
} from '../../../../common/zoomMemoForm/zoomMemoForm.controller';
class ReportSetupController extends RiParametersController {
    constructor(reportSetupService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("reportSetup", reportSetupService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.reportSetupService = reportSetupService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
        this.textarea = [
            {
            "id": "textarea1",
            "elementType": "textarea",
            "dataSourceName": "domain.currentSelectedRevision",
            "maxlength": 255,
            "bindValue": "pageHeaderText",
            },
            {
            "id": "textarea2",
            "elementType": "textarea",
            "dataSourceName": "domain.currentSelectedRevision",
            "maxlength": 255,
            "bindValue": "pageFooterText",
            }
        ];
        this.assignUILayoutDataSources(this.textarea);
    }

    openZoomMemoForm(index) {
        this.zoomElement = this.textarea[index];
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

}

export default ReportSetupController;
