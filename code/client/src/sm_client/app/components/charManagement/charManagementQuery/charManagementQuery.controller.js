// LINT_TAG 5FD138E36A64DAEA521A925209740D3D45BB9B52FE6269F09C9960AD715EAC1D
'use strict';
import $log from 'hlog';
import CharManagementController from '../charManagement.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';

class CharManagementQueryController extends CharManagementController {
    constructor(charManagementQueryService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, charManagementService, messageDialogBoxService) {
        super("charManagementQuery", charManagementService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.charManagementQueryService = charManagementQueryService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.queryDropDown = {};
        this.initDropdownList();
    }

    queryCharManagementList() {
        let params = {
            "rStatus":        this.domain.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "drawingNo":      this.domain.queryData.drawingNo,
            "drawingRev":     this.domain.queryData.drawingRev,
            "partNumber":     this.domain.queryData.partNumber,
            "partRevision":   this.domain.queryData.partRevision,
            "supplier":       this.domain.queryData.supplier,
            "siteCode":       this.domain.queryData.siteCode,
            "customerNumber": this.domain.queryData.customerNumber,
            "manufacturer":   this.domain.queryData.manufacturer,
            "poNumber":       this.domain.queryData.poNumber,
            "poLine":         this.domain.queryData.poLine,
            "operationCode":  this.domain.queryData.operationCode,
            "stepOrder":      this.domain.queryData.stepOrder,
            "processCode":    this.domain.queryData.processCode,
            "critStatus":     this.domain.queryData.critStatus,
            "critDesc":       this.domain.queryData.critDesc,
            "uomType":        this.domain.queryData.uomType,
            "units2":         this.domain.queryData.units2,
            "stepOrderSub":   this.domain.queryData.stepOrderSub,
            "isComplete":     this.domain.queryData.charManagementStatus,
            "critCode":       this.domain.queryData.critCode,
            "refLocation":    this.domain.queryData.refLocation
        };

        this.charManagementQueryService.queryCharManagement(params).then(data => {
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.charManagementList ? data.charManagementList : [];
                this.navigateToList();
            }
        });
    }

    clearQuery() {
        this.domain.active = true;
        this.domain.queryData = {};
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partNumber = rowData[0].partNumber;
            this.domain.queryData.partRevision = rowData[0].partRevision;
        }
    }

    openSupplierFindForm() {
        this.domain.findFormLoaded.supplier = true;
        setTimeout(() => {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        this.supplierUpdated();
        this.domain.queryData.supplier = supplierRowData.supplierNumber;
    }

    supplierUpdated() {
        this.domain.queryData.siteCodeList = [];
        if (this.userData.restrictSupplier) {
            this.domain.queryData.siteCodeList = this.domain.queryData.supplier ? this.domain.queryData.supplier : [];
            this.domain.queryData.siteCodeList.sort();
        }
    }

    openCustomerFindForm() {
        this.domain.findFormLoaded.customer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.domain.queryData.customerNumber = selectedRow[0].customer;
    }

    openManufacturerFindForm() {
        this.domain.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }, 0);
    }

    manufacturerFindFormGridClickOK(selectedRow) {
        angular.element('#manufacturerQuery').modal('hide');
        this.domain.queryData.manufacturer = selectedRow[0].manufacturer;
    }

    insertPoNumber() {
        this.domain.findFormLoaded.poNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this, false);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        this.domain.queryData.poNumber = selectedRow[0].poNumber;
    }

    openOperationFindForm() {
        this.domain.findFormLoaded.operation = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {};
            openOperationFindForm(this, findFormParams);
            angular.element('#OperationFind').modal('show');
        }, 0);
    }

    selectOperationFind(selectedRow) {
        angular.element('#OperationFind').modal('hide');
        if (selectedRow && selectedRow[0]) {
            this.domain.queryData.operationCode = selectedRow[0].operationCode;
        }
    }

    openProcessCodeFindForm() {
        this.domain.findFormLoaded.processCode = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#processCodeQuery').modal('show');
            openProcessCodeFindForm(this);
        }, 0);
    }

    processCodeFindFormGridClickOK(selectedRow) {
        angular.element('#processCodeQuery').modal('hide');
        this.domain.queryData.processCode = selectedRow[0].processCode;
    }

    initDropdownList() {
        this.queryDropDown.uomTypeList = [
            {
                "id":   "A",
                "name": "Any"
            },
            {
                "id":   "M",
                "name": "Metric"
            },
            {
                "id":   "I",
                "name": "Imperial"
            } ];

        this.queryDropDown.siteCodeList = [];
        this.queryDropDown.statusList = [
            {
                "id":   "N",
                "name": "NEW"
            },
            {
                "id":   "F",
                "name": "WIP"
            },
            {
                "id":   "T",
                "name": "CMP"
            } ];
    }
}

export default CharManagementQueryController;
