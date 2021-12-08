// LINT_TAG E63C9A366D79EE6BF9C7BDC55D943B62AC16E6D93B673D21961D2B2C36D712A5
'use strict';
import $log from 'hlog';
import AuditObjectiveCommentsController from '../auditObjectiveComments.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class AuditObjectiveCommentsQueryController extends AuditObjectiveCommentsController {
    constructor(auditObjectiveCommentsQueryService, dataService, $state, auditobjectivecommentsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditObjectiveCommentsQuery', dataService, auditobjectivecommentsdomain, auditObjectiveCommentsQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.auditObjectiveCommentsQueryService = auditObjectiveCommentsQueryService;
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key)) {
                return false;
            }
        }
        return true;
    }

    runQuery() {
        if (this.domain.recordChanged) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.description = this.domain.descQuery;
        params.rStatus = this.domain.activeQuery ? 'A' : 'I';
        params.queryLbu = this.domain.usingChildren;

        var self = this;
        this.auditObjectiveCommentsQueryService.getObjectiveComments(params).then(data => {
            $log.info("getObjectiveComments results: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.aocListGridData = data.objectiveComments || [];
                this.domain.aocListGridData.forEach(element => {
                    element.dateModified = this.dateToFrmtDateDetailedCorrectHours(element.dateModified);
                });
                if (self.domain.aocListGridData && self.domain.aocListGridData.length) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.setCurrentAOC(self.domain.aocListGridData[self.domain.currentRecordIndex], self.userData.businessUnit);
                } else {
                    self.domain.currentRecordIndex = -1;
                    self.domain.clearCurrent();
                }
                if (data.maxExceeded) {
                    let warningMessage = self.vari[0].RESULT_EXCEEDED_MAX_RECORD_COUNT;
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
                self.navToListTab();
            }
        });
    }

    clearFields() {
        this.domain.activeQuery = true;
        this.domain.descQuery = '';
        this.domain.usingChildren = false;
    }
}

export default AuditObjectiveCommentsQueryController;
