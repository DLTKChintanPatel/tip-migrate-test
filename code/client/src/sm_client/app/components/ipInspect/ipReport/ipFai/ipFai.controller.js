// LINT_TAG AFA7850B40DD84D93FA93EA4E85CC022821D3FD1D82CE5211EB70D2C0CD7FC8F
'use strict';
import $log from 'hlog';

import ComponentController from '../../../components.controller';

import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';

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

    runReport() {
        this.params.firstDateFrom = this.firstDateFrom;
        this.params.firstDateTo = this.firstDateTo;
        this.fillUpFromToDatesIfNull(this.params, "firstDateFrom", "firstDateTo");
        this.firstDateFrom = this.params.firstDateFrom;
        this.firstDateTo = this.params.firstDateTo;
        // validate?
        if ( this.params.ipsn || this.params.partNumber || this.params.partRevision || this.firstDateFrom || this.firstDateTo ||
                this.params.serialNum || this.params.reviewedBy || this.params.mfgProcessRef || this.params.workOrder ) {
            this.params.firstDateFrom = this.dateToFrmtDate(this.params.firstDateFrom);
            this.params.firstDateTo = this.dateToFrmtDate(this.params.firstDateTo);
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
