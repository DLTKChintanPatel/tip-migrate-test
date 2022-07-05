// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { EventLocationListService } from './eventLocationList.service';
import {EventLocationDomain, EventLocationDomainEventTypes} from '../eventLocation.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";

@Component({
	selector: 'event-location-list',
	templateUrl: './eventLocationList.html'
  })
export class EventLocationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    eventLocationListService: EventLocationListService;
    domain: EventLocationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(eventLocationListService: EventLocationListService, dataService: DataService,
        eventLocationDomain: EventLocationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("eventLocationList", dataService, uiRouter, eventLocationDomain, tipSharedService);

        this.eventLocationListService = eventLocationListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.EVENT_LOCATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.EVENT_LOCATION_GRID_GENERIC_NAME;

        this.domain = eventLocationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
       this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, EventLocationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.eventLocationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
