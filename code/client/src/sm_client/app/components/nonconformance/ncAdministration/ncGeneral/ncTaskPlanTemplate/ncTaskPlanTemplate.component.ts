'use strict';
import { Component, OnInit, OnDestroy, ViewChild, signal } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NcTaskPlanTemplateNameDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateNameDeleteRequestDTO.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NcTaskPlanTemplateDomain } from "./ncTaskPlanTemplate.domain";
import { NcTaskPlanTemplateService } from "./ncTaskPlanTemplate.service";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'nc-task-plan-template',
    templateUrl: './ncTaskPlanTemplate.html',
    standalone: true,
    imports: [
    CommonModule,
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],
    
  })
export class NcTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    domain: NcTaskPlanTemplateDomain;
    refreshDataSource = signal<number>(0);
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularDataService: AngularDataService, ncTaskPlanTemplateDomain: NcTaskPlanTemplateDomain, navigationService: NavigationService,
        tipSharedService: TipSharedService, private ncTaskPlanTemplateService: NcTaskPlanTemplateService, router: Router) {
        super("ncTaskPlanTemplate", angularDataService, navigationService, ncTaskPlanTemplateDomain, tipSharedService, router);

        this.domain = ncTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        [DOMAIN_EVENT_TYPES.RECORD_CHANGED, DOMAIN_EVENT_TYPES.CREATE_RECORD, DOMAIN_EVENT_TYPES.CANCEL_CHANGES]
            .forEach(event => this.subscribeToEventQueueService(this.domain as any, event, () => this.refreshDataSource.update(v => v + 1)));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    deleteSelectedRecord() {
        let params: NcTaskPlanTemplateNameDeleteRequestDTO = {
            "ncTaskPlanTemplateUppPk": this.domain.currentSelectedRecord.ncTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.currentSelectedRecord.templateUlsn,
        };
        this.ncTaskPlanTemplateService.deleteTaskPlanUpperData(params)
            .subscribe(() => {
                this.headerButtonRowComponent.removeFromGrid();
            });
    }
}
