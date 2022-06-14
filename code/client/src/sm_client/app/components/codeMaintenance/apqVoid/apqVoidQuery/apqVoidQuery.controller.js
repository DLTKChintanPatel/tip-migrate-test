// LINT_TAG 9F52330F28417CBCA41A12F7C895B38FC01C7AC3CBAA5F9D890ABF67B2267F61
'use strict';
import $log from 'hlog';
import APQVoidController from '../apqVoid.controller';

class APQVoidQueryController extends APQVoidController {
    constructor(apqVoidQueryService, dataService, $state, apqvoiddomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('apqVoidQuery', dataService, apqvoiddomain, apqVoidQueryService, $state, $stateParams, $q, $scope, $timeout);

        this.apqVoidQueryService = apqVoidQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.query = this.newQuery();
        this.query.apqStatus = this.query.statusList.map(item => item.id);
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
                "id":             "apqNumber",
                "elementType":    "input",
                "displayLabelID": "APQ_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "apqNumber",
                "maxlength":      10,
                "helpdoc_key":    "APQ_Number"
            },
            {
                "id":                "apqStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "APQ_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "query",
                "dropdownselection": "statusList",
                "bindValue":         "apqStatus",
                "allOpenEventName":  "allOpenAPQStatus",
                "maxlength":         3,
                "clearEventName":    "clearAPQStatus"
            },
            {
                "id":             "apqPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "apqPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "apqLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "apqLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            }
        ];
    }

    runQuery() {
        let params = Object.assign({}, this.query, { "statusList": undefined });
        if (this.query.apqStatus.length <= 0) {
            let warningMessage = this.vari[0].MUST_SELECT_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        var self = this;
        this.apqVoidQueryService.runQuery(params).then(data => {
            $log.info("runQuery", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.originalGridData = data.list;
                if ( data.list.length > 0 ) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.currentRecordIndex];
                } else {
                    self.domain.currentRecordIndex = -1;
                    self.domain.currentSelectedRecord = null;
                }
                self.navigateToPage("apqvoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = this.newQuery();
        this.query.apqStatus = this.query.statusList.map(item => item.id);
        this.initialize();
    }

    allOpenAPQStatus(element) {
        this.query.apqStatus = this.query.statusList.map(item => item.id);
        let index = this.query.apqStatus.indexOf('CLS');
        this.query.apqStatus.splice(index, 1);
    }

    clearAPQStatus(element) {
        this.query.apqStatus = [];
    }
}

export default APQVoidQueryController;
