'use strict';
import $log from 'hlog';
import NcVoidController from '../ncVoid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';

class NcVoidQueryController extends NcVoidController {
    constructor(ncVoidQueryService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('ncVoidQuery', dataService, ncvoiddomain, ncVoidListService, $state, $stateParams, $q, $scope, $compile, $timeout);
        $log.info("NcVoidQueryController");
        this.ncVoidQueryService = ncVoidQueryService;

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
                "id": "ncnumber",
                "elementType": "QBinput",
                "displayLabelID": "NC_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncnumber"
            },
            {
                "id": "ncStatus",
                "elementType": "QBchoicemulti",
                "displayLabelID": "NC_STATUS",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "dropdownselection": "statusList",
                "bindValue": "ncStatus",
                "ngClickEvent2": "findPart"
            },
            {
                "id": "ncPn",
                "elementType": "QBfindtext",
                "displayLabelID": "PART_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncPn",
                "ngClickEvent2": "findPart"
            },
            {
                "id": "ncCommodity",
                "elementType": "QBfindtext",
                "displayLabelID": "COMMODITY_CODE",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncCommodity",
                "ngClickEvent2": "findCommodity"
            },
            {
                "id": "ncWhoResp",
                "elementType": "QBfindtext",
                "displayLabelID": "ASSIGNED_TO",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncWhoResp",
                "ngClickEvent2": "findLogin"
            },
            {
                "id": "ncRecNum",
                "elementType": "QBfindtext",
                "displayLabelID": "RECEIVER_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncRecNum",
                "ngClickEvent2": "findReceiver"
            },
            {
                "id": "ncPo",
                "elementType": "QBinput",
                "displayLabelID": "PO_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncPo"
            },
            {
                "id": "ncLn",
                "elementType": "QBinput",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncLn"
            },
            {
                "id": "ncSupplier",
                "elementType": "QBfindtext",
                "displayLabelID": "SUPPLIER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncSupplier",
                "ngClickEvent2": "findSupplier"
            },
            {
                "id": "ncSupPn",
                "elementType": "QBinput",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncSupPn"
            },
            {
                "id": "ncFailChain",
                "elementType": "QBinput",
                "displayLabelID": "FAIL_CHAIN",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncFailChain"
            },
            {
                "id": "ncReferenceDoc",
                "elementType": "QBinput",
                "displayLabelID": "REFERENCE_DOCUMENT",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "ncReferenceDoc"
            },
            {
                "id": "workOrder",
                "elementType": "QBfindtext",
                "displayLabelID": "WORK_ORDER",
                "showLabel": true,
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "query",
                "bindValue": "workOrder",
                "ngClickEvent2": "findWorkOrder"
            }
        ];
    }

    warningClickOk() {
        angular.element('#warningMessNcVoidQuery').modal('hide');
    }

    runQuery() {
        let params = Object.assign({}, this.query, { statusList: undefined });
        if (this.query.ncStatus) {
            if ( Array.isArray(this.query.ncStatus) ) {
                params.ncStatus = this.query.ncStatus;
            } else {
                params.ncStatus = [this.query.ncStatus];
            }
        } else {
            this.warningMessage = this.vari[0].MUST_SELECT_STATUS;
            angular.element('#warningMessNcVoidQuery').modal('show');
            return;
        }
            
        var self = this;
        this.ncVoidQueryService.runQuery(params).then(data => {
            $log.info("runQuery", data);
            if (data.message) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessNcVoidQuery').modal('show');
            } else {
                self.domain.voidGridData = data.list;
                self.navigateToPage("ncvoidlist", null, false);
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
        this.query.ncWhoResp = rows[0].loginId;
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
        this.query.ncPn = rows[0].partNumber;
    }

    lookupReceiver() {
        $log.info("lookupReceiver");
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

}

export default NcVoidQueryController;