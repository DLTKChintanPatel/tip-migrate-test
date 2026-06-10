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
import {TcManageIndentureTiService} from "./tcManageIndentureTi.service";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {TestInspectDTO} from "src/sm_client/app/common/dataservice/dto/testInspectDTO.model";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Component({
    selector: 'tc-manage-indenture-ti',
    templateUrl: './tcManageIndentureTi.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class TcManageIndentureTiComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureTiService : TcManageIndentureTiService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig = signal<TipGridConfig<TestInspectDTO> | null>(null);
    gridHelper: GridHelper;
    traceableConfigTiList = signal<TestInspectDTO[]>([]);

    dataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(tcManageIndentureTiService : TcManageIndentureTiService, angularDataService: AngularDataService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService, protected router: Router) {
        super("tcManageIndentureTi", traceableConfigurationDomain, tipSharedService, router )

        this.tcManageIndentureTiService = tcManageIndentureTiService;
        this.domain = traceableConfigurationDomain;
        this.angularDataService = angularDataService;            
    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigTiList.set([]);

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_TI_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_TI_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigTiList.set(this.domain.manageIndenturedListsData.tiList);
        }
        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            this.traceableConfigTiList.set(this.domain.manageIndenturedListsData.tiList);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid().getGridInstance());
        this.gridConfig.set(this.getIpListGridConfig());
    }

    getIpListGridConfig () : TipGridConfig<TestInspectDTO>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureTiService.getTcTiListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        return gridConfig;
    }
}

