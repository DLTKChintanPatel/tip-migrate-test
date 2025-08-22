// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { PreventionControlQueryService } from './preventionControlQuery.service';
import {PreventionControlDomain} from '../preventionControl.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'prevention-control-query',
	templateUrl: './preventionControlQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class PreventionControlQuery extends BaseComponentController implements OnInit, OnDestroy {
    preventionControlQueryService: PreventionControlQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: PreventionControlDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(preventionControlQueryService: PreventionControlQueryService, angularDataService: AngularDataService, 
        preventionControlDomain: PreventionControlDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("preventionControlQuery", angularDataService, navigationService, preventionControlDomain, tipSharedService);
        
        this.preventionControlQueryService = preventionControlQueryService;
        this.angularDataService = angularDataService;
        this.domain = preventionControlDomain;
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
        if (this.domain.queryData.preventionControl) {
            this.angularDataService.addMRUEntry('preventionControlMRU', this.domain.queryData.preventionControl);
        }
        let params = {
            "preventionControl": this.domain.queryData.preventionControl,
            "rStatus": this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu": this.domain.queryData.usingChildren
        };
        this.preventionControlQueryService.getPreventionControlList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.queryData.activeQuery = this.domain.queryData.active;
                    this.domain.originalGridData = data?.preventionControlList;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

}
