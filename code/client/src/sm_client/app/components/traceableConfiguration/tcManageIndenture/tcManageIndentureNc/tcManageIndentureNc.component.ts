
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
import {TcManageIndentureNcService} from "./tcManageIndentureNc.service";
import {TraceableConfigurationDomain} from "../../traceableConfiguration.domain";
import {Nonconform} from "src/sm_client/app/common/dataservice/domain/nonconform.model";

@Component({
    selector: 'tc-manage-indenture-nc',
    templateUrl: './tcManageIndentureNc.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class TcManageIndentureNcComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureNcService : TcManageIndentureNcService;
    domain : TraceableConfigurationDomain;
    gridContainer: string;
    gridGenericName: string;
    gridConfig = signal<TipGridConfig<Nonconform> | null>(null);
    gridHelper: GridHelper;
    traceableConfigNcList = signal<Nonconform[]>([]);

    dataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(tcManageIndentureNcService : TcManageIndentureNcService,
                traceableConfigurationDomain : TraceableConfigurationDomain,tipSharedService: TipSharedService, protected router: Router) {
        super("tcManageIndentureNc", traceableConfigurationDomain, tipSharedService, router )

        this.tcManageIndentureNcService = tcManageIndentureNcService;
        this.domain = traceableConfigurationDomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.traceableConfigNcList.set([]);

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_NC_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MI_NC_LIST_GENERIC_NAME;

        if (this.domain.manageIndenturedListsData) {
            this.traceableConfigNcList.set(this.domain.manageIndenturedListsData.ncList);
        }
        this.subscribeToEventQueueService(this.domain, "tcManageIndentureRowChange", () => {
            this.traceableConfigNcList.set(this.domain.manageIndenturedListsData.ncList);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid().getGridInstance());
        this.gridConfig.set(this.getIpListGridConfig());
    }

    getIpListGridConfig () : TipGridConfig<Nonconform>{
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.tcManageIndentureNcService.getTcNcListGridColumns( this.lang() );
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
        if (data.ncnumber) {
            this.moveToRelatedScreenOnGridClick(data.ncnumber, "NC");
        }
    }
}

