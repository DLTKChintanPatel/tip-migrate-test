'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {ReorderPointService} from './reorderPoint.service';
import BaseComponentController from '../../baseComponent.controller';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { ConsumableInventoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.component';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { GtReorderPointReportDTO } from 'src/sm_client/app/common/dataservice/dto/gtReorderPointReportDTO.model';
import { GtInventory } from 'src/sm_client/app/common/dataservice/domain/gtInventory.model';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'reorder-point',
    templateUrl: './reorderPoint.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent,
        ToolTypeFindFormComponent,
        StockRoomFindFormComponent,
        ConsumableInventoryFindFormComponent,
        CapitalizeDirective
    ]
})
export class ReorderPoint extends BaseComponentController implements OnInit, OnDestroy{
    findFormLoaded: {
        toolType?: boolean;
        consumableInventory?: boolean;
        stockRoom?: boolean;
    } = {};

    record: Queryvalues = {};

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    toolTypeFindForm: ToolTypeFindFormComponent;
    @ViewChild(ToolTypeFindFormComponent) set toolTypeFindFormInit(element: ToolTypeFindFormComponent) {
        if (element && this.findFormLoaded.toolType) {
            this.toolTypeFindForm = element;
            this.openToolTypeFindForm();
        }
    }

    stockRoomFindForm: StockRoomFindFormComponent;
    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(element: StockRoomFindFormComponent) {
        if(element && this.findFormLoaded.stockRoom) {
            this.stockRoomFindForm = element;
            this.openStockRoomFindForm();
        }
    }

    consumableInventoryFindForm: ConsumableInventoryFindFormComponent;
    @ViewChild(ConsumableInventoryFindFormComponent) set consumableInventoryInit(element: ConsumableInventoryFindFormComponent) {
        if(element && this.findFormLoaded.consumableInventory) {
            this.consumableInventoryFindForm = element;
            this.openConsumableInventoryFindForm();
        }
    }
    
    constructor(private reorderPointService: ReorderPointService, angularDataService: AngularDataService, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("reorderPoint", angularDataService, navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.record = {};
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
        }
    }

    getEditAccess() {
        return this.userData.businessUnitObj.buIsMasterBu === 'F';
    }

    openToolTypeFindForm() {
        if(this.findFormLoaded.toolType) {
            this.toolTypeFindForm.showFindForm();
        } else {
            this.findFormLoaded.toolType = true;
        }
    }

    toolTypeFindFormGridClickOK(row: ToolTypeFindFormEvent) {
        if (row && row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomFindForm() {
        if(this.findFormLoaded.stockRoom) {
            this.stockRoomFindForm.showFindForm();
        } else {
            this.findFormLoaded.stockRoom = true;
        }
    }

    stockRoomFindFormGridClickOK(row: StockRoomFindFormEvent) {
        if (row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    openConsumableInventoryFindForm() {
        if(this.findFormLoaded.consumableInventory) {
            this.consumableInventoryFindForm.showFindForm();
        } else {
            this.findFormLoaded.consumableInventory = true;
        }
    }

    consumableInventoryFindFormGridClickOK(rows: GtInventory[]) {
        if (rows && rows.length > 0) {
            this.record.itemNumber = rows[0].itemNumber;
        }
    }

    onKeyUp(event) {
        if(event.key == "Enter") {
            this.downloadReport();
        }
    }

    downloadReport() {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'gt/reorderPointReport', fields: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let params: GtReorderPointReportDTO = {
            "itemNumber":   isNullOrUndefined(this.record.itemNumber) ? "" : this.record.itemNumber,
            "gtype":        isNullOrUndefined(this.record.gtype) ? "" : this.record.gtype,
            "stockRoom":    isNullOrUndefined(this.record.stockRoom) ? "" : this.record.stockRoom,
            "businessUnit": this.userData.businessUnit
        };
        return params;
    }

}

interface Queryvalues{
    gtype?: string;
    stockRoom?: string;
    itemNumber?: string;
}
