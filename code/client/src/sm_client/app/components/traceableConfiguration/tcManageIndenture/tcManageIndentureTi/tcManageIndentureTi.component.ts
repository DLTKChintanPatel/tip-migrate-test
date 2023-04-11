'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from "hlog";
import {TcManageIndentureCommmonController} from "../tcManageIndentureCommmon.controller";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TcManageIndentureTiService} from "./tcManageIndentureTi.service";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {TestInspectDTO} from "../../../../common/dataservice/dto/testInspectDTO.model";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Component({
    selector: 'tc-manage-indenture-ti',
    templateUrl: './tcManageIndentureTi.html'
})

export class TcManageIndentureTiComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureTiService : TcManageIndentureTiService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig: TipGridConfig<TestInspectDTO>;
    gridHelper: GridHelper;
    traceableConfigTiList: TestInspectDTO[];

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(tcManageIndentureTiService : TcManageIndentureTiService, angularDataService: AngularDataService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService) {
        super("tcManageIndentureTi", traceableConfigurationDomain, tipSharedService )

        this.tcManageIndentureTiService = tcManageIndentureTiService;
        this.domain = traceableConfigurationDomain;
        this.angularDataService = angularDataService;            
    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigTiList = [];

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_TI_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_TI_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigTiList = this.domain.manageIndenturedListsData.tiList;
        }
        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            this.traceableConfigTiList = this.domain.manageIndenturedListsData.tiList;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getIpListGridConfig();
    }

    getIpListGridConfig () : TipGridConfig<TestInspectDTO>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureTiService.getTcTiListGridColumns( this.vari[0] );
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

