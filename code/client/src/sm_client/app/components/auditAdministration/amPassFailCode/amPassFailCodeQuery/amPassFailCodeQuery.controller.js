// LINT_TAG 6D503C5950578140A7F35C89D3343D1030A34991AB6D965BA9018A0F71F58966
'use strict';
import $log from 'hlog';
import AmPassFailCodeController from '../amPassFailCode.controller';

class AmPassFailCodeQueryController extends AmPassFailCodeController {
    constructor(amPassFailCodeQueryService, dataService, $state, ampassfailcodedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('amPassFailCodeQuery', dataService, ampassfailcodedomain, amPassFailCodeQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.amPassFailCodeQueryService = amPassFailCodeQueryService;

        this.statusOptions = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'P',
            "name": 'Pass'
        }, {
            "id":   'F',
            "name": 'Fail'
        }, {
            "id":   'N',
            "name": 'N/A'
        } ];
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
        params.pfCode = this.domain.pfCodeQuery;
        params.rStatus = this.domain.activeQuery ? 'A' : 'I';
        params.pfCodeDesc = this.domain.pfCodeDescQuery;
        params.pfCodeStatus = this.domain.pfCodeStatQuery;
        params.queryLbu = this.domain.usingChildren;

        var self = this;
        this.amPassFailCodeQueryService.getAmPassFailCodes(params).then(data => {
            $log.info("getAmPassFailCodes results: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.amPfListGridData = data.amPfCodes;
                if (self.domain.amPfListGridData && self.domain.amPfListGridData.length) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.setCurrentAmPf(self.domain.amPfListGridData[self.domain.currentRecordIndex], this.userData.businessUnit);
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

    clearQuery() {
        this.domain.pfCodeQuery = '';
        this.domain.pfCodeDescQuery = '';
        this.domain.pfCodeStatQuery = '';
        this.domain.activeQuery = true;
        this.domain.usingChildren = false;
    }
}

export default AmPassFailCodeQueryController;
