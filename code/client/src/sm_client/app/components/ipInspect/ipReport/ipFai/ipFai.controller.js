// LINT_TAG CD2F2AD5B56E4B55176760FA32E3AD52830CA76C5EEC7D8756DA6B730262892B
'use strict';
import $log from 'hlog';

import ComponentController from '../../../components.controller';

import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';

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
        // validate?
        if ( this.params.ipsn || this.params.partNumber || this.params.partRevision || this.firstDateFrom || this.firstDateTo ||
                this.params.serialNum || this.params.reviewedBy || this.params.mfgProcessRef || this.params.workOrder ) {
            if (this.firstDateFrom) {
                this.params.firstDateFrom = this.dateToFrmtDate(this.firstDateFrom);
            }
            if (this.firstDateTo) {
                this.params.firstDateTo = this.dateToFrmtDate(this.firstDateTo);
            }

            this.getFaiReport();
        } else {
            this.messageDialogBoxService.show("RPT_GEN_AT_LEAST_ONE", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    getFaiReport() {
        let self = this;
        this.dataService.getIpFaiReport(this.params).then( result => {
            let message = result.headers('Warning');
            if (message) {
                self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let contentDispositionHeader = result.headers('Content-Disposition');
                let fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                let file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
            }
        });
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