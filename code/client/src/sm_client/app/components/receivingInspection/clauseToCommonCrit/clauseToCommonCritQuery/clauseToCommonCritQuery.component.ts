'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { ClauseToCommonCritQueryService } from './clauseToCommonCritQuery.service';
import {ClauseToCommonCritDomain} from '../clauseToCommonCrit.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ClauseCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'clause-to-common-crit-query',
	templateUrl: './clauseToCommonCritQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        CapitalizeDirective
    ]
})
export class ClauseToCommonCritQuery extends BaseComponentController implements OnInit, OnDestroy {
    clauseToCommonCritQueryService: ClauseToCommonCritQueryService;
    angularDataService: AngularDataService;
    domain: ClauseToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    uiRouter: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(clauseToCommonCritQueryService: ClauseToCommonCritQueryService, 
        clauseToCommonCritDomain: ClauseToCommonCritDomain, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("clauseToCommonCritQuery", tipSharedService.angularDataService, tipSharedService.navigationService, clauseToCommonCritDomain, tipSharedService, router);
        
        this.clauseToCommonCritQueryService = clauseToCommonCritQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = clauseToCommonCritDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        let params: ClauseCodeListRequestDTO = {
            clauseCode:   this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode.toUpperCase() : this.domain.queryData.clauseCode,
            clauseDesc:   this.domain.queryData.clauseDesc,
            RStatus:      this.domain.queryData.active == true ? 'A' : 'I',
            businessUnit: this.userData.businessUnit,
            queryLbu:     this.domain.queryData.usingChildren
        };

        this.clauseToCommonCritQueryService.listClauseCodes(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.clauseCodeList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
