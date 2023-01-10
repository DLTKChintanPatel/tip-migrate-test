// LINT_TAG 77EFC01410040178F119BD25841AE7546A2DAA04D6424B5495586CF365E0ECB9
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../common/workOrderFindForm/workOrderFindForm.controller';
import { openProjectFindForm } from '../common/projectFindForm/projectFindForm.controller';
import { openWorkCenterFindForm } from '../common/workCenterFind/workCenterFind.controller';
import { openRouteCodeFindForm } from '../common/routeCodeFindForm/routeCodeFindForm.controller';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';

class workOrderTravellerController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $location, $timeout, $stateParams, messageDialogBoxService) {
        super('workOrderTraveller', dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.record.dateCreatedFrom = null;
        this.record.dateCreatedTo = null;
        this.record.printOneReportForEachSerial = false;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");

        this.includeBatchData = window.localStorage.getItem('includeBatchData') == "false" ? false : true;
        this.includeInstructions = window.localStorage.getItem('includeInstructions') == "false" ? false : true;
        this.includeTimeCharges = window.localStorage.getItem('includeTimeCharges') == "false" ? false : true;

        this.messageDialogBoxService = messageDialogBoxService;
        this.printableWorkOrderList = [];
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
        this.validateUnAuthorizedAccess("SFEfrmSfeWOTravelerRpt858");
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
        this.record.contract = selectedRow[0].contract;
        this.record.priorityRating = selectedRow[0].priorityRating;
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
            this.record.templateRouteCodeUsed = selectedRow.routeCode;
        }
    }

    async processReport() {
        if (await this.validateData()) {
            this.downloadReport();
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
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.isInputEmpty()) {
            this.messageDialogBoxService
                .show(this.getVariMessage("SELECT_ATLEAST_ONE_CRITERIA_TO_PROCEED"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        let params = this.prepParamsForReport();

        let reportCheckResult =  await this.dataService.checkForPrintableWOTravelerReports( params );
        if (reportCheckResult) {
            $log.info("checkForPrintableWOTravelerReportsResult: ", reportCheckResult);
            this.printableWorkOrderList = reportCheckResult.data.approvedWorkOrderList;
            if (reportCheckResult.data.message) {
                let warningMessage = this.getVariMessage(reportCheckResult.data.message);
                if (reportCheckResult.data.planApprovalStatus != null) {
                    warningMessage = warningMessage.replace("%1%", reportCheckResult.data.planApprovalStatus);
                }

                if (reportCheckResult.data.commaSeparatedUnApprovedWorkOrderList != null) {
                    warningMessage = warningMessage.replace("%2%", reportCheckResult.data.commaSeparatedUnApprovedWorkOrderList);
                }

                return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    if (reportCheckResult.data.approvedWorkOrderList.length > 0) {
                        return true;
                    } else {
                        return false;
                    }
                });
            } else {
                return true;
            }
        }
    }

    downloadReport () {
        angular.element('#processReport').modal('hide');
        downloadFileFromServer('PUT', 'workOrderTravelerReport', this.prepParamsForReport());
    }

    prepParamsForReport () {
        if (this.record.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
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
        params.templateRouteCodeUsed = this.record.templateRouteCodeUsed ? this.record.templateRouteCodeUsed : "";
        params.includeBatchData = this.includeBatchData;
        params.includeInstructions = this.includeInstructions;
        params.includeTimeCharges = this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges : false;
        if (this.printableWorkOrderList != null) {
            if (this.printableWorkOrderList.length == 1) {
                params.workOrder = this.printableWorkOrderList[0];
            } else {
                params.workOrderList = this.printableWorkOrderList;
            }
            this.printableWorkOrderList = [];
        }
        return params;
    }

    isInputEmpty() {
        return !(this.record.serialNmber || this.record.partNumber || this.record.partRevision
             || this.record.workOrder || this.record.workCenter || this.record.project || this.record.templateRouteCodeUsed);
    }

    updateLocalStorage() {
        window.localStorage.setItem('includeBatchData', this.includeBatchData);
        window.localStorage.setItem('includeInstructions', this.includeInstructions);
        window.localStorage.setItem('includeTimeCharges', this.includeTimeCharges);
    }
}

export default workOrderTravellerController;
