// LINT_TAG C529F369149CD88234A052998CEF23C0F9C36529848EEC37F85929DC08DAFE24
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
            "bindValue": "unknown",
            },
            {
            "id": "textarea2",
            "elementType": "textarea",
            "dataSourceName": "domain.currentSelectedRevision",
            "maxlength": 255,
            "bindValue": "unknown2",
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
