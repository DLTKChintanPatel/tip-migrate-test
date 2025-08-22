// LINT_TAG 914BF7B959D5DC06AFD6B1D6EFCE57E1754B669D1709B98C27DB3C209F83967C
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LogEventsDomain, LogEventsDomainEventTypes } from '../logEvents.domain';
import { LogEventsListService } from './logEventsList.service';
import {LogEventsCommonController} from "../logEventsCommon.controller";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import {isNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import {SnLogEventSummaryDTO} from "src/sm_client/app/common/dataservice/domain/snLogEventSummaryDTO.model";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'log-events-list',
	templateUrl: './logEventsList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })

export class LogEventsList extends LogEventsCommonController implements OnInit, OnDestroy, AfterViewInit  {

    logEventsListService : LogEventsListService;
    domain : LogEventsDomain;
    angularDataService : AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SnLogEventSummaryDTO> = {};

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(e: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(e);
    }

    constructor(logEventsListService : LogEventsListService, logEventsDomain : LogEventsDomain,tipSharedService: TipSharedService){
        super("logEventsList", logEventsDomain, tipSharedService )

        this.logEventsListService = logEventsListService;
        this.domain = logEventsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.vari = this.angularDataService.languageObject;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOG_EVENTS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOG_EVENTS_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() : void {
       this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<SnLogEventSummaryDTO, LogEventsDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
           this.changeSelectedRow.bind(this.codeMaintenanceListComponent),
           this.logEventsListService.getListGridColumns(this.vari[0]),
           this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeSelectedRow() : void {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        this.domain.dispatchEvent("UPDATE_HEADER");
    }

    drilldownPlanner(partPlanner) : void {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.showInfoDrilldownFrom(partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
        }, 100);
    }

    showInfoDrilldownFrom(fieldData, caption, type): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "drilldownType": type
            };
            this.infoDrillDown.loadComponent().then(component => {
                component.showInfoDrilldown(caption, params);
            });
        }
    }

}

