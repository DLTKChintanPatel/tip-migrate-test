'use strict';
import { Component, viewChild, ChangeDetectionStrategy, OnInit, OnDestroy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { RepairQueryService } from './repairQuery.service';
import {RepairDomain} from '../repair.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'repair-query',
	templateUrl: './repairQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RepairQuery extends BaseComponentController implements OnInit, OnDestroy {
    queryComponent = viewChild(GenericCodeMaintenanceQueryComponent);

    constructor(readonly repairQueryService: RepairQueryService, readonly angularDataService: AngularDataService,
        readonly domain: RepairDomain, readonly messageDialogBoxService: MessageDialogBoxService,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("repairQuery", angularDataService, navigationService, domain, tipSharedService, router);
    }

    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onQueryDataChange(property: string, value: string): void {
        this.domain.queryData[property] = value;
    }

    queryData(): void {
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "repairCode":   this.domain.queryData.repairCode,
            "repairDesc":   this.domain.queryData.repairDesc,
            "status":       this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.repairQueryService.listRepair(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'actionList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gtRepairCdList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    const queryComp = this.queryComponent();
                    if (queryComp) {
                        queryComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                }
            } );
    }

}
