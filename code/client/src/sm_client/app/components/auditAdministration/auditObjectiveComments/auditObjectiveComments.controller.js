// LINT_TAG 9B250765A780FB09FBCA1C4F452861670745546C810B5FE521154FDA4CB02BC0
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
        this.domain.setCurrentAOC(record, this.userData.businessUnit);
        this.relationScope.$broadcast('AOC_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        if (this.domain.aocListGridData && this.domain.aocListGridData.length && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.aocListGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.aocListGridData && this.domain.aocListGridData.length && this.domain.currentRecordIndex < this.domain.aocListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.aocListGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.aocListGridData && this.domain.aocListGridData.length) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.aocListGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.aocListGridData && this.domain.aocListGridData.length) {
            this.domain.currentRecordIndex = this.domain.aocListGridData.length - 1;
            this.setRecord(this.domain.aocListGridData[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.aocListGridData && this.domain.aocListGridData.length && this.domain.currentRecordIndex > 0 && !this.domain.recordChanged;
    }

    allowNext() {
        return this.domain.aocListGridData && this.domain.aocListGridData.length && this.domain.currentRecordIndex < (this.domain.aocListGridData.length - 1) && !this.domain.recordChanged;
    }

    changeState() {
        this.$state.go('app.auditobjectivecomments.auditobjectivecommentsform', {}, { "reload": 'app.auditobjectivecomments.auditobjectivecommentsform' });
    }

    createNewComment() {
        this.domain.currentAOCRecord = {};
        this.domain.currentAOCRecord.whoModified = this.userData.loginId;
        this.domain.currentAOCRecord.dateModified = new Date();
        this.domain.currentAOCRecord.businessUnit = this.userData.businessUnit;
        this.domain.markChanged(false);
    }

    addObjectiveComment() {
        this.createNewComment();
        this.changeState();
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
