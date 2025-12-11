'use strict';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, AfterViewInit, signal } from '@angular/core';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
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
@Component({
	selector: 'ca-task-plan-template-list',
	templateUrl: './caTaskPlanTemplateList.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceListComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CaTaskPlanTemplateList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    caTaskPlanTemplateListService: CaTaskPlanTemplateListService;
    domain = signal<CaTaskPlanTemplateDomain>(null);
    angularDataService: AngularDataService;
    vari = signal<any[]>([]);
    gridInfo = signal<CodeMaintenanceGridInfo<CaTaskPlanTemplateUpper>>({});
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(caTaskPlanTemplateListService: CaTaskPlanTemplateListService, angularDataService: AngularDataService,
        caTaskPlanTemplateDomain: CaTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef) {
        super("caTaskPlanTemplateList", angularDataService, navigationService, caTaskPlanTemplateDomain, tipSharedService, router);

        this.caTaskPlanTemplateListService = caTaskPlanTemplateListService;
        this.messageDialogBoxService = messageDialogBoxService;
        const gridInfoObj = {
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME
        };
        this.gridInfo.set(gridInfoObj);
        this.domain.set(caTaskPlanTemplateDomain);
        this.angularDataService = angularDataService;
        this.vari.set(this.angularDataService.languageObject);
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        const updatedGridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<CaTaskPlanTemplateUpper, CaTaskPlanTemplateDomainEventTypes>(this.gridInfo(), this.angularDataService, this.domain(),
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.caTaskPlanTemplateListService.getListGridColumns(this.vari()[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
        this.gridInfo.set(updatedGridInfo);
        this.cdr.markForCheck();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
