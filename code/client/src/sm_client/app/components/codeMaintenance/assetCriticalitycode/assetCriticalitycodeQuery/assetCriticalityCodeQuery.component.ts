'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AssetCriticalityCodeQueryService } from './assetCriticalityCodeQuery.service';
import {AssetCriticalityCodeDomain} from '../assetCriticalityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'asset-criticality-code-query',
	templateUrl: './assetCriticalityCodeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent, CapitalizeDirective]
})
export class AssetCriticalityCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetCriticalityCodeDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(private assetCriticalityCodeQueryService: AssetCriticalityCodeQueryService, angularDataService: AngularDataService, 
        assetCriticalityCodeDomain: AssetCriticalityCodeDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetCriticalityCodeQuery", angularDataService, navigationService, assetCriticalityCodeDomain, tipSharedService, router);
        
        this.angularDataService = angularDataService;
        this.domain = assetCriticalityCodeDomain;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "toolCriticalityCode": this.domain.queryData.toolCriticalityCode,
            "toolCriticalityDesc": this.domain.queryData.toolCriticalityDesc,
            "status":              this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "isDefault":           prepareCheckboxParams(this.domain.queryData, "isDefault"),
            "isNew":               this.domain.newRecord,
            "priority":            this.domain.queryData.priority,
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.assetCriticalityCodeQueryService.listAssetCriticalityCode(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'assetCriticalityCodeList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.toolCriticalities;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
