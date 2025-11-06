'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FederalSupplyCodeQueryService } from './federalSupplyCodeQuery.service';
import {FederalSupplyCodeDomain} from '../federalSupplyCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'federal-supply-code-query',
	templateUrl: './federalSupplyCodeQuery.html',
    standalone: true,
    imports: [CommonModule, GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent, CapitalizeDirective]
})
export class FederalSupplyCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: FederalSupplyCodeDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(private federalSupplyCodeQueryService: FederalSupplyCodeQueryService, angularDataService: AngularDataService, 
        federalSupplyCodeDomain: FederalSupplyCodeDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("federalSupplyCodeQuery", angularDataService, navigationService, federalSupplyCodeDomain, tipSharedService, router);
        
        this.angularDataService = angularDataService;
        this.domain = federalSupplyCodeDomain;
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
            "fedSupplyCode":     this.domain.queryData.fedSupplyCode,
            "fedSupplyCodeDesc": this.domain.queryData.fedSupplyCodeDesc,
            "status":            this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit,
            "queryLbu":          this.domain.queryData.usingChildren
        };
        this.federalSupplyCodeQueryService.listFederalSupplyCode(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'federalSupplyCodeList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gtFedSupplyCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
