'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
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
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
})
export class DmTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService
    domain: DmTaskPlanTemplateDomain;
    vari: any[];
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    // Subject used to unsubscribe from router events when component is destroyed
    private destroy$ = new Subject<void>();

    constructor(dmTaskPlanTemplateDomain: DmTaskPlanTemplateDomain, navigationService: NavigationService, tipSharedService: TipSharedService,
        private dmTaskPlanTemplateService: DmTaskPlanTemplateService, router: Router) {
        super("dmTaskPlanTemplate", tipSharedService.angularDataService, navigationService, dmTaskPlanTemplateDomain, tipSharedService, router);
        this.domain = dmTaskPlanTemplateDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        const currentModule = this.navigationService.getCurrentParams()?.module;
        this.domain.fromModuleChanged = this.domain.fromModule != currentModule;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);

        /**
         * Component Reuse Detection:
         * This component is shared by APQ, CM, and DM modules with same URL.
         * Angular Router reuses the component when navigating between these modules.
         * Listen to NavigationEnd events to detect module changes and reinitialize accordingly.
         */
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd),
            takeUntil(this.destroy$)  // Auto-unsubscribe on component destroy
        ).subscribe((event: NavigationEnd) => {
            // Only process events for task plan template routes to avoid unnecessary overhead
            if (!event.url.includes('taskplantemplate')) {
                return;
            }

            // Get the module parameter from navigation state (APQ, CM, or DM)
            const newModule = this.navigationService.getCurrentParams()?.module;

            // If module changed, reinitialize component with new module context
            if (newModule && this.domain.fromModule !== newModule) {
                this.domain.fromModuleChanged = true;
                this.domain.clear();  // Resets domain and sets correct menuAccessKey
                this.domain.onBusinessUnitUpdated(this.userData);
            }
        });
    }

    ngOnDestroy(): void {
        // Complete the Subject to unsubscribe from all router event listeners
        this.destroy$.next();
        this.destroy$.complete();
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
