// LINT_TAG 2383BE40C9E2E06052288B63C331490009D0CC9BA743E48FE898DD8EAAF06889
'use strict';
import $log from 'hlog';
import DMVoidDocumentController from '../dmVoidDocument.controller';

import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openReceiverFindForm } from '../../../common/receiverFindForm/receiverFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';

class DMVoidDocumentQueryController extends DMVoidDocumentController {
    constructor(dmVoidDocumentQueryService, dataService, $state, dmvoiddocumentdomain, $stateParams, $q, $scope, $timeout) {
        super('dmVoidDocumentQuery', dataService, dmvoiddocumentdomain, dmVoidDocumentQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        // this.dataService = dataService;
        // this.scope = $scope;
        // this.domain = dmvoiddocumentdomain;
        this.dmVoidDocumentQueryService = dmVoidDocumentQueryService;

        this.query = this.newQuery();

        this.initialize();
        
    }

    initialize() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [this.criticalView];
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
            { "id": "SPR", "name": this.getVariMessage('SPR') },
            { "id": "WCA", "name": this.getVariMessage('WCA') },
            { "id": "WPD", "name": this.getVariMessage('WPD') },
            { "id": "WD", "name": this.getVariMessage('WD') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id": "dmnumber",
                "elementType": "input",
                "displayLabelID": "DM_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmnumber"
            },
            {
                "id": "dmStatus",
                "elementType": "dropdownMulti",
                "displayLabelID": "DM_STATUS",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "dropdownselection": "statusList",
                "bindValue": "dmStatus"
            },
            {
                "id": "dmPn",
                "elementType": "searchableinput",
                "displayLabelID": "PART_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmPn",
                "ngClickEventName": "lookupPartNumber"
            },
            {
                "id": "dmCommodity",
                "elementType": "searchableinput",
                "displayLabelID": "COMMODITY_CODE",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmCommodity",
                "ngClickEventName": "lookupCommodity"
            },
            {
                "id": "dmWhoResp",
                "elementType": "searchableinput",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmWhoResp",
                "ngClickEventName": "lookupAssignedTo"
            },
            {
                "id": "dmRecNum",
                "elementType": "searchableinput",
                "displayLabelID": "RECEIVER_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmRecNum",
                "ngClickEventName": "lookupReceiver"
            },
            {
                "id": "dmPo",
                "elementType": "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmPo"
            },
            {
                "id": "dmLn",
                "elementType": "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmLn"
            },
            {
                "id": "dmSupplier",
                "elementType": "searchableinput",
                "displayLabelID": "SUPPLIER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmSupplier",
                "ngClickEventName": "lookupSupplier"
            },
            {
                "id": "dmSupPn",
                "elementType": "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmSupPn"
            },
            {
                "id": "dmFailChain",
                "elementType": "input",
                "displayLabelID": "FAIL_CHAIN",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmFailChain"
            },
            {
                "id": "dmReferenceDoc",
                "elementType": "input",
                "displayLabelID": "REFERENCE_DOCUMENT",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "dmReferenceDoc"
            },
            {
                "id": "workOrder",
                "elementType": "searchableinput",
                "displayLabelID": "WORK_ORDER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "workOrder",
                "ngClickEventName": "lookupWorkOrder"
            }
        ];
    }

    warningClickOk() {
        angular.element('#warningMessDMVoidDocumentQuery').modal('hide');
    }

    runQuery() {
        let params = Object.assign({}, this.query, { statusList: undefined });
        if (this.query.dmStatus) {
            if ( Array.isArray(this.query.dmStatus) ) {
                params.dmStatus = this.query.dmStatus;
            } else {
                params.dmStatus = [this.query.dmStatus];
            }
        } else {
            this.warningMessage = this.vari[0].MUST_SELECT_STATUS;
            angular.element('#warningMessDMVoidDocumentQuery').modal('show');
            return;
        }
            
        var self = this;
        this.dmVoidDocumentQueryService.runQuery(params).then(data => {
            $log.info("runQuery", data);
            if (data.message) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessDMVoidDocumentQuery').modal('show');
            } else {
                self.domain.voidGridData = data.list;
                if ( data.list.length > 0 ) {
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
                } else {
                    self.domain.currentVoidIndex = -1;
                    self.domain.currentVoidRecord = null;
                }
                self.navigateToPage("dmvoiddocumentlist", null, false);
            }
        });

    }

    clearQuery() {
        this.query = this.newQuery();
    }

    // Lookups

    lookupAssignedTo() {
        $log.info("lookupAssignedTo");
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.query.dmWhoResp = rows[0].loginId;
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
        openPartNumberFindForm(this, true)
        angular.element('#partNumberQuery').modal('show');
    }
    partNumberFindFormGridClickOK(rows) {
        angular.element('#partNumberQuery').modal('hide');
        this.query.dmPn = rows[0].partNumber;
    }

    lookupReceiver() {
        $log.info("lookupReceiver");
        openReceiverFindForm(this);
    }
    receiverFindFormGridClickOK(row) {
        angular.element('#receiverQuery').modal('hide');
        this.query.dmRecNum = row.receiverNum;
    }

    lookupSupplier() {
        $log.info("lookupSupplier");
        openSupplierFindForm(this);
        angular.element('#supplierQuery').modal('show');
    }
    supplierFindFormGridClickOK(row) {
        angular.element('#supplierQuery').modal('hide');
        this.query.dmSupplier = row.supplierNumber;
    }

    lookupCommodity() {
        $log.info("lookupCommodity");
        openCommodityFindForm(this);
        angular.element('#commodityQuery').modal('show');
    }
    commodityFindFormGridClickOK(rows) {
        angular.element('#commodityQuery').modal('hide');
        this.query.dmCommodity = rows[0].commRefNum;
    }

}

export default DMVoidDocumentQueryController;