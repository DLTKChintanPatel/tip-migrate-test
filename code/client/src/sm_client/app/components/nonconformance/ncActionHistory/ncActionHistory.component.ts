import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { NcAging } from "src/sm_client/app/common/dataservice/domain/ncAging.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GenericHistory } from "../../tipTypeParameterComponents/genericHistory/genericHistory.component";
import NonconformanceDomain from "../nonconformance.domain";
import NonconformanceService from "../nonconformance.service";
import { ExtendedNonconform, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import { NcActionHistoryService } from "./ncActionHistory.service";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipAttachmentBarSaveAttachmentGrpEvent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
// Issue 2407204: Optimistic Locking Import
import { ConflictHandlerService } from '../../../common/services/conflict-handler.service';

@Component({
    selector: 'nc-action-history',
    templateUrl: './ncActionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericHistory
    ],
})
export class NcActionHistoryComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {

    @ViewChild(GenericHistory) genericHistoryComponent : GenericHistory;
    stateName: string;
    ncRec: ExtendedNonconform;
    ncActionHistoryGridContainer: string;
    ncActionHistoryGenericName: string;
    ncActionHistoryData: NcAging[];
    ncActionHistoryGridConfig: TipGridConfig<NcAging>;
    selectedActionHistory: NcAging;
    latestActionHistoryRecord: NcAging;
    canEditActionHistory: boolean = false;

	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public nonconformanceService: NonconformanceService, private ncActionHistoryService: NcActionHistoryService, router: Router, protected conflictHandler: ConflictHandlerService) {
        super('ncActionHistory', domain, tipSharedService, notificationService, nonconformanceService, router, conflictHandler);

        this.ncActionHistoryGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NONCONFORMANCE_ACTION_HISTORY_GRID_CONTAINER;
        this.ncActionHistoryGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NONCONFORMANCE_ACTION_HISTORY_GENERIC_NAME;
        this.ncActionHistoryData = [];
	}

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.ncData = this.domain.getNcData();
        this.ncRec = this.ncData ? this.ncData.ncRecord : {};

        if (this.ncRec) {
            this.checkRecordLockStatus(this.ncRec.ncsn).then(data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    // Issue 2407204: Disabled lock warning - optimistic locking handles conflicts on save
                    // else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    //     let warningMessage = generateRecordLockInfoMessage(this.vari, data);
                    //     this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    // }
                    else {
                        if (this.notificationService) {
                            this.manageSubscription("NC" + this.ncRec.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                        }
                    }
                }
            });
        }

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
            this.saveActionHistoryRecord();
        });

		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA_ACTION_HISTORY", () => {
            this.domain.isNcUpdating = false;
            this.setSelectedRow(lodash.cloneDeep(this.latestActionHistoryRecord));
        });

        this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.activate();
        });

        // Bug Fix: Commented out to allow users with supplier restrictions (view-only access) to access Action History tab
        // The tab will still be read-only as canEditActionHistory defaults to false and is controlled by setCanEditActionHistory()
        // if (!listNullOrEmpty(this.userData.suppliers)) {
        //     this.navigate(['/app/nonconformance/nclist']);
        // }
    }

    activate() {
        this.ncData = this.domain.getNcData();
        this.ncRec = this.ncData ? this.ncData.ncRecord : {};
        if (this.vari) {
            this.ncActionHistoryGridConfig = this.getActionHistoryGridConfig();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.ncActionHistoryGridConfig = this.getActionHistoryGridConfig();
            });
        }
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {

    }

    loadData(): void {
        if (this.domain.selectedListRow) {
            let params = {
                "ncsn":         this.domain.selectedListRow.ncsn,
                "businessUnit": this.userData.businessUnit
            };
            this.ncActionHistoryService.getActionHistoryList(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.ncActionHistoryList) {
                        this.ncActionHistoryData = lodash.cloneDeep(data.ncActionHistoryList);
                        this.setLatestActionHistoryRecord(data.ncActionHistoryList);
                    } else {
                        this.ncActionHistoryData = [];
                    }
                }
            });
            super.setHeaderInfo(this.ncRec);
        }
    }

    getActionHistoryGridConfig(): TipGridConfig<NcAging> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncActionHistoryGridContainer);
        gridConfig.columns = this.ncActionHistoryService.getActionHistoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let self = this;
            var keys = e.component.getSelectedRowKeys();
            if (!keys.length) {
                e.component.selectRowsByIndexes([0]);
                let selKey = e.component.getSelectedRowKeys()[0];
                this.setSelectedRow(selKey)
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.isNcUpdating) {
                let params = {
                    "mtsn":         e.data.agingMtsn,
                    "businessUnit": e.data.businessUnit
                };;
                this.setSelectedRow(e.data);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (this.domain.isNcUpdating) {
                let visibleRows = e.component.getVisibleRows();
                let index = visibleRows.findIndex(row => row.data.ncAgingPk == this.selectedActionHistory.ncAgingPk);
                if (index != -1) {
                    e.component.selectRowsByIndexes([index]);
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            // if (e.dataField) {
            if (e.event.key == 'ArrowUp' || e.event.key == 'ArrowDown') {
                let selKey = e.component.getSelectedRowKeys();
                if (selKey.length && !this.domain.isNcUpdating) {
                    let currentKey = selKey[0];
                    let index = e.component.getRowIndexByKey(currentKey);
                    if (e.event.key== 'ArrowUp') {
                        index--;
                        if (index >= 0) {
                            e.component.selectRowsByIndexes([ index ]);
                            currentKey = e.component.getSelectedRowKeys()[0];
                            this.setSelectedRow(currentKey);
                        }
                    } else if (e.event.key == 'ArrowDown') {
                        index++;
                        if (index < this.ncActionHistoryData.length) {
                            e.component.selectRowsByIndexes([ index ]);
                            currentKey = e.component.getSelectedRowKeys()[0];
                            this.setSelectedRow(currentKey);
                        }
                    }
                }
                e.event.preventDefault();
                e.event.stopPropagation();
            }
        };

        gridConfig.stateStoring = this.genericHistoryComponent.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.genericHistoryComponent.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    setSelectedRow(record: NcAging): void {
        this.selectedActionHistory = record;
        this.setCanEditActionHistory();
        this.genericHistoryComponent.loadHistoryData(this.selectedActionHistory);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {

                    let goingToState = transitionInfo.goingToState;
                    if(!this.checkBeforeGoingToTestInspection(goingToState)) {
                        return false;
                    }
                    if (this.domain.isNcUpdating) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                        break;
                    }
                    super.cleanup();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("/app/nonconformance") && !transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance"))
                            || transitionInfo.goingToState.includes("/app/nonconformance/nclist") || transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance/sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    break;
                }
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.domain.selectedListRow && this.domain.selectedListRow.ncsn > 0) {
                        super.unlockNc(this.domain.selectedListRow.ncsn, true);
                    }
                    break;
            }
        }
        return true;
    }

    setLatestActionHistoryRecord(actionHistoryList: NcAging[]): void {
        actionHistoryList.sort((a, b) => (a.ncAgingPk > b.ncAgingPk) ? -1 : 1);
        this.latestActionHistoryRecord = actionHistoryList.length > 0 ? lodash.cloneDeep(actionHistoryList[0]) : null;
    }

    commentAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        if (this.selectedActionHistory) {
            this.selectedActionHistory.attachmentGrp = attachmentGrp;
            this.domain.isNcUpdating = true;
        }
    }

    setCanEditActionHistory(): void {
        this.canEditActionHistory = (this.domain.userHasEditAccess
            && this.selectedActionHistory
            && this.domain.selectedListRow
            && this.latestActionHistoryRecord
            && this.domain.selectedListRow.ncStatus != 'CLS'
            && this.latestActionHistoryRecord.afterResp == this.userData.loginId
            && this.latestActionHistoryRecord.ncAgingPk == this.selectedActionHistory.ncAgingPk);
    }

    saveActionHistoryRecord(): void {
        let params = {
            "ncAging":               this.selectedActionHistory,
            "businessUnit":          this.userData.businessUnit,
            "actionHistoryComments": this.genericHistoryComponent.getComments(),
        };
        this.ncActionHistoryService.updateActionHistory(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
				this.genericHistoryComponent.updateDmWhereUsedList(this.selectedActionHistory.attachmentGrp);
                this.domain.isNcUpdating = false;
                this.latestActionHistoryRecord = lodash.cloneDeep(data.ncAging);
                this.selectedActionHistory.agingMtsn = data.ncAging.agingMtsn;
            }
        });
    }

    dataModified(): void {
        this.domain.isNcUpdating = true;
    }
}// Missing CommonModule export
