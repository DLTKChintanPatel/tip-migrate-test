// LINT_TAG 42C7B478885610B694F1ADEFBBC57E737BC203C8F7548978E320E3C87B9CFC46
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class MDRiskAssessmentLevelController extends ComponentController {
    constructor ( name, dataService, mdriskassessmentleveldomain, mdriskassessmentlevelservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, messageDialogBoxService );
        this.domain = mdriskassessmentleveldomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$state = $state;
        // this.$stateParams = $stateParams;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRiskAssessmentLevelService = mdriskassessmentlevelservice;
        this.vari = this.dataService.returnLanguage();

        this.domain.viewOnly = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        if (this.userData.menuAccessMap.MDfrmGRiskAssessmentLevel953) {
            if (this.userData.menuAccessMap.MDfrmGRiskAssessmentLevel953.accessType == "E") {
                this.domain.viewOnly = false;
                this.domain.createNewDisable = false;
            }
        }

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("MDRiskAssessmentLevelController tip:logout");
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

    getLoginIdRelationByModule( allRelations, module ) {
        let relationForModule = allRelations.filter( relation => {
            return relation.appliesToModule == module;
        });
        return relationForModule;
    }

    updateRecord(record, newStatus) {
        let idx = this.domain.mdRiskAssessmentLevelGridData.findIndex( function(elem) {
            return (elem.riskAssessmentLevel == record.riskAssessmentLevel && elem.businessUnit == record.businessUnit);
        });

        let done = false;
        let params = angular.copy(record);
        params.RStatus = newStatus;
        params.reactivating = newStatus == "A" ? true : false;
        this.dataService.saveRiskAssessmentLevelData(params).then( data => {
            $log.info("saveRiskAssessmentLevelData:", data);
            if (data.data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                this.warningMessage = this.getVariMessage(data.data.message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].RISK_ASSESSMENT_LEVEL);
                this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                angular.element("#agWarningModal").modal("show");
            } else {
                if ( idx >= 0 ) {
                    this.domain.mdRiskAssessmentLevelGridData.splice(idx, 1);
                    if (this.domain.mdRiskAssessmentLevelGridData.length > 0) {
                        this.domain.currentRecordIndex = 0;
                        this.setRecord(this.domain.mdRiskAssessmentLevelGridData[0]);
                    } else {
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }
                }
            }
        });
    }

    // save data
    saveData() {
        this.scope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.scope.$broadcast('CANCEL_DATA');
    }

    createRecord() {
        $log.info("createRecord");
        if (this.$state.current.name != 'app.mdriskassessmentlevel.mdriskassessmentlevelformview') {
            this.$state.go('app.mdriskassessmentlevel.mdriskassessmentlevelformview', { "redirectToState": 'new' });
        } else {
            this.scope.$broadcast('CREATE_RECORD');
        }
    }

    deleteRecord() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "I");
                }
            });
        this.scope.$broadcast('DELETE_RECORD');
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].RISK_ASSESSMENT_LEVEL);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "A");
                    // this.scope.$broadcast('REACTIVATE_RECORD');
                }
            });
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }
}

export default MDRiskAssessmentLevelController;
