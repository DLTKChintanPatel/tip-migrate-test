// LINT_TAG D459D8A0C88BD46FB9646D8B21DA9C95475F2134B04FB228CFA5E7EF9B652DEF
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class ReceivingInspectionController extends ComponentController {
    constructor(name, receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = receivingInspectionDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.receivingInspectionService = receivingInspectionService;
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

    }

    prevRecord() {
        // TODO:
    }

    nextRecord() {
        // TODO:
    }

    firstRecord() {
        // TODO:
    }

    lastRecord() {
        // TODO:
    }

    setRecord(record) {
        // TODO:
        this.segmentScope.$broadcast('RECEIVING_INSPECTION_RECORD_CHANGED');
    }

    cancelChanges() {
        this.segmentScope.$broadcast('CANCEL_RECEIVING_INSPECTION_CHANGES');
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_RECEIVING_INSPECTION_CHANGES');
    }

    checkNavigationValidity() {
        // TODO:
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        // TODO: show warning modal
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
                    // TODO: show warning modal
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

}

export default ReceivingInspectionController;
