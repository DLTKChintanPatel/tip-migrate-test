// LINT_TAG 6ED89FCEF016FE6DA7DC8136850E28E64E34E452D7C3366D7E5E98B44DBA68E2
'use strict';
import $log from 'hlog';
import CmVoidController from '../cmVoid.controller';

class CmVoidQueryController extends CmVoidController {
    constructor(cmVoidQueryService, dataService, $state, cmVoidDomain, cmVoidService, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('cmVoidQuery', dataService, cmVoidDomain, cmVoidService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        if (this.objectIsEmpty(this.domain.query)) {
            this.clearQuery();
        } else {
            this.query = this.domain.query;
        }

        this.cmVoidQueryService = cmVoidQueryService;
        this.initialize();
    }

    initialize() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.queryView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.queryView);
    }

    buildStatusList() {
        let list = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "WP", "name": this.getVariMessage('WP') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    defaultUiFields() {
        this.queryView = [
            {
                "id":             "cmNumber",
                "elementType":    "input",
                "displayLabelID": "CM_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "cmnumber",
                "maxlength":      12,
                "helpdoc_key":    "CM_Number"
            },
            {
                "id":                "cmStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "CM_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "query",
                "dropdownselection": "statusList",
                "bindValue":         "cmStatus",
                "allOpenEventName":  "allOpenCmStatus",
                "maxlength":         3,
                "clearEventName":    "clearCmStatus"
            },
            {
                "id":             "cmPn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      50,
                "bindValue":      "cmPn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "cmPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "cmPo",
                "helpdoc_key":    "PO_NUMBER"
            },
        ];
    }

    runQuery() {
        if (this.query.cmStatus.length <= 0) {
            let warningMessage = this.vari[0].MUST_SELECT_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params = {
            ...this.query,
            "businessUnit": this.userData.businessUnit
        };
        this.domain.query = angular.copy(this.query);

        let self = this;
        this.cmVoidQueryService.runQuery(params).then(data => {
            $log.info("runQuery", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.voidGridData = data.cmList;
                if ( self.domain.voidGridData.length > 0 ) {
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
                } else {
                    self.domain.currentVoidIndex = -1;
                    self.domain.currentVoidRecord = null;
                }
                self.navigateToPage("cmvoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = {};
        this.query.statusList = this.buildStatusList();
        this.query.cmStatus = this.query.statusList.map(item => item.id);
        this.domain.query = angular.copy(this.query);
        this.assignUILayoutDataSources(this.queryView);
    }

    allOpenCmStatus() {
        this.query.cmStatus = this.query.statusList.map(item => item.id);
        let index = this.query.cmStatus.indexOf('CLS');
        this.query.cmStatus.splice(index, 1);
    }

    clearCmStatus() {
        this.query.cmStatus = [];
    }
}

export default CmVoidQueryController;
