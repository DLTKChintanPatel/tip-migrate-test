// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { PartGroupToCommonCritDomain } from '../amPartGroupToCommonRelation.domain';
import { PartGroupToCommonCritQueryService } from './amPartGroupQuery.service';
import * as lodash from 'lodash';
import { GetPartGroupForAMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getPartGroupForAMRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'part-group-to-common-crit-query',
	templateUrl: './amPartGroupQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class PartGroupToCommonCritQuery extends BaseComponentController implements OnInit, OnDestroy {
    partGroupToCommonCritQueryService: PartGroupToCommonCritQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: PartGroupToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    partGroupDesc: any;
    partGroup: any;
    amPartGroupQueryService: any;
    $state: any;

    constructor(partGroupToCommonCritQueryService: PartGroupToCommonCritQueryService, angularDataService: AngularDataService, 
        partGroupToCommonCritDomain: PartGroupToCommonCritDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("partGroupToCommonCritQuery", angularDataService, navigationService, partGroupToCommonCritDomain, tipSharedService);
        
        this.partGroupToCommonCritQueryService = partGroupToCommonCritQueryService;
        this.angularDataService = angularDataService;
        this.domain = partGroupToCommonCritDomain;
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
        let params : GetPartGroupForAMRequestDTO = {
            "description":   this.domain.queryData.partGroupDesc,
            "partGroup":     this.domain.queryData.partGroup ? this.domain.queryData.partGroup.toUpperCase() : this.domain.queryData.partGroup,
            "usingChildren": this.domain.queryData.usingChildren
        };
        this.partGroupToCommonCritQueryService.getPartGroupListForPartGroupToCommonRel(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = lodash.get(data, 'partGroupList', []);
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = null;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

}
