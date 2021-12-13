// LINT_TAG 8F0A2677B5A0F3E98F0214FBA8AE4F815346E7D268EFB4A8C8A0C393233DC04B
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class TmJobToSkillController extends ComponentController {
    constructor(name, tmJobToSkillService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, tmJobToSkillDomain);
        this.domain = tmJobToSkillDomain;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmJobToSkillService = tmJobToSkillService;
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

        super.activate();

        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["TMfrmTMJobToSkills598"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.domain.currentTmJobToSkillGridResults && this.domain.currentTmJobToSkillGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTmJobToSkillGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentTmJobToSkillGridResults && this.domain.currentTmJobToSkillGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTmJobToSkillGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTmJobToSkillGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentTmJobToSkillGridResults && this.domain.currentTmJobToSkillGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTmJobToSkillGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentTmJobToSkillGridResults && this.domain.currentTmJobToSkillGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTmJobToSkillGridResults.length - 1;
            this.setRecord(this.domain.currentTmJobToSkillGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('TM_JOB_TO_SKILL_RECORD_CHANGED');
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.currentTmJobToSkillGridResults.length && this.domain.currentRecordIndex != this.domain.currentTmJobToSkillGridResults.length - 1;
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentTmJobToSkillGridResults.length && this.domain.currentRecordIndex;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            if (this.name != "tmJobToSkill") {
                this.openSaveCancelWarningModal();
            }
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.showWarningMessage("SAVE_DATA_WARNING");
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

export default TmJobToSkillController;
