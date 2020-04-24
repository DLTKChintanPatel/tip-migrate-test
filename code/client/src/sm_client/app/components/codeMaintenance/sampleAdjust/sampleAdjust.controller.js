// LINT_TAG 3BDBBF266BC8F0FA329EEB4BDCBC5FBDB9BAA0ADEC396200275524E09108BD0A
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class SampleAdjustController extends ComponentController {
    constructor(name, sampleAdjustService, dataService, $state, sampleAdjustDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.domain = sampleAdjustDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.stateParams = $stateParams;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "sampleAdjust tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.getSetupInfo();
    }

    getSetupInfo() {
        if (!this.domain.sampleMethod || this.domain.sampleMethod.length == 0) {
            let params = {};
            params.businessUnit = this.userData.businessUnit;
            let self = this;
            this.dataService.getSampleAdjustSetup(params).then( result => {
                $log.info("getSampleAdjustSetup: ", result);
                let data = result.data;
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.sampleMethod = self.buildMethods(data.samplePlans);
                    self.domain.sampleMethod.sort((a, b) => (a.name > b.name) ? 1 : -1);
                    self.domain.sampleLevels = data.sampleLevels;
                    self.domain.aqlSample = data.aqlSample;
                }
            });
        }
    }

    markChanged() {
        this.domain.recordEdited = true;
    }

    buildMethods(plans) {
        let result = [];
        result.push({ "id": "%", "name": "% -- " + this.vari[0].PERCENTAGE });
        result.push({ "id": "F", "name": "F -- " + this.vari[0].FIXED_QUANTITY });
        if (plans) {
            for (let i = 0; i < plans.length; i++) {
                let plan = plans[i].planCode;
                if (plan !== '%' && plan !== 'F' && plans[i].tipDefault !== 'T') {
                    let name = plan + " -- " + plans[i].planName;
                    result.push({ "id": plan, "name": name });
                }
            }
        }
        return result;
    }

    canCreate() {
        return !this.domain.viewOnly && !this.domain.recordEdited && (!this.domain.sampleType || this.domain.sampleType === 'AUTO');
    }

    triggerNewRecord() {
        $log.info("triggerNewRecord");
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        if (this.$state.current.name != 'app.codemaintenance.sampleadjust.sampleadjustdetail') {
            this.$state.go('app.codemaintenance.sampleadjust.sampleadjustdetail');
        } else {
            this.scope.$broadcast('NEW_RECORD');
        }
    }

    canSaveCancel() {
        return !this.domain.viewOnly && this.domain.recordEdited;
    }

    triggerSave() {
        this.scope.$broadcast('SAVE_RECORD');
    }

    canDelete() {
        return !this.domain.viewOnly && !this.domain.recordEdited && this.domain.currentRecord.sampleType == 'AUTO';
    }

    triggerDelete() {
        this.messageDialogBoxService.show("DELETE_RECORD", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord();
            }
        });
    }

    deleteRecord() {
        $log.info("deleteRecord");
        let params = {};
        params.gAutoLevelPk = this.domain.currentRecord.gAutoLevelPk;
        params.businessUnit = this.domain.currentRecord.businessUnit;
        let self = this;
        this.dataService.deleteSampleAdjustDetail(params).then( result => {
            $log.info("deleteSampleAdjustDetail: ", result);
            let data = result.data;
            if (data.message) {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.success) {
                    self.domain.autoLevelListData.splice(self.domain.currentRecordIndex, 1);
                    if (self.domain.autoLevelListData.length == 0) {
                        self.domain.currentRecord = null;
                        self.domain.currentRecordIndex = -1;
                        this.$state.go('app.codemaintenance.sampleadjust.sampleadjustquery');
                    }
                    if (self.domain.currentRecordIndex > self.domain.autoLevelListData.length - 1) {
                        self.domain.currentRecordIndex--;
                    }
                    this.scope.$broadcast('SELECT_CHANGED');
                } else {
                    self.messageDialogBoxService.show("FAILED_TO_DELETE", self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    triggerCancel() {
        this.scope.$broadcast('CANCEL_EDIT');
    }

    allowPrev() {
        return (!this.domain.recordEdited && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.autoLevelListData && !this.domain.recordEdited && this.domain.currentRecordIndex < (this.domain.autoLevelListData.length - 1)) ? true : false;
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.scope.$broadcast('SELECT_CHANGED');
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.scope.$broadcast('SELECT_CHANGED');
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.scope.$broadcast('SELECT_CHANGED');
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.autoLevelListData.length - 1;
        this.scope.$broadcast('SELECT_CHANGED');
    }
}

export default SampleAdjustController;
