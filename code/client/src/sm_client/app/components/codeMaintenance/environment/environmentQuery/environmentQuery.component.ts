// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { EnvironmentQueryService } from './environmentQuery.service';
import {EnvironmentDomain} from '../environment.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'environment-query',
	templateUrl: './environmentQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class EnvironmentQuery extends BaseComponentController implements OnInit, OnDestroy {
    environmentQueryService: EnvironmentQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: EnvironmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(environmentQueryService: EnvironmentQueryService, angularDataService: AngularDataService, 
        environmentDomain: EnvironmentDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("environmentQuery", angularDataService, navigationService, environmentDomain, tipSharedService);
        
        this.environmentQueryService = environmentQueryService;
        this.angularDataService = angularDataService;
        this.domain = environmentDomain;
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

    queryData(){
        // TODO: Fix hlog usage - $log.info('queryData');
        let params = {
            environment:     this.domain.queryData.environment,
            environmentDesc: this.domain.queryData.environmentDesc,
            rStatus:         this.domain.queryData.active == true ? "A" : "I",
            businessUnit:    this.userData.businessUnit,
            queryLbu:        this.domain.queryData.usingChildren
        };
        this.environmentQueryService.getEnvironmentList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('environmentList: ', data);
                if (data?.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data?.environmentList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.showReactivate = !this.domain.queryData.active;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);                
                }
            });
    }

}
