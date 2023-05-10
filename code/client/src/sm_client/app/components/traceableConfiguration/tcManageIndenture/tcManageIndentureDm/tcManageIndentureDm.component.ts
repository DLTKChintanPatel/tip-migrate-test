
'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from "hlog";
import {TcManageIndentureCommmonController} from "../tcManageIndentureCommmon.controller";
import {TcManageIndentureDmService} from "./tcManageIndentureDm.service";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";

@Component({
    selector: 'tc-manage-indenture-dm',
    templateUrl: './tcManageIndentureDm.html'
})

export class TcManageIndentureDmComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureDmService : TcManageIndentureDmService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig: TipGridConfig<any>;
    gridHelper: GridHelper;
    traceableConfigDmList: [];

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(tcManageIndentureDmService : TcManageIndentureDmService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService) {
        super("tcManageIndentureDm", traceableConfigurationDomain, tipSharedService )

        this.tcManageIndentureDmService = tcManageIndentureDmService;
        this.domain = traceableConfigurationDomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigDmList = [];

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_DM_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_DM_LIST_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getDmListGridConfig();
    }

    getDmListGridConfig () : TipGridConfig<any>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureDmService.getTcDmListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info('onContentReady', e);
            e.component.endUpdate();
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }
}

