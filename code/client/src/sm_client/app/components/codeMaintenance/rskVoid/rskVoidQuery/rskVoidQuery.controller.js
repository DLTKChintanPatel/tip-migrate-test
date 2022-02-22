// LINT_TAG 51BBA6710CEE72474A9C981B9F2CB7DB2718F50364986057CBDCFCFA2265BD32
'use strict';
import $log from 'hlog';
import RSKVoidController from '../rskVoid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';

class RSKVoidQueryController extends RSKVoidController {
    constructor(rskVoidQueryService, dataService, $state, rskvoiddomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('rskVoidQuery', dataService, rskvoiddomain, rskVoidQueryService, $state, $stateParams, $q, $scope, $timeout);

        this.rskVoidQueryService = rskVoidQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.query = this.newQuery();
        this.query.rskStatus = this.query.statusList.map(item => item.id);
        this.initialize();
    }

    initialize() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assignUILayoutDataSources(this.criticalView);
    }

    newQuery() {
        let obj = {};
        obj.statusList = this.buildStatusList();
        return obj;
    }

    buildStatusList() {
        let list = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WP", "name": this.getVariMessage('WP') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":             "rskNumber",
                "elementType":    "input",
                "displayLabelID": "RSK_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "rskNumber",
                "maxlength":      10,
                "helpdoc_key":    "RSK_Number"
            },
            {
                "id":                "rskStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "RSK_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "query",
                "dropdownselection": "statusList",
                "bindValue":         "rskStatus",
                "allOpenEventName":  "allOpenRSKStatus",
                "maxlength":         3,
                "clearEventName":    "clearRSKStatus"
            },
            {
                "id":             "rskPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "rskPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "rskLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "rskLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            },
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "showLabel":        true,
                "dataSourceName":   "query",
                "bindValue":        "partNumber",
                "ngClickEventName": "insertPartNumber",
                "maxlength":        50
            }
        ];
    }

    insertPartNumber() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        this.query.partNumber = selectedRow[0].partNumber;
    }

    runQuery() {
        let params = Object.assign({}, this.query, { "statusList": undefined });
        if (this.query.rskStatus.length <= 0) {
            let warningMessage = this.vari[0].MUST_SELECT_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        var self = this;
        this.rskVoidQueryService.runQuery(params).then(data => {
            $log.info("runQuery", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.voidGridData = data.list;
                if ( data.list.length > 0 ) {
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
                } else {
                    self.domain.currentVoidIndex = -1;
                    self.domain.currentVoidRecord = null;
                }
                self.navigateToPage("rskvoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = this.newQuery();
        this.query.rskStatus = this.query.statusList.map(item => item.id);
        this.initialize();
    }

    allOpenRSKStatus(element) {
        this.query.rskStatus = this.query.statusList.map(item => item.id);
        let index = this.query.rskStatus.indexOf('CLS');
        this.query.rskStatus.splice(index, 1);
    }

    clearRSKStatus(element) {
        this.query.rskStatus = [];
    }
}

export default RSKVoidQueryController;
