
'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ChangeDetectionStrategy, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {TcManageIndentureCommmonController} from "../tcManageIndentureCommmon.controller";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TcManageIndentureIpService} from "./tcManageIndentureIp.service";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {IPInspectRecord} from "src/sm_client/app/common/dataservice/dto/iPInspectRecord.model";

@Component({
    selector: 'tc-manage-indenture-ip',
    templateUrl: './tcManageIndentureIp.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class TcManageIndentureIpComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureIpService : TcManageIndentureIpService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig = signal<TipGridConfig<IPInspectRecord> | null>(null);
    gridHelper: GridHelper;
    traceableConfigIpList = signal<IPInspectRecord[]>([]);

    dataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(tcManageIndentureIpService : TcManageIndentureIpService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService, protected router: Router) {
        super("tcManageIndentureIp", traceableConfigurationDomain, tipSharedService, router )

        this.tcManageIndentureIpService = tcManageIndentureIpService;
        this.domain = traceableConfigurationDomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigIpList.set([]);

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_IP_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_IP_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigIpList.set(this.domain.manageIndenturedListsData.ipList);
        }
        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            this.traceableConfigIpList.set(this.domain.manageIndenturedListsData.ipList);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid().getGridInstance());
        this.gridConfig.set(this.getIpListGridConfig());
    }

    getIpListGridConfig () : TipGridConfig<IPInspectRecord>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureIpService.getTcIpListGridColumns( this.lang() );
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

