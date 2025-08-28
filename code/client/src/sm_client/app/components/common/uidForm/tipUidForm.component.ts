// LINT_TAG 8F27197EE3792AE4AAD6678698CCDF2DE6E10C18AC4B1FBCBA90E6E7ACAD7AFB
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../enums-angular';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { Enums } from '../enums-angular';
import { CustomerFindFormComponent } from '../findFormAngular/customerFindForm/customerFindForm.component';
import { SupplierFindFormComponent } from '../findFormAngular/supplierFindForm/supplierFindForm.component';
import { FindFormComponent } from '../findFormAngular/genericFindForm/findForm.component';
import { FindFormGridComponent } from '../findFormAngular/genericFindForm/findFormGrid/findFormGrid.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

var childScope:any = {};
var parentScope:any = {};
@Component({
    selector: 'tip-uid-form',
    templateUrl: './tipUidForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        CustomerFindFormComponent,
        SupplierFindFormComponent
    ]
})
export class TipUidFormComponent implements OnInit {
     @Input() lang: any;
    // @Input() parentScope: any;
    name: string;
    angularDataService: AngularDataService;
    serialNumberListGridContainer: string;
    tipSharedService: TipSharedService;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any;
    form: any;
    gVendor: any;
    gVendorSitesList: any[];
    viewOnly: boolean;
    userData: any;
    serialNumberListGridConfig: TipGridConfig<any>;
    serialNumberListGridData: any[];
    generateEnabled: boolean;
    cancelEnabled: boolean;
    applyEnabled: boolean;
    confirmEnabled: boolean;
    printEnabled: boolean;
    clearEnabled: boolean;
    confirmFailed: boolean;
    allowConfirm: any;
    selectedRow: any;
    fromModule: any;
    riSupplier: any;
    riSiteCode: any;
    savedRow: any[];
    customerData: any;
    enterpriseIdentifier: string;
    issuingAgencyCode: string;
    supplier: string;
    enums: Enums;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild('serialNumberGridComponent') serialNumberGridComponent: GridComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent;
    @ViewChild (SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    multiSelect: boolean;
    isScreenViewOnly: boolean;
    
    constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService, tipSharedService: TipSharedService) {
        this.name = 'uidForm';
        this.angularDataService = angularDataService;
        this.serialNumberListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.UID_FORM_SERIAL_NUMBER_LIST_GRID_CONTAINER;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.returnLanguage();
        this.userData = this.angularDataService.getUser().getUserData();
        this.enums = new Enums();
        this.form = {};
        this.gVendor = {};
        this.gVendorSitesList = [];
        this.form.gVendorSites = {};
        this.viewOnly = false;
        childScope = this;
    }

    initialize (rows, allowConfirm, fromModule, riSupplier, riSiteCode, isScreenViewOnly, customerNumber) {
        this.form = {};
        this.userData = this.angularDataService.getUser().getUserData();
        if (!this.serialNumberListGridConfig) {
            this.serialNumberListGridConfig = this.getSerialNumberListGridConfig();
        }
        this.serialNumberListGridData = lodash.cloneDeep(rows);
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
        this.fromModule = fromModule;
        this.riSupplier = riSupplier;
        this.riSiteCode = riSiteCode;
        this.gVendor = {};
        this.gVendorSitesList = [];
        this.form.gVendorSites = {};
        this.form.uidConfirmed = 'F';
        this.form.whoUidConfirmed = null;
        this.form.dateUidConfirmed = null;
        this.savedRow = [];
        this.viewOnly = isScreenViewOnly || (rows && rows[0] && rows[0].isViewOnly);
        if (this.fromModule == 'RI') {
            this.getSupplier();
        }
        if (customerNumber) {
            this.getCustomer(customerNumber);
        }
        this.setColumns();
        $('#scannedUid').focus();
        
    }

    ngOnInit(): void {
       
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
            this.form.gVendorSites = null;
        } else if (this.form.obtainFrom == 'CUSTOMER') {
            this.form.customer = this.customerData ? this.customerData.customerNumber : null;
            this.form.businessUnit = null;
            this.form.supplier = null;
            this.form.gVendorSites = null;
        } else {
            this.form.businessUnit = null;
            this.form.customer = null;
            if (this.fromModule == 'RI') {
                this.form.supplier = this.riSupplier;
            } else {
                this.form.supplier = this.gVendor.vnumber;
            }
        }
    }

    getCustomer(customerNumber) {
        let params = {
            "customerNumber": customerNumber,
            "businessUnit":   this.userData.businessUnit
        };
        return this.angularDataService.getCustomerData(params).pipe(map(response => response.body)).subscribe(data => {
            if (!data.message) {
                this.customerData = data.customer || {};
            } else {
                this.customerData = {};
            }
            this.setColumns();
        });
    }

    getSupplier() {
        let params = {
            "supplier":           this.fromModule == 'RI' ? this.riSupplier : this.supplier,
            "useForReports":      'T',
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit
        };
        return this.angularDataService.getSupplierSiteCodes(params).pipe(map(response => response.body)).subscribe(data => {
            if (!data.message) {
                this.gVendor = data.gVendor || {};
                this.supplier = data.gVendor.vnumber;
                if (this.fromModule == 'RI') {
                    this.gVendorSitesList = [];
                    this.form.gVendorSites = null;
                    for (let gVendorSites of data.gVendorSitesList) {
                        if (gVendorSites.siteCode == this.riSiteCode) {
                            this.gVendorSitesList.push(gVendorSites);
                            this.form.gVendorSites = gVendorSites;
                        }
                    }
                } else {
                    this.gVendorSitesList = data.gVendorSitesList;
                    this.form.gVendorSites = this.gVendorSitesList[0];
                }
               // angular.element('#gVendorSitesSelect').selected = this.form.gVendorSites;

            } else {
                this.gVendor = {};
                this.gVendorSitesList = [];
                this.form.gVendorSites = {};
                this.supplier = null;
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
        showModal('#labelStyles');
       // angular.element('#labelStyles').modal('show');
    }

    clickLabelStyleOk () {
        this.downloadLabel();
    }

    downloadLabel () {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'ri/generateUidLabel', fields: this.prepParamsForLabel()});
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.angularDataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'generateUidLabel';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm( form );

    //     document.body.appendChild( form );

    //     return form;
    // }

    // addFieldsToDownloadForm ( form ) {
    //     let params = this.prepParamsForLabel();

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    // }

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

    extractCageCode (rawUid) {
        let marker = rawUid.match(/17V|12V|3V|7L|18V/g)[0];
        switch (marker) {
            case "17V":
                return 'CAG';
            case "12V":
                return 'DUNS';
            case "7L":
                return "DoDAAC";
            case "3V":
                return "GS1";
            default:
                return "Other";
        }
    }

    prepParamsForLabel () {
        let params = {
            "enterpriseIdentifier": this.extractEnterpriseIdentifier(this.selectedRow.rawUid),
            "cageCode":             this.extractCageCode(this.selectedRow.rawUid),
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
        let dataGrid = this.serialNumberGridComponent.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            let uids = this.generateUid(row.partNumber, row.serialNumber);
            row.saved = lodash.cloneDeep(row);
            row.saved.storedUid = uids.storedUid;
            row.saved.rawUid = uids.rawUid;
            row.saved.concatenatedUid = uids.concatenatedUid;
        }
        this.updateStateForRow();
    }

    clickApply() {
        let dataGrid = this.serialNumberGridComponent.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            if (row.saved) {
                row.storedUid = row.saved.storedUid;
                row.rawUid = row.saved.rawUid;
                row.concatenatedUid = row.saved.concatenatedUid;
                row.uidConfirmed = row.saved.uidConfirmed;
                row.whoUidConfirmed = row.saved.whoUidConfirmed;
                row.dateUidConfirmed = row.saved.dateUidConfirmed;
                delete row.saved;
            }
            this.form.storedUid = row.storedUid;
            this.form.uidConfirmed = row.uidConfirmed;
            this.form.whoUidConfirmed = row.whoUidConfirmed;
            this.form.dateUidConfirmed = row.dateUidConfirmed;
            parentScope.saveUidRow(row);
            $('#scannedUid').focus(); 
        }
        this.updateStateForRow();
    }

    clickCancel() {
        let dataGrid = this.serialNumberGridComponent.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            if (row.saved) {
                delete row.saved;
            }
        }
        this.confirmFailed = false;
        this.updateStateForRow();
    }

    clickConfirm() {
        let dataGrid = this.serialNumberGridComponent.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            if (this.form.storedUid == this.form.scannedUid) {
                this.messageDialogBoxService.show(this.vari[0].UID_BARCODE_DOES_MATCH, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                    row.saved = lodash.cloneDeep(row);
                    row.saved.uidConfirmed = 'T';
                    row.saved.whoUidConfirmed = this.userData.loginId;
                    row.saved.dateUidConfirmed = new Date();
                    this.form.uidConfirmed = 'F';
                    this.form.whoUidConfirmed = null;
                    this.form.dateUidConfirmed = null;
                    
                    $('#scannedUid').focus();
                    this.confirmFailed = false;
                    this.updateStateForRow();
                    
                });
            } else {
                this.messageDialogBoxService.show(this.vari[0].UID_BARCODE_DOES_NOT_MATCH, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        $('#scannedUid').focus();
                        this.confirmFailed = true;
                        this.updateStateForRow();
                });
            }
        }
    }

    clickClear() {
        this.messageDialogBoxService.show(this.vari[0].DO_YOU_WISH_TO_CLEAR_UID, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let dataGrid = this.serialNumberGridComponent.getGridInstance();
                let rows = dataGrid.getSelectedRowsData();
                for (let row of rows) {
                    if (row.saved) {
                        delete row.saved;
                    }
                    row.storedUid = null;
                    row.rawUid = null;
                    row.concatenatedUid = null;
                    row.uidConfirmed = 'F';
                    row.whoUidConfirmed = null;
                    row.dateUidConfirmed = null;
                    parentScope.saveUidRow(row);
                }
                this.form.storedUid = null;
                this.form.uidConfirmed = 'F';
                this.form.whoUidConfirmed = null;
                this.form.dateUidConfirmed = null;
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
            if (this.form.cageCode == 'D') {
                this.enterpriseIdentifier = this.form.gVendorSites.entidDCageCode;
            } else if (this.form.cageCode == 'LD') {
                this.enterpriseIdentifier = this.form.gVendorSites.entidLdDoDaac;
            } else if (this.form.cageCode == 'UN') {
                this.enterpriseIdentifier = this.form.gVendorSites.entidUnDuns;
            }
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
            this.issuingAgencyCode = this.form.cageCode;
            this.form.supplierIssuingAgencyCode = this.issuingAgencyCode;
            this.form.buIssuingAgencyCode = null;
            this.form.customerIssuingAgencyCode = null;
        }
    }

    gVendorSitesChanged () {
        this.setEnterpriseIdentifier();
        this.setIssuingAgencyCode();
    }

    getSerialNumberListGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialNumberListGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getSerialNumberListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
            }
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
            if (row.storedUid || row.saved) {
                this.generateEnabled = false;
            } else {
                this.generateEnabled = true;
            }
            if (row.saved) {
                this.applyEnabled = true;
                this.cancelEnabled = true;
            } else {
                this.applyEnabled = false;
                this.cancelEnabled = false;
            }
            if (!row.saved && row.storedUid && row.uidConfirmed != 'T' && this.form.scannedUid && !this.confirmFailed) {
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

    getSerialNumberListGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn>  =[
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang["STORED_UID"]
            },
            {
                "alignment":          'center',
                "dataField":          'uidConfirmed',
                "dataType":           'boolean',
                "caption":            lang["CONFIRMED"],
                "calculateCellValue": (data) => data.uidConfirmed == 'T' ? true : false
            },
            {
                "alignment": 'center',
                "dataField": 'whoUidConfirmed',
                "caption":   lang["CONFIRMED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateUidConfirmed',
                "dataType":  'date',
                "caption":   lang["DATE_CONFIRMED"]
            }
    ];
        return columns;
    }

    clickUidOkFunction() {
       // angular.element('#uidForm').modal('hide');
        hideModal('#uidForm');
        try{
            parentScope.uidFormGridClickOK();
        }catch{
            // TODO: Fix hlog usage - $log.info('parentScope not found');  
        }
    }

    openCustomerFindForm () {
        if (this.form.obtainFrom == 'CUSTOMER') {
            //angular.element('#customerQuery').modal('show');
            //showModal('#customerQuery');
            this.customerFindFormComponent.showFindForm();
        }
    }

    customerFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.form.customer = selectedRows[0].customer;
            this.getCustomer(this.form.customer);
        }
       // angular.element('#customerQuery').modal('hide');
    }

    openSupplierFindForm () {
        if (this.form.obtainFrom == 'SUPPLIER') {
           // angular.element('#supplierQuery').modal('show');
           this.supplierFindFormComponent.showFindForm();
           // openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.supplier = selectedRow[0].supplierNumber;
            this.getSupplier();
        }
       // angular.element('#supplierQuery').modal('hide');
    }

    // showFindForm(pageScope?: any, rows?: any, allowConfirm?: boolean, fromModule?: string, riSupplier?: any, riSiteCode?: any, isScreenViewOnly?: boolean, multiSelect?: boolean) {
    //   //  this.clearFields();
    //     this.findFormComponent.showFindForm();
    //     this.multiSelect = multiSelect ? multiSelect : false;
    //     parentScope = pageScope;
    //     this.fromModule = fromModule ? fromModule :null;
    //     this.riSupplier = riSupplier? riSupplier: null;
    //     this.riSiteCode = riSiteCode? riSiteCode: null;
    //     this.isScreenViewOnly = isScreenViewOnly? isScreenViewOnly: false;
    //     this.initialize(rows, allowConfirm, fromModule, riSupplier, riSiteCode, isScreenViewOnly);
    // }

    openUidForm(pageScope, rows, allowConfirm = true, fromModule = null, riSupplier = null, riSiteCode = null, isScreenViewOnly = false, customerNumber = null) {
        // angular.element('#uidForm').modal('show');
         showModal('#uidForm');
         parentScope = pageScope;
         this.initialize(rows, allowConfirm, fromModule, riSupplier, riSiteCode, isScreenViewOnly, customerNumber);
     }
}

