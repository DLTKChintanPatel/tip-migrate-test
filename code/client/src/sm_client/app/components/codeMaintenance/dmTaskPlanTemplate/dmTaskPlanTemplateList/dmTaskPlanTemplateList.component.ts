'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/gTaskPlanTemplateUpper.model';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmTaskPlanTemplateDomain, DmTaskPlanTemplateDomainEventTypes } from '../dmTaskPlanTemplate.domain';
import { DmTaskPlanTemplateListService } from './dmTaskPlanTemplateList.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'dm-task-plan-template-list',
	templateUrl: './dmTaskPlanTemplateList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class DmTaskPlanTemplateList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dmTaskPlanTemplateListService: DmTaskPlanTemplateListService;
    domain: DmTaskPlanTemplateDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GTaskPlanTemplateUpper> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(dmTaskPlanTemplateListService: DmTaskPlanTemplateListService, angularDataService: AngularDataService,
        dmTaskPlanTemplateDomain: DmTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("dmTaskPlanTemplateList", angularDataService, navigationService, dmTaskPlanTemplateDomain, tipSharedService);

        this.dmTaskPlanTemplateListService = dmTaskPlanTemplateListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME;
        this.domain = dmTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GTaskPlanTemplateUpper, DmTaskPlanTemplateDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.filterGridColumns(this.dmTaskPlanTemplateListService.getListGridColumns(this.vari[0])),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    filterGridColumns(columns: TipGridColumn[]): TipGridColumn[] {
        let activeModuleColumn = 'appliesTo' + this.domain.fromModule;
        let allModuleColumns = [
            'appliesToDM',
            'appliesToAPQ',
            'appliesToCM'
    ];
        let moduleColumns = allModuleColumns.filter(column => column != activeModuleColumn);
        moduleColumns.forEach(column => {
            let index = columns.findIndex(item => item['dataField'] == column);
            if (index > -1) {
                columns.splice(index, 1);
            }
        });
        return columns;
    }
}
