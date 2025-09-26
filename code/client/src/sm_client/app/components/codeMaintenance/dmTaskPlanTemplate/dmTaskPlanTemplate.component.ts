'use strict';
import { Component, OnInit, OnDestroy, ViewChild, ChangeDetectorRef } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GTaskPlanTemplateUpperResponseDTO } from "src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperResponseDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { DmTaskPlanTemplateDomain } from "./dmTaskPlanTemplate.domain";
import { DmTaskPlanTemplateService } from "./dmTaskPlanTemplate.service";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'dm-task-plan-template',
    templateUrl: './dmTaskPlanTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterOutlet,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
  })
export class DmTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: DmTaskPlanTemplateDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularDataService: AngularDataService, dmTaskPlanTemplateDomain: DmTaskPlanTemplateDomain, navigationService: NavigationService,
        private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, private dmTaskPlanTemplateService: DmTaskPlanTemplateService,
        private activatedRoute: ActivatedRoute, router: Router, private cdr: ChangeDetectorRef) {
        super("dmTaskPlanTemplate", angularDataService, navigationService, dmTaskPlanTemplateDomain, tipSharedService, router);

        this.domain = dmTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        // MIGRATION: UI-Router globals.params replaced with Angular Router
        const currentModule = this.tipSharedService.navigationService.getCurrentParams()?.module;
        this.domain.fromModuleChanged = this.domain.fromModule != currentModule;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].DM_TASK_PLAN_TEMPLATE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
    
    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params: GTaskPlanTemplateUpperResponseDTO = {
            "taskTemplate": {
                ...this.domain.currentSelectedRecord,
                "appliesToDM":  this.domain.currentSelectedRecord.appliesToDM,
                "appliesToAPQ": this.domain.currentSelectedRecord.appliesToAPQ,
                "appliesToCM":  this.domain.currentSelectedRecord.appliesToCM,
                "rstatus":      isReactivating ? 'A' : 'I',
            },
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
        };
        this.dmTaskPlanTemplateService.saveOrUpdateGTaskPlanTemplateUpper(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            });
    }
}
