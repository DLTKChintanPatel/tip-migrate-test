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
import {TcManageIndentureRiService} from "./tcManageIndentureRi.service";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {RiRecord} from "../../../../common/dataservice/domain/riRecord.model";

@Component({
    selector: 'tc-manage-indenture-ri',
    templateUrl: './tcManageIndentureRi.html'
})

export class TcManageIndentureRiComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureRiService : TcManageIndentureRiService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig: TipGridConfig<RiRecord>;
    gridHelper: GridHelper;
    traceableConfigRiList: RiRecord[];

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(tcManageIndentureRiService : TcManageIndentureRiService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService) {
        super("tcManageIndentureRi", traceableConfigurationDomain, tipSharedService )

        this.tcManageIndentureRiService = tcManageIndentureRiService;
        this.domain = traceableConfigurationDomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigRiList = [];

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_RI_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_RI_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigRiList = this.domain.manageIndenturedListsData.riList;
        }
        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            this.traceableConfigRiList = this.domain.manageIndenturedListsData.riList;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getIpListGridConfig();
    }

    getIpListGridConfig () : TipGridConfig<RiRecord>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureRiService.getTcRiListGridColumns( this.vari[0] );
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
        if (data.receiverNum) {
            this.moveToRelatedScreenOnGridClick(data.receiverNum, "RI");
        }
    }
}

