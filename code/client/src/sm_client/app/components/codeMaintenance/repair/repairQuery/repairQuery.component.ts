// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RepairQueryService } from './repairQuery.service';
import {RepairDomain} from '../repair.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { GtRepairCdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtRepairCdRequestDTO.model';
import $log from 'hlog'
@Component({
	selector: 'repair-query',
	templateUrl: './repairQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent, 
        FormsModule, 
        GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent]
})
export class RepairQuery extends BaseComponentController {
    repairQueryService: RepairQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RepairDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(repairQueryService: RepairQueryService, angularDataService: AngularDataService, 
        repairDomain: RepairDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("repairQuery", angularDataService, navigationService, repairDomain, tipSharedService);
        
        this.repairQueryService = repairQueryService;
        this.angularDataService = angularDataService;
        this.domain = repairDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: GtRepairCdRequestDTO = {
            businessUnit: this.userData.businessUnit
        };

        this.repairQueryService.listRepair(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.repairList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
