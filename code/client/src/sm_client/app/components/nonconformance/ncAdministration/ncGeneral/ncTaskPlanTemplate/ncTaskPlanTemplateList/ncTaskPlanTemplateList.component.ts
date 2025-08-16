'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { NcTaskPlanTemplateUpper } from '../../../../../../common/dataservice/domain/ncTaskPlanTemplateUpper.model';
import BaseComponentController from '../../../../../baseComponent.controller';
import { CodeMaintenanceGridInfo } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../common/enums-angular';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { NcTaskPlanTemplateDomain, NcTaskPlanTemplateDomainEventTypes } from '../ncTaskPlanTemplate.domain';
import { NcTaskPlanTemplateListService } from './ncTaskPlanTemplateList.service';

@Component({
	selector: 'nc-task-plan-template-list',
	templateUrl: './ncTaskPlanTemplateList.html',
    standalone: false
})
export class NcTaskPlanTemplateList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    ncTaskPlanTemplateListService: NcTaskPlanTemplateListService;
    domain: NcTaskPlanTemplateDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcTaskPlanTemplateUpper> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(ncTaskPlanTemplateListService: NcTaskPlanTemplateListService, angularDataService: AngularDataService,
        ncTaskPlanTemplateDomain: NcTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncTaskPlanTemplateList", angularDataService, uiRouter, ncTaskPlanTemplateDomain, tipSharedService);

        this.ncTaskPlanTemplateListService = ncTaskPlanTemplateListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME;
        this.domain = ncTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcTaskPlanTemplateUpper, NcTaskPlanTemplateDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.ncTaskPlanTemplateListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
