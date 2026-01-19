
'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ChangeDetectionStrategy, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {TcManageIndentureCommmonController} from "../tcManageIndentureCommmon.controller";
import {TcManageIndentureDmService} from "./tcManageIndentureDm.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";

@Component({
    selector: 'tc-manage-indenture-dm',
    templateUrl: './tcManageIndentureDm.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class TcManageIndentureDmComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureDmService : TcManageIndentureDmService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig = signal<TipGridConfig<any> | null>(null);
    gridHelper: GridHelper;
    traceableConfigDmList = signal<any[]>([]);

    dataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(tcManageIndentureDmService : TcManageIndentureDmService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService, protected router: Router) {
        super("tcManageIndentureDm", traceableConfigurationDomain, tipSharedService, router )

        this.tcManageIndentureDmService = tcManageIndentureDmService;
        this.domain = traceableConfigurationDomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigDmList.set([]);

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_DM_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_DM_LIST_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid().getGridInstance());
        this.gridConfig.set(this.getDmListGridConfig());
    }

    getDmListGridConfig () : TipGridConfig<any>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureDmService.getTcDmListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            e.component.endUpdate();
        };
        gridConfig.onRowClick = ( e ) => {
        };
        return gridConfig;
    }
}

