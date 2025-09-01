// TODO: Fix hlog import - import $log from "hlog";
import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmActionHistoryService } from './dmActionHistory.service';
import { DmProcessService } from '../dmProcess.service';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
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
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
// import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";

@Component({
    selector: 'dm-action-history',
    templateUrl: './dmActionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GridComponent,
        TipQaUiComponent,
        TipInfoDrilldownComponent,
        TipAttachmentBarComponent
    ]
})
export class DmActionHistory extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateName: string;
    screenIsViewOnly: boolean;
    firstLoad: boolean;
    repaintGrid: boolean;
    selectedListRow: DmAging;
    dmActionHistoryData: DmAging[];
    dmActionHistoryGridContainer: string;
    dmActionHistoryGenericName: string;
    currentDmHistRecordIndex: number;
    dmRowData: DmAging;
    dmActionHistoryGridConfig: TipGridConfig<DmAging>;
    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    commentsAttachSettings:TipAttachmentSettings;
    currentActionHistoryComments: string;
    @ViewChild("dmActionHistoryComments") dmActionHistoryCommentsComponent: DxHtmlEditorComponent;
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(private dmActionHistoryService: DmActionHistoryService, tipSharedService: TipSharedService, domain: DmProcessDomain, dmProcessService: DmProcessService, notificationService: NotificationService, private router: Router) {
        super( 'dmActionHistory', domain, tipSharedService, dmProcessService, notificationService);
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
        this.dmActionHistoryData = [];

        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    let warningMessage = generateRecordLockInfoMessage(this.vari, data);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.subscribeRecordLockUpdate(this.domain.dmData.dmRecord);
                }
            }
        });
        this.currentActionHistoryComments = '';
        this.screenIsViewOnly = true;
        if ( this.userData.suppliers && this.userData.suppliers.length > 0 ) {
            this.router.navigate([this.navigationService.getRouteForState(this.tipSharedService.stateInfoService.getPreviousState()]) ); 
        } else {
            if ( !this.vari ) {
               this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY',  () => {
                    this.vari = this.angularDataService.returnLanguage();
                    this.dmActionHistoryGridConfig = this.getActionHistoryGridConfig();
                } );
            }
           this.subscribeToEventQueueService(this.domain,'SELECTED_ROW_CHANGED', () => {
                this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
            });
        }
       this.subscribeToEventQueueService(this.domain,'SELECTED_ROW_CHANGED', () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.dmActionHistoryGridContainer, this.dmActionHistoryGenericName, this.dataGrid.getGridInstance());
        if (listNullOrEmpty(this.userData.suppliers)) {
            if (this.vari) {
                this.dmActionHistoryGridConfig = this.getActionHistoryGridConfig();
            } else {
                this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                    this.vari = this.angularDataService.returnLanguage();
                    this.dmActionHistoryGridConfig = this.getActionHistoryGridConfig( );
                } );
            }
            this.loadData();
        } else {
            this.router.navigate([this.navigationService.getRouteForState(this.tipSharedService.stateInfoService.getPreviousState()]));
        }
        this.setEditorConfig();
    }
    loadData(): void {
        this.screenIsViewOnly = true;
        this.getActionHistoryAttachmentSetting();
        if ( this.domain.dmData.dmRecord ) {
            let params = {
                "dmsn":         this.domain.dmData.dmRecord.dmsn,
                "businessUnit": this.userData.businessUnit
            };
            this.dmActionHistoryService.getDmDocumentActionList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.dmDocumentActionList ) {
                        this.dmActionHistoryData = data.dmDocumentActionList;
                    } else {
                        this.dmActionHistoryData = [];
                    }
                    this.firstLoad = true;
                    this.repaintGrid = true;
                }
            } );
        }
    }

    getActionHistoryGridConfig(): TipGridConfig<DmAging> {
        this.screenIsViewOnly = true;
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmActionHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.dmActionHistoryService.getActionHistoryGridColumns( this.vari[0] );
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
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);

            if (this.dmActionHistoryData.length > 0 && this.firstLoad) {
                this.firstLoad = false;
                var dataGrid = this.dataGrid.getGridInstance();
                var lastSelectedRow = this.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes([0]);
                    this.dmRowData = e.component.getSelectedRowsData()[0];
                    this.domain.setSelectedListRow(this.dmRowData);
                    this.selectedListRow = this.dmRowData;
                    this.getActionHistoryComments( this.selectedListRow );
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                    this.selectedListRow = lastSelectedRow;
                    this.getActionHistoryComments( this.selectedListRow );
                }

                if (this.repaintGrid) { // grid isn't always loading showing all data
                    this.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedListRow = e.data;
                this.getActionHistoryComments( this.selectedListRow );
                this.getActionHistoryAttachmentSetting(this.selectedListRow);
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(): void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.selectedListRow], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.currentDmHistRecordIndex, this.selectedListRow);
    }

    getActionHistoryComments ( rowData: DmAging ): void {
        this.currentDmHistRecordIndex = this.domain.dmResults.indexOf(rowData);
        this.domain.selectedListRow = this.domain.dmResults[this.currentDmHistRecordIndex];
        this.domain.setSelectedListRow(rowData);
        this.changeSelectedRow();
        let params = {
            "mtsn":         rowData.agingMtsn,
            "businessUnit": this.userData.businessUnit,
            "moduleType":   "DM",
            "rStatus":      "A"
        };
        this.currentActionHistoryComments = '';
        this.dmActionHistoryService.getComments( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.router.navigate(['error'], { queryParams: { "data": data.message }  });
                } else {
                    this.currentActionHistoryComments = data.text;
                }
            } );
    }

    getActionHistoryAttachmentSetting(record?: DmAging): void {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       record && record.attachmentGrp ? record.attachmentGrp : 0,
            "viewingDoc":          false
        };
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.dmActionHistoryCommentsComponent, editorConfig);
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (eventType) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        let warningMessage = this.getVariMessage(this.vari[0].WARN_ON_NAVIGATION);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.router.navigate([this.navigationService.getRouteForState(this.goingToStateWithoutSaving)]);
                                    }
                                }
                            });
                        return false
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("dmprocess") || transitionInfo.goingToState.includes("dmprocess.dmlist")) {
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
