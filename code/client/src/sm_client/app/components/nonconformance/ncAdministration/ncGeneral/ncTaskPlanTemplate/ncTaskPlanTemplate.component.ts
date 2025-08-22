'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NcTaskPlanTemplateNameDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateNameDeleteRequestDTO.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NcTaskPlanTemplateDomain } from "./ncTaskPlanTemplate.domain";
import { NcTaskPlanTemplateService } from "./ncTaskPlanTemplate.service";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'nc-task-plan-template',
    templateUrl: './ncTaskPlanTemplate.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ],
    
  })
export class NcTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcTaskPlanTemplateDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularDataService: AngularDataService, ncTaskPlanTemplateDomain: NcTaskPlanTemplateDomain, navigationService: NavigationService,
        tipSharedService: TipSharedService, private ncTaskPlanTemplateService: NcTaskPlanTemplateService) {
        super("ncTaskPlanTemplate", angularDataService, navigationService, ncTaskPlanTemplateDomain, tipSharedService);

        this.domain = ncTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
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
