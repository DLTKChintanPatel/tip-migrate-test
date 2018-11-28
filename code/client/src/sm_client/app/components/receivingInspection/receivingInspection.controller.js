// LINT_TAG 3B02826523109C7A089E1DBC508E310B10B5C5B54FE7F4031FBB4621CEDA477C
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class ReceivingInspectionController extends ComponentController {
    constructor(name, receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = receivingInspectionDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.receivingInspectionService = receivingInspectionService;
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.domain.isScreenReadOnly = true;
        if (this.userData && this.userData.menuAccessMap["RIfrmRIInspect2"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        if (this.objectIsEmpty(this.domain.riSetup)) {
            this.riSetupData();
        }

        if (this.objectIsEmpty(this.domain.riPwAdmin) || this.objectIsEmpty(this.domain.psPwAdmin)) {
            this.getPwAdmin();
        }

    }

    riSetupData() {
        let params = {
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSIConfig(params)
            .then(result => {
                if (result.data.message) {
                    this.$state.go('error', {
                        data: result.data.message
                    });
                } else {
                    this.domain.setRiSetup(result.data.riSetup);
                }
            });
    }


    getPwAdmin() {
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }

        this.dataService.getSiPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.$state.go('error', {
                        data: data.message
                    });
                } else {
                    this.domain.setRiPwAdmin(data.data.riPwAdmin);
                    this.domain.setPsPwAdmin(data.data.psPwAdmin);
                }
            });
    }

    checkNavigationValidity() {
        let tabs = ["receivingInspectionIdentification", "receivingInspectionCriteria", "nonTraceableResult", "traceableResult"];
        if (tabs.indexOf(this.name) > -1) {
            return this.domain.recordIsEdited;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    valueChanged() {
        this.domain.recordIsEdited = true;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.openSaveCancelWarningModal();
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            $('#' + this.domain.focusId + this.domain.suffixFocusId).focus();
            this.domain.focusId = "";
        }
    }

    getSiteCode(supplier) {
        if (this.userData.restrictSupplier) {
            let siteCodeList = [];
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                siteCodeList.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
            return siteCodeList;
        }
        return [];
    }

    isSerialized() {
        return this.domain.modifiedRiIdentRec.riRecord && (this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T' || this.domain.modifiedRiIdentRec.riRecord.isLotSerial == 'T');
    }

    isTraceable() {
        return this.isSerialized() || (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isLotControlled);
    }

}

export default ReceivingInspectionController;
