// LINT_TAG B91EFF423DAB01A503DED869CFD30E5F18C588DFF08DE8BD15A3654888CD1377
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
        this.enums = new Enums();
        this.serialNumberListGridContainer = this.enums.UID_FORM_SERIAL_NUMBER_LIST_GRID_CONTAINER;
        this.$scope = $scope;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        // this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        childScope = this;
        this.form = {};
        this.siteCodesList = [];
    }

    initialize (rows, allowConfirm) {
        this.form = {};
        this.userData = this.dataService.getUser().getUserData();
        if (!this.serialNumberListGridConfig) {
            this.serialNumberListGridConfig = this.getSerialNumberListGridConfig(this);
        }
        this.serialNumberListGridData = angular.copy(rows);
        for (let row of this.serialNumberListGridData) {
            if (row.dateUidConfirmed) {
                row.dateUidConfirmed = new Date(row.dateUidConfirmed);
            }
        }
        this.generateEnabled = false;
        this.applyEnabled = false;
        this.cancelEnabled = false;
        this.confirmEnabled = false;
        this.printEnabled = false;
        this.clearEnabled = false;
        this.confirmFailed = true;
        this.allowConfirm = allowConfirm;
        this.selectedRow = null;
        this.form.cageCode = 'D';
        this.form.obtainFrom = 'BUSINESS_UNIT';
        this.siteCodesList = [];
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
            } else {
                this.customerData = {};
            }
            this.setColumns();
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
            } else {
                this.gVendor = {};
                this.siteCodesList = [];
            }
            this.setColumns();
        });
    }

    getEncodedCageCode (cageCode) {
        switch (cageCode) {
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

    generateUid(partNumber, serialNumber) {
        let uidDelimiter = '\x1D';
        if (this.userData.businessUnitObj.uidDelimiter) {
            uidDelimiter = this.userData.businessUnitObj.uidDelimiter;
        }
        let encodedCageCode = this.getEncodedCageCode(this.form.cageCode);
        return {
            "storedUid":       "[)>06" + encodedCageCode + this.enterpriseIdentifier + '1P' + partNumber + 'S' + serialNumber,
            // "rawUid":          "[)>"" + '\x1E' + "06" + uidDelimiter + encodedCageCode + this.enterpriseIdentifier + uidDelimiter + '1P' + partNumber + uidDelimiter + 'S' + serialNumber + '\x1E\x04',
            "rawUid":          "[)>06" + encodedCageCode + this.enterpriseIdentifier + uidDelimiter + '1P' + partNumber + uidDelimiter + 'S' + serialNumber + '\x1E\x04',
            "concatenatedUid": "[)>06" + this.issuingAgencyCode + partNumber + serialNumber
        };
    }

    clickPrint () {
        this.form.uidLabelWithBarcode = 'T';
        angular.element('#labelStyles').modal('show');
    }

    clickLabelStyleOk () {
        this.downloadLabel();
    }

    downloadLabel () {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'generateUidLabel';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForLabel();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    extractEnterpriseIdentifier (rawUid) {
        let uidDelimiter = '\x1D';
        if (this.userData.businessUnitObj.uidDelimiter) {
            uidDelimiter = this.userData.businessUnitObj.uidDelimiter;
        }
        let parts = rawUid.split(/17V|12V|3V|7L|18V/, 2);
        if (parts.length > 1) {
            parts = parts[1].split(uidDelimiter, 1);
            return parts[0];
        }
        return parts[0];
    }

    prepParamsForLabel () {
        let params = {
            "enterpriseIdentifier": this.extractEnterpriseIdentifier(this.selectedRow.rawUid),
            "partNumber":           this.selectedRow.partNumber,
            "serialNumber":         this.selectedRow.serialNumber,
            "rawUid":               this.selectedRow.rawUid,
            "withBarcode":          this.form.uidLabelWithBarcode,
            "businessUnit":         this.userData.businessUnit
        };

        return params;
    }

    clickGenerate() {
        if (!this.enterpriseIdentifier || !this.issuingAgencyCode) {
            this.messageDialogBoxService.show(this.vari[0].ENTERPRISE_IDENTIFIER_AND_AGENCY_CODE_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            row.uids = this.generateUid(row.partNumber, row.serialNumber);
        }
        this.updateStateForRow();
    }

    clickApply() {
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            row.storedUid = row.uids.storedUid;
            row.rawUid = row.uids.rawUid;
            row.concatenatedUid = row.uids.concatenatedUid;
            this.form.storedUid = row.storedUid;
            delete row.uids;
            parentScope.applyUidRow(row);
        }
        this.updateStateForRow();
    }

    clickCancel() {
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            row.uids = null;
        }
        this.updateStateForRow();
    }

    clickConfirm() {
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            if (this.form.storedUid == this.form.scannedUid) {
                this.messageDialogBoxService.show(this.vari[0].UID_BARCODE_DOES_MATCH, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                    row.uidConfirmed = 'T';
                    row.whoUidConfirmed = this.userData.loginId;
                    row.dateUidConfirmed = new Date();
                    parentScope.confirmUidRow(row);
                    this.updateStateForRow();
                });
            } else {
                this.messageDialogBoxService.show(this.vari[0].UID_BARCODE_DOES_NOT_MATCH, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                    this.timeout(() => {
                        $('#scannedUid').focus();
                        this.confirmFailed = true;
                        this.updateStateForRow();
                    }, 10);
                });
            }
        }
    }

    clickClear() {
        this.messageDialogBoxService.show(this.vari[0].DO_YOU_WISH_TO_CLEAR_UID, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let dataGrid = getGridInstance(this.serialNumberListGridContainer);
                let rows = dataGrid.getSelectedRowsData();
                for (let row of rows) {
                    row.uids = null;
                    row.storedUid = null;
                    row.rawUid = null;
                    row.concatenatedUid = null;
                    row.uidConfirmed = 'F';
                    row.whoUidConfirmed = null;
                    row.dateUidConfirmed = null;
                    parentScope.clearUidRow(row);
                }
                this.form.storedUid = null;
                this.confirmFailed = false;
                this.updateStateForRow();
            }
        });
    }

    scannedUidChanged () {
        this.confirmFailed = false;
        this.updateStateForRow();
    }

    setEnterpriseIdentifier () {
        if (this.form.obtainFrom == 'BUSINESS_UNIT') {
            this.enterpriseIdentifier = this.userData.businessUnitObj.enterpriseIdentifier;
            this.form.buEnterpriseIdentifier = this.enterpriseIdentifier;
            this.form.customerEnterpriseIdentifier = null;
            this.form.supplierEnterpriseIdentifier = null;
        } else if (this.form.obtainFrom == 'CUSTOMER') {
            this.enterpriseIdentifier = this.customerData ? this.customerData.enterpriseIdentifier : null;
            this.form.customerEnterpriseIdentifier = this.enterpriseIdentifier;
            this.form.buEnterpriseIdentifier = null;
            this.form.supplierEnterpriseIdentifier = null;
        } else {
            this.enterpriseIdentifier = this.gVendor ? this.gVendor.enterpriseIdentifier : null;
            this.form.supplierEnterpriseIdentifier = this.enterpriseIdentifier;
            this.form.buEnterpriseIdentifier = null;
            this.form.customerEnterpriseIdentifier = null;
        }
    }

    setIssuingAgencyCode () {
        if (this.form.obtainFrom == 'BUSINESS_UNIT') {
            this.issuingAgencyCode = this.userData.businessUnitObj.issuingAgencyCode;
            this.form.buIssuingAgencyCode = this.issuingAgencyCode;
            this.form.customerIssuingAgencyCode = null;
            this.form.supplierIssuingAgencyCode = null;
        } else if (this.form.obtainFrom == 'CUSTOMER') {
            this.issuingAgencyCode = this.customerData ? this.customerData.issuingAgencyCode : null;
            this.form.customerIssuingAgencyCode = this.issuingAgencyCode;
            this.form.buIssuingAgencyCode = null;
            this.form.supplierIssuingAgencyCode = null;
        } else {
            this.issuingAgencyCode = this.gVendor ? this.gVendor.issuingAgencyCode : null;
            this.form.supplierIssuingAgencyCode = this.issuingAgencyCode;
            this.form.buIssuingAgencyCode = null;
            this.form.customerIssuingAgencyCode = null;
        }
    }

    getSerialNumberListGridConfig() {
        let self = this;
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
                self.selectedRow = e.component.getSelectedRowsData()[0];
                self.confirmFailed = false;
                self.updateStateForRow();
            } else {
                e.component.selectRows(self.selectedRow, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            self.selectedRow = e.component.getSelectedRowsData()[0];
            self.confirmFailed = false;
            self.updateStateForRow();
        };
        gridConfig.onRowClick = (e) => {
            e.component.selectRows(e.key, false);
        };
        return gridConfig;
    }

    updateStateForRow () {
        let row = this.selectedRow;
        if (row) {
            this.form.storedUid = row.storedUid;
            if (row.storedUid) {
                this.clearEnabled = true;
                this.printEnabled = true;
            } else {
                this.clearEnabled = false;
                this.printEnabled = false;
            }
            if (row.storedUid || row.uids) {
                this.generateEnabled = false;
            } else {
                this.generateEnabled = true;
            }
            if (row.uids) {
                this.applyEnabled = true;
                this.cancelEnabled = true;
            } else {
                this.applyEnabled = false;
                this.cancelEnabled = false;
            }
            if (row.storedUid && row.uidConfirmed != 'T' && this.form.scannedUid && !this.confirmFailed) {
                this.confirmEnabled = true;
            } else {
                this.confirmEnabled = false;
            }
        } else {
            this.generateEnabled = false;
            this.clearEnabled = false;
            this.applyEnabled = false;
            this.cancelEnabled = false;
            this.confirmEnabled = false;
            this.printEnabled = false;
        }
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
                "alignment":          'center',
                "dataField":          'uidConfirmed',
                "dataType":           'boolean',
                "caption":            lang.UID_CONFIRMED,
                "calculateCellValue": (data) => data.uidConfirmed == 'T' ? true : false
            },
            {
                "alignment": 'center',
                "dataField": 'whoUidConfirmed',
                "caption":   lang.UID_CONFIRMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateUidConfirmed',
                "dateType":  'date',
                "caption":   lang.DATE_UID_CONFIRMED
            },
        ];
        return columns;
    }

    clickUidOkFunction() {
        angular.element('#uidForm').modal('hide');
        parentScope.uidFormGridClickOK();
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

export function openUidForm(pageScope, rows, allowConfirm = true) {
    angular.element('#uidForm').modal('show');
    parentScope = pageScope;
    childScope.initialize(rows, allowConfirm);
}

export default UidFormController;
