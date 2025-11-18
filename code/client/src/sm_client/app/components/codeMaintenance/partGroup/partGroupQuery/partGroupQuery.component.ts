'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { PartGroupQueryService } from './partGroupQuery.service';
import {PartGroupDomain} from '../partGroup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { PartGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupListRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'part-group-query',
	templateUrl: './partGroupQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class PartGroupQuery extends BaseComponentController implements OnInit, OnDestroy {
    partGroupQueryService: PartGroupQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: PartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;    
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(partGroupQueryService: PartGroupQueryService, partGroupDomain: PartGroupDomain, tipSharedService: TipSharedService, router: Router) {
        super("partGroupQuery", tipSharedService.angularDataService, tipSharedService.navigationService, partGroupDomain, tipSharedService, router);
        
        this.partGroupQueryService = partGroupQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = partGroupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        let params : PartGroupListRequestDTO = {
            partGroup:     this.domain.queryData.partGroup ? this.domain.queryData.partGroup : null,
            partGroupDesc: this.domain.queryData.partGroupDesc ? this.domain.queryData.partGroupDesc : null,
            clauseCode:    this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode : null,
            RStatus:       this.domain.queryData.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };

        this.partGroupQueryService.listPartGroups(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.partGroupList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
