// LINT_TAG F6E1BCF5FD10823455AD0EB312B305D98BCFE1D58FA946061860B53BB7058E83
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class SampleMethodToSampleSizeController extends ComponentController {
    constructor(name, sampleMethodToSampleSizeService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = sampleMethodToSampleSizeDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.sampleMethodToSampleSizeService = sampleMethodToSampleSizeService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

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

        if (!this.$state.previousState.name.includes("app.codemaintenance.samplemethodtosamplesize")) {
            this.domain.clear();
        }

        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess("MDfrmSampleMethodToSize953", "NOT_AUTHORIZED");
        if (this.domain.accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (!this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodGridResults && this.domain.currentSampleMethodGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (!this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodGridResults && this.domain.currentSampleMethodGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSampleMethodGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (!this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodGridResults && this.domain.currentSampleMethodGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (!this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodGridResults && this.domain.currentSampleMethodGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSampleMethodGridResults.length - 1;
            this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalSizeGridData = [];
        this.domain.currentSizeRecordIndex = 0;
        this.domain.currentSelectedSizeRecord = 0;
        this.domain.currentSampleMethodToSampleSizeGridResults = [];
        this.segmentScope.$broadcast('SAMPLE_METHOD_RECORD_CHANGED');
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodGridResults.length && this.domain.currentRecordIndex != this.domain.currentSampleMethodGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodGridResults.length && this.domain.currentRecordIndex;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SampleMethodToSampleSizeController;
