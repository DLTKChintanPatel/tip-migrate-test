'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { PartGroupToCommonCritDomain } from '../amPartGroupToCommonRelation.domain';
import { PartGroupToCommonCritQueryService } from './amPartGroupQuery.service';
import * as lodash from 'lodash';
import { GetPartGroupForAMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getPartGroupForAMRequestDTO.model';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'part-group-to-common-crit-query',
	templateUrl: './amPartGroupQuery.html',
    standalone: true,
    imports: [
        FormsModule, 
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryComponent, 
        GenericCodeMaintenanceQueryButtonRowComponent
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

    constructor(partGroupToCommonCritQueryService: PartGroupToCommonCritQueryService, angularDataService: AngularDataService, 
        partGroupToCommonCritDomain: PartGroupToCommonCritDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("partGroupToCommonCritQuery", angularDataService, navigationService, partGroupToCommonCritDomain, tipSharedService, router);
        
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
