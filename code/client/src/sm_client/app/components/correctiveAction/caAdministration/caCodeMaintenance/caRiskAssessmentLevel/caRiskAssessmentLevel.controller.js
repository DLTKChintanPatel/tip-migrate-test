// LINT_TAG 5AD791DEAA7368A2EC820A8DA4711FF9045AECAD505CDACF684D1F204CE3CB5
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../../grid/grid.controller';

class CARiskAssessmentLevelController extends ComponentController {
    constructor ( name, dataService, cariskassessmentleveldomain, cariskassessmentlevelservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, messageDialogBoxService );
        this.domain = cariskassessmentleveldomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$state = $state;
        // this.$stateParams = $stateParams;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.caRiskAssessmentLevelService = cariskassessmentlevelservice;
        this.vari = this.dataService.returnLanguage();

        this.domain.viewOnly = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        if (this.userData.menuAccessMap.CAfrmGRiskAssessmentLevel168) {
            if (this.userData.menuAccessMap.CAfrmGRiskAssessmentLevel168.accessType == "E") {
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
            $log.info("CARiskAssessmentLevelController tip:logout");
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
        })
        return relationForModule;
    }


    updateRecord(record, newStatus) {

        let idx = this.domain.caRiskAssessmentLevelGridData.findIndex( function(elem) {
            return (elem.riskAssessmentLevel == record.riskAssessmentLevel && elem.businessUnit == record.businessUnit);
        });

        let done = false;
        let params = angular.copy(record);
        params.RStatus = newStatus;
        this.dataService.saveRiskAssessmentLevelData(params).then( data => {
            $log.info("saveRiskAssessmentLevelData:", data);
            if (!data.data.success) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (!done) {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
                if ( done && idx >= 0 ) {
                    this.domain.caRiskAssessmentLevelGridData.splice(idx, 1);
                    if (this.domain.caRiskAssessmentLevelGridData.length > 0) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.caRiskAssessmentLevelGridData[0];
                    } else {
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }
                }
            }
        });
        
    }

    // save data
    saveData(){
        this.scope.$broadcast('SAVE_DATA');
    }

    cancelData(){
        this.scope.$broadcast('CANCEL_DATA');
    }

    createRecord(){
        $log.info("createRecord");
        if (this.$state.current.name != 'app.cariskassessmentlevel.cariskassessmentlevelformview') {
            this.$state.go('app.cariskassessmentlevel.cariskassessmentlevelformview', {redirectToState: 'new'});
        } else {
            this.scope.$broadcast('CREATE_RECORD');
        }
    }

    deleteRecord(){
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "I");
                }
            });
        this.scope.$broadcast('DELETE_RECORD');
    }

    reactivate(){
        this.updateRecord(this.domain.currentSelectedRecord, "A");
        // this.scope.$broadcast('REACTIVATE_RECORD');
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
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }


}

export default CARiskAssessmentLevelController;
