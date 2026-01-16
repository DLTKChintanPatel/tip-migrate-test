'use strict';
import Query from "devextreme/data/query"
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { OnInit, OnDestroy, AfterViewInit, ElementRef, Component, ChangeDetectionStrategy, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { RiNcHistoryService } from './RiNcHistory.service';
import { ReceivingInspectionDomain } from '../../receivingInspection.domain';
import { ReceivingInspectionProcessDomain } from '../../receivingInspectionProcess.domain';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { getSnFromNumber } from 'src/sm_client/app/utils/stringUtils';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';

@Component({
    selector: 'ri-nc-history-modal',
    templateUrl: './RiNcHistory.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class RiNcHistory extends  ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit{
    override domain: ReceivingInspectionProcessDomain;
    riHistoryListGridContainer: string;
    riNcHistoryListGridContainer: string;
    showLimitedRecord: boolean;
    riHistoryListGridData = signal<any[]>([]);
    riNcHistoryListGridData = signal<any[]>([]);
    riHistoryListGridConfig: TipGridConfig<any>;
    riNcHistoryListGridConfig: TipGridConfig<any>;

    riNcHistoryModal = viewChild.required<ElementRef>('riNcHistoryModal');
    riHistoryListGrid = viewChild.required<GridComponent>('riHistoryListGrid');
    ncHistoryListGrid = viewChild.required<GridComponent>('ncHistoryListGrid');

    constructor(public riNcHistoryService: RiNcHistoryService, domain: ReceivingInspectionProcessDomain, public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService, public navigationService: NavigationService, router: Router) {
        super("RiNcHistory", receivingInspectionService, domain, notificationService, tipSharedService, true, router);

    }
    ngOnInit(): void {
        super.onInit();
        this.riHistoryListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_HISTORY_LIST_GRID_CONTAINER;
        this.riNcHistoryListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_NC_HISTORY_LIST_GRID_CONTAINER;
        this.showLimitedRecord = true;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
       
    }

    getAllHistory() {
        this.showLimitedRecord = false;
        this.loadRiNcHistory(this.showLimitedRecord);
    }

    getLimitedHistory() {
        this.showLimitedRecord = true;
        this.loadRiNcHistory(this.showLimitedRecord);
    }

    loadRiNcHistory(isShowLimitedRecords) {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "partNumber":        this.domain.modifiedRiIdentRec?.riRecord?.partNumber,
            "showLimitedRecord": isShowLimitedRecords
        };
        this.riNcHistoryService.riGetRiNcHistory(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                // Update signals - automatically triggers change detection
                this.riHistoryListGridData.set(data.riRecords || []);
                this.riNcHistoryListGridData.set(data.nonconform || []);
            }
        });
        if (this.domain.riSetup.dispRiNcBthHst == 'R' || this.domain.riSetup.dispRiNcBthHst == 'B') {
            this.riHistoryListGridConfig = this.getRiHistoryListGridConfig();
        }
        if (this.domain.riSetup.dispRiNcBthHst == 'C' || this.domain.riSetup.dispRiNcBthHst == 'B') {
            this.riNcHistoryListGridConfig = this.getNcHistoryListGridConfig();
        }
    }

    getRiHistoryListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riHistoryListGridContainer);
        gridConfig.columns = this.riNcHistoryService.getRiHistoryGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 250;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };
        gridConfig.onRowUpdating = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdating', e);
        };
        return gridConfig;
    }

    getNcHistoryListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riNcHistoryListGridContainer);
        gridConfig.columns = this.riNcHistoryService.getNcHistoryGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 250;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };
        gridConfig.onRowUpdating = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdating', e);
        };
        return gridConfig;
    }

    showWarningMessages(message) {
        message = this.lang()[message] ? this.lang()[message] : message;
        return this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    openRiNcHistoryModal(isInitiatingRI: boolean = false) {
        this.isInitiatingRI = isInitiatingRI;
       ($(this.riNcHistoryModal().nativeElement) as any).modal('show');
        if (this.domain.riSetup.dispRiNcBthHst != 'N') {
            this.loadRiNcHistory(true);
        }
    }

    navigateToLinkedDocument(row: Nonconform) {
        let ncsn = getSnFromNumber(row.ncnumber);
        if (ncsn) {
            ($(this.riNcHistoryModal().nativeElement) as any).modal('hide');
            setTimeout(() => {
                this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn, "stateToReturn": this.tipSharedService.stateInfoService.getCurrentState(), "isHistoryModalOpen": true });
            }, 0);
        }
    }
}

