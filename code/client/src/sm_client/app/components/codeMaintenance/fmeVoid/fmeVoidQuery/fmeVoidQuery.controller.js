// LINT_TAG E2DD23AAE09DF1EBC410FB6835F3A1D125368DA12A13C27C15CA2BA57A7B2D16
'use strict';
import $log from 'hlog';
import FMEVoidController from '../fmeVoid.controller';

class FMEVoidQueryController extends FMEVoidController {
    constructor(fmeVoidQueryService, dataService, $state, fmevoiddomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('fmeVoidQuery', dataService, fmevoiddomain, fmeVoidQueryService, $state, $stateParams, $q, $scope, $timeout);

        this.fmeVoidQueryService = fmeVoidQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.query = this.newQuery();
        this.query.fmeStatus = this.query.statusList.map(item => item.id);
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
            { "id": "WP", "name": this.getVariMessage('WP') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":             "fmeNumber",
                "elementType":    "input",
                "displayLabelID": "FME_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "fmeNumber",
                "maxlength":      10,
                "helpdoc_key":    "FME_Number"
            },
            {
                "id":                "fmeStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "FME_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "query",
                "dropdownselection": "statusList",
                "bindValue":         "fmeStatus",
                "allOpenEventName":  "allOpenFMEStatus",
                "maxlength":         3,
                "clearEventName":    "clearFMEStatus"
            },
            {
                "id":             "fmePn",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      50,
                "bindValue":      "fmePn",
                "helpdoc_key":    "PART_NUMBER"
            },
            {
                "id":             "fmePo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "fmePo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "fmeLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      10,
                "bindValue":      "fmeLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            }
        ];
    }

    runQuery() {
        let params = Object.assign({}, this.query, { "statusList": undefined });
        if (this.query.fmeStatus.length <= 0) {
            let warningMessage = this.vari[0].YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        var self = this;
        this.fmeVoidQueryService.runQuery(params).then(data => {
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
                self.navigateToPage("fmevoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = this.newQuery();
        this.query.fmeStatus = this.query.statusList.map(item => item.id);
        this.initialize();
    }

    allOpenFMEStatus(element) {
        this.query.fmeStatus = this.query.statusList.map(item => item.id);
        let index = this.query.fmeStatus.indexOf('CLS');
        this.query.fmeStatus.splice(index, 1);
    }

    clearFMEStatus(element) {
        this.query.fmeStatus = [];
    }
}

export default FMEVoidQueryController;
