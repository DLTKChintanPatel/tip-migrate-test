// LINT_TAG F9E3945994639B529B10958703913E1FB5CEC85CF1422C5DFA0C7837211077D3
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import { openSupplierFindForm } from '../supplierFindForm/supplierFindForm.controller';
import { openCustomerFindForm } from '../customerFindForm/customerFindForm.controller';
import supplierFindForm from '../supplierFindForm/supplierFindForm';
import Enums from '../enums';

var parentScope = {};
var childScope = {};

class UidFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService, messageDialogBoxService) {
        this.name = 'uidForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.serialNumberListGridContainer = 'serialNumberListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        // this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        childScope = this;
        this.form = {};
    }

    initialize (partNumber, serialNumbers) {
        this.form = {};
        this.userData = this.dataService.getUser().getUserData();
        this.partNumber = partNumber;
        this.serialNumbers = serialNumbers;
        this.serialNumberListGridConfig = null;
        this.serialNumberListGridData = [];
        this.generateEnabled = false;
        this.applyEnabled = false;
        this.cancelEnabled = false;
        this.confirmEnabled = false;
        this.enterpriseIdentifierEnable = this.userData.businessUnitObj.generateUidSnAssign == 'T';
        let params = {
            "partNumber":   this.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getItemMaster(params).then(result => result.data).then(data => {
            if (this.userData.businessUnitObj.genUidOnlyUidTraceParts == 'T') {
                this.enterpriseIdentifierEnable = this.enterpriseIdentifierEnable && data.traceByUid == 'T';
            }
        });
        this.form.cageCode = 'D';
        this.form.obtainFrom = 'BUSINESS_UNIT';
        this.setColumns();
    }

    setColumns () {
        this.setMainColumn();
        this.setEnterpriseIdentifier();
        this.setIssuingAgencyCode();
    }

    setMainColumn () {
        if (this.form.obtainFrom == 'BUSINESS_UNIT') {
            this.form.businessUnit = this.userData.businessUnit;
            this.form.customer = null;
            this.form.supplier = null;
        } else if (this.form.obtainFrom == 'CUSTOMER') {
            this.form.businessUnit = null;
            this.form.supplier = null;
        } else {
            this.form.businessUnit = null;
            this.form.customer = null;
        }
    }

    getCustomer() {
        let params = {
            "customerNumber": this.form.customer,
            "businessUnit":   this.userData.businessUnit
        };
        return this.dataService.getCustomerData(params).then(result => result.data).then(data => {
            if (!data.message) {
                this.customerData = data;
                this.setColumns();
            }
        });
    }

    getSupplier() {
        let params = {
            "supplier":           this.form.supplier,
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit
        };
        return this.dataService.getSupplierSiteCodes(params).then(result => result.data).then(data => {
            if (!data.message) {
                this.gVendor = data.gVendor;
                this.siteCodesList = data.siteCodes;
                this.setColumns();
            }
        });
    }

    getEncodedCageCode () {
        switch (this.form.cageCode) {
            case "D":
                return '17V';
            case "LD":
                return '7L';
            case "UN":
                return '12V';
            default:
                return '';
        }
    }

    generateUid(serialNumber) {
        let uidDelimiter = '\x1D';
        if (this.userData.businessUnitObj.uidDelimiter) {
            uidDelimiter = this.userData.businessUnitObj.uidDelimiter;
        }
        let encodedCageCode = this.getEncodedCageCode();
        return {
            "storedUid":       "[}>06" + encodedCageCode + this.enterpriseIdentifier + '1P' + this.partNumber + 'S' + serialNumber,
            "rawUid":          "[)>06" + encodedCageCode + this.enterpriseIdentifier + uidDelimiter + '1P' + this.partNumber + uidDelimiter + 'S' + serialNumber + '\x1E\x04',
            "concatenatedUid": "[}>06" + this.form.cageCode + this.partNumber + serialNumber
        };
    }

    clickGenerate() {
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            row.uids = generateUid(row.serialNumber);
        }
        this.cancelEnabled = true;
        this.applyEnabled = true;
    }

    clickApply() {
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            parentScope.saveUids(this.partNumber, row.serialNumber, row.uids);
            row.storedUid = row.uids.storedUid;
            delete row.uids;
        }
        this.cancelEnabled = false;
        this.applyEnabled = false;
    }

    clickConfirm() {
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            if (this.form.storedUid == this.form.scannedUid) {
                this.messageDialogBoxService.show(this.vari[0].UID_BARCODE_DOES_MATCH, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                    row.whoConfirmed = this.userData.loginId;
                    row.dateConfirmed = new Date();
                });
            } else {
                this.messageDialogBoxService.show(this.vari[0].UID_BARCODE_DOES_NOT_MATCH, this.enums.MESSAGE_DIALOG_BOX).then(choice => {
                    this.timeout(() => {
                        $('#scannedUid').focus();
                    }, 10);
                });
            }
        }
        this.confirmEnabled = false;
    }

    clickClear() {
        this.messageDialogBoxService.show(this.vari[0].DO_YOU_WISH_TO_CLEAR_UID, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let dataGrid = getGridInstance(this.serialNumberListGridContainer);
                let rows = dataGrid.getSelectedRowsData();
                for (let row of rows) {
                    parentScope.clearUids(this.partNumber, row.serialNumber);
                    row.storedUid = null;
                    row.confirmed = false;
                    row.whoConfirmed = null;
                    row.dateConfirmed = null;
                }
                this.clearEnabled = false;
                this.cancelEnabled = false;
            }
        });
    }

    scannedUidChanged () {
        if (this.form.scannedUid) {
            let dataGrid = getGridInstance(this.serialNumberListGridContainer);
            let rows = dataGrid.getSelectedRowsData();
            this.confirmedEnabled = false;
            for (let row of rows) {
                if (!row.confirmed) {
                    this.confirmEnabled = true;
                }
            }
        } else {
            this.confirmEnabled = false;
        }
    }

    setEnterpriseIdentifier () {
        if (this.form.obtainFrom == 'BUSINESS_UNIT') {
            this.enterpriseIdentifier = this.userData.businessUnitObj.enterpriseIdentifier;
            this.form.buEnterpriseIdentifier = this.enterpriseIdentifier;
            this.form.customerEnterpriseIdentifier = null;
            this.form.supplierEnterpriseIdentifier = null;
        } else if (this.form.obtainFrom == 'CUSTOMER') {
            this.enterpriseIdentifier = this.customerData.enterpriseIdentifier;
            this.form.customerEnterpriseIdentifier = this.enterpriseIdentifier;
            this.form.buEnterpriseIdentifier = null;
            this.form.supplierEnterpriseIdentifier = null;
        } else {
            this.enterpriseIdentifier = this.gVendor.enterpriseIdentifier;
            this.form.supplierEnterpriseIdentifier = this.enterpriseIdentifier;
            this.form.buEnterpriseIdentifier = null;
            this.form.customerEnterpriseIdentifier = null;
        }
    }

    setIssuingAgencyCode () {
        if (this.form.obtainFrom == 'BUSINESS_UNIT') {
            this.issuingAgencyCode = this.userData.businessUnitObj.issuingAgencyCode;
            this.form.buIssuingAgencyCode = this.issuingAgencyCode;
            this.form.customerIssuingAgency = null;
            this.form.supplierIssuingAgency = null;
        } else if (this.form.obtainFrom == 'CUSTOMER') {
            this.issuingAgencyCode = this.customerData.issuingAgencyCode;
            this.form.customerIssuingAgency = this.issuingAgencyCode;
            this.form.buIssuingAgency = null;
            this.form.supplierIssuingAgency = null;
        } else {
            this.issuingAgencyCode = this.gVendor.issuingAgencyCode;
            this.form.supplierIssuingAgency = this.issuingAgencyCode;
            this.form.buIssuingAgency = null;
            this.form.customerIssuingAgency = null;
        }
    }

    getSerialNumberListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSerialNumberListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady');
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.selectedRow = e.component.getSelectedRowsData()[0];
                if (this.selectedRow.storedUid) {
                    this.generateEnabled = false;
                } else {
                    this.generateEnabled = true;
                }
            } else {
                e.component.selectRow(this.selectedRow, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedRow = e.component.getSelectedRowsData()[0];
            this.form.storedUid = this.selectedRow.storedUid;
            if (this.selectedRow.storedUid) {
                this.generateEnabled = false;
                this.clearEnabled = true;
            } else {
                this.generateEnabled = true;
                this.clearEnabled = false;
            }
            if (this.selectedRow.uids) {
                this.applyEnabled = true;
            } else {
                this.applyEnabled = false;
            }
            if (this.selectedRow.storedUid && !this.selectedRow.confirmed) {
                this.confirmEnabled = true;
            } else {
                this.confirmEnabled = false;
            }
        };
        return gridConfig;
    }

    getSerialNumberListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'confirmed',
                "dataType":  'boolean',
                "caption":   lang.CONFIRMED
            },
            {
                "alignment": 'center',
                "dataField": 'whoConfirmed',
                "caption":   lang.WHO_CONFIRMED
            },
            {
                "alignment": 'center',
                "dataField": 'dateConfirmed',
                "caption":   lang.DATE_CONFIRMED
            },
        ];
        return columns;
    }

    clickUidOkFunction() {
        angular.element('#uidForm').modal('hide');
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let selectedRow = dataGrid.getSelectedRowsData() ? dataGrid.getSelectedRowsData()[0] : null;
        parentScope.uidFormGridClickOK(selectedRow);
    }

    uidGridClickCancel() {
    }

    openCustomerFindForm () {
        if (this.form.obtainFrom == 'CUSTOMER') {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }
    }

    customerFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.form.customer = selectedRows[0].customer;
            this.getCustomer();
        }
        angular.element('#customerQuery').modal('hide');
    }

    openSupplierFindForm () {
        if (this.form.obtainFrom == 'SUPPLIER') {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.form.supplier = selectedRow.supplierNumber;
            this.getSupplier();
        }
        angular.element('#supplierQuery').modal('hide');
    }
}

export function openUidForm(pageScope, partNumber, serialNumbers) {
    parentScope = pageScope;
    childScope.initialize(partNumber, serialNumbers);
}

export default UidFormController;
