'use strict';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AssetFamilyQueryService } from './assetFamilyQuery.service';
import {AssetFamilyDomain} from '../assetFamily.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { frmtDateToDate } from '../../../../utils/dateUtils';
import { GtToolFamilyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolFamilyRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'asset-family-query',
	templateUrl: './assetFamilyQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class AssetFamilyQuery extends BaseComponentController implements OnInit, OnDestroy {
    assetFamilyQueryService: AssetFamilyQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetFamilyDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(assetFamilyQueryService: AssetFamilyQueryService, angularDataService: AngularDataService, 
        assetFamilyDomain: AssetFamilyDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetFamilyQuery", angularDataService, navigationService, assetFamilyDomain, tipSharedService, router);
        
        this.assetFamilyQueryService = assetFamilyQueryService;
        this.angularDataService = angularDataService;
        this.domain = assetFamilyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.domain.headerAssetFamily = this.domain.currentSelectedRecord.toolFamily;
            this.domain.headerAssetFamilyDesc = this.domain.currentSelectedRecord.toolFamilyDesc;
            console.log({asset: this.domain.headerAssetFamily, desc: this.domain.headerAssetFamilyDesc});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info('queryData');
        let params : GtToolFamilyRequestDTO = {
            toolFamily:     this.domain.queryData.assetFamily,
            toolFamilyDesc: this.domain.queryData.assetFamilyDesc,
            rstatus:         this.domain.queryData.active == true ? "A" : "I",
            businessUnit:   this.userData.businessUnit,
        };
        this.assetFamilyQueryService.getAssetFamilyList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('assetFamilyList: ', data);
                if (data?.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data?.gtToolFamilyResponseList;
                    for (let item of this.domain.originalGridData) {
                        item.dateModified = frmtDateToDate(item.dateModified);
                        item.gtCronRunDate = frmtDateToDate(item.gtCronRunDate);
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

}
