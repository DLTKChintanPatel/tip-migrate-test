'use strict';
import { Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AssetStatusQueryService } from './assetStatusQuery.service';
import {AssetStatusDomain} from '../assetStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {prepareCheckboxParams, triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { GetAssetStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { AssetStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetStatusRequestDTO.model';
@Component({
	selector: 'asset-status-query',
	templateUrl: './assetStatusQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        CapitalizeDirective
    ]
})
export class AssetStatusQuery extends BaseComponentController implements OnInit, OnDestroy {
    assetStatusQueryService: AssetStatusQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(assetStatusQueryService: AssetStatusQueryService, angularDataService: AngularDataService, 
        assetStatusDomain: AssetStatusDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetStatusQuery", angularDataService, navigationService, assetStatusDomain, tipSharedService, router);
        
        this.assetStatusQueryService = assetStatusQueryService;
        this.angularDataService = angularDataService;
        this.domain = assetStatusDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

   
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params : AssetStatusRequestDTO = {
            "gtStatusCode":           this.domain.queryData.gtStatusCode,
            "statusDesc":             this.domain.queryData.statusDesc,
            "preventModUsage":        prepareCheckboxParams(this.domain.queryData, "preventModUsage"),
            "businessUnit":           this.userData.businessUnit,
            "preventTransChkOut":     prepareCheckboxParams(this.domain.queryData, "preventTransChkOut"),
            "recalcCalDueChkOutEmp":  prepareCheckboxParams(this.domain.queryData, "recalcCalDueChkOutEmp"),
            "recalcCalDueChkOutSup":  prepareCheckboxParams(this.domain.queryData, "recalcCalDueChkOutSup"),
            "recalcCalDueTransOut":   prepareCheckboxParams(this.domain.queryData, "recalcCalDueTransOut"),
            "status":                 this.domain.queryData.active == true ? "A" : "I",
            "preventToolsFromReport": prepareCheckboxParams(this.domain.queryData, "preventToolsFromReport"),
            "isNew":                  this.domain.newRecord,
            "queryLbu":               this.domain.queryData.usingChildren
        };
        this.assetStatusQueryService.getAssetStatusList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gtAssetStatusQueryScreen;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
