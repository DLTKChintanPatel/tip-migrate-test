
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
import {TcManageIndentureIpService} from "./tcManageIndentureIp.service";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {IPInspectRecord} from "../../../../common/dataservice/dto/iPInspectRecord.model";

@Component({
    selector: 'tc-manage-indenture-ip',
    templateUrl: './tcManageIndentureIp.html'
})

export class TcManageIndentureIpComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureIpService : TcManageIndentureIpService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig: TipGridConfig<IPInspectRecord>;
    gridHelper: GridHelper;
    traceableConfigIpList: IPInspectRecord[];

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(tcManageIndentureIpService : TcManageIndentureIpService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService) {
        super("tcManageIndentureIp", traceableConfigurationDomain, tipSharedService )

        this.tcManageIndentureIpService = tcManageIndentureIpService;
        this.domain = traceableConfigurationDomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigIpList = [];

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_IP_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_IP_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigIpList = this.domain.manageIndenturedListsData.ipList;
        }
        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            this.traceableConfigIpList = this.domain.manageIndenturedListsData.ipList;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getIpListGridConfig();
    }

    getIpListGridConfig () : TipGridConfig<IPInspectRecord>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureIpService.getTcIpListGridColumns( this.vari[0] );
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
        if (data.ipsn) {
            this.moveToRelatedScreenOnGridClick(data.ipsn, "IP");
        }
    }
}

