// LINT_TAG C0DB225483CE609FF4328852B9A5B83D032CF9C59F83C12F3AC79D0D5920121B
'use strict';
import $log from 'hlog';
import NcVoidController from '../ncVoid.controller';

import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class NcVoidQueryController extends NcVoidController {
    constructor(ncVoidQueryService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $timeout) {
        super('ncVoidQuery', dataService, ncvoiddomain, ncVoidQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        // this.dataService = dataService;
        // this.scope = $scope;
        // this.domain = ncvoiddomain;
        this.ncVoidQueryService = ncVoidQueryService;

        this.query = this.newQuery();
        this.allOpenNcStatus();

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
                "id":             "ncnumber",
                "elementType":    "input",
                "displayLabelID": "NC_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "ncnumber",
                "helpdoc_key":    "NC_NUMBER",
                "maxlength":      10
            },
            {
                "id":                "ncStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "NC_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "query",
                "dropdownselection": "statusList",
                "bindValue":         "ncStatus",
                "allOpenEventName":  "allOpenNcStatus",
                "maxlength":         3,
                "clearEventName":    "clearNcStatus"
            },
            {
                "id":               "ncPn",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "ncPn",
                "ngClickEventName": "lookupPartNumber",
                "helpdoc_key":      "PART_NUMBER",
                "maxlength":        50
            },
            {
                "id":               "ncCommodity",
                "elementType":      "searchableinput",
                "displayLabelID":   "COMMODITY_CODE",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "ncCommodity",
                "ngClickEventName": "lookupCommodity",
                "helpdoc_key":      "COMMODITY_CODE",
                "maxlength":        81
            },
            {
                "id":               "ncWhoResp",
                "elementType":      "mixedcasesearchableinput",
                "displayLabelID":   "ASSIGNED_TO",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "ncWhoResp",
                "ngClickEventName": "openPersonApprovalGroupFindForm",
                "helpdoc_key":      "ASSIGNED_TO",
                "maxlength":        10
            },
            {
                "id":               "ncRecNum",
                "elementType":      "searchableinput",
                "displayLabelID":   "RECEIVER_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "ncRecNum",
                "ngClickEventName": "lookupReceiver",
                "helpdoc_key":      "RECEIVER_NUMBER",
                "maxlength":        50
            },
            {
                "id":             "ncPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "ncPo",
                "helpdoc_key":    "PO_NUMBER",
                "maxlength":      20
            },
            {
                "id":             "ncLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "ncLn",
                "helpdoc_key":    "PO_LINE_NUMBER",
                "maxlength":      10
            },
            {
                "id":               "ncSupplier",
                "elementType":      "searchableinput",
                "displayLabelID":   "SUPPLIER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "query",
                "bindValue":        "ncSupplier",
                "ngClickEventName": "lookupSupplier",
                "helpdoc_key":      "SUPPLIER",
                "maxlength":        30
            },
            {
                "id":             "ncSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "ncSupPn",
                "helpdoc_key":    "SUPPLIER_PART_NUMBER",
                "maxlength":      50
            },
            {
                "id":             "ncFailChain",
                "elementType":    "input",
                "displayLabelID": "FAIL_CHAIN",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "ncFailChain",
                "helpdoc_key":    "FAILURE_CHAIN",
                "maxlength":      7
            },
            {
                "id":             "ncReferenceDoc",
                "elementType":    "input",
                "displayLabelID": "REFERENCE_DOCUMENT",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "query",
                "bindValue":      "ncReferenceDoc",
                "helpdoc_key":    "REFERENCE_DOCUMENT",
                "maxlength":      15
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
                "ngClickEventName": "lookupWorkOrder",
                "helpdoc_key":      "WORK_ORDER",
                "maxlength":        50
            }
        ];
    }

    warningClickOk() {
        angular.element('#warningMessNcVoidQuery').modal('hide');
    }

    runQuery() {
        let params = Object.assign({}, this.query, { "statusList": undefined });
        if (this.query.ncStatus) {
            if ( Array.isArray(this.query.ncStatus) ) {
                params.ncStatus = this.query.ncStatus;
            } else {
                params.ncStatus = [ this.query.ncStatus ];
            }
        } else {
            this.warningMessage = this.vari[0].MUST_SELECT_STATUS;
            angular.element('#warningMessNcVoidQuery').modal('show');
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        var self = this;
        this.ncVoidQueryService.runQuery(params).then(data => {
            $log.info("runQuery", data);
            if (data.message) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessNcVoidQuery').modal('show');
            } else {
                self.domain.originalGridData = data.list;
                if ( data.list.length > 0 ) {
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.originalGridData[self.domain.currentVoidIndex];
                } else {
                    self.domain.currentVoidIndex = -1;
                    self.domain.currentVoidRecord = null;
                }
                self.navigateToPage("ncvoidlist", null, false);
            }
        });
    }

    clearQuery() {
        this.query = this.newQuery();
        this.assignUILayoutDataSources(this.criticalView);
    }

    // Lookups

    openPersonApprovalGroupFindForm() {
        $log.info("lookupAssignedTo");
        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false);
    }

    approvalGroupFindFormGridClickOK(selectedRow) {
        angular.element('#findAssigneeModel').modal('hide');
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp) {
                this.query.ncWhoResp = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.query.ncWhoResp = selectedRow[0].loginId;
            }
        }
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
        this.query.ncPn = rows[0].partNumber;
    }

    lookupReceiver() {
        angular.element( '#receiverQuery' ).modal( 'show' );
        openReceiverFindForm(this);
    }
    receiverFindFormGridClickOK(row) {
        angular.element('#receiverQuery').modal('hide');
        this.query.ncRecNum = row.receiverNum;
    }

    lookupSupplier() {
        $log.info("lookupSupplier");
        openSupplierFindForm(this);
        angular.element('#supplierQuery').modal('show');
    }
    supplierFindFormGridClickOK(row) {
        angular.element('#supplierQuery').modal('hide');
        this.query.ncSupplier = row.supplierNumber;
    }

    lookupCommodity() {
        $log.info("lookupCommodity");
        openCommodityFindForm(this);
        angular.element('#commodityQuery').modal('show');
    }
    commodityFindFormGridClickOK(rows) {
        angular.element('#commodityQuery').modal('hide');
        this.query.ncCommodity = rows[0].commRefNum;
    }

    allOpenNcStatus(element) {
        this.query.ncStatus = this.query.statusList.map(item => item.id);
        let index = this.query.ncStatus.indexOf('CLS');
        this.query.ncStatus.splice(index, 1);
    }

    clearNcStatus(element) {
        this.query.ncStatus = [];
    }
}

export default NcVoidQueryController;