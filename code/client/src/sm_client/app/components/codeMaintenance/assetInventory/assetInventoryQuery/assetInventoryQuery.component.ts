'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AssetInventoryQueryService } from './assetInventoryQuery.service';
import { AssetInventoryDomain } from '../assetInventory.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { StockRoomLocFindFormComponent, StockRoomLocFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { AssetInventoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetInventoryRequestDTO.model';
import {SupplierNameRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'asset-inventory-query',
	templateUrl: './assetInventoryQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        LoginIdFindFormComponent,
        AssetNumberFindFormComponent,
        SupplierFindFormComponent,
        StockRoomLocFindFormComponent
    ]
})

export class AssetInventoryQuery extends BaseComponentController implements OnInit, OnDestroy {
    assetinventoryQueryService: AssetInventoryQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetInventoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    supplierMRUValues: string[];

    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(StockRoomLocFindFormComponent) stockRoomLocFindFormComponent: StockRoomLocFindFormComponent;
    
    constructor(assetInventoryQueryService: AssetInventoryQueryService, angularDataService: AngularDataService, assetInventoryDomain: AssetInventoryDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("assetInventoryQueryService", angularDataService, navigationService, assetInventoryDomain, tipSharedService);
        this.assetinventoryQueryService = assetInventoryQueryService;
        this.domain = assetInventoryDomain;
        this.domain.userData.supplierList = [];
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        if (this.userData.suppliers) {
            for (var i = 0; i < this.userData.suppliers.length; i++) {
                this.domain.userData.supplierList.push(this.userData.suppliers[i]);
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
        this.domain.userData = {
            "outEmployee": null,
            "supplier": null,
            "supplierList": [],
            "siteCode": null,
            "siteCodeList": [],
            "stockRoomLocation": null,
            "itemNumber": null,
            "dateOfInventory": null,
            "dateOfInventoryTo": null,
            "toolOptions": "E",
            "businessUnit": null
        };
    }

    queryData() {
        console.log( 'queryData' );
        if (this.domain.userData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.userData.supplier);
        }
        let dateOfInventory = dateToFrmtDate(this.domain.userData.dateOfInventory);
        let dateOfInventoryTo = dateToFrmtDate(this.domain.userData.dateOfInventoryTo);
        let params : AssetInventoryRequestDTO = {
            "itemNumber":        this.domain.userData.itemNumber,
            "outEmployee":       this.domain.userData.outEmployee,
            "supplier":          this.domain.userData.supplier,
            "siteCode":          this.domain.userData.siteCode,
            "stockRoomLocation": this.domain.userData.stockRoomLocation,
            "dateOfInventory":   dateOfInventory,
            "dateOfInventoryTo": dateOfInventoryTo,
            "businessUnit":      this.userData.businessUnit,
            "toolOptions":       this.domain.userData.toolOptions,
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
                    this.router.navigate([this.navigationService.getRouteForState('app.assetinventory.assetinventorylist')]));
                }
            } );
    }

    openLoginIdFind() {
        if (this.domain.userData.toolOptions == "E") {
            this.loginIdFindFormComponent.showFindForm();
        }
    }
    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent) {
        this.domain.userData.outEmployee = rowData[0].loginId;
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
        this.domain.userData.itemNumber = rows.selectedRows[0].toolNum;
    }

    openSupplierFind() {
        if (this.domain.userData.toolOptions == "S") {
            this.supplierFindFormComponent.showFindForm();
        }
    }

    supplierFindFormGridClickOK(supplierRowsData: SupplierFindFormEvent) {
        this.domain.userData.supplier = supplierRowsData[0].supplierNumber;
        this.validateSupplierAndGetSiteCodes();
    }
    
    openStockRoomLocFind() {
        if (this.domain.userData.toolOptions == "N") {
            this.stockRoomLocFindFormComponent.showFindForm();
        }
    }

    stockRoomLocFindFormGridClickOK(rows: StockRoomLocFindFormEvent) {
        if (rows && rows.length > 0) {
            this.domain.userData.stockRoomLocation = rows[0].location;
        }
    }

    validateSupplierAndGetSiteCodes() {
        //Some how siteCode was getting cleared on this server request
        let siteCode = this.domain.userData.siteCode;
        if (this.domain.userData.supplier) {
            let params : SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.userData.supplier
            };
            this.assetinventoryQueryService.getSupplierName(params).subscribe(data=>{
                this.domain.userData.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                this.domain.userData.siteCode = siteCode;
                this.domain.userData.siteCodeList.sort();
            });
        } else {
            this.domain.userData.siteCodeList = [];
        }
    }

    updateInventryOption() {
        if (this.domain.userData.toolOptions == "E") {
            this.domain.userData.supplier = null;
            this.domain.userData.siteCode = null;
            this.domain.userData.stockRoomLocation = null;
        } else if (this.domain.userData.toolOptions == "S") {
            this.domain.userData.outEmployee = null;
            this.domain.userData.stockRoomLocation = null;
        } else if (this.domain.userData.toolOptions == "N") {
            this.domain.userData.outEmployee = null;
            this.domain.userData.supplier = null;
            this.domain.userData.siteCode = null;
        }
    } 
}
