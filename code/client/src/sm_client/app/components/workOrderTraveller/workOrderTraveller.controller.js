// LINT_TAG EAFDC3FDDB4763F999BA5524055951571A34FA2694DBA146405957E2D4486C7F
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../common/workOrderFindForm/workOrderFindForm.controller';
import { openProjectFindForm } from '../common/projectFindForm/projectFindForm.controller';
import { openWorkCenterFindForm } from '../common/workCenterFindForm/workCenterFindForm.controller';
import { openRouteCodeFindForm } from '../common/routeCodeFindForm/routeCodeFindForm.controller';

class workOrderTravellerController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $location, $timeout, $stateParams) {
        super('workOrderTraveller', dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 365)
        this.record.dateCreatedFrom = null;
        this.record.dateCreatedTo = null;
        this.activate();
        angular.element("#date-created").daterangepicker({
            opens: 'left'
        }, (start, end, label) => {
            this.record.dateCreatedFrom = start.toDate();
            this.record.dateCreatedTo = end.toDate();
        });

        angular.element("#date-completion").daterangepicker({
            opens: 'left'
        }, (start, end, label) => {
            this.record.dateCreatedFrom = start.toDate();
            this.record.dateCreatedTo = end.toDate();
        });
    }


    activate() {
        $('#date-created').daterangepicker({ startDate: this.record.dateCreatedFrom, endDate: this.record.dateCreatedTo });
        $('#date-completion').daterangepicker({ startDate: this.record.dateCreatedFrom, endDate: this.record.dateCreatedTo });
    }

    openPartNumberFindForm() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        this.record.partNumber = selectedRow[0].partNumber;
        this.record.partRevision = selectedRow[0].partRevision;
    }

    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(rowData) {
        angular.element('#WorkOrderFind').modal('hide');
        this.record.workOrder = rowData.workOrder;
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        this.record.project = selectedRow[0].project;
    }

    openWorkCenterFindForm() {
        angular.element('#workCenterQuery').modal('show');
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(res) {
        angular.element('#workCenterQuery').modal('hide');
        this.record.workCenter = res.workCenter;
    }

    openRouteCodeFindForm() {
        angular.element('#routeCodeQuery').modal('show');
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(selectedRow) {
        angular.element('#routeCodeQuery').modal('hide');
        if (selectedRow) {
            this.record.woRoutingTemplate = selectedRow.routeCode;
        }
    }

    processReport() {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "workOrderTravelerReport";
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form );

        document.body.appendChild( form );

        return form;
    }
    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForReport();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForReport () {
        let params = {};
        params.workOrder = this.record.workOrder;
        params.businessUnit = this.userData.businessUnit;
        params.partNumber = this.record.partNumber;
        params.schCompleteDate = this.record.schCompleteDate;
        params.partRevision = this.record.partRevision;
        params.project = this.record.project;
        params.jobdate = this.record.jobdate;
        params.workCenter = this.record.workCenter;
        params.serialNmber = this.record.serialNmber;
        params.woRoutingTemplate = this.record.woRoutingTemplate;
        return params;
    }

}

export default workOrderTravellerController;