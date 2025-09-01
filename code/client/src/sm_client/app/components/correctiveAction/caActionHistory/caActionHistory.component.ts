import { AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaActionHistoryService } from "./caActionHistory.service";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { GenericHistory } from "../../tipTypeParameterComponents/genericHistory/genericHistory.component";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import { CaAging } from "src/sm_client/app/common/dataservice/domain/caAging.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { listNullOrEmpty } from "../../../utils/listUtils";
import { TipAttachmentBarSaveAttachmentGrpEvent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { generateRecordLockInfoMessage } from "../../../utils/recordLockUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";

@Component({
	selector: 'ca-action-history',
	templateUrl: './caActionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericHistory
    ],    
})
export class CaActionHistoryComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	caRecord: ExtendedCaRecord;
	caRecordRec: ExtendedCaRecord;
	caActionHistoryGridContainer: string;
	caActionHistoryGenericName: string;
	caActionHistoryData: CaAging[];
	caActionHistoryGridConfig: TipGridConfig<CaAging>;
	selectedActionHistory: CaAging;
	latestActionHistoryRecord: CaAging;
	canEditActionHistory: boolean = false;
	screenIsViewOnly: boolean = true;

	canEditWithoutReverse: boolean = false;
	canEditThisStatus: boolean = false;
	userAcceptedAllWarnings: boolean = false;
	userAcceptedClientWarnings: boolean = false;
	savedDataWarningMsgs: any[];

	@ViewChild(GenericHistory) genericHistoryComponent: GenericHistory;

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public caTypeDomain: CaTypeDomain, public correctiveActionService: CorrectiveActionService, private caActionHistoryService: CaActionHistoryService, private router: Router) {
		super('caActionHistory', domain, tipSharedService, notificationService, correctiveActionService);

		this.caActionHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CORRECTIVE_ACTION_ACTION_HISTORY_GRID_CONTAINER;
		this.caActionHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.CORRECTIVE_ACTION_ACTION_HISTORY_GENERIC_NAME;
		this.caActionHistoryData = [];
	}

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
		this.caData = this.domain.getCaData();
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecordRec = this.caData ? this.caData.caResults : {};
		this.applyMenuItemAccess();

		if (!listNullOrEmpty(this.userData.suppliers)) {
			this.router.navigate([this.navigationService.getRouteForState(this.tipSharedService.stateInfoService.getPreviousState()]));
		}

		if (this.caRecordRec) {
			this.checkRecordLockStatus(this.caRecordRec.casn).then(data => {
				if (!this.objectIsEmpty(data)) {
					if (data.message) {
						this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
					} else if (data.isLocked && data.lockedBy != this.userData.loginId) {
						let warningMessage = generateRecordLockInfoMessage(this.vari, data);
						this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
					} else {
						if (this.notificationService) {
							this.manageSubscription("CA" + this.caRecordRec.casn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
						}
					}
				}
			});
		}

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_SAVE", () => {
			this.saveActionHistoryRecord();
		});

		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA_ACTION_HISTORY", () => {
			this.setSelectedRow(lodash.cloneDeep(this.latestActionHistoryRecord));
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
			this.activate();
		});

	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {

	}

	applyMenuItemAccess() {
		this.domain.userHasEditAccess = false;
		if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
			this.domain.userHasEditAccess = true;
		}
	}

	activate() {
		this.caData = this.domain.getCaData();
		this.caRecordRec = this.caData ? this.caData.caResults : {};
		if (this.vari) {
			this.caActionHistoryGridConfig = this.getActionHistoryGridConfig();
		} else {
			this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
				this.vari = this.tipSharedService.angularDataService.returnLanguage();
				this.caActionHistoryGridConfig = this.getActionHistoryGridConfig();
			});
		}
		this.loadData();
	}

	loadData(): void {
		if (this.domain.selectedListRow) {
			let params = {
				"casn": this.domain.selectedListRow.casn,
				"businessUnit": this.userData.businessUnit
			};
			this.caActionHistoryService.getActionHistoryList(params).subscribe(data => {
				if (data?.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					if (data?.caActionHistoryList) {
						this.caActionHistoryData = lodash.cloneDeep(data.caActionHistoryList);
						this.setLatestActionHistoryRecord(data.caActionHistoryList);
					} else {
						this.caActionHistoryData = [];
					}
				}
			});
			this.domain.setHeaderInfo(this.caRecordRec);
		}
	}

	getActionHistoryGridConfig(): TipGridConfig<CaAging> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.caActionHistoryGridContainer);
		gridConfig.columns = this.caActionHistoryService.getActionHistoryGridColumns(this.vari[0]);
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
			// TODO: Fix hlog usage - $log.info('onContentReady', e);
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
			// TODO: Fix hlog usage - $log.info('onRowClick', e);
			if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.getIsCaUpdating()) {
				let params = {
					"mtsn": e.data.agingMtsn,
					"businessUnit": e.data.businessUnit
				};;
				this.setSelectedRow(e.data);
			}
		};
		gridConfig.onSelectionChanged = (e) => {
			// TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
			if (this.domain.getIsCaUpdating()) {
				let visibleRows = e.component.getVisibleRows();
				let index = visibleRows.findIndex(row => row.data.caAgingPk == this.selectedActionHistory.caAgingPk);
				if (index != -1) {
					e.component.selectRowsByIndexes([index]);
				}
			}
		};
		gridConfig.onKeyDown = (e) => {
			// TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
			// if (e.dataField) {
			if (e.event.key == 'ArrowUp' || e.event.key == 'ArrowDown') {
				let selKey = e.component.getSelectedRowKeys();
				if (selKey.length && !this.domain.getIsCaUpdating()) {
					let currentKey = selKey[0];
					let index = e.component.getRowIndexByKey(currentKey);
					if (e.event.key == 'ArrowUp') {
						index--;
						if (index >= 0) {
							e.component.selectRowsByIndexes([index]);
							currentKey = e.component.getSelectedRowKeys()[0];
							this.setSelectedRow(currentKey);
						}
					} else if (e.event.key == 'ArrowDown') {
						index++;
						if (index < this.caActionHistoryData.length) {
							e.component.selectRowsByIndexes([index]);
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

	setSelectedRow(record: CaAging): void {
		this.selectedActionHistory = record;
		this.setCanEditActionHistory();
		this.genericHistoryComponent.loadHistoryData(this.selectedActionHistory);
	}

	setLatestActionHistoryRecord(actionHistoryList: CaAging[]): void {
		actionHistoryList.sort((a, b) => (a.caAgingPk > b.caAgingPk) ? -1 : 1);
		this.latestActionHistoryRecord = actionHistoryList.length > 0 ? lodash.cloneDeep(actionHistoryList[0]) : null;
	}

	commentAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
		if (this.selectedActionHistory) {
			this.selectedActionHistory.attachmentGrp = attachmentGrp;
			this.domain.setIsCaUpdating(true);
		}
	}

	setCanEditActionHistory(): void {
		this.canEditActionHistory = (this.domain.userHasEditAccess
			&& this.selectedActionHistory
			&& this.domain.selectedListRow
			&& this.latestActionHistoryRecord
			&& this.domain.selectedListRow.caStatus != 'CLS'
			&& this.latestActionHistoryRecord.afterResp == this.userData.loginId
			&& this.latestActionHistoryRecord.caAgingPk == this.selectedActionHistory.caAgingPk);
	}

	saveActionHistoryRecord(): void {
		let params = {
			"caAging": this.selectedActionHistory,
			"businessUnit": this.userData.businessUnit,
			"actionHistoryComments": this.genericHistoryComponent.getComments(),
		};
		this.caActionHistoryService.updateActionHistory(params).subscribe(data => {
			if (data?.message) {
				this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
			} else {
				this.genericHistoryComponent.updateDmWhereUsedList(this.selectedActionHistory.attachmentGrp);
				this.domain.setIsCaUpdating(false);
				this.latestActionHistoryRecord = lodash.cloneDeep(data.caAging);
				this.selectedActionHistory.agingMtsn = data?.caAging?.agingMtsn;
			}
		});
	}

	cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
		// TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
		switch (eventType) {
			case "stateChange":
				if (this.domain.getIsCaUpdating()) {
					this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
					break;
				}
				super.cleanup();
				// TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
				// this.saveData();
				if ((!transitionInfo.goingToState.includes("app.correctiveaction") || transitionInfo.goingToState.includes("app.correctiveaction.calist")) && this.domain.selectedListRow && this.domain.selectedListRow.casn > 0) {
					super.unlockCa(this.domain.selectedListRow.casn);
					this.domain.setCaReturnState(null);
				}
				break;
			case "unloadHandler":
				super.cleanup("unloadHandler");
				break;
			case "tip:logout":
				super.cleanup();
				if (this.domain.selectedListRow && this.domain.selectedListRow.casn > 0) {
					super.unlockCa(this.domain.selectedListRow.casn, true);
				}
				break;
		}
		return true;
	}

}// Missing CommonModule export
