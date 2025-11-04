'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AssetClassificationQueryService } from './assetClassificationQuery.service';
import {AssetClassificationDomain} from '../assetClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'asset-classification-query',
	templateUrl: './assetClassificationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent, CapitalizeDirective]
})
export class AssetClassificationQuery extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetClassificationDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(private assetClassificationQueryService: AssetClassificationQueryService, angularDataService: AngularDataService, 
        assetClassificationDomain: AssetClassificationDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetClassificationQuery", angularDataService, navigationService, assetClassificationDomain, tipSharedService, router);
        
        this.angularDataService = angularDataService;
        this.domain = assetClassificationDomain;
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
            "toolClass":     this.domain.queryData.toolClass,
            "toolClassDesc": this.domain.queryData.toolClassDesc,
            "status":        this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.queryData.usingChildren
        };
        this.assetClassificationQueryService.listAssetClassification(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'assetClassificationList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.gtToolClassList.forEach(gToolClass => gToolClass.RStatus = gToolClass.status);
                    this.domain.originalGridData = data.gtToolClassList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
