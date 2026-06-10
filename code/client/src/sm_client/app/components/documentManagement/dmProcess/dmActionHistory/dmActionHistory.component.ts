import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmActionHistoryService } from './dmActionHistory.service';
import { DmProcessService } from '../dmProcess.service';
import { AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectionStrategy } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { generateRecordLockInfoMessage } from 'src/sm_client/app/utils/recordLockUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmAging } from 'src/sm_client/app/common/dataservice/domain/dmAging.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'dm-action-history',
    templateUrl: './dmActionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GridComponent,
        TipAttachmentBarComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmActionHistory extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateName: string;
    firstLoad = signal<boolean>(false);
    repaintGrid = signal<boolean>(false);
    selectedListRow = signal<DmAging>(null);
    dmActionHistoryData = signal<DmAging[]>([]);
    currentActionHistoryComments = signal<string>('');
    commentsAttachSettings = signal<TipAttachmentSettings>(null);
    dmActionHistoryGridConfig = signal<TipGridConfig<DmAging>>(null);

    dmActionHistoryGridContainer: string;
    dmActionHistoryGenericName: string;
    currentDmHistRecordIndex: number;
    dmRowData: DmAging;
    gridHelper: GridHelper;

    dataGrid = viewChild.required(GridComponent);
    dmActionHistoryCommentsComponent = viewChild.required<DxHtmlEditorComponent>("dmActionHistoryComments");

    constructor(private dmActionHistoryService: DmActionHistoryService, tipSharedService: TipSharedService, domain: DmProcessDomain, dmProcessService: DmProcessService, notificationService: NotificationService, router: Router) {
        super('dmActionHistory', domain, tipSharedService, dmProcessService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.disObsoleteBtn(true);
        this.stateName = this.navigationService.getCurrentState().name;
        this.warningMessage = "";
        this.domain.sName = this.stateName;
        this.dmActionHistoryGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_ACTION_HISTORY_GRID_CONTAINER;
        this.dmActionHistoryGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_ACTION_HISTORY_GENERIC_NAME;
        this.dmActionHistoryData.set([]);

        const dmData = this.domain.dmData();
        this.checkRecordLockStatus(dmData.dmRecord.dmsn).then( data => {
            if (!objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.subscribeRecordLockUpdate(dmData.dmRecord);
                }
            }
        });
        this.currentActionHistoryComments.set('');
        this.screenIsViewOnly.set(true);
        if ( this.userData.suppliers && this.userData.suppliers.length > 0 ) {
            this.navigate([this.tipSharedService.stateInfoService.getPreviousState()]);
        }
        this.subscribeToEventQueueService(this.domain,'SELECTED_ROW_CHANGED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.dmActionHistoryGridContainer, this.dmActionHistoryGenericName, this.dataGrid().getGridInstance());
        if (listNullOrEmpty(this.userData.suppliers)) {
            if (isObjectNullOrEmpty(this.lang())) {
                this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                    this.dmActionHistoryGridConfig.set(this.getActionHistoryGridConfig());
                } );
            } else {
                this.dmActionHistoryGridConfig.set(this.getActionHistoryGridConfig());
            }
            this.loadData();
        } else {
            this.navigate([this.tipSharedService.stateInfoService.getPreviousState()]);
        }
        this.setEditorConfig();
    }

    loadData(): void {
        this.screenIsViewOnly.set(true);
        this.getActionHistoryAttachmentSetting();
        const dmData = this.domain.dmData();
        if ( dmData.dmRecord ) {
            let params = {
                "dmsn":         dmData.dmRecord.dmsn,
                "businessUnit": this.userData.businessUnit
            };
            this.dmActionHistoryService.getDmDocumentActionList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.dmDocumentActionList ) {
                        this.dmActionHistoryData.set(data.dmDocumentActionList);
                    } else {
                        this.dmActionHistoryData.set([]);
                    }
                    this.firstLoad.set(true);
                    this.repaintGrid.set(true);
                }
            } );
        }
    }

    getActionHistoryGridConfig(): TipGridConfig<DmAging> {
        this.screenIsViewOnly.set(true);
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmActionHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.dmActionHistoryService.getActionHistoryGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = "300px";
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

            if (this.dmActionHistoryData().length > 0 && this.firstLoad()) {
                this.firstLoad.set(false);
                var dataGrid = this.dataGrid().getGridInstance();
                var lastSelectedRow = this.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes([0]);
                    this.dmRowData = e.component.getSelectedRowsData()[0];
                    this.domain.setSelectedListRow(this.dmRowData);
                    this.selectedListRow.set(this.dmRowData);
                    this.getActionHistoryComments( this.selectedListRow() );
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                    this.selectedListRow.set(lastSelectedRow);
                    this.getActionHistoryComments( this.selectedListRow() );
                }

                if (this.repaintGrid()) { // grid isn't always loading showing all data
                    this.repaintGrid.set(false);
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedListRow.set(e.data);
                this.getActionHistoryComments( this.selectedListRow() );
                this.getActionHistoryAttachmentSetting(this.selectedListRow());
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(): void {
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.selectRows([this.selectedListRow()], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.currentDmHistRecordIndex, this.selectedListRow());
    }

    getActionHistoryComments ( rowData: DmAging ): void {
        const recordIndex = this.domain.dmResults().indexOf(rowData);
        this.currentDmHistRecordIndex = recordIndex;
        this.domain.selectedListRow.set(this.domain.dmResults()[recordIndex]);
        this.domain.setSelectedListRow(rowData);
        this.changeSelectedRow();
        let params = {
            "mtsn":         rowData.agingMtsn,
            "businessUnit": this.userData.businessUnit,
            "moduleType":   "DM",
            "rStatus":      "A"
        };
        this.currentActionHistoryComments.set('');
        this.dmActionHistoryService.getComments( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.currentActionHistoryComments.set(data.text);
                }
            } );
    }

    getActionHistoryAttachmentSetting(record?: DmAging): void {
        this.commentsAttachSettings.set({
            "isViewOnly":          true,
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       record && record.attachmentGrp ? record.attachmentGrp : 0,
            "viewingDoc":          false
        });
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane._dxInstance = instance;
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.dmActionHistoryCommentsComponent(), editorConfig);
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType): void {
        this.showInfoDrillDown(caption, {
            drilldownType,
            drilldownValue: drilldownValue,
            businessUnit: this.userData.businessUnit
        });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (eventType) {
                    const dmData = this.domain.dmData();
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable() && dmData.dmRecord && dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        let warningMessage = this.getVariMessage(this.lang().WARN_ON_NAVIGATION);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable.set(true);
                                        this.domain.resetDmData();
                                        this.navigate([this.goingToStateWithoutSaving]);
                                    }
                                }
                            });
                        return false
                    }
                }
                super.cleanup();
                if (!transitionInfo.goingToState.includes("/dmprocess") || transitionInfo.goingToState.includes("/dmprocess/dmlist")) {
                    this.unlockDocument(false);
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                break;
        }
        return doLogout;
    }
}
