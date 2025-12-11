'use strict';
import { ChangeDetectionStrategy, Component, ViewChild, signal } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CaTaskPlanTemplateNameDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/caTaskPlanTemplateNameDeleteRequestDTO.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CaTaskPlanTemplateDomain } from "./caTaskPlanTemplate.domain";
import { CaTaskPlanTemplateService } from "./caTaskPlanTemplate.service";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'ca-task-plan-template',
    templateUrl: './caTaskPlanTemplate.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class CaTaskPlanTemplate extends BaseComponentController {
    angularDataService: AngularDataService;
    vari = signal<any[]>([]);
    domain = signal<CaTaskPlanTemplateDomain>(null);
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularDataService: AngularDataService, caTaskPlanTemplateDomain: CaTaskPlanTemplateDomain, navigationService : NavigationService,
        private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, private caTaskPlanTemplateService: CaTaskPlanTemplateService, router: Router) {
        super("caTaskPlanTemplate", angularDataService, navigationService, caTaskPlanTemplateDomain, tipSharedService, router);

        this.domain.set(caTaskPlanTemplateDomain);
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari.set(this.angularDataService.returnLanguage());

        // Initialize domain in constructor to prevent data clearing issues
        this.domain().onBusinessUnitUpdated(this.userData);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    deleteSelectedRecord() {
        let params: CaTaskPlanTemplateNameDeleteRequestDTO = {
            "caTaskPlanTemplateUppPk": this.domain().currentSelectedRecord.caTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain().currentSelectedRecord.templateUlsn,
            "businessUnit":            this.userData.businessUnit,
            "queryLbu":                this.domain().queryData.usingChildren,
        };
        this.caTaskPlanTemplateService.deleteCaTaskPlanUpperData(params)
            .subscribe(() => {
                this.headerButtonRowComponent.removeFromGrid();
            });
    }
}
