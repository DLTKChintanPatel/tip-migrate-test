// LINT_TAG 33C3796AC700A4F5D986AEB78AD3366D74D12178187FBA46F545EE45CFEDC27D
'use strict';
import $log from 'hlog';
import moment from 'moment';
import ChVoidComplaintController from '../chVoidComplaint.controller';
import { openPartNumberFindForm } from '../../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../../../common/customerFindForm/customerFindForm.controller';
import { openSourceCodeFindForm } from '../../../../../common/sourceCodeFindForm/sourceCodeFindForm.controller';
import { openComplaintFindForm } from '../../../../../common/complaintFindForm/complaintFindForm.controller';
class ChVoidComplaintQueryController extends ChVoidComplaintController {
    constructor(chVoidComplaintQueryService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $location, $timeout, chVoidComplaintService, messageDialogBoxService) {
        super("chVoidComplaintQuery", chVoidComplaintService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.chVoidComplaintQueryService = chVoidComplaintQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chVoidComplaintService = chVoidComplaintService;
        this.messageDialogBoxService = messageDialogBoxService;
        if (!this.$state.previousState.name.includes("app.chvoidcomplaint")) {
            this.domain.clear();
        }
        this.domain.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.domain.customerMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.domain.chNumberMRUValues = this.dataService.getMRUList("chNumberMRU");
        if (this.domain.loadStatus) {
            this.domain.loadStatus = false;
            this.selectAllOpenStatus();
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.toggleBtn = 1;
        this.selectAllOpenStatus();
        this.domain.queryData = {
            "selectedStatus": this.domain.queryData.selectedStatus
        };
    }

    queryData() {
        $log.info('queryData');
        if (this.objectIsEmpty(this.domain.queryData.selectedStatus)) {
            this.messageDialogBoxService.show(this.getVariMessage('YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let chDateAwareFrom = angular.copy(this.domain.queryData.chDateAwareFrom);
        let chDateAwareTo = angular.copy(this.domain.queryData.chDateAwareTo);
        let dateOfIncidentFrom = angular.copy(this.domain.queryData.dateOfIncidentFrom);
        let dateOfIncidentTo = angular.copy(this.domain.queryData.dateOfIncidentTo);

        if (chDateAwareFrom && !chDateAwareTo) {
            chDateAwareTo = chDateAwareFrom;
        } else if (!chDateAwareFrom && chDateAwareTo) {
            chDateAwareFrom = chDateAwareTo;
        }
        if (dateOfIncidentFrom && !dateOfIncidentTo) {
            dateOfIncidentTo = dateOfIncidentFrom;
        } else if (!dateOfIncidentFrom && dateOfIncidentTo) {
            dateOfIncidentFrom = dateOfIncidentTo;
        }

        chDateAwareTo = chDateAwareTo ? moment(new Date(chDateAwareTo)).add(1, 'days').subtract(1, 'second').toDate() : null;
        dateOfIncidentTo = dateOfIncidentTo ? moment(new Date(dateOfIncidentTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.customerNumber) {
            this.dataService.addMRUEntry("customerNumberMRU", this.domain.queryData.customerNumber);
        }
        if (this.domain.queryData.chnumber) {
            this.dataService.addMRUEntry("chNumberMRU", this.domain.queryData.chnumber);
        }

        let params = {
            "chnumber":           this.domain.queryData.chnumber,
            "sourceCode":         this.domain.queryData.sourceCode,
            "customerNumber":     this.domain.queryData.customerNumber,
            "customerType":       this.domain.queryData.customerType,
            "partNumber":         this.domain.queryData.partNumber,
            "productModelNum":    this.domain.queryData.productModelNum,
            "lotNumber":          this.domain.queryData.lotNumber,
            "serialNum":          this.domain.queryData.serialNum,
            "chDateAwareFrom":    chDateAwareFrom,
            "chDateAwareTo":      chDateAwareTo,
            "dateOfIncidentFrom": dateOfIncidentFrom,
            "dateOfIncidentTo":   dateOfIncidentTo,
            "selectedStatus":     this.domain.queryData.selectedStatus,
            "businessUnit":       this.userData.businessUnit,
        };
        this.chVoidComplaintQueryService.chGetVoidComplaintList(params)
            .then(data => {
                $log.info('chVoidComplaintList: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.complaintList.map(row => {
                        row.chDateAware = row.chDateAware ? new Date(row.chDateAware) : row.chDateAware;
                        row.dateOfIncident = row.dateOfIncident ? new Date(row.dateOfIncident) : row.dateOfIncident;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentChVoidComplaintGridResults = modifiedData.slice();
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.chvoidcomplaint.chvoidcomplaintlist');
                }
            });
    }

    selectAllOpenStatus() {
        if (this.domain.toggleBtn == 1) {
            this.domain.queryData.selectedStatus = [ "NEW", "WE", "WCA", "WA", "WCL" ];
            this.domain.toggleBtn = 0;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.toggleBtn = 1;
        }
    }

    dateChanged(dateField) {
        if ((this.domain.queryData.chDateAwareFrom && this.domain.queryData.chDateAwareTo && this.domain.queryData.chDateAwareFrom > this.domain.queryData.chDateAwareTo)
        || (this.domain.queryData.dateOfIncidentFrom && this.domain.queryData.dateOfIncidentTo && this.domain.queryData.dateOfIncidentFrom > this.domain.queryData.dateOfIncidentTo)) {
            this.domain.queryData[dateField] = null;
            let warningMessage = this.getVariMessage("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(data) {
        this.domain.queryData.partNumber = data[0].partNumber;
        angular.element('#partNumberQuery').modal('hide');
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(data) {
        this.domain.queryData.customerNumber = data[0].customer;
        angular.element('#customerQuery').modal('hide');
    }

    openSourceCodeFindForm() {
        angular.element('#sourceCodeQuery').modal('show');
        openSourceCodeFindForm(this);
    }

    sourceCodeFindFormGridClickOK(data) {
        this.domain.queryData.sourceCode = data[0].sourceCode;
        angular.element('#sourceCodeQuery').modal('hide');
    }

    openComplaintFindForm() {
        openComplaintFindForm(this);
    }

    complaintFindFormGridClickOK(data) {
        this.domain.queryData.chnumber = data.chnumber;
    }
}

export default ChVoidComplaintQueryController;
