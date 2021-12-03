// LINT_TAG 4E58A7E99741F82A082E5B4B22B62278619113BA4BFDBF6956FBC022592B8F46
'use strict';
import $log from 'hlog';

import ComponentController from '../../../components.controller';

import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';
import moment from 'moment';

class IpFaiController extends ComponentController {
    constructor(ipFaiService, dataService, $state, ipFaiDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ipfai', dataService, $state, $q, $scope, ipFaiDomain);

        this.dataService = dataService;
        this.ipFaiService = ipFaiService;
        this.domain = ipFaiDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.findFormLoaded = {};
        this.clearFields();

        let self = this;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");

        $scope.$on('tip:logout', () => {
            $log.info("IpFaiController tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    isValid(record) {
        if (moment(record.firstDateFrom).isAfter(record.firstDateTo)) {
            return false;
        }
        return true;
    }

    runReport() {
        this.params.firstDateFrom = this.firstDateFrom;
        this.params.firstDateTo = this.firstDateTo;
        this.fillUpFromToDatesIfNull(this.params, "firstDateFrom", "firstDateTo");
        this.firstDateFrom = this.params.firstDateFrom;
        this.firstDateTo = this.params.firstDateTo;
        if (!this.isValid(this.params)) {
            this.messageDialogBoxService.show("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE", this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        if ( this.params.ipsn || this.params.partNumber || this.params.partRevision || this.firstDateFrom || this.firstDateTo ||
                this.params.serialNum || this.params.reviewedBy || this.params.mfgProcessRef || this.params.workOrder ) {
            this.params.firstDateFrom = this.dateToFrmtDate(this.params.firstDateFrom);
            this.params.firstDateTo = this.dateToFrmtDate(this.params.firstDateTo);
            if (this.params.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.params.partNumber);
            }
            if (this.params.workOrder) {
                this.dataService.addMRUEntry('workOrderMRU', this.params.workOrder);
            }
            this.getFaiReport();
        } else {
            this.messageDialogBoxService.show("RPT_GEN_AT_LEAST_ONE", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    getFaiReport() {
        downloadFileFromServer('PUT', 'ip/getFaiReport', this.params);
    }

    clearFields() {
        this.params = {};
        this.firstDateFrom = null;
        this.firstDateTo = null;
        this.params.businessUnit = this.userData.businessUnit;
        this.params.loginId = this.userData.loginId;
    }

    partNumberFind() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(rows) {
        this.params.partNumber = rows[0].partNumber;
        this.params.partRevision = rows[0].partRevision;
    }

    workOrderFind() {
        this.findFormLoaded.workOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(row) {
        this.params.workOrder = row.workOrder;
    }
}

export default IpFaiController;
