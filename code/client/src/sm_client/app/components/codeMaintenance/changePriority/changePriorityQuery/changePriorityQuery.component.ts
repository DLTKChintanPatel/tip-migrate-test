// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ChangePriorityQueryService } from './changePriorityQuery.service';
import {ChangePriorityDomain} from '../changePriority.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {ChangePriorityListRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityListRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'change-priority-query',
	templateUrl: './changePriorityQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class ChangePriorityQuery extends BaseComponentController implements OnInit, OnDestroy {
    changePriorityQueryService: ChangePriorityQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ChangePriorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(changePriorityQueryService: ChangePriorityQueryService, angularDataService: AngularDataService, 
        changePriorityDomain: ChangePriorityDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("changePriorityQuery", angularDataService, navigationService, changePriorityDomain, tipSharedService);
        
        this.changePriorityQueryService = changePriorityQueryService;
        this.angularDataService = angularDataService;
        this.domain = changePriorityDomain;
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
        let params : ChangePriorityListRequestDTO = {
            "changePriority":     this.domain.queryData.changePriority,
            "changePriorityDesc": this.domain.queryData.changePriorityDesc,
            "rStatus":            this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.queryData.usingChildren
        };
        this.changePriorityQueryService.getChangePriorityList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.changePriorityRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}
