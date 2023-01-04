'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { NcTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateUpper.model';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTaskPlanTemplateDomain, NcTaskPlanTemplateDomainEventTypes } from '../ncTaskPlanTemplate.domain';
import { NcTaskPlanTemplateListService } from './ncTaskPlanTemplateList.service';

@Component({
	selector: 'nc-task-plan-template-list',
	templateUrl: './ncTaskPlanTemplateList.html'
  })
export class NcTaskPlanTemplateList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    ncTaskPlanTemplateListService: NcTaskPlanTemplateListService;
    domain: NcTaskPlanTemplateDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcTaskPlanTemplateUpper> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(ncTaskPlanTemplateListService: NcTaskPlanTemplateListService, dataService: DataService,
        ncTaskPlanTemplateDomain: NcTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncTaskPlanTemplateList", dataService, uiRouter, ncTaskPlanTemplateDomain, tipSharedService);

        this.ncTaskPlanTemplateListService = ncTaskPlanTemplateListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME;
        this.domain = ncTaskPlanTemplateDomain;
        this.dataService = dataService;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcTaskPlanTemplateUpper, NcTaskPlanTemplateDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.ncTaskPlanTemplateListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
