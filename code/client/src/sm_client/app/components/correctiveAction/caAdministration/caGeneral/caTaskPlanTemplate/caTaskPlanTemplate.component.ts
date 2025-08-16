'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { CaTaskPlanTemplateNameDeleteRequestDTO } from "../../../../../common/dataservice/dto/caTaskPlanTemplateNameDeleteRequestDTO.model";
import BaseComponentController from "../../../../baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { CaTaskPlanTemplateDomain } from "./caTaskPlanTemplate.domain";
import { CaTaskPlanTemplateService } from "./caTaskPlanTemplate.service";

@Component({
	selector: 'ca-task-plan-template',
    templateUrl: './caTaskPlanTemplate.html',
    standalone: false
})
export class CaTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaTaskPlanTemplateDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularDataService: AngularDataService, caTaskPlanTemplateDomain: CaTaskPlanTemplateDomain, uiRouter : UIRouter,
        private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, private caTaskPlanTemplateService: CaTaskPlanTemplateService) {
        super("caTaskPlanTemplate", angularDataService, uiRouter, caTaskPlanTemplateDomain, tipSharedService);

        this.domain = caTaskPlanTemplateDomain;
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
        let params: CaTaskPlanTemplateNameDeleteRequestDTO = {
            "caTaskPlanTemplateUppPk": this.domain.currentSelectedRecord.caTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.currentSelectedRecord.templateUlsn,
            "businessUnit":            this.userData.businessUnit,
            "queryLbu":                this.domain.queryData.usingChildren,
        };
        this.caTaskPlanTemplateService.deleteCaTaskPlanUpperData(params)
            .subscribe(() => {
                this.headerButtonRowComponent.removeFromGrid();
            });
    }
}
