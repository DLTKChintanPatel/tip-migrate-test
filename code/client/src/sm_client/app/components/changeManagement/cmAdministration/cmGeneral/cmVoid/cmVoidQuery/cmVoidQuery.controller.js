// LINT_TAG 479A6FDDFB9F4535A4DDE85517023F894C3B6EBF5CB5B9E5932A99AD42E03942
'use strict';
import $log from 'hlog';
import CmVoidController from '../cmVoid.controller';
import { openChangeManagementFindForm } from '../../../../../common/changeManagementFindForm/changeManagementFindForm.controller';
import { openPartNumberFindForm } from '../../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPoNumberFindForm } from '../../../../../common/poNumberFindForm/poNumberFindForm.controller';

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
                "id":               "cmNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "CM_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "cmnumber",
                "maxlength":        12,
                "ngClickEventName": "lookupChangeManagement",
                "helpdoc_key":      "CM_Number"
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
                "id":               "cmPn",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "maxlength":        50,
                "bindValue":        "cmPn",
                "ngClickEventName": "lookupPartNumber",
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":               "cmPo",
                "elementType":      "searchableinput",
                "displayLabelID":   "PO_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "maxlength":        20,
                "bindValue":        "cmPo",
                "ngClickEventName": "lookupPoNumber",
                "helpdoc_key":      "PO_NUMBER"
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
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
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

    lookupChangeManagement() {
        $log.info("lookupChangeManagement");
        openChangeManagementFindForm(this, true);
    }

    changeManagementFindFormGridClickOK(row) {
        if (row) {
            this.query.cmnumber = row.cmnumber;
        }
    }

    lookupPartNumber() {
        $log.info("lookupPartNumber");
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rows) {
        if (rows && rows[0]) {
            this.query.cmPn = rows[0].partNumber;
        }
    }

    lookupPoNumber() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this, true);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        if (selectedRow && selectedRow[0]) {
            this.query.cmPo = selectedRow[0].poNumber;
        }
    }
}

export default CmVoidQueryController;
