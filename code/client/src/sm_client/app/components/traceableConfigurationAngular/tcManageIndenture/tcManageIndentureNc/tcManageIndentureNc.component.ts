
'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from "hlog";
import {TcManageIndentureCommmonController} from "../tcManageIndentureCommmon.controller";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {gridDoubleClick} from "../../../grid/grid.controller";
import {TcManageIndentureNcService} from "./tcManageIndentureNc.service";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {Nonconform} from "../../../../common/dataservice/domain/nonconform.model";

@Component({
    selector: 'tc-manage-indenture-nc',
    templateUrl: './tcManageIndentureNc.html'
})

export class TcManageIndentureNcComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureNcService : TcManageIndentureNcService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig: TipGridConfig<Nonconform>;
    gridHelper: GridHelper;
    traceableConfigNcList: Nonconform[];

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(tcManageIndentureNcService : TcManageIndentureNcService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService) {
        super("tcManageIndentureNc", traceableConfigurationDomain, tipSharedService )

        this.tcManageIndentureNcService = tcManageIndentureNcService;
        this.domain = traceableConfigurationDomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigNcList = [];

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_NC_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_NC_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigNcList = this.domain.manageIndenturedListsData.ncList;
        }
        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            this.traceableConfigNcList = this.domain.manageIndenturedListsData.ncList;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getIpListGridConfig();
    }

    getIpListGridConfig () : TipGridConfig<Nonconform>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureNcService.getTcNcListGridColumns( this.vari[0] );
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.rowClicked(e.data);
            }
        };
        return gridConfig;
    }

    rowClicked(data) : void {
        if (data.ncnumber) {
            this.moveToRelatedScreenOnGridClick(data.ncnumber, "NC");
        }
    }
}

