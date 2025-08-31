// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CostWorkTypeQueryService } from './costWorkTypeQuery.service';
import {CostWorkTypeDomain} from '../costWorkType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import {CostWorkTypeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/costWorkTypeListRequestDTO.model";
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import $log from 'hlog'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'cost-work-type-query',
	templateUrl: './costWorkTypeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
})
export class CostWorkTypeQuery extends BaseComponentController {
    costWorkTypeQueryService: CostWorkTypeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CostWorkTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(costWorkTypeQueryService: CostWorkTypeQueryService, angularDataService: AngularDataService, 
        costWorkTypeDomain: CostWorkTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("costWorkTypeQuery", angularDataService, navigationService, costWorkTypeDomain, tipSharedService);
        
        this.costWorkTypeQueryService = costWorkTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = costWorkTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: CostWorkTypeListRequestDTO = {
            costWorkType: this.domain.userData.costWorkType ? {
                costWorkType: this.domain.userData.costWorkType,
                costWorkTypeDesc: this.domain.userData.costWorkTypeDesc,
                businessUnit: this.userData.businessUnit
            } : undefined,
            businessUnit: this.userData.businessUnit
        };

        this.costWorkTypeQueryService.getCostWorkTypeList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.costWorkTypeList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
