// LINT_TAG 4740B546A51FA7D0A1E48AD57EA98648DE84ED717D6B04E2BC7FB2A12F8590F8
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../common/workOrderFindForm/workOrderFindForm.controller';
import { openProjectFindForm } from '../common/projectFindForm/projectFindForm.controller';
import { openWorkCenterFindForm } from '../common/workCenterFind/workCenterFind.controller';
import { openRouteCodeFindForm } from '../common/routeCodeFindForm/routeCodeFindForm.controller';

class workOrderTravellerController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $location, $timeout, $stateParams) {
        super('workOrderTraveller', dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.record.dateCreatedFrom = null;
        this.record.dateCreatedTo = null;
        this.record.printOneReportForEachSerial = false;
        this.activate();
        this.scope = $scope;
        $scope.$on('tip:logout', (event) => {
            $log.info("transfer tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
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

    async processReport() {
        if (await this.validateData()) {
            let form = this.constructDownloadForm();
            form.submit();
            document.body.removeChild( form );
            return;
        } else {
            setTimeout(() => {
                this.scope.$apply();
            });
        }
    }

    async validateData() {
        if (this.record.serialNmber && !this.record.workOrder) {
            this.warningMessage = this.vari[0].ENTER_WORK_ORDER_IF_SERIAL_NUMBER_IS_POPULATED; 
            angular.element('#warningMessWoTraveller').modal('show');
            return false;
        }
        let params = this.prepParamsForReport();
        params.ignoreWildCard = true;
        let data = await this.dataService.getWOQueryResult( params );
        if ( data ) {
            $log.info( "getWOQueryResult: ", data );
            if ( data.data.workOrderQueryResult.length == 0 ) {
                this.warningMessage = this.vari[0].TRAVELER_REPORT_CANNOT_BE_GENERATED_WITH_GIVEN_DATA;
                angular.element( '#warningMessWoTraveller' ).modal( 'show' );
                return false;
            } else {
                return true;
            }
        }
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
        params.workOrder = this.record.workOrder ? this.record.workOrder : "";
        params.businessUnit = this.userData.businessUnit;
        params.partNumber = this.record.partNumber ? this.record.partNumber : "";
        params.schCompleteDate = this.record.schCompleteDate ? this.record.schCompleteDate : "";
        params.partRevision = this.record.partRevision ? this.record.partRevision : "";
        params.project = this.record.project ? this.record.project : "";
        params.jobdate = this.record.jobdate ? this.record.jobdate : "";
        params.printOneReportForEachSerial = this.record.printOneReportForEachSerial ? this.record.printOneReportForEachSerial : false;
        params.workCenter = this.record.workCenter ? this.record.workCenter : "";
        params.serialNmber = this.record.serialNmber ? this.record.serialNmber : "";
        params.woRoutingTemplate = this.record.woRoutingTemplate ? this.record.woRoutingTemplate : "";
        return params;
    }
}

export default workOrderTravellerController;
