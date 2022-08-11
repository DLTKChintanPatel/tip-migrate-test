'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { NcTaskPlanTemplateNameDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateNameDeleteRequestDTO.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NcTaskPlanTemplateDomain } from "./ncTaskPlanTemplate.domain";
import { NcTaskPlanTemplateService } from "./ncTaskPlanTemplate.service";

@Component({
	selector: 'nc-task-plan-template',
    templateUrl: './ncTaskPlanTemplate.html'
  })
export class NcTaskPlanTemplate extends BaseComponentController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: NcTaskPlanTemplateDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(dataService: DataService, ncTaskPlanTemplateDomain: NcTaskPlanTemplateDomain, uiRouter : UIRouter,
        tipSharedService: TipSharedService, private ncTaskPlanTemplateService: NcTaskPlanTemplateService) {
        super("ncTaskPlanTemplate", dataService, uiRouter, ncTaskPlanTemplateDomain, tipSharedService);

        this.domain = ncTaskPlanTemplateDomain;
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
    
    deleteSelectedRecord() {
        let params: NcTaskPlanTemplateNameDeleteRequestDTO = {
            "ncTaskPlanTemplateUppPk": this.domain.currentSelectedRecord.ncTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.currentSelectedRecord.templateUlsn,
        };
        this.ncTaskPlanTemplateService.deleteTaskPlanUpperData(params)
            .subscribe(data => {
                this.headerButtonRowComponent.removeFromGrid();
            });
    }
}
