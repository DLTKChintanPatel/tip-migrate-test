// LINT_TAG 1665AD096722D2166BA1EE21AF3B3D75B9E3E0E217017E16B34FA63C33C97BF2
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

//insert code here
class AuditObjectiveCommentsController extends ComponentController {
    constructor(name, dataService, auditobjectivecommentsdomain, auditObjectiveCommentsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, $timeout);
        this.domain = auditobjectivecommentsdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.auditObjectiveCommentsService = auditObjectiveCommentsService;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if(this.userData.menuAccessMap.AMfrmAmObjectiveComments398.accessType == 'E') {
            this.domain.readOnly = false;
        } else if(this.userData.menuAccessMap.AMfrmAmObjectiveComments398.accessType == 'V') {
            this.domain.readOnly = true;
        } else {
            // shouldn't be here
        }

        $scope.$on('tip:logout', () => {
            $log.info("auditObjectiveComments tip:logout");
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

    setRecord(record) {
        this.domain.setCurrentAOC(record);
        this.relationScope.$broadcast('AOC_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        if (this.domain.aocList && this.domain.aocList.length && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.aocList[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.aocList && this.domain.aocList.length && this.domain.currentRecordIndex < this.domain.aocList.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.aocList[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.aocList && this.domain.aocList.length) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.aocList[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.aocList && this.domain.aocList.length) {
            this.domain.currentRecordIndex = this.domain.aocList.length - 1;
            this.setRecord(this.domain.aocList[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.aocList && this.domain.aocList.length && this.domain.currentRecordIndex > 0 && !this.domain.recordChanged;
    }

    allowNext() {
        return this.domain.aocList && this.domain.aocList.length && this.domain.currentRecordIndex < (this.domain.aocList.length - 1) && !this.domain.recordChanged;
    }

    addObjectiveComment() {
        this.relationScope.$broadcast('AOC_RECORD_CREATE');
    }

    deleteObjectiveComment() {
        this.relationScope.$broadcast('AOC_RECORD_DELETE');
    }

    saveObjectiveComment() {
        this.relationScope.$broadcast('AOC_RECORD_SAVE');
    }

    cancelChanges() {
        this.relationScope.$broadcast('AOC_RECORD_CANCEL');
    }
}

export default AuditObjectiveCommentsController;
