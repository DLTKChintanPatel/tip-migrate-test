'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GtMasterToolUsageService } from "./gtMasterToolUsage.service";
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GtMasterUsageResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterUsageResponseDTO.model';
import { GtMasterUsageRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterUsageRequestDTO.model';

@Component({
    selector: 'gt-master-tool-usage',
    templateUrl: './gtMasterToolUsage.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class GtMasterToolUsageComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridToolUsageListContainer: string;
    gridToolUsageListGenericName: string;
    routingListGridData: GtMasterUsageResponseDTO[];
    gridToolUsageListConfig: TipGridConfig<GtMasterUsageResponseDTO>;
    toolUsageListGridHelper: GridHelper;

    toolUsageListGridComponent = viewChild.required<GridComponent>(GridComponent);

    constructor(private gtMasterToolUsageService: GtMasterToolUsageService, 
        public gtMasterService: GtMasterService, 
        public domain: GtMasterDomain,
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService, 
        public gtTypeDomain: GtTypeDomain,
        router: Router) {
        super("gtMasterToolUsage", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridToolUsageListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_TOOL_USAGE_LIST_GRID_CONTAINER;
        this.gridToolUsageListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_TOOL_USAGE_LIST_GENERIC_NAME;

        this.routingListGridData = [];
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.getMasterToolUsageData();
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.getMasterToolUsageData();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.getMasterToolUsageData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.toolUsageListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridToolUsageListContainer, 
            this.gridToolUsageListGenericName, this.toolUsageListGridComponent().getGridInstance());
        this.gridToolUsageListConfig = this.getToolUsageListGridConfigs();
    }

    getMasterToolUsageData() {
        let params: GtMasterUsageRequestDTO = {
            "toolNum":      this.domain.currentSelectedRecord().toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.gtMasterToolUsageService.getGtMasterToolUsage(params)
            .subscribe(data=>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.routingListGridData = data.gtMasterUsageList;
                }
            });
    }

    getToolUsageListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridToolUsageListContainer, true); //Load default config from Grid Component
        gridConfig.columns = this.gtMasterToolUsageService.getToolUsageListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if (this.routingListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };

        gridConfig.stateStoring = this.toolUsageListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.toolUsageListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}// Missing CommonModule export
