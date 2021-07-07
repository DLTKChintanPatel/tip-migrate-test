// LINT_TAG 75126190CD47C89CF9C74D8FB80C1891B0B4F3DC8731EA7970E30F751E26BA7E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class GlobalProductParametersController extends ComponentController {
    constructor(name, dataService, globalproductparametersdomain, globalproductparametersservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = globalproductparametersdomain;
        this.globalproductparametersservice = globalproductparametersservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        this.hasSavedAttachmentBars = false;
        let self = this;

        super.activate();

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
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

        if ($stateParams && $stateParams.accessType) {
            this.domain.viewOnly = $stateParams.accessType != "E";
        }
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginal);
            this.domain.saveCancel();
            this.Scope.$broadcast('RESET_COMMENT_ATTACHMENT');
            this.Scope.$apply();
        });
    }

    saveData() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let params = {
                ...this.domain.currentSelectedRecord,
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.updateGSetup( params )
                .then( result => {
                    if ( result.data.message ) {
                        this.Scope.$emit("SET_WARNING_MESS", this.getVariMessage(result.data.message));
                        angular.element('#warningMess').modal('show');
                    } else {
                        let li = this.userData.licenseInfo;
                        if ( !li.licenseType || li.licenseType.toUpperCase() != "PRODUCTION") {
                            this.setMegaColor(this.domain.currentSelectedRecord.nonProdMegaColor);
                        }
                        this.domain.setCurrentSelected(result.data);
                        this.Scope.$broadcast('RECORD_SAVED');
                        if (this.domain.historyVisible) {
                            this.domain.historyGridData.unshift(result.data);
                            this.domain.currentRecordIndex = 0;
                        }
                        this.domain.saveCancel();
                    }
                } );
        });
    }

    showHistory() {
        this.domain.historyVisible = true;
        this.navToHistory();
    }

    showCurrent() {
        this.domain.historyVisible = false;
        this.firstRecord();
        this.navToActivation();
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    setRecord(record) {
        this.domain.setCurrentSelected(record);
        this.Scope.$broadcast('HISTORY_RECORD_CHANGED');
    }

    navToActivation() {
        this.$state.go('app.accesscontrol.globalproductparameters.globalproductparametersactivation');
    }

    navToHistory() {
        this.$state.go('app.accesscontrol.globalproductparameters.globalproductparametershistory');
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange = !super.getGoingToState().includes('globalproductparameters') && this.domain.recordEdited;
                if ( shouldPreventStateChange ) {
                    event.preventDefault();
                    this.Scope.$emit("SET_WARNING_MESS", this.getVariMessage('SAVE_DATA_WARNING'));
                    angular.element('#warningMess').modal('show');
                } else {
                    if (!this.hasSavedAttachmentBars) {
                        event.preventDefault();
                        let goingToState = super.getGoingToState();
                        let goingToStateParams = super.getGoingToStateParams();
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.$state.go(goingToState, goingToStateParams);
                        });
                    } else {
                        // this.hasSavedAttachmentBars = false;
                    }
                }
                doLogout = false;
                break; }
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
export default GlobalProductParametersController;