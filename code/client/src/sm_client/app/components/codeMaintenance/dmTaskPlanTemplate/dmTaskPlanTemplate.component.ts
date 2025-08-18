'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../../../../services/navigation.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GTaskPlanTemplateUpperResponseDTO } from "src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperResponseDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { DmTaskPlanTemplateDomain } from "./dmTaskPlanTemplate.domain";
import { DmTaskPlanTemplateService } from "./dmTaskPlanTemplate.service";

@Component({
	selector: 'dm-task-plan-template',
    templateUrl: './dmTaskPlanTemplate.html'
  })
export class DmTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: DmTaskPlanTemplateDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularDataService: AngularDataService, dmTaskPlanTemplateDomain: DmTaskPlanTemplateDomain, uiRouter : UIRouter,
        private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, private dmTaskPlanTemplateService: DmTaskPlanTemplateService) {
        super("dmTaskPlanTemplate", angularDataService, navigationService, dmTaskPlanTemplateDomain, tipSharedService);

        this.domain = dmTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.domain.fromModuleChanged = this.domain.fromModule != uiRouter.globals.params.module;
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
