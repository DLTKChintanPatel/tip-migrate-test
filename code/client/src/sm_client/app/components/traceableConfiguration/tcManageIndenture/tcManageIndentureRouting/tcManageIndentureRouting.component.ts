'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ChangeDetectionStrategy, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {TcManageIndentureCommmonController} from "../tcManageIndentureCommmon.controller";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TcManageIndentureRoutingService} from "./tcManageIndentureRouting.service";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {WorkOrderOperationsResponseDTO} from "src/sm_client/app/common/dataservice/dto/workOrderOperationsResponseDTO.model";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Component({
    selector: 'tc-manage-indenture-routing',
    templateUrl: './tcManageIndentureRouting.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class TcManageIndentureRoutingComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureRoutingService : TcManageIndentureRoutingService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig = signal<TipGridConfig<WorkOrderOperationsResponseDTO> | null>(null);
    gridHelper: GridHelper;
    traceableConfigRoutingList = signal<WorkOrderOperationsResponseDTO[]>([]);

    dataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(tcManageIndentureRoutingService : TcManageIndentureRoutingService, angularDataService: AngularDataService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService, protected router: Router) {
        super("tcManageIndentureRouting", traceableConfigurationDomain, tipSharedService, router )

        this.tcManageIndentureRoutingService = tcManageIndentureRoutingService;
        this.domain = traceableConfigurationDomain;
        this.angularDataService = angularDataService;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigRoutingList.set([]);

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_ROUTING_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_ROUTING_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigRoutingList.set(this.domain.manageIndenturedListsData.routerList.workOrderOperationsList);
        }
        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            if (this.domain.manageIndenturedListsData) {
                this.traceableConfigRoutingList.set(this.domain.manageIndenturedListsData.routerList.workOrderOperationsList);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid().getGridInstance());
        this.gridConfig.set(this.getIpListGridConfig());
    }

    getIpListGridConfig () : TipGridConfig<WorkOrderOperationsResponseDTO>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureRoutingService.getTcRoutingListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        return gridConfig;
    }
}

