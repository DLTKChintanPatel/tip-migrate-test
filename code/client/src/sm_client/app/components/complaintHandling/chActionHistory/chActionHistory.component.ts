// LINT_TAG 2E09543D8DEBBD111778F51C68DC793330C0478F92B073B5A96ABC373845EE04
'use strict';
import $log from 'hlog';
import { getGridInstance } from '../../grid/grid.controller';
import { ChActionHistoryService } from './chActionHistory.service';
import { ComplaintHandlingDomain } from '../complaintHandling.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { ChTypeDomain } from '../chAdministration/chModuleSetup/chType/chType.domain';
import { ComplaintHandlingService } from '../complaintHandling.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { ChAging } from 'src/sm_client/app/common/dataservice/domain/chAging.model';
import { ComplaintHandlingCommonController } from '../complaintHandlingCommon.controller';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import { isNullOrEmptyZeroAsNotNull, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { ChBaseDTO } from 'src/sm_client/app/common/dataservice/dto/chBaseDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { ChType } from 'src/sm_client/app/common/dataservice/domain/ChType.model';
import { TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import dxDataGrid from 'devextreme/ui/data_grid';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarSaveAttachmentGrpEvent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GenericHistory } from '../../tipTypeParameterComponents/genericHistory/genericHistory.component';

@Component({
    selector: 'ch-action-history',
    templateUrl: './chActionHistory.html'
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
    uiRouter: UIRouter;
    chActionHistoryGridConfig: TipGridConfig<ChAging>;
    chActionHistoryGridHelper: TipPivotGridHelper;
    commentsAttachSettings: TipAttachmentSettings;
    @ViewChild(GridComponent) chActionHistoryDataGrid: GridComponent;
    @ViewChild('instructionsMemo') htmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(GenericHistory) genericHistoryComponent: GenericHistory;
    constructor ( public chActionHistoryService: ChActionHistoryService, public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService,
        public chTypeDomain: ChTypeDomain, public complaintHandlingService: ComplaintHandlingService ) {
        super( 'chActionHistory', domain, tipSharedService, notificationService, complaintHandlingService, chTypeDomain );

        /* $scope.$on('tip:logout', () => {
            $log.info("chActionHistory tip:logout");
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
        this.uiRouter = this.tipSharedService.uiRouter;

        this.domain.sName = this.lastDotName(this.currentStateName);

        this.screenIsViewOnly = true;
        if ( !isNullOrEmptyZeroAsNotNull(this.userData.suppliers) && lodash.size(this.userData.suppliers) > 0 ) {
            this.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getPreviousState());
        } else {
        //if((this.userData.menuAccessMap.CHfrmChProcess65 && this.userData.menuAccessMap.CHfrmChProcess65!='N')){
            if ( this.vari ) {
                this.chActionHistoryGridConfig = this.getActionHistoryGridConfig();
            } else {
                this.tipSharedService.rootScope.$on( 'LANGUAGE_READY', () => {
                    this.vari = this.tipSharedService.dataService.returnLanguage();
                    this.chActionHistoryGridConfig = this.getActionHistoryGridConfig();
                } );
            }
            this.subscribeToEventQueueService(this.domain, 'CH_RECORD_CHANGED', () => {
                this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName } );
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
            this.tipSharedService.rootScope.$on( 'LANGUAGE_READY', function () {
                this.vari = this.tipSharedService.dataService.returnLanguage();
                this.chApprovalsGridConfig = this.getActionHistoryGridConfig();
            } );
        }
        this.subscribeToEventQueueService(this.domain, 'CH_RECORD_CHANGED', () => {
            this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName } );
        });
        this.loadData();
    }

    loadData (): void {
        this.screenIsViewOnly = true;
        if(this.domain && this.domain.selectedListRow && this.domain.selectedListRow.chsn) {
            this.checkRecordLockStatus(this.domain.selectedListRow.chsn);
            this.getActionHistoryAttachmentSetting();
            if ( !isNullOrUndefined(this.domain.selectedListRow) ) {
                let params: ChBaseDTO = {
                    "chsn":         this.domain.selectedListRow.chsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.chActionHistoryService.getActionHistoryList( params ).subscribe( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        showModal('#warningMessChAction');
                        // this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if ( !isNullOrUndefined(data.chActionHistoryList) && lodash.size(data.chActionHistoryList) > 0 ) {
                            this.chActionHistoryData = data.chActionHistoryList;
                        } else {
                            this.chActionHistoryData = [];
                        }
                    }
                } );
            }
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
        // NOTE: check if works without bindingOptions
        /* gridConfig.bindingOptions = {
            "dataSource": 'results',
        }; */
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let params: MemoRequestDTO = {
                    "mtsn":         e.data.agingMtsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.getActionHistoryComments( params );
                this.getActionHistoryAttachmentSetting(e.data);
            }
        };

        gridConfig.stateStoring = this.genericHistoryComponent.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.genericHistoryComponent.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getActionHistoryComments ( params: MemoRequestDTO ): void {
        this.currentActionHistoryComments = '';
        this.chActionHistoryService.getComments( params ).subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.uiRouter.stateService.go( 'error', { "data": data.message } );
                }
                this.currentActionHistoryComments = data.text;
                $log.info( 'RESULTS: ', this.currentActionHistoryComments );
            }
        );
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
        let datagrid: dxDataGrid = getGridInstance(this.chActionHistoryGridContainer);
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
        $log.info( "cleanup eventType =" + eventType );
        let doLogout: boolean = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                // this.saveData();
                if ( ( !transitionInfo.goingToState.includes( "app.complainthandling" ) || transitionInfo.goingToState.includes( "app.complainthandling.chlist" ) ) && !isNullOrUndefined(this.domain.selectedListRow) && !isNullOrUndefined(this.domain.selectedListRow.chsn) ) {
                    super.unlockCh( this.domain.selectedListRow.chsn );
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.domain.selectedListRow && this.domain.selectedListRow.ncsn > 0 ) {
                    super.unlockCh(this.domain.selectedListRow.ncsn, true);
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
        setHtmlConfigToComponent(this.htmlEditorComponent, editorConfig);
    }

    dataModified(): void {
        this.domain.isChUpdating = true;
    }
}
