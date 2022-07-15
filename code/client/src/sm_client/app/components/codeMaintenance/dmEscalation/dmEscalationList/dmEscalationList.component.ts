// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { DmEscalationListService } from './dmEscalationList.service';
import {DmEscalationDomain, DmEscalationDomainEventTypes} from '../dmEscalation.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { DmDocument } from 'src/sm_client/app/common/dataservice/domain/DmDocument.model';

@Component({
	selector: 'dm-escalation-list',
	templateUrl: './dmEscalationList.html'
  })
export class DmEscalationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dmEscalationListService: DmEscalationListService;
    domain: DmEscalationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<DmDocument> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(dmEscalationListService: DmEscalationListService, dataService: DataService,
        dmEscalationDomain: DmEscalationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("dmEscalationList", dataService, uiRouter, dmEscalationDomain, tipSharedService);

        this.dmEscalationListService = dmEscalationListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_ESCALATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_ESCALATION_GRID_GENERIC_NAME;

        this.domain = dmEscalationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<DmDocument, DmEscalationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.dmEscalationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
