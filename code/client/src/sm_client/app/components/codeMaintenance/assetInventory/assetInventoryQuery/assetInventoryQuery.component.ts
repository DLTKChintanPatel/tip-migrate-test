// LINT_TAG D0CC2C5788AC84E93852B912135324D4B8AACDDE4EB8290B699656CF4B3DA2CC
'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import { AssetInventoryQueryService } from './assetInventoryQuery.service';
import { AssetInventoryDomain } from '../assetInventory.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDate, frmtDateToDate, validateDateYear } from 'src/sm_client/app/utils/dateUtils';
import {CODE_MAINTENANCE_TABS} from '../../../common/enums-angular';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { StockRoomLocFindFormComponent, StockRoomLocFindFormEvent } from '../../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { AssetInventoryRequestDTO } from '../../../../common/dataservice/dto/assetInventoryRequestDTO.model';
import {SupplierNameRequestDTO} from "../../../../common/dataservice/dto/supplierNameRequestDTO.model";


@Component({
	selector: 'asset-inventory-query',
	templateUrl: './assetInventoryQuery.html'
})

export class AssetInventoryQuery extends BaseComponentController implements OnInit, OnDestroy {
    assetinventoryQueryService: AssetInventoryQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetInventoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    supplierMRUValues: string[];

    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(StockRoomLocFindFormComponent) stockRoomLocFindFormComponent: StockRoomLocFindFormComponent;
    
    constructor(assetInventoryQueryService: AssetInventoryQueryService, angularDataService: AngularDataService, assetInventoryDomain: AssetInventoryDomain,
        messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("assetInventoryQueryService", angularDataService, uiRouter, assetInventoryDomain, tipSharedService);
        this.assetinventoryQueryService = assetInventoryQueryService;
        this.domain = assetInventoryDomain;
        this.domain.queryData.supplierList = [];
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        if (this.userData.suppliers) {
            for (var i = 0; i < this.userData.suppliers.length; i++) {
                this.domain.queryData.supplierList.push(this.userData.suppliers[i]);
            }
        }

        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onKeyDown(event) {
        if(event.key == "Enter") {
            this.queryData();
        }
    }

    clearQuery() {
        console.log( 'clearQuery' );
        this.domain.queryData = {
            "outEmployee": null,
            "supplier": null,
            "supplierList": [],
            "siteCode": null,
            "siteCodeList": [],
            "stockRoomLocation": null,
            "itemNumber": null,
            "dateOfInventory": null,
            "dateOfInventoryTo": null,
            "toolOptions": "E"
        };
    }

    queryData() {
        console.log( 'queryData' );
        
        // Validate date inputs using the shared date validation function
        if (this.domain.queryData.dateOfInventory) {
            const validation = validateDateYear(this.domain.queryData.dateOfInventory);
            if (!validation.isValid) {
                let warningMessage = this.vari[0]['INVALID_DATE_YEAR'] ? 
                    this.vari[0]['INVALID_DATE_YEAR'] : 
                    validation.errorMessage;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        
        if (this.domain.queryData.dateOfInventoryTo) {
            const validation = validateDateYear(this.domain.queryData.dateOfInventoryTo);
            if (!validation.isValid) {
                let warningMessage = this.vari[0]['INVALID_DATE_YEAR'] ? 
                    this.vari[0]['INVALID_DATE_YEAR'] : 
                    validation.errorMessage;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        
        if (this.domain.queryData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.queryData.supplier);
        }
        let dateOfInventory = dateToFrmtDate(this.domain.queryData.dateOfInventory);
        let dateOfInventoryTo = dateToFrmtDate(this.domain.queryData.dateOfInventoryTo);
        let params : AssetInventoryRequestDTO = {
            "itemNumber":        this.domain.queryData.itemNumber,
            "outEmployee":       this.domain.queryData.outEmployee,
            "supplier":          this.domain.queryData.supplier,
            "siteCode":          this.domain.queryData.siteCode,
            "stockRoomLocation": this.domain.queryData.stockRoomLocation,
            "dateOfInventory":   dateOfInventory,
            "dateOfInventoryTo": dateOfInventoryTo,
            "businessUnit":      this.userData.businessUnit,
            "toolOptions":       this.domain.queryData.toolOptions,
            "stockRoom":         this.userData.gtData.stockRoom,
            "gtype":             this.userData.gtData.gtype,
        };
        this.assetinventoryQueryService.getAssetInventoryList( params )
            .subscribe( data => {
                console.log( 'getAssetInventoryList: ', data );
                let message = data.message;
                if (message && data.messageType != "INFO") {
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (message) {
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.domain.originalGridData = data.inventoryList;
                    for (let item of this.domain.originalGridData) {
                        item.invDate = frmtDateToDate(item.invDate);
                        item.invRefDocDate = frmtDateToDate(item.invRefDocDate);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.uiRouter.stateService.go('app.assetinventory.assetinventorylist');
                }
            } );
    }

    openLoginIdFind() {
        if (this.domain.queryData.toolOptions == "E") {
            this.loginIdFindFormComponent.showFindForm();
        }
    }
    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent) {
        this.domain.queryData.outEmployee = rowData[0].loginId;
    }

    openAssetNumberFind() {
        let gtData = {
            "readOnly":      true,
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "calStandard":   true
        };
        this.assetNumberFindFormComponent.showFindForm(false, gtData);
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.domain.queryData.itemNumber = rows.selectedRows[0].toolNum;
    }

    openSupplierFind() {
        if (this.domain.queryData.toolOptions == "S") {
            this.supplierFindFormComponent.showFindForm();
        }
    }

    supplierFindFormGridClickOK(supplierRowsData: SupplierFindFormEvent) {
        this.domain.queryData.supplier = supplierRowsData[0].supplierNumber;
        this.validateSupplierAndGetSiteCodes();
    }
    
    openStockRoomLocFind() {
        if (this.domain.queryData.toolOptions == "N") {
            this.stockRoomLocFindFormComponent.showFindForm();
        }
    }

    stockRoomLocFindFormGridClickOK(rows: StockRoomLocFindFormEvent) {
        if (rows && rows.length > 0) {
            this.domain.queryData.stockRoomLocation = rows[0].location;
        }
    }

    validateSupplierAndGetSiteCodes() {
        //Some how siteCode was getting cleared on this server request
        let siteCode = this.domain.queryData.siteCode;
        if (this.domain.queryData.supplier) {
            let params : SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryData.supplier
            };
            this.assetinventoryQueryService.getSupplierName(params).subscribe(data=>{
                this.domain.queryData.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                this.domain.queryData.siteCode = siteCode;
                this.domain.queryData.siteCodeList.sort();
            });
        } else {
            this.domain.queryData.siteCodeList = [];
        }
    }

    updateInventryOption() {
        if (this.domain.queryData.toolOptions == "E") {
            this.domain.queryData.supplier = null;
            this.domain.queryData.siteCode = null;
            this.domain.queryData.stockRoomLocation = null;
        } else if (this.domain.queryData.toolOptions == "S") {
            this.domain.queryData.outEmployee = null;
            this.domain.queryData.stockRoomLocation = null;
        } else if (this.domain.queryData.toolOptions == "N") {
            this.domain.queryData.outEmployee = null;
            this.domain.queryData.supplier = null;
            this.domain.queryData.siteCode = null;
        }
    } 
}
