'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/caTaskPlanTemplateUpper.model';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaTaskPlanTemplateDomain, CaTaskPlanTemplateDomainEventTypes } from '../caTaskPlanTemplate.domain';
import { CaTaskPlanTemplateListService } from './caTaskPlanTemplateList.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'ca-task-plan-template-list',
	templateUrl: './caTaskPlanTemplateList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class CaTaskPlanTemplateList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    caTaskPlanTemplateListService: CaTaskPlanTemplateListService;
    domain: CaTaskPlanTemplateDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<CaTaskPlanTemplateUpper> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(caTaskPlanTemplateListService: CaTaskPlanTemplateListService, angularDataService: AngularDataService,
        caTaskPlanTemplateDomain: CaTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("caTaskPlanTemplateList", angularDataService, navigationService, caTaskPlanTemplateDomain, tipSharedService);

        this.caTaskPlanTemplateListService = caTaskPlanTemplateListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME;
        this.domain = caTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<CaTaskPlanTemplateUpper, CaTaskPlanTemplateDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.caTaskPlanTemplateListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
