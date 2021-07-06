// LINT_TAG 14AE181EBB4340BE21E6BB28685FED2F8E120D13935D817C1C0EFC41ADB2F7ED
'use strict';
import $log from 'hlog';
import CaVoidController from '../caVoid.controller';

import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';

class CaVoidQueryController extends CaVoidController {
    constructor(caVoidQueryService, dataService, $state, cavoiddomain, $stateParams, $q, $scope, $timeout) {
        super('caVoidQuery', dataService, cavoiddomain, caVoidQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        // this.dataService = dataService;
        // this.scope = $scope;
        // this.domain = cavoiddomain;
        this.caVoidQueryService = caVoidQueryService;

        this.query = this.newQuery();
        this.query.caStatus = this.query.statusList.map(item => item.id);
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
        obj.modLinkFromList = [ "", "AM", "CH", "NC", "SPC" ];
        obj.modLinkFrom = "";
        return obj;
    }

    buildStatusList() {
        let list = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "WCA", "name": this.getVariMessage('WCA') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WFL", "name": this.getVariMessage('WFL') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":               "canumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "CA_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "canumber",
                "maxlength":        10,
                "ngClickEventName": "openCaNumberFindForm",
                "helpdoc_key":      "CA_NUMBER"
            },
            {
                "id":                "caStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "CA_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "query",
                "dropdownselection": "statusList",
                "bindValue":         "caStatus",
                "allOpenEventName":  "allOpenCaStatus",
                "maxlength":         3,
                "clearEventName":    "clearCaStatus",
                "helpdoc_key":       "CA_STATUS"
            },
            {
                "id":               "caPn",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "caPn",
                "maxlength":        50,
                "ngClickEventName": "lookupPartNumber",
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":               "caCommodity",
                "elementType":      "searchableinput",
                "displayLabelID":   "COMMODITY_CODE",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "caCommodity",
                "maxlength":        81,
                "ngClickEventName": "lookupCommodity",
                "helpdoc_key":      "COMMODITY_CODE"
            },
            {
                "id":               "caWhoResp",
                "elementType":      "searchableinput",
                "displayLabelID":   "ASSIGNED_TO",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "caWhoResp",
                "maxlength":        10,
                "ngClickEventName": "lookupAssignedTo",
                "helpdoc_key":      "ASSIGNED_TO"
            },
            {
                "id":               "caRecNum",
                "elementType":      "searchableinput",
                "displayLabelID":   "RECEIVER_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "caRecNum",
                "maxlength":        50,
                "ngClickEventName": "lookupReceiver",
                "helpdoc_key":      "RECEIVER_NUMBER"
            },
            {
                "id":             "caPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      20,
                "bindValue":      "caPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "caLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "caLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            },
            {
                "id":               "caSupplier",
                "elementType":      "searchableinput",
                "displayLabelID":   "SUPPLIER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "caSupplier",
                "maxlength":        30,
                "ngClickEventName": "lookupSupplier",
                "helpdoc_key":      "CA_SUPPLIER"
            },
            {
                "id":             "caSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "maxlength":      50,
                "bindValue":      "caSupPn",
                "helpdoc_key":    "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                "modLinkFrom",
                "elementType":       "dropdown",
                "displayLabelID":    "LINKED_MODULE",
                "dropdownselection": "modLinkFromList",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "query",
                "bindValue":         "modLinkFrom",
                "helpdoc_key":       "LINKED_MODULE"
            },
            {
                "id":             "modLinkSn",
                "elementType":    "number",
                "displayLabelID": "SEQUENCE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "modLinkSn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            },
            {
                "id":               "workOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "workOrder",
                "maxlength":        50,
                "ngClickEventName": "lookupWorkOrder",
                "helpdoc_key":      "WORK_ORDER"
            }
        ];
    }

    warningClickOk() {
        angular.element('#warningMessCaVoidQuery').modal('hide');
    }

    runQuery() {
        let params = Object.assign({}, this.query, { "statusList": undefined });
        if (this.query.caStatus) {
            if ( Array.isArray(this.query.caStatus) ) {
                params.caStatus = this.query.caStatus;
            } else {
                params.caStatus = [ this.query.caStatus ];
            }
        } else {
            this.warningMessage = this.vari[0].MUST_SELECT_STATUS;
            angular.element('#warningMessCaVoidQuery').modal('show');
            return;
        }

        var self = this;
        this.caVoidQueryService.runQuery(params).then(data => {
            $log.info("runQuery", data);
            if (data.message) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessCaVoidQuery').modal('show');
            } else {
                self.domain.voidGridData = data.list;
                if ( data.list.length > 0 ) {
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
                } else {
                    self.domain.currentVoidIndex = -1;
                    self.domain.currentVoidRecord = null;
                }
                self.navigateToPage("cavoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = this.newQuery();
        this.query.caStatus = this.query.statusList.map(item => item.id);
        this.initialize();
    }

    // Lookups

    lookupAssignedTo() {
        $log.info("lookupAssignedTo");
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.query.caWhoResp = rows[0].loginId;
    }

    lookupWorkOrder() {
        $log.info("lookupWorkOrder");
        openWorkOrderFindForm(this, null, null);
        angular.element('#WorkOrderFind').modal('show');
    }
    selectWorkOrderFind(row) {
        angular.element('#WorkOrderFind').modal('hide');
        this.query.workOrder = row.workOrder;
    }

    lookupPartNumber() {
        $log.info("lookupPartNumber");
        openPartNumberFindForm(this, true);
    }
    partNumberFindFormGridClickOK(rows) {
        angular.element('#partNumberQuery').modal('hide');
        this.query.caPn = rows[0].partNumber;
    }

    lookupReceiver() {
        $log.info("lookupReceiver");
        openReceiverFindForm(this);
        angular.element('#receiverQuery').modal('show');
    }
    receiverFindFormGridClickOK(row) {
        angular.element('#receiverQuery').modal('hide');
        this.query.caRecNum = row.receiverNum;
    }

    lookupSupplier() {
        $log.info("lookupSupplier");
        openSupplierFindForm(this);
        angular.element('#supplierQuery').modal('show');
    }
    supplierFindFormGridClickOK(row) {
        angular.element('#supplierQuery').modal('hide');
        this.query.caSupplier = row.supplierNumber;
    }

    lookupCommodity() {
        $log.info("lookupCommodity");
        openCommodityFindForm(this);
        angular.element('#commodityQuery').modal('show');
    }
    commodityFindFormGridClickOK(rows) {
        angular.element('#commodityQuery').modal('hide');
        this.query.caCommodity = rows[0].commRefNum;
    }

    openCaNumberFindForm () {
        angular.element( '#correctiveActionQuery' ).modal( 'show' );
        openCorrectiveActionFindForm( this, 'CA', null );
    }

    correctiveActionFindFormGridClickOK ( row ) {
        if ( row && row.canumber) {
            this.query.canumber = row.canumber;
            angular.element( '#correctiveActionQuery' ).modal( 'hide' );
        }
    }

    allOpenCaStatus(element) {
        this.query.caStatus = this.query.statusList.map(item => item.id);
        let index = this.query.caStatus.indexOf('CLS');
        this.query.caStatus.splice(index, 1);
    }

    clearCaStatus(element) {
        this.query.caStatus = [];
    }
}

export default CaVoidQueryController;
