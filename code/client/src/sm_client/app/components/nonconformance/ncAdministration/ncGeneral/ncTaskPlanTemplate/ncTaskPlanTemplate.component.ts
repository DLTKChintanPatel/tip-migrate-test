'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { NcTaskPlanTemplateNameDeleteRequestDTO } from "../../../../../common/dataservice/dto/ncTaskPlanTemplateNameDeleteRequestDTO.model";
import BaseComponentController from "../../../../baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { NcTaskPlanTemplateDomain } from "./ncTaskPlanTemplate.domain";
import { NcTaskPlanTemplateService } from "./ncTaskPlanTemplate.service";

@Component({
	selector: 'nc-task-plan-template',
    templateUrl: './ncTaskPlanTemplate.html',
    standalone: false
})
export class NcTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcTaskPlanTemplateDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularDataService: AngularDataService, ncTaskPlanTemplateDomain: NcTaskPlanTemplateDomain, uiRouter : UIRouter,
        tipSharedService: TipSharedService, private ncTaskPlanTemplateService: NcTaskPlanTemplateService) {
        super("ncTaskPlanTemplate", angularDataService, uiRouter, ncTaskPlanTemplateDomain, tipSharedService);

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
