'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { CaTaskPlanTemplateNameDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/caTaskPlanTemplateNameDeleteRequestDTO.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CaTaskPlanTemplateDomain } from "./caTaskPlanTemplate.domain";
import { CaTaskPlanTemplateService } from "./caTaskPlanTemplate.service";

@Component({
	selector: 'ca-task-plan-template',
    templateUrl: './caTaskPlanTemplate.html'
  })
export class CaTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: CaTaskPlanTemplateDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(dataService: DataService, caTaskPlanTemplateDomain: CaTaskPlanTemplateDomain, uiRouter : UIRouter,
        private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, private caTaskPlanTemplateService: CaTaskPlanTemplateService) {
        super("caTaskPlanTemplate", dataService, uiRouter, caTaskPlanTemplateDomain, tipSharedService);

        this.domain = caTaskPlanTemplateDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // reactivateSelectedRecord() {
    //     let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
    //     warningMessage = warningMessage.replace("%1%", this.vari[0].TASK_PLAN_TEMPLATE);
    //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
    //         .then(response => {
    //             if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
    //                 this.deleteOrReactivateSelectedRecord(true);
    //             }
    //         });
    // }

    // deleteSelectedRecord() {
    //     this.deleteOrReactivateSelectedRecord(false);
    // }
    
    deleteSelectedRecord() {
        let params: CaTaskPlanTemplateNameDeleteRequestDTO = {
            "caTaskPlanTemplateUppPk": this.domain.currentSelectedRecord.caTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.currentSelectedRecord.templateUlsn,
            "businessUnit":            this.userData.businessUnit,
            "queryLbu":                this.domain.queryData.usingChildren,
        };
        this.caTaskPlanTemplateService.deleteCaTaskPlanUpperData(params)
            .subscribe(data => {
                // if (data.message) {
                //     let warningMessage = this.getVariMessage(data.message);
                //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                // } else {
                    this.headerButtonRowComponent.removeFromGrid();
                // }
            });
    }
}
