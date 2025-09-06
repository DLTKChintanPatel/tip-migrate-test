import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { WarehouseCommonController } from "../warehouseCommon.controller";
import { WarehouseDomain } from "../warehouse.domain";
import { WarehouseQueryService } from "./warehouseQuery.service";
import { LocationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { GetWarehouseListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getWarehouseListRequestDTO.model";
import { GWarehouse } from "src/sm_client/app/common/dataservice/domain/gWarehouse.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";

@Component({
    selector: 'warehouse-query',
    templateUrl: './warehouseQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        LocationFindFormComponent
    ],})

export class WarehouseQuery extends WarehouseCommonController implements OnInit, OnDestroy{
    warehouseQueryService: WarehouseQueryService;
    angularDataService: AngularDataService;
    domain: WarehouseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    @ViewChild(LocationFindFormComponent) locationFindForm: LocationFindFormComponent;

    constructor(warehouseQueryService: WarehouseQueryService, angularDataService: AngularDataService, warehouseDomain: WarehouseDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("warehouseQuery", angularDataService, navigationService, warehouseDomain, tipSharedService, router);
        this.warehouseQueryService = warehouseQueryService;
        this.angularDataService = angularDataService;
        this.domain = warehouseDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info('queryData');
        let params : GetWarehouseListRequestDTO = {
            "warehouse":    this.domain.userData.warehouse,
            "location":     this.domain.userData.location,
            "country":      this.domain.userData.country,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "includeChild": this.domain.includeChild
        };

        if (!(this.domain.userData.reqBaanAutomation == undefined || this.domain.userData.reqBaanAutomation == null)) {
            params.reqBaanAutomation = this.domain.userData.reqBaanAutomation ? 'T' : 'F';
        }
        if (!(this.domain.userData.autoCompleteReceiver == undefined || this.domain.userData.autoCompleteReceiver == null)) {
            params.autoCompleteReceiver = this.domain.userData.autoCompleteReceiver ? 'T' : 'F';
        }

        this.warehouseQueryService.getWarehouseList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('warehouseList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.warehouseList.map((row: { [key: string]: any }) => {
                        row.reqBaanAutomation = row.reqBaanAutomation == 'T' ? true : false;
                        row.autoCompleteReceiver = row.autoCompleteReceiver == 'T' ? true : false;
                        row.costpointLeftpadRisn = row.costpointLeftpadRisn == 'T' ? true : false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.navToTab('list');
                }
            });
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.userData = {};
        this.domain.active = true;
    }

    openLocationFindForm() {
        this.locationFindForm.showFindForm();
    }

    locationFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.userData.location = selectedRows[0].locateCode;
        }
    }

    checkBoxToggled(data) {
        
    }
}// Missing CommonModule export
