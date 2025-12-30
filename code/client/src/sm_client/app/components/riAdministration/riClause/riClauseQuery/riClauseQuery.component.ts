'use strict';
import { Component, viewChild, ChangeDetectionStrategy, OnInit, OnDestroy } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { RiClauseQueryService } from './riClauseQuery.service';
import {RiClauseDomain} from '../riClause.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS } from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import {ClauseCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GenericCodeMaintenanceQueryComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'ri-clause-query',
	templateUrl: './riClauseQuery.html',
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
export class RiClauseQuery extends BaseComponentController implements OnInit, OnDestroy {
    queryComponent = viewChild(GenericCodeMaintenanceQueryComponent);

    constructor(readonly riClauseQueryService: RiClauseQueryService, readonly angularDataService: AngularDataService,
        readonly domain: RiClauseDomain, readonly messageDialogBoxService: MessageDialogBoxService,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("riClauseQuery", angularDataService, navigationService, domain, tipSharedService, router);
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
        let params : ClauseCodeListRequestDTO = {
            "clauseCode":   this.domain.queryData.clauseCode,
            "clauseDesc":   this.domain.queryData.clauseDesc,
            "RStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.riClauseQueryService.listClauseCodes( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.clauseCodeList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    const queryComp = this.queryComponent();
                    if (queryComp) {
                        queryComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                }
            } );
    }

}
