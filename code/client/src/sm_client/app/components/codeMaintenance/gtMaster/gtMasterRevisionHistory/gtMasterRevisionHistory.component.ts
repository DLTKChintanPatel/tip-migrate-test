'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { GtMasterRevisionHistoryService } from "./gtMasterRevisionHistory.service";
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtMasterHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterHistRequestDTO.model';
import { GtMasterHistResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterHistResponseDTO.model';

@Component({
    selector: 'gt-master-revision-history',
    templateUrl: './gtMasterRevisionHistory.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})

export class GtMasterRevisionHistoryComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridListConfig: TipGridConfig<GtMasterHistResponseDTO>;
    gtMasterRevisionHistoryGridHelper: GridHelper;
    routingListGridData: GtMasterHistResponseDTO[];

    gtMasterRevisionHistoryGridComponent = viewChild.required<GridComponent>(GridComponent);

    constructor(private gtMasterRevisionHistoryService: GtMasterRevisionHistoryService, public gtMasterService: GtMasterService, 
        public domain: GtMasterDomain, 
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService,
        public gtTypeDomain: GtTypeDomain, router: Router) {
        super("gtMasterRevisionHistory", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_REVISION_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_REVISION_LIST_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.getGtMasterHist();
        });

        this.routingListGridData = [];
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.getGtMasterHist();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gtMasterRevisionHistoryGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer, this.gridListGenericName, this.gtMasterRevisionHistoryGridComponent().getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
    }

    getGtMasterHist() {
        let params: GtMasterHistRequestDTO = {
            "toolNum":      this.domain.currentSelectedRecord().toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.gtMasterRevisionHistoryService.getgtMasterRevisiomHistory(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.RevisionHistoryData = data.gtMasterHistList;
                    this.routingListGridData = this.domain.RevisionHistoryData;
                }
            });
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.gtMasterRevisionHistoryService.getListGridColumns(this.lang());

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };

        gridConfig.stateStoring = this.gtMasterRevisionHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gtMasterRevisionHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

}
