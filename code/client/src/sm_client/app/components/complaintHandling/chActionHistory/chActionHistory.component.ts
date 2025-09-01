// LINT_TAG 2E09543D8DEBBD111778F51C68DC793330C0478F92B073B5A96ABC373845EE04
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { ChActionHistoryService } from './chActionHistory.service';
import { ComplaintHandlingDomain } from '../complaintHandling.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { ChTypeDomain } from '../chAdministration/chModuleSetup/chType/chType.domain';
import { ComplaintHandlingService } from '../complaintHandling.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { ChAging } from 'src/sm_client/app/common/dataservice/domain/chAging.model';
import { ComplaintHandlingCommonController } from '../complaintHandlingCommon.controller';
import * as lodash from 'lodash';
import { isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ChBaseDTO } from 'src/sm_client/app/common/dataservice/dto/chBaseDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { ChType } from 'src/sm_client/app/common/dataservice/domain/ChType.model';
import { TipAttachmentSettings, TipAttachmentBarSaveAttachmentGrpEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import dxDataGrid from 'devextreme/ui/data_grid';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GenericHistory } from '../../tipTypeParameterComponents/genericHistory/genericHistory.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
    selector: 'ch-action-history',
    templateUrl: './chActionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsComponent,
        GenericHistory
    ],    
})
export class ChActionHistoryComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    stateName: string;
    warningMessage: string;
    chActionHistoryGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chActionHistoryGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    chActionHistoryData: ChAging[];
    count: number;
    currentActionHistoryComments: string;
    screenIsViewOnly: boolean;
    navigationService: NavigationService;
    chActionHistoryGridConfig: TipGridConfig<ChAging>;
    chActionHistoryGridHelper: TipPivotGridHelper;
    commentsAttachSettings: TipAttachmentSettings;
    @ViewChild(GridComponent) chActionHistoryDataGrid: GridComponent;
    @ViewChild('instructionsMemo') htmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(GenericHistory) genericHistoryComponent: GenericHistory;
    constructor(public chActionHistoryService: ChActionHistoryService, public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public chTypeDomain: ChTypeDomain, public complaintHandlingService: ComplaintHandlingService, private router: Router) {
        super( 'chActionHistory', domain, tipSharedService, notificationService, complaintHandlingService, chTypeDomain );

        /* $scope.$on('tip:logout', () => {
            // TODO: Fix hlog usage - $log.info("chActionHistory tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        }); */
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        
        this.chActionHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COMPLAINT_HANDLING_ACTION_HISTORY_GRID_CONTAINER;
        this.chActionHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.COMPLAINT_HANDLING_ACTION_HISTORY_GENERIC_NAME;
        this.chActionHistoryData = [];

        this.count = 0;
        this.currentActionHistoryComments='';
        // Removed UI-Router reference - replaced with NavigationService

        this.domain.sName = this.lastDotName(this.currentStateName);

        this.screenIsViewOnly = true;
        if ( !isNullOrEmptyZeroAsNotNull(this.userData.suppliers) && lodash.size(this.userData.suppliers) > 0 ) {
            this.router.navigate([this.navigationService.getRouteForState(this.tipSharedService.stateInfoService.getPreviousState()]));
        } else {
        //if((this.userData.menuAccessMap.CHfrmChProcess65 && this.userData.menuAccessMap.CHfrmChProcess65!='N')){
            if ( this.vari ) {
                this.chActionHistoryGridConfig = this.getActionHistoryGridConfig();
            } else {
                this.subscribeToEventQueueService(this.tipSharedService.appDomain,  'LANGUAGE_READY', () => {
                    this.vari = this.tipSharedService.angularDataService.returnLanguage();
                    this.chActionHistoryGridConfig = this.getActionHistoryGridConfig();
                } );
            }
            this.subscribeToEventQueueService(this.domain, 'CH_RECORD_CHANGED', () => {
                this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
            });
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {

    }

    activate(): void {
        if ( this.vari ) {
            this.chActionHistoryGridConfig = this.getActionHistoryGridConfig();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain,  'LANGUAGE_READY', ()=> {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.chActionHistoryGridConfig = this.getActionHistoryGridConfig();
            } );
        }
        this.subscribeToEventQueueService(this.domain, 'CH_RECORD_CHANGED', () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
        });
        this.loadData();
    }

    loadData (): void {
        this.screenIsViewOnly = true;
        if (this.domain.chData?.chRecord?.chsn) {
            this.checkRecordLockStatus(this.domain.chData.chRecord.chsn);
            this.getActionHistoryAttachmentSetting();
            let params: ChBaseDTO = {
                "chsn":         this.domain.chData.chRecord.chsn,
                "businessUnit": this.userData.businessUnit
            };
            this.chActionHistoryService.getActionHistoryList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    showModal('#warningMessChAction');
                } else {
                    if ( lodash.size(data.chActionHistoryList) > 0 ) {
                        this.chActionHistoryData = data.chActionHistoryList;
                    } else {
                        this.chActionHistoryData = [];
                    }
                }
            } );
        } else {
            this.chActionHistoryData = [];
        }
    }

    getActionHistoryGridConfig (): TipGridConfig<ChAging> {
        this.screenIsViewOnly = true;
        let gridConfig: TipGridConfig<ChAging> = GridComponent.getGridDefaultConfig(this.chActionHistoryGridContainer);
        gridConfig.columns = this.chActionHistoryService.getActionHistoryGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getActionHistoryComments(e.data);
                this.getActionHistoryAttachmentSetting(e.data);
            }
        };

        if (this.genericHistoryComponent) {
            gridConfig.stateStoring = this.genericHistoryComponent.gridHelper.initGridStateStoring();
            gridConfig.toolbar = this.genericHistoryComponent.gridHelper.getToolBarConfig(gridConfig.columns);
        }
        return gridConfig;
    }

    getActionHistoryComments (record?: ChType): void {
        this.genericHistoryComponent.loadHistoryData(record);        
    }

    getActionHistoryAttachmentSetting(record?: ChType): void {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CH",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       record && record.attachmentGrp ? record.attachmentGrp : 0,
            "viewingDoc":          false
        };

    }

    saveCommentAttachments ( attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent ): void {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        // this.chRecord.attachGrpAppr = attachmentGrp;
    }

    drilldownActionBy(index: number): void {
        let datagrid: dxDataGrid = this.chActionHistoryDataGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                // this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.showInfoDrillDown(this.vari[0].ACTION_BY, {
                    drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.actionBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo ): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout: boolean = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                // this.saveData();
                if ( ( !transitionInfo.goingToState.includes( "app.complainthandling" ) 
                    || transitionInfo.goingToState.includes( "app.complainthandling.chlist" ) ) 
                    && this.domain.chData?.chRecord?.chsn ) {
                    super.unlockCh( this.domain.chData.chRecord.chsn );
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.domain.chData?.chRecord?.chsn > 0 ) {
                    super.unlockCh(this.domain.chData.chRecord.chsn, true);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'currentActionHistoryComments',
            "readOnly": 'true',
            "disabled": 'false'
        };

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.htmlEditorComponent, editorConfig);
    }

    dataModified(): void {
        this.domain.isChUpdating = true;
    }
}
