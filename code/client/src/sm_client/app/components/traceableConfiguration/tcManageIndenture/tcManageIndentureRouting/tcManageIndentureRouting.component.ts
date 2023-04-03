'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from "hlog";
import {TcManageIndentureCommmonController} from "../tcManageIndentureCommmon.controller";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TcManageIndentureRoutingService} from "./tcManageIndentureRouting.service";

@Component({
    selector: 'tc-manage-indenture-routing',
    templateUrl: './tcManageIndentureRouting.html'
})

export class TcManageIndentureRoutingComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureRoutingService : TcManageIndentureRoutingService;
    domain : ;
    gridContainer: string;
    gridGenericName: string;
    gridConfig: TipGridConfig<any>;
    gridHelper: GridHelper;
    traceableConfigRoutingList: [];

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(tcManageIndentureRoutingService : TcManageIndentureRoutingService,
                logEventsDomain : ,tipSharedService: TipSharedService) {
        super("tcManageIndentureRouting", , tipSharedService )

        this.tcManageIndentureRoutingService = tcManageIndentureRoutingService;
        this.domain = ;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigRoutingList = [];

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_ROUTING_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_ROUTING_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigRoutingList = this.domain.manageIndenturedListsData.routerList.workOrderOperationsList;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getIpListGridConfig();
    }

    getIpListGridConfig () : TipGridConfig<>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureRoutingService.getTcRoutingListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        gridConfig.onContentReady = ( e ) => {
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }
}

