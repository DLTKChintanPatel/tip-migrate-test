'use strict';
import { Component, OnInit, OnDestroy, ViewChild, ElementRef, ChangeDetectionStrategy, signal, computed, effect, ChangeDetectorRef, viewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GtProcessToolCriteriaService } from './gtProcessToolCriteria.service';
import {GtProcessDomain} from '../gtProcess.domain';
import moment from 'moment';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import $log from 'hlog';
import { GenericCodeMaintenanceQueryComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GtProcessCommonController } from '../gtProcessCommon.controller';
import { GtProcessService } from '../gtProcess.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SkillLevelListByLogInIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/skillLevelListByLogInIdRequestDTO.model';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import lodash from 'lodash';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { StandardTextFindFormComponent, StandardTextFindFormOkClickEvent } from '../../common/findFormAngular/standardTextFindForm/standardTextFindForm.component';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from '../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { SkillValidationParams, TipSkillValidationComponent } from '../../common/tipSkillValidation/tipSkillValidation.component';
import { TipSkillLevelOverrideComponent } from '../../common/tipSkillLevelOverride/tipSkillLevelOverride.component';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { DeleteGtProcessRowRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteGtProcessRowRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GtResultToolUsage } from 'src/sm_client/app/common/dataservice/domain/gtResultToolUsage.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { GFindingCodes } from 'src/sm_client/app/common/dataservice/domain/gFindingCodes.model';
import { GActionCodes } from 'src/sm_client/app/common/dataservice/domain/gActionCodes.model';
import { CritAssetUsageEntryComponent } from 'src/sm_client/app/components/common/findFormAngular/critAssetUsageEntry/critAssetUageEntry.component';
import { map } from 'rxjs/operators';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { GSkillLevelOverride } from 'src/sm_client/app/common/dataservice/domain/gSkillLevelOverride.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import {  SaveGSkillLevelOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/domain/SaveGSkillLevelOverrideRequestDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { gtToolCriteriaDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriteriaDTO.model';

@Component({
	selector: 'gt-process-query',
	templateUrl: './gtProcessToolCriteria.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        StandardTextFindFormComponent,
        CommonCriteriaFindFormComponent,
        AssetNumberFindFormComponent,
        TipSkillValidationComponent,
        TipSkillLevelOverrideComponent,
        TipAuditTrailComponent,
        CritAssetUsageEntryComponent
    ],  })
export class GtProcessToolCriteria extends GtProcessCommonController implements OnInit, OnDestroy {
    gtProcessToolCriteriaService: GtProcessToolCriteriaService;
    angularDataService: AngularDataService;
    domain: GtProcessDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    gtToolCriteriaGridContainer: string;
    gtToolCriteriaGenericName: string;

    // Signal properties - converted for reactive UI
    gtToolCriteriaGridData = signal<any[]>([]);
    selectedCriteria = signal<any>({});
    screenViewOnly = signal<boolean>(false);
    zoom = signal<number>(1);
    imageSrc = signal<any>(null);
    inspectionImage = signal<any>(null);
    selectedRowIndex = signal<number>(0);
    findingList = signal<GFindingCodes[]>([]);
    actionList = signal<GActionCodes[]>([]);
    instructionAttachSettingsSignal = signal<TipAttachmentSettings>(null);
    resultRemarksAttachSettingsSignal = signal<TipAttachmentSettings>(null);
    instructionEditAttachSettingsSignal = signal<TipAttachmentSettings>(null);
    gtToolCriteriaGridConfig = signal<TipGridConfig<gtToolCriteriaDTO>>(null);
    gtToolCriteriagridCanEdit = signal<boolean>(false);
    private headerRecoveryScheduled = false;
    insertCriteriaObj = signal<any>({});
    updateBlankCriteria = signal<boolean>(false);
    handlingSelection = signal<boolean>(false);
    currentColumnClicked = signal<string>(null);
    instructionsEditMemo = signal<any>('');
    gtToolCriteriaGridDataGridHelper = signal<GridHelper>(null);
    gtToolCriteriaGrid = viewChild<GridComponent>('gtToolCriteriaGrid');

    // Non-reactive properties
    transparentImage: string;
    futureRowIndex: number;
    gtToolUsageGridContainer: string;
    gtCriteriaGridContainer: string;
    gtToolListingGridContainer: string;
    reqToolListingData: any[];
    toolNumEntry: { toolNum: string; toolNumDesc: string; toolBeingValidated: boolean; };
    criteriaToolUsageData: GtResultToolUsage[];
    gtCritToolData: GtResultToolUsage[];
    validationData: any;
    validatingSkillLevel: boolean;
    validatingSkillLevelValue: any;
    validatingSkillLevelValueSn: any;
    findFormLoaded: any;
    loggedInUserSkillLevels: string[];
    resultRemarksAttachSettings: TipAttachmentSettings;
    resultAttachSettings: TipAttachmentSettings;
    gridInstance : dxDataGrid<any, any>;
    validatingSKillLevelValueSn: any;
    validatedCriteria: any;
    selectedGtToolCriteria: any;
    sanitizer: DomSanitizer;

    @ViewChild("instructionAttachment") instructionAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("resultRemarksAttachment") resultRemarksAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("instructionEditAttachment") instructionEditAttachmentBar: TipAttachmentBarComponent;
    memo: any;
    standardTextFindForm = new LazyLoadedChildHelper<StandardTextFindFormComponent>();

    @ViewChild(StandardTextFindFormComponent) set standardTextFindFormInit(element: StandardTextFindFormComponent) {
        this.standardTextFindForm.componentSetter(element);
    }

    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    @ViewChild(CommonCriteriaFindFormComponent) set commonCriteriaFindFormInit(element: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindForm.componentSetter(element);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    skillLevelValidation = new LazyLoadedChildHelper<TipSkillValidationComponent>();
    @ViewChild(TipSkillValidationComponent) set SkillValidationModalInit(e: TipSkillValidationComponent) {
        this.skillLevelValidation.componentSetter(e);
    }

    skillLevelOverrideModal = new LazyLoadedChildHelper<TipSkillLevelOverrideComponent>();
    @ViewChild(TipSkillLevelOverrideComponent) set SkillOverrideModalInit(e: TipSkillLevelOverrideComponent) {
        this.skillLevelOverrideModal.componentSetter(e);
    }

    @ViewChild("resultHtmlEditor") resultHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("instructionHtmlEditor") instructionHtmlEditorComponent: DxHtmlEditorComponent;

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    critAssetUsageEntry = new LazyLoadedChildHelper<CritAssetUsageEntryComponent>();
    @ViewChild(CritAssetUsageEntryComponent) set CritAssetUsageEntryInit(e: CritAssetUsageEntryComponent) {
        this.critAssetUsageEntry.componentSetter(e);
    }
    @ViewChild('gtInspectionImageDiv', { static: false }) gtInspectionImageDiv: ElementRef;

    constructor(gtProcessToolCriteriaService: GtProcessToolCriteriaService, gtProcessDomain: GtProcessDomain, angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, gtProcessService: GtProcessService, public notificationService: NotificationService, snaitizer: DomSanitizer, protected router: Router, private cdr: ChangeDetectorRef) {
        super("gtProcessToolCriteria", angularDataService, navigationService, tipSharedService, gtProcessService, gtProcessDomain, notificationService, router);

        this.gtProcessToolCriteriaService = gtProcessToolCriteriaService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = gtProcessDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.sanitizer = snaitizer;
    }

    ngOnInit(): void {
        super.onInit();
        this.gtToolCriteriaGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_TOOL_CRITERIA_GRID_CONTAINER;
        this.gtToolCriteriaGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_TOOL_CRITERIA_GENERIC_NAME;
        this.gtToolCriteriaGridData.set(this.domain.toolCriteria ? this.domain.toolCriteria : []);
        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage.set(this.transparentImage);
        this.futureRowIndex = null;
        this.gtToolUsageGridContainer = 'gtProcessToolGridContainer';
        this.gtCriteriaGridContainer = 'gtCriteriaGridContainer';
        this.gtToolListingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_REQUIRED_TOOL_LISTING_GRID_CONTAINER;
        this.reqToolListingData = [];
        this.toolNumEntry = { "toolNum": "", "toolNumDesc": "", "toolBeingValidated": false }; //Tool entered on record tools dialog
        this.criteriaToolUsageData = []; //Dataset used by the record tools grid.
        this.gtCritToolData = lodash.cloneDeep(this.domain.gtToolUsageData);
        this.validationData = null;
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSkillLevelValueSn = null;
        this.findFormLoaded = {};
        this.selectedCriteria.set({});

        let self = this;
        this.subscribeToEventQueueService(this.domain as any, 'SAVE_DATA', function () {
            self.saveData();
        } );
        this.subscribeToEventQueueService(this.domain as any, 'CANCEL_DATA', function () {
            self.domain.resetToolCriteria();
            self.gtToolCriteriaGridData.set(self.domain.toolCriteria ? self.domain.toolCriteria : []);
            self.loadInspectionData();
            if (self.domain.gtSelectRow() && self.domain.gtSelectRow().gtsn > 0) {
                self.unlockRecord(self.domain.gtSelectRow().gtsn);
            }
        } );

        this.subscribeToEventQueueService(this.domain as any, 'GT_PROCESS_CHANGED', function () {
            // Refresh grid data from domain (which should have current record's data)
            self.gtToolCriteriaGridData.set(self.domain.toolCriteria ? self.domain.toolCriteria : []);
            self.loadInspectionData();
            self.navigateWithReload('/app/gtprocess/gtprocesstoolcriteria', {});
        } );
    }

    ngAfterViewInit() : void {
        this.gtToolCriteriaGridDataGridHelper.set(new GridHelper(this.angularDataService, this.gtToolCriteriaGridContainer,
            this.gtToolCriteriaGenericName, this.gtToolCriteriaGrid().getGridInstance()));
        const lAfterView = this.lang();
        if (lAfterView && lAfterView['ATTRIBUTE'] && lAfterView['CRITERIA_STATUS']) {
            this.gtToolCriteriaGridConfig.set(this.getGridConfig(lAfterView));
        }
        this.activateCal(this);
        this.loadFindings();
        this.loadActionCodes();
        this.setEditorConfigForRes();
        this.setEditorConfigForIns();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    hasCurrentSkillValidationPassed () {
        return this.selectedCriteria() && !this.screenViewOnly() && this.hasValidationPassed(this.selectedCriteria().critCode, this.selectedCriteria().gtCalResultPk);
    }

    checkSkillValidation(params: SkillValidationParams) {
        if (!this.domain.viewOnlyUser() && (!this.validatingSkillLevel || params.value != this.validatingSkillLevelValue || params.valueSn != this.validatingSkillLevelValueSn) && !this.hasValidationPassed(this.validationData.critCode, this.validationData.gtCalResultPk)) {
            this.validatingSkillLevel = true;
            this.validatingSkillLevelValue = params.value;
            this.validatingSkillLevelValueSn = params.valueSn;
            this.findFormLoaded.skillValidation = true;
            this.skillLevelValidation.loadComponent().then((element) => {
                element.checkSkillValidation(params);
            });
        }
    }

    hasTriedValidation (critCode, gtCalResultPk) {
        return this.domain.validationMap.has(`${critCode}:${gtCalResultPk}`);
    }

    hasValidationPassed (critCode, gtCalResultPk) {
        let entry = this.domain.validationMap.get(`${critCode}:${gtCalResultPk}`);
        if (entry) {
            return entry.validated;
        } else {
            return false;
        }
    }

    hasValidationFailed (critCode, gtCalResultPk) {
        let entry = this.domain.validationMap.get(`${critCode}:${gtCalResultPk}`);
        if (entry) {
            return !entry.validated;
        } else {
            return false;
        }
    }

    activateCal(self) {
        (($( "#gtInspectionImageDiv" )) as any).draggable( {
            "handle": 'img',
        } );
        self.attachmentBarSetup();
        self.getSkillLevelsForLoggedInUser().then(() => {
            self.setScreenAccess(self);
        });
    }

    getSkillLevelsForLoggedInUser() {
        this.loggedInUserSkillLevels = [];
        let params : SkillLevelListByLogInIdRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.gtProcessToolCriteriaService.getSkillLevelListByLoginId(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else if (data.skillLevelsByLoginId && data.skillLevelsByLoginId.length > 0) {
                this.loggedInUserSkillLevels = data.skillLevelsByLoginId.map(record => record.skillLevel);
            }
        });
    }

    setScreenAccess(self) {
        self.screenViewOnly.set(false);
        if ( self.domain.gtSelectRow() && self.domain.gtSelectRow().inspStatus != "S") {
            if (self.domain.gtSelectRow().inspStatus == "C") {
                if (self.domain.gtData().gtPwadmin?.editClosedCal === "T" && self.domain.gtData().gtPwadmin?.insertCriteria === "T" && self.domain.processChoice == "C") {
                    self.screenViewOnly.set(false);
                } else if (self.domain.gtData().gtPwadmin?.allowEditClosedPm === "T" && self.domain.gtData().gtPwadmin?.insertCriteria === "T" && self.domain.processChoice == "P") {
                    self.screenViewOnly.set(false);
                } else {
                    self.screenViewOnly.set(true);
                }
            } else {
                self.screenViewOnly.set(true);
            }
        }
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
            if (!this.screenViewOnly()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.gtSelectRow().gtsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.lockedByOther()) {
                            //Set screen view onlyresultRemarksAttachSettings
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.gtSelectRow());
                        }
                    }
                });
            }
        }
        if (!this.screenViewOnly()) {
            this.screenViewOnly.set(this.domain.viewOnlyUser());
        }

        if (this.resultRemarksAttachSettingsSignal()) {
            this.resultRemarksAttachSettingsSignal.update(settings => {
                settings.isViewOnly = this.screenViewOnly();
                return settings;
            });
            this.cdr.detectChanges();
        }
        $('#resultRemarks').attr('contenteditable', ((!this.screenViewOnly()) ? 'true' : 'false'));
        const lAccess = this.lang();
        if (lAccess && lAccess['ATTRIBUTE'] && lAccess['CRITERIA_STATUS']) {
            this.gtToolCriteriaGridConfig.set(this.getGridConfig(lAccess));
        }
        this.gtToolCriteriagridCanEdit.set(!this.screenViewOnly());
    }

    setScreenViewOnly() {
        this.screenViewOnly.set(true);
        if (this.resultRemarksAttachSettingsSignal()) {
            this.resultRemarksAttachSettingsSignal.update(settings => {
                settings.isViewOnly = true;
                return settings;
            });
            this.cdr.detectChanges();
        }
        let datagrid = this.gtToolCriteriaGrid().getGridInstance();
        datagrid.option("editing.allowUpdating", false);
    }

    // Recover the column-header row when columnAutoWidth leaves it collapsed (0 height) after a re-measure.
    // updateDimensions() forces a clean layout pass without firing onContentReady (no loop); guarded so
    // rapid content-ready events don't stack timers.
    ensureHeaderVisible( grid: any ): void {
        if ( !grid || this.headerRecoveryScheduled ) {
            return;
        }
        this.headerRecoveryScheduled = true;
        setTimeout( () => {
            this.headerRecoveryScheduled = false;
            try {
                const el: HTMLElement = grid.element ? grid.element() : null;
                if ( !el ) {
                    return;
                }
                const headersEl = el.querySelector( '.dx-datagrid-headers' ) as HTMLElement;
                const headerRow = el.querySelector( '.dx-header-row' ) as HTMLElement;
                const collapsed = ( !!headersEl && headersEl.offsetHeight === 0 ) || ( !!headerRow && headerRow.offsetHeight === 0 );
                if ( collapsed && grid.updateDimensions ) {
                    $log.info( 'ensureHeaderVisible: header collapsed, recovering via updateDimensions()' );
                    grid.updateDimensions();
                }
            } catch ( err ) {
                $log.info( 'ensureHeaderVisible error', err );
            }
        }, 0 );
    }

    // Bug 2668107: After a lookup (dropdown) cell change, refresh the data source and
    // repaint the grid so the column header re-renders (it is left collapsed/blank by the
    // cell-edit commit in this editing grid). Mirrors the RI criteria grid's refresh()+repaint()
    // remedy. Deferred so it runs after the edit has committed; refresh()/repaint() do not fire
    // onValueChanged, so there is no loop.
    refreshCriteriaGridHeader( grid: any ): void {
        if ( !grid ) {
            return;
        }
        setTimeout( () => {
            try {
                grid.refresh();
                grid.repaint();
            } catch ( err ) {
                $log.info( 'refreshCriteriaGridHeader error', err );
            }
        }, 0 );
    }

    getGridConfig ( lang ) {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtToolCriteriaColumns( lang, this );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenViewOnly(),
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
        };
        gridConfig.sorting = {
            "mode": 'none'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e);
            this.ensureHeaderVisible( e.component );
            this.gridInstance = this.gtToolCriteriaGrid().getGridInstance();
            if (this.gtToolCriteriaGridData() && this.gtToolCriteriaGridData().length > 0) {
                //var keys = this.gridInstance.getSelectedRowKeys();
                if ( !this.selectedCriteria() || !this.selectedRowIndex() || this.selectedRowIndex() < 0) {
                    this.selectedCriteria.set(this.gtToolCriteriaGridData()[0]);
                    e.component.selectRowsByIndexes( [0]);
                    this.selectedRowIndex.set(0);
                    if (this.selectedCriteria() && this.isEligibleForSkillLevelValidation()) {
                        let params: SkillValidationParams = {
                            "value":       this.selectedCriteria().critCode,
                            "valueSn":     this.selectedCriteria().gtCalResultPk,
                            "valueType":   "gtCriteria",
                            "modLinkFrom": "GT_CAL_RESULT",
                            "module":      "GT"
                        };
                        this.validationData = this.selectedCriteria();
                        this.checkSkillValidation(params);
                    }
                } else {
                    this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
                    e.component.selectRowsByIndexes( [this.selectedRowIndex()] );
                }
                this.loadInspectionData();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.handleSelection(e.component.getSelectedRowsData());
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            // if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            //     let currentRow = this.gtToolCriteriaGridData.indexOf( e.data );
            //     e.component.selectRowsByIndexes( currentRow );
            // }
        };
        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            e.component.selectRowsByIndexes( [e.rowIndex] );
            if(e.data && e.rowType === "data") {
                this.currentColumnClicked.set(e.column.dataField);
            }
            if (e.data?.toleranceType == "R") {
                e.component.columnOption("target", "allowEditing", true);
            } else {
                e.component.columnOption("target", "allowEditing", false);
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if (e.data && this.hasValidationFailed(e.data.critCode, e.data.pk)) {
                e.cancel = true;
            }
            if ( e.column.dataField == "measure" ) {
                if ( e.data.measurementType === 'A' ) {
                    e.cancel = true;
                }
            }

            if ( e.column.dataField == "attribute" ) {
                if ( e.data.measurementType === 'V' ) {
                    e.cancel = true;
                }
            }
            let currentRow = this.getIndexOfCriteriaInGrid(e.data);
            e.component.selectRowsByIndexes( [currentRow] );
        };
        gridConfig.onCellPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
            if ( e.column?.dataField == 'target' && e.data?.toleranceType == 'R') {
                $(e.cellElement).removeClass('readonly');
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == 'dataRow') {
                $log.info( 'onEditorPreparing', e );
                if (e.dataField == "attribute" || e.dataField == "operationStatus") {
                    e.editorOptions.onFocusIn = function (e1) {
                        if (!(e1.component.option("opened")) && !self.hasValidationFailed(e.row.data.critCode, e.row.data.gtCalResultPk)) {
                            if (e1.component.open) {
                                e1.component.open();
                            }
                            if (!self.hasValidationPassed(e.row.data.critCode, e.row.data.gtCalResultPk) && self.isEligibleForSkillLevelValidation()) {
                                let params: SkillValidationParams = {
                                    "value":       e.row.data.critCode,
                                    "valueSn":     e.row.data.gtCalResultPk,
                                    "valueType":   "gtCriteria",
                                    "modLinkFrom": "GT_CAL_RESULT",
                                    "module":      "GT"
                                };
                                self.validationData = e.row.data;
                                self.checkSkillValidation(params);
                            }
                        }
                    };
                } else if (e.dataField == "measure") {
                    e.editorOptions.onKeyDown = (args) => {
                        if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                            let measureValue = args.event.target.value;
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                            e.setValue(measureValue);
                            self.onMeasurementChange(e.row.key, measureValue);
                            self.handleKeys(e, args);
                        }
                    };
                } else if (e.dataField === 'actionCode') {
                    let selectedFinding = self.findingList().filter( item => {
                        return item.findingCode === self.selectedCriteria().findingCode;
                    });
                    e.editorOptions.dataSource = {
                        "store":  self.actionList(),
                        "filter": e.row.data.findingCode ? (selectedFinding[0].isReplacementFinding === "T" ?
                            [ [ "isReplacementAction", "=", "T" ] ] : null) : (e.row.data.findingCode === "" ?
                            [ [ "isReplacementAction", "<>", "F" ], "and", [ "isReplacementAction", "<>", "T" ] ] :
                            [ [ "isReplacementAction", "=", "F" ], "and", [ "isReplacementAction", "=", "T" ] ])
                    };
                }
                e.editorOptions.onValueChanged = function (args) {
                    if (self.hasValidationPassed(e.row.data.critCode, e.row.data.gtCalResultPk)) {
                        if (e.dataField == "passFail") {
                            $log.info('onValueChanged', args);
                            e.row.data.passFail = args.value;
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                            self.processMatchCrit(e.row.data);
                        }
                        if (e.dataField == "piece") {
                            $log.info('onValueChanged', args);
                            e.row.data.piece = args.value;
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                        }
                        if (e.dataField == "beforeCal") {
                            $log.info('onValueChanged', args);
                            e.row.data.beforeCal = args.value;
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                            self.processMatchCrit(e.row.data);
                        }
                        if (e.dataField == "afterCal") {
                            $log.info('onValueChanged', args);
                            e.row.data.afterCal = args.value;
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                            self.processMatchCrit(e.row.data);
                        }
                        if (e.dataField == "operationStatus") {
                            $log.info('onValueChanged', args);
                            e.row.data.operationStatus = args.value;
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                            self.processMatchCrit(e.row.data);
                        }
                        if (e.dataField == "measure") {
                            $log.info('onValueChanged', args);
                            self.onMeasurementChange(e.row.data, args.value);
                        }
                        if (e.dataField == "attribute") {
                            $log.info('onValueChanged', args);
                            e.row.data.attribute = args.value;
                            if (e.row.data.attribute) {
                                if (e.row.data.attribute == "PASS") {
                                    e.row.data.passFail = 'P';
                                } else {
                                    e.row.data.passFail = 'F';
                                }
                            }
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                        }
                        if (e.dataField == "actionCode") {
                            $log.info('onValueChanged', args);
                            e.row.data.actionCode = args.value;
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                        }
                        if (e.dataField == "findingCode") {
                            $log.info('onValueChanged', args);
                            e.row.data.findingCode = args.value;
                            e.row.data.actionCode = null;
                            e.row.data.isEdited = true;
                            self.setHasChanged();
                        }
                        if (e.dataField == "target") {
                            $log.info('onValueChanged', args);
                            if(args.previousValue === null || e.row.data.measure === null) {
                                e.row.data.target = args.value;
                                e.row.data.specMin = e.row.data.target - e.row.data.negativeTolerance;
                                e.row.data.specMax = e.row.data.target + e.row.data.positiveTolerance;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                            } else {
                                let warning = self.getVariMessage("PASS_FAIL_MAY_CHANGE_IF_TARGET_CHANGES");
                                warning = warning.replace("%1%", e.row?.data.critCode);
                                self.tipSharedService.messageDialogBoxService.show(warning, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                    if (response === MESSAGE_DIALOG_BOX.YES) {
                                        e.row.data.target = args.value;
                                        e.row.data.specMin = e.row.data.target - e.row.data.negativeTolerance;
                                        e.row.data.specMax = e.row.data.target + e.row.data.positiveTolerance;
                                        e.row.data.isEdited = true;
                                        self.onMeasurementChange(e.row.data, e.row.data.measure);
                                    } else {
                                        e.row.data.target = args.previousValue;

                                    }
                                });
                            }
                        }
                        // Bug 2668107: committing a lookup (dropdown) cell in cell-edit mode leaves the
                        // dxDataGrid header row collapsed/blank. Refresh + repaint re-renders the header
                        // (same remedy the RI criteria grid uses). Deferred so it runs after the edit
                        // commits; scoped to lookup columns so text/number editing is unaffected.
                        if ( [ "operationStatus", "passFail", "attribute", "actionCode", "findingCode" ].indexOf( e.dataField ) !== -1 ) {
                            self.refreshCriteriaGridHeader( e.component );
                        }
                    } else {
                        if (!self.hasValidationPassed(e.row.data.critCode, e.row.data.gtCalResultPk) && self.isEligibleForSkillLevelValidation()) {
                            let params: SkillValidationParams = {
                                "value":       e.row.data.critCode,
                                "valueSn":     e.row.data.gtCalResultPk,
                                "valueType":   "gtCriteria",
                                "modLinkFrom": "GT_CAL_RESULT",
                                "module":      "GT"
                            };
                            self.validationData = e.row.data;
                            self.checkSkillValidation(params);
                        }
                    }
                };
                if (e.parentType == 'dataRow' && e.dataField == 'actionCode') {
                    e.editorOptions.maxLength = 20;
                }
            }
        };
        gridConfig.stateStoring = this.gtToolCriteriaGridDataGridHelper().initGridStateStoring();
        gridConfig.toolbar = this.gtToolCriteriaGridDataGridHelper().getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

     changeSelectedRecord() {
       let dataGrid = this.gtToolCriteriaGrid().getGridInstance();
       dataGrid.selectRowsByIndexes([this.selectedRowIndex()]).then(() => {
              if(this.currentColumnClicked() && dataGrid.columnOption(this.currentColumnClicked(), "allowEditing")) {
                  dataGrid.focus(dataGrid.getCellElement(this.selectedRowIndex(), this.currentColumnClicked()));
                  dataGrid.editCell(this.selectedRowIndex(), this.currentColumnClicked());
                  this.currentColumnClicked.set(null);
              }
        });
    }


    showWarningIfTargetNull() {
        let warning = this.getVariMessage("PLEASE_SET_CRITERIA_CODE_TARGET_VALUE");
        warning = warning.replace("%1%", this.selectedCriteria().critCode);
        this.tipSharedService.messageDialogBoxService.show(warning, MESSAGE_DIALOG_BOX.OK).then(response => {
            if (response === MESSAGE_DIALOG_BOX.OK) {
                this.focusTarget();
            }
        });
    }

    focusTarget () {
        let gridInstance =  this.gtToolCriteriaGrid().getGridInstance();
        let index = this.selectedRowIndex();
        gridInstance.beginUpdate();
        gridInstance.selectRowsByIndexes([ index ]);
        gridInstance.focus(gridInstance.getCellElement(index, "target"));
        gridInstance.editCell(index, "target");
        gridInstance.endUpdate();
    }

    onMeasurementChange(rowData, newMeaurementValue) {
        let self = this;
        rowData.measure = parseFloat(newMeaurementValue);
        if (isNaN(rowData.measure)) {
            rowData.measure = null;
        }
        if (rowData.measure || rowData.measure === 0) {
            if ((rowData.specMin || rowData.specMin === 0) && (rowData.specMax || rowData.specMax === 0))  {
                if ((rowData.measure >= rowData.specMin) && (rowData.measure <= rowData.specMax)) {
                    rowData.passFail = 'P';
                } else {
                    rowData.passFail = 'F';
                }
            } else if ((rowData.specMin || rowData.specMin === 0) && !rowData.specMax) {
                if ((rowData.measure >= rowData.specMin)) {
                    rowData.passFail = 'P';
                } else {
                    rowData.passFail = 'F';
                }
            } else if ((rowData.specMax || rowData.specMax === 0) && !rowData.specMin) {
                if ((rowData.measure <= rowData.specMax)) {
                    rowData.passFail = 'P';
                } else {
                    rowData.passFail = 'F';
                }
            } else {
                rowData.passFail = '';
            }
        } else {
            //Per Jim Criteria with Target only(without min and max) always PASS
            if (rowData.target && rowData.measure) {
                rowData.passFail = 'P';
            }
        }
        rowData.isEdited = true;
        self.setHasChanged();
    }

    expandGtInspectGrid() {
        this.gtToolCriteriaGrid().getGridInstance().option('height', 750);
    }

    shrinkGtInspectGrid() {
        this.gtToolCriteriaGrid().getGridInstance().option('height', 500);
    }

    attachmentBarSetup () {
        this.instructionAttachSettingsSignal.set({
            "isViewOnly":          true,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            //"helpdoc_key":         "INSTRUCTIONS"
        });
        this.resultRemarksAttachSettingsSignal.set({
            "isViewOnly":          this.domain.viewOnlyUser(),
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
           // "helpdoc_key":         "RESULTS"
        });
        this.instructionEditAttachSettingsSignal.set({
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });

        this.setupAttachBars( this.instructionAttachSettingsSignal() );
        this.setupAttachBars( this.resultRemarksAttachSettingsSignal() );
        this.setupAttachBars( this.instructionEditAttachSettingsSignal() );
        this.domain.allAttachmentBarSettings = [ this.resultRemarksAttachmentBar ];
        this.domain.allAttachmentBar = [this.instructionAttachmentBar,this.resultRemarksAttachmentBar,this.instructionEditAttachmentBar];
    }

    handleKeys(e, args) {
        let selKey = e.component.getSelectedRowKeys();
        e.component.saveEditData().done(() => {
            if (selKey.length) {
                var currentKey = selKey[0];
                var index = e.component.getRowIndexByKey(currentKey);
                if (args.event.keyCode == 38) {
                    e.component.cancelEditData();
                    index--;
                } else if (args.event.keyCode == 40 || args.event.keyCode == 13) {
                    e.component.cancelEditData();
                    index++;
                }
                if (index >= 0 && index < e.component.totalCount()) {
                    setTimeout(() => {
                        e.component.beginUpdate();
                        e.component.selectRowsByIndexes([ index ]);
                        $log.info('Cell Component', e.component.getCellElement(index, e.dataField));
                        e.component.focus(e.component.getCellElement(index, e.dataField));
                        e.component.editCell(index, e.dataField);
                        e.component.endUpdate();
                    }, 300);
                }
            }
        });
        args.event.preventDefault();
        args.event.stopPropagation();
    }

    checkPassFail() {
        if (this.selectedCriteria() && this.selectedCriteria().passFailRequired === "T" && (this.selectedCriteria().passFail == null || this.selectedCriteria().passFail == "") && this.domain.recordEdited() ) {
            this.warningMessage = this.lang().PASS_FAIL_VALUE_NEEDED_ON_CRIT;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            return true;
        }
    }

    checkResultText() {
        if (this.selectedCriteria() && this.domain.gtType.reqResultText === "M" && (this.selectedCriteria().resultText == null ||  this.selectedCriteria().resultText == "") && this.domain.recordEdited()) {
            this.warningMessage = this.lang().RESULT_TEXT_HAS_NOT_BEEN_ENTERED_WARN;
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedCriteria().critCode);
            let warningMessage = this.warningMessage;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.saveCritRows().then( () => {
                            this.selectedCriteria.set(lodash.cloneDeep(this.gtToolCriteriaGridData()[this.futureRowIndex]));
                            this.selectedRowIndex.set(lodash.cloneDeep(this.futureRowIndex));
                            this.futureRowIndex = null;
                            this.loadInspectionData();
                        });
                    }
                });
            return false;
        } else if (this.domain.gtType.reqResultText === "P" && (this.selectedCriteria().resultText == null ||  this.selectedCriteria().resultText == "") && this.domain.recordEdited()) {
            this.warningMessage = this.lang().RESULT_TEXT_HAS_NOT_BEEN_ENTERED_PRVT;
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedCriteria().critCode);
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            return true;
        }
    }

    processMatchCrit ( rowData ) {
        var critList = this.gtToolCriteriaGridData().filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSn === rowData.critSn ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.passFail = rowData.passFail;
            e.beforeCal = rowData.beforeCal;
            e.afterCal = rowData.afterCal;
            e.operationStatus = rowData.operationStatus;
        } );
    }

    loadInspectionData () {
        if (this.selectedCriteria()) {
            this.zoom.set(1);
            if (this.resultRemarksAttachSettingsSignal()) {
                this.resultRemarksAttachSettingsSignal.update(settings => {
                    settings.attachmentGrp = this.selectedCriteria().resultAttachmentGrp;
                    return settings;
                });
                this.cdr.detectChanges();
            }
            if (this.instructionAttachSettingsSignal()) {
                this.instructionAttachSettingsSignal.update(settings => {
                    settings.attachmentGrp = this.selectedCriteria().instAttachmentGrp;
                    return settings;
                });
                this.cdr.detectChanges();
            }
            this.getAttachmentImage(this.selectedCriteria() ? this.selectedCriteria().attachmentGrpViewable : 0)
        }
    }

    getAttachmentImage(attachmentGrpSignature) {
        if (attachmentGrpSignature) {
            // In Current code, We are saving visible attachment in IP_CRIT_ATTACH table for GT default criteia.
            let params: AttachmentRequestDTO = {
                "moduleType":    this.selectedCriteria() && this.selectedCriteria().critType == 'D' ? 'IP' : 'GT',
                "rStatus":       'A',
                "businessUnit":  this.selectedCriteria().businessUnit,
                "atSn":          0,
                "atRev":         0,
                "attachmentGrp": attachmentGrpSignature
            };
            this.gtProcessToolCriteriaService.getAdhocAttachment(params).subscribe(result => {
                if (result && result.attachment) {
                    this.inspectionImage.set(result.attachment);
                } else {
                    this.inspectionImage.set(this.transparentImage);
                }
                this.imageSrc.set(this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, '+this.inspectionImage()+''));
            });
        } else {
            if ( this.selectedCriteria() ) {
                this.inspectionImage.set(this.transparentImage);
                this.imageSrc.set(this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, '+this.inspectionImage()+''));
            }
        }
    }

    openStandardRemarks(): void {
        this.standardTextFindForm.loadComponent().then(component => {
            const copyToAttachmentDTO: AttachmentRequestDTO = {
                "moduleType":    this.resultRemarksAttachSettingsSignal().moduleType,
                "rStatus":       "A",
                "businessUnit":  this.resultRemarksAttachSettingsSignal().businessUnit,
                "attachmentGrp": this.resultRemarksAttachSettingsSignal().attachmentGrp
            };
            component.showFindForm(false, copyToAttachmentDTO, 'appliesToGtCriteria');
        });
    }

    standardTextFindFormClickOK(standardText: StandardTextFindFormOkClickEvent): void {
        this.gtToolCriteriaGridData.update(data => {
            if (data[this.selectedRowIndex()].resultText) {
                data[this.selectedRowIndex()].resultText += '\n' + standardText.memoText;
            } else {
                data[this.selectedRowIndex()].resultText = standardText.memoText;
            }
            return data;
        });
        if (standardText.attachmentGrpUpdated) {
            if (this.resultRemarksAttachSettingsSignal()) {
                this.resultRemarksAttachSettingsSignal.update(settings => {
                    settings.attachmentGrp = standardText.attachmentGrp;
                    return settings;
                });
                this.cdr.detectChanges();
            }
            this.saveResultRemarksAttachments(standardText.attachmentGrp);
        }
        this.changedMemotext();
    }

    processResultsRemarks ( rowData ) {
        rowData.isResultTextRevised = true;
        //set text to all other criteria lines?  Work around for master/detail issue.
        var critList = this.gtToolCriteriaGridData().filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSn === rowData.critSn ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.resultText = rowData.resultText;
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        } );
    }

    setHasChanged() {
        this.domain.recordEdited.set(true);
        //Lock the record
        if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn && this.domain.lockedSn != this.domain.gtSelectRow().gtsn) {
            super.lockRecord(this.domain.gtSelectRow().gtsn);
        }
    }

    createTimeStamp () {
        $log.info( 'createTimeStamp()' );
        let currentTime = moment().format( "MMM DD, YYYY" ) + " at " + moment().format( "h:mm:ss A" ) + ' (' + this.getVariMessage("LOCAL_TIME") + ')';

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        var input = (document.getElementById( "resultContainer" )) as any;

        if ( input == undefined ) {
            return;
        }
        var scrollPos = input.scrollTop;
        var pos = 0; // holds current cursor position
        var browser = ( ( input.selectionStart || input.selectionStart == "0" ) ?
            "ff" : ( ((document) as any).selection ? "ie" : false ) );
        if ( browser == "ie" ) { // pre IE9
            input.focus();
            var range = ((document) as any).selection.createRange();
            range.moveStart( "character", -input.value.length );
            pos = range.text.length;
        } else {
            pos = input.selectionStart;
        }

        // if the text in this.resultRemarks does not have a line break
        // at the end, put one there.
        let remarks = this.gtToolCriteriaGridData()[this.selectedRowIndex()].resultText;
        if ( remarks && remarks.indexOf( "\n" ) < remarks.length - 1 ) {
            remarks = remarks + "\n";
            if ( pos != 0 ) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        var front = remarks ? remarks.substring( 0, pos ) : ''; // text before the cursor (plus \n)
        var back = remarks ? remarks.substring( pos, remarks.length ) : ''; // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        if ( browser == "ie" ) { // pre IE9
            input.focus();
            range = ((document) as any).selection.createRange();
            range.moveStart( "character", -input.value.length );
            range.moveStart( "character", pos );
            range.moveEnd( "character", 0 );
            range.select();
        } else {
            // put cursor at next position after time stamp
            input.selectionStart = pos + 1;
            input.selectionEnd = pos + 1;
            input.focus();
        }
        input.scrollTop = scrollPos;
        $log.info( $( input ).val() );
        this.gtToolCriteriaGridData.update(data => {
            data[this.selectedRowIndex()].resultText = input.value || '';
            data[this.selectedRowIndex()].isResultTextRevised = true;
            data[this.selectedRowIndex()].isEdited = true;
            return data;
        });
        this.processResultsRemarks( this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
        this.setHasChanged();
    }

    changedMemotext () {
        this.setHasChanged();
        this.processResultsRemarks( this.gtToolCriteriaGridData()[this.selectedRowIndex()] );
        this.gtToolCriteriaGridData.update(data => {
            data[this.selectedRowIndex()].isEdited = true;
            return data;
        });
    }

    saveResultRemarksAttachments ( attachmentGrp ) {
        this.setHasChanged();
        this.gtToolCriteriaGridData.update(data => {
            data[this.selectedRowIndex()].resultAttachmentGrp = attachmentGrp;
            data[this.selectedRowIndex()].isEdited = true;
            return data;
        });
        this.processResultsAttachment( this.gtToolCriteriaGridData()[this.selectedRowIndex()] );
    }

    processResultsAttachment(rowData) {
        var critList = this.gtToolCriteriaGridData().filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSn === rowData.critSn ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        } );
    }

    manageRows() {
        showModal('#gtToolCriteriaManageRows' );
    }

    addMeasurement() {
        //copy the values from the current row.
        $log.info( "Insert row.  Previous row is:", this.selectedCriteria() );

        var newRow : any = lodash.merge( {}, this.gtToolCriteriaGridData()[this.selectedRowIndex()] ); //SHALLOW COPY the row.
        this.appendMeasurement( newRow, this.selectedRowIndex() );
        newRow.isNewMeasurement = true;
        // ToDo save method
        this.saveCritRows().then( ()=> {
            this.selectedRowIndex.update(idx => idx + 1);
            this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
            let dataGrid = this.gtToolCriteriaGrid().getGridInstance();
            dataGrid.selectRows(this.selectedCriteria(), false );
        });
    }

    appendMeasurement ( newRow, rowIndex ) {
        newRow.numResultSn = 0; // this will be added at the server
        newRow.attribute = "";
        newRow.measure = null;
        newRow.passQty = 0;
        newRow.failQty = 0;
        newRow.serialNumber = null;
        newRow.piece = null;

        this.gtToolCriteriaGridData.update(data => {
            data.splice( rowIndex + 1, 0, newRow );
            return data;
        });
        this.recalculateRowOrder();
    }

    deleteMeasurement() {
        //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.

        let numRows = this.getMeasurementQtyRows( this.selectedCriteria() ).numRows;
        let measurementRows = 0;
        this.gtToolCriteriaGridData().forEach( c =>{
            if ( ( c.critCode === this.selectedCriteria().critCode ) && ( c.critSn === this.selectedCriteria().critSn ) && ( c.critType === this.selectedCriteria().critType ) ) {
                measurementRows++;
            }
        } );
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if ( measurementRows > numRows  || this.selectedCriteria().critType == 'I' || this.selectedCriteria().critType == 'X' ) { //Allow delete if inserted or blank criteria
            let deleteRequest : DeleteGtProcessRowRequestDTO = {};
            if (this.selectedCriteria().critType == 'I' || this.selectedCriteria().critType == 'X') {
                deleteRequest = {
                    "deleteCriteria": true,
                    "businessUnit":   this.selectedCriteria().businessUnit,
                    "gtsn":           this.selectedCriteria().gtsn,
                    "critCode":       this.selectedCriteria().critCode,
                    "critType":       this.selectedCriteria().critType,
                    "critSn":         this.selectedCriteria().critSn
                };
            } else {
                deleteRequest = {
                    "deleteCriteria": false,
                    "numResultSn":    this.selectedCriteria().numResultSn,
                    "businessUnit":   this.selectedCriteria().businessUnit,
                    "gtsn":           this.selectedCriteria().gtsn,
                };
            }
            this.gtProcessToolCriteriaService.gtProcessDeleteCritRow( deleteRequest ).subscribe( data =>{
                this.domain.setToolCriteria(data.toolCriteria);
                // let deleteRequest = {
                this.gtToolCriteriaGridData.set(this.domain.toolCriteria ? this.domain.toolCriteria : []);
                this.selectedRowIndex.update(idx => idx - 1);
                this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
                let dataGrid = this.gtToolCriteriaGrid().getGridInstance();
                dataGrid.selectRows(this.selectedCriteria(), false );
            });
        } else {
            this.warningMessage = this.lang().ROW_CAN_NOT_BE_DELETED;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    getMeasurementQtyRows ( criteria ) {
        let preLoad = "";
        if ( criteria.preloadQtyType ) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = 1;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch ( preLoad ) {
            case "1":
                numRows = 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
                $log.warn( "Unknown preloadQtyType value when evaluating deletion of measurement row." );
        }
        if ( numRows < 1 ) {
            numRows = 1;
        }
        let response = {
            "numRows":      numRows,
            "rowsPerPiece": rpp //For looping, to count pieces.
        };
        return response;
    }

    recalculateRowOrder () {
        this.gtToolCriteriaGridData.update(data => {
            for ( let i = 0; i < data.length; i++ ) {
                data[i].rowOrder = i + 1;
            }
            return data;
        });
    }
    saveData() {
        if (this.selectedCriteria().measure != null && this.selectedCriteria().target == null && this.selectedCriteria().toleranceType === "R") {
            this.showWarningIfTargetNull();
            return;
        } else {
            this.saveCritRows();
        }
    }

    async saveCritRows(): Promise<boolean> {

        await TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings);

        let saveToolCriteriaRowRequestDTO = {
            "assetNumber": this.domain.gtSelectRow().toolNum,
            "businessUnit": this.domain.gtSelectRow().businessUnit,
            "isInit": false,
            "toolCriteria": [],
        };
        let findingPopulatedWithoutAction = false;
        const gridData = this.gtToolCriteriaGridData();
        for (var i = 0; i < gridData.length; i++) {
            var saveChecks = {
                "isNewCriteriaRow": false,
                "isNewMeasurement": false,
                "isResultTextRevised": false
            };
            if (!gridData[i].isNewCriteriaRow) {
                gridData[i].isNewCriteriaRow = false;
            }
            if (!gridData[i].isNewMeasurement) {
                gridData[i].isNewMeasurement = false;
            }
            if (!gridData[i].isResultTextRevised) {
                gridData[i].isResultTextRevised = false;
            }

            if (gridData[i].findingCode && gridData[i].findingCode !== "" &&
                !gridData[i].actionCode) {
                findingPopulatedWithoutAction = true;
                break;
            }

            this.processResultsRemarks(gridData[i]);

            gridData[i] = lodash.merge({}, saveChecks, gridData[i]); //set some defaults.
            $log.info("rowData: ", gridData[i]);
            saveToolCriteriaRowRequestDTO.toolCriteria.push(gridData[i]);
        }
        $log.info('saveToolCriteriaRowRequestDTO', saveToolCriteriaRowRequestDTO);
        if (findingPopulatedWithoutAction) {
            let message = this.lang().PLEASE_ENTER_ACTION;
            this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            const data = await firstValueFrom(this.gtProcessService.saveUpdateGtProcess(saveToolCriteriaRowRequestDTO));
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                this.updateDmWhereUsedList();
                this.domain.setToolCriteria(data.toolCriteria);
                //this.domain.toolCriteria = data.toolCriteria;
                if (!this.selectedRowIndex() || this.selectedRowIndex() < 0) { //TODO:
                    this.selectedRowIndex.set(0);
                }
                this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
                this.domain.recordEdited.set(false);
                if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow().gtsn);
                }
                 return true;
            }
        }
    }

    compareToolNumAndAssetNum() {
        for (let item of this.criteriaToolUsageData) {
            let flag = false;
            for (let item2 of this.reqToolListingData) {
                if (item.toolNum == item2.assetName && (!item2.assetType || item2.assetType === 'N') && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element) {
        for (let item of this.reqToolListingData) {
            if (element.toolFamily != null && element.toolFamily == item.assetName && item.assetType === 'F' && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    skillValidationDone(e) {
        let validation = e.validation, overrideComments = e.overrideComments;
        let attachmentGrp = e.attachmentGrp, whoApproved = e.whoApproved;
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSKillLevelValueSn = null;
        this.validatedCriteria = validation;
        let key = `${this.validationData.critCode}:${this.validationData.gtCalResultPk}`;
        let mapEntry = {
            "critCode":      this.validationData.critCode,
            "gtCalResultPk": this.validationData.gtCalResultPk,
            "validated":     this.validatedCriteria
        };
        this.domain.validationMap.set(key, mapEntry);
        if (validation) {
            this.gtToolCriteriaGrid().getGridInstance().selectRows([ this.validationData ], false);
            let hasBeenOverridden =  this.validationData.skillLevel ? (whoApproved ? true : false) : false;
            if(hasBeenOverridden && !this.userData.samlUser) {
                this.saveGSkillOverrideList(attachmentGrp, whoApproved, overrideComments);
            }
        }
    }

    saveGSkillOverrideList(attachmentGrp: number, whoApproved: string, overrideComments: string) {


        let skillLevelOverride: GSkillLevelOverride = {
            modLinkFrom : "GT_CAL_RESULT",
            modLinkPk : this.validationData.gtCalResultPk,
            modLinkRev : this.validationData.revision,
            overrideAttachmentGrp : attachmentGrp,
            whoApproved : whoApproved,
            businessUnit : this.domain.gtSelectRow().businessUnit,
        }

        let memoRequest: MemoRequestDTO = {
            moduleType: "GT",
            message: overrideComments,
            businessUnit: this.domain.gtSelectRow().businessUnit

        }

        let requestDTO: SaveGSkillLevelOverrideRequestDTO = {
            skillLevelOverride: skillLevelOverride,
            memoRequest: memoRequest
        }

        this.gtProcessToolCriteriaService.saveGSkillOverride(requestDTO).subscribe(data => {
            if(data && data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.skillLevelValidation.loadComponent().then((element) => {
                    element.updateDmWhereUsedList(attachmentGrp);
                });
            }
        })

    }

    getGtCritToolData() {
        this.criteriaToolUsageData = this.domain.gtToolUsageData.filter(toolUsage => {
            return (toolUsage.critCode === this.selectedGtToolCriteria.critCode)
            // && (toolUsage.critSn === this.selectedGtToolCriteria.critSn)
                && (toolUsage.critType === this.selectedGtToolCriteria.critType);
        });
       // this.loadRequiredToolsGrid();
    }

    // clickHideWarningYesNo () {
    //     this.toolNumEntry.toolNum = "";
    //     this.toolNumEntry.toolNumDesc = "";
    //     //this.doFocus();
    // }

    // modalContinueClickYes () {
    //     this.modalYesEvent();
    //     this.modalYesEvent = null;
    //     //this.doFocus();
    // }

    openInsertCriteria () {
        this.insertCriteriaObj.set({});
        this.updateBlankCriteria.set(false);
        this.instructionsEditMemo.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()] ? lodash.cloneDeep(this.gtToolCriteriaGridData()[this.selectedRowIndex()].instructionText) : "");
        if (this.instructionEditAttachSettingsSignal()) {
            this.instructionEditAttachSettingsSignal.update(settings => {
                settings.attachmentGrp = this.selectedCriteria() ? lodash.cloneDeep(this.selectedCriteria().instAttachmentGrp) : 0;
                return settings;
            });
            this.cdr.detectChanges();
        }
        showModal("#gtInsertCriteria");
    }

    insertCriteriaType ( common ) {
        this.insertCriteriaObj.set({});
        this.updateBlankCriteria.set(false);
        if ( common == true ) {
            this.insertCriteriaObj.update(obj => {
                obj.insertCommon = true;
                return obj;
            });
        } else {
            this.insertCriteriaObj.update(obj => {
                obj.insertBlank = true;
                return obj;
            });
        }
    }

    deleteCriteria () {
        let params = {
            "deleteCriteria": true,
            "businessUnit":   this.selectedCriteria().businessUnit,
            "gtsn":           this.selectedCriteria().gtsn,
            "critCode":       this.selectedCriteria().critCode,
            "critType":       this.selectedCriteria().critType,
            "critSn":         this.selectedCriteria().critSn
        };
        this.gtProcessToolCriteriaService.gtProcessDeleteCritRow( params ).subscribe( data =>{
            this.domain.setToolCriteria(data.toolCriteria);
            //this.domain.toolCriteria = data.toolCriteria;
            this.gtToolCriteriaGridData.set(this.domain.toolCriteria ? this.domain.toolCriteria : []);
            if (this.selectedRowIndex() > 0) {
                this.selectedRowIndex.update(idx => idx - 1);
            }
            this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
            let dataGrid = this.gtToolCriteriaGrid().getGridInstance();
            dataGrid.selectRows(this.selectedCriteria(), false );
        });
    }

    editCriteria ( description ) {
        this.insertCriteriaObj.set({});
        this.updateBlankCriteria.set(false);
        if ( description == true ) {
            this.insertCriteriaObj.update(obj => {
                obj.editBlank = true;
                return obj;
            });
        } else {
            this.insertCriteriaObj.update(obj => {
                obj.editInstructions = true;
                return obj;
            });
        }
    }

    findFormCommonCrit () {
        this.commonCriteriaFindForm.loadComponent().then(component => {
            component.showFindForm("GT", false)
        });
    }

    commonCriteriaFindFormGridClickOK ( rowData : CommonCriteriaFindFormEvent ) {
        if (rowData && rowData.length > 0) {
            this.insertCriteriaObj.update(obj => {
                obj.commonCriteria = rowData[0].critCode;
                return obj;
            });
        }
    }

    insertCriteriaDone () {
        TipAttachmentBarComponent.saveAttachmentBars([ this.instructionEditAttachmentBar ]).then(() => {
            if ( this.insertCriteriaObj().commonCriteria) {
                let params = {
                    "critCode":         this.insertCriteriaObj().commonCriteria,
                    "isNewCriteriaRow": true,
                    "gtsn":             this.domain.gtSelectRow().gtsn,
                    "businessUnit":     this.userData.businessUnit,
                    "critType":         "I",
                };
                let insert = {
                    "isInit":       false,
                    "assetNumber":  this.domain.gtSelectRow().toolNum,
                    "toolCriteria": [],
                    "businessUnit": this.domain.gtSelectRow().businessUnit,
                };

                insert.toolCriteria.push(params);

                this.gtProcessService.saveUpdateGtProcess( insert ).subscribe( data =>{
                    if ( data.message ) {
                        this.domain.ipInspectMessage = data.message;
                        this.messageDialogBoxService.show(this.getVariMessage(this.domain.ipInspectMessage), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        //let toolCriteria = this.removeDuplicateCriteria(data.toolCriteria);
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData.set(this.domain.toolCriteria ? this.domain.toolCriteria : []);
                        if (!this.selectedRowIndex() || this.selectedRowIndex() < 0) {
                            this.selectedRowIndex.set(0);
                        }
                        this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
                    }
                } );
            } else if ( this.insertCriteriaObj().insertBlank ) {
                hideModal("#gtInsertCriteria");
                //save blank criteria
                let blankCriteria = {
                    "critCode":         this.selectedCriteria().critCode,
                    "critDesc":         this.insertCriteriaObj().blankCriteria,
                    "isNewCriteriaRow": true,
                    "gtsn":             this.domain.gtSelectRow().gtsn,
                    "businessUnit":     this.userData.businessUnit,
                    "critType":         "X",
                    "measurementType":  this.selectedCriteria().measurementType,
                };
                let insert = {
                    "isInit":       false,
                    "assetNumber":  this.domain.gtSelectRow().toolNum,
                    "toolCriteria": [],
                    "businessUnit": this.domain.gtSelectRow().businessUnit,
                };
                insert.toolCriteria.push(blankCriteria);
                this.gtProcessService.saveUpdateGtProcess( insert ).subscribe( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        // let toolCriteria = this.removeDuplicateCriteria(data.toolCriteria);
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData.set(this.domain.toolCriteria ? this.domain.toolCriteria : []);
                        this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
                    }
                } );
            } else if ( this.insertCriteriaObj().editBlank ) {
                hideModal("#gtInsertCriteria" );
                this.gtToolCriteriaGridData.update(data => {
                    data[this.selectedRowIndex()].critDesc = this.insertCriteriaObj().blankDescription;
                    data[this.selectedRowIndex()].isEdited = true;
                    return data;
                });
                this.InstructionEditUpdate( this.gtToolCriteriaGridData()[this.selectedRowIndex()] );
                let insert = {
                    "isInit":       false,
                    "assetNumber":  this.domain.gtSelectRow().toolNum,
                    "toolCriteria": this.gtToolCriteriaGridData(),
                    "businessUnit": this.domain.gtSelectRow().businessUnit,
                };
                this.angularDataService.saveUpdateGtProcess( insert ).pipe(map(response => response.body)).subscribe( data =>{
                    if ( data.message ) {
                        this.domain.ipInspectMessage = data.message;
                        this.messageDialogBoxService.show(this.getVariMessage(this.domain.ipInspectMessage), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        // let toolCriteria = this.removeDuplicateCriteria(data.toolCriteria);
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData.set(this.domain.toolCriteria ? this.domain.toolCriteria : []);
                        this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
                    }
                } );
            } else if ( this.insertCriteriaObj().editInstructions ) {
                hideModal("#gtInsertCriteria");
                this.gtToolCriteriaGridData.update(data => {
                    data[this.selectedRowIndex()].instAttachmentGrp = this.insertCriteriaObj().attachmentGroup;
                    if (this.insertCriteriaObj().isInstTextRevised) {
                        data[this.selectedRowIndex()].instructionText = this.instructionsEditMemo();
                        data[this.selectedRowIndex()].isInstTextRevised = true;
                    }
                    data[this.selectedRowIndex()].isEdited = true;
                    return data;
                });
                this.InstructionEditUpdate( this.gtToolCriteriaGridData()[this.selectedRowIndex()] );
                let insert = {
                    "isInit":       false,
                    "assetNumber":  this.domain.gtSelectRow().toolNum,
                    "toolCriteria": this.gtToolCriteriaGridData(),
                    "businessUnit": this.domain.gtSelectRow().businessUnit,
                };
                this.gtProcessService.saveUpdateGtProcess( insert ).subscribe( data =>{
                    if ( data.message ) {
                        this.domain.ipInspectMessage = data.message;
                        this.messageDialogBoxService.show(this.getVariMessage(this.domain.ipInspectMessage), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList();
                        // let toolCriteria = this.removeDuplicateCriteria(data.toolCriteria);
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData.set(this.domain.toolCriteria ? this.domain.toolCriteria : []);
                        this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
                    }
                } );
            }
        });
    }

    insertCriteriaCancel () {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.instructionEditAttachmentBar ]);
    }

    changedInstText() {
        this.updateBlankCriteria.set(true);
        this.insertCriteriaObj.update(obj => {
            obj.isInstTextRevised = true;
            return obj;
        });
    }

    saveInstructionEditAttachSettings(attachmentGrp) {
        this.updateBlankCriteria.set(true);
        this.insertCriteriaObj.update(obj => {
            obj.attachmentGroup = attachmentGrp;
            return obj;
        });
    }

    InstructionEditUpdate(rowData) {
        var critList = this.gtToolCriteriaGridData().filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSn === rowData.critSn ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.instAttachmentGrp = rowData.instAttachmentGrp;
            e.instructionText = rowData.instructionText;
            e.critDesc = rowData.critDesc;
        } );
    }

    insertBlankCrit() {
        hideModal("#gtInsertCriteria");
        //save blank criteria
        let blankCriteria = {
            "critCode":         this.selectedCriteria().critCode,
            "isNewCriteriaRow": true,
            "gtsn":             this.domain.gtSelectRow().gtsn,
            "businessUnit":     this.userData.businessUnit,
            "critType":         "X",
            "measurementType":  this.selectedCriteria().measurementType,
        };
        let insert = {
            "isInit":       false,
            "assetNumber":  this.domain.gtSelectRow().toolNum,
            "toolCriteria": [],
            "businessUnit": this.domain.gtSelectRow().businessUnit,
        };
        insert.toolCriteria.push(blankCriteria);
        this.gtProcessService.saveUpdateGtProcess( insert ).subscribe( data =>{
            if ( data.message ) {
                this.domain.ipInspectMessage = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(this.domain.ipInspectMessage), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.setToolCriteria(data.toolCriteria);
                //this.domain.toolCriteria = data.toolCriteria;
                this.gtToolCriteriaGridData.set(this.domain.toolCriteria ? this.domain.toolCriteria : []);
                this.selectedCriteria.set(this.gtToolCriteriaGridData()[this.selectedRowIndex()]);
            }
        } );
    }

    zoomIn () {
        this.zoom.update(z => z + 1);
        $( '#gtImageDiv img' ).css( 'transform', 'scale(' + this.zoom() + ')' );
    }

    zoomOut () {
        if ( this.zoom() > 0 ) {
            this.zoom.update(z => z - 1);
            $( '#gtImageDiv img' ).css( 'transform', 'scale(' + this.zoom() + ')' );
        }
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                $log.info( "cleanup event: ", transitionInfo );
                this.domain.wasRecordLockbyOther = this.domain.lockedByOther();
                if ( transitionInfo) {
                    let goingTo = transitionInfo.goingToState;
                    $log.info( "goingtostate=", goingTo );
                    if (this.domain.recordEdited()) {
                        doLogout = false;
                        this.messageDialogBoxService.show("WARN_ON_NAVIGATION", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.domain.recordEdited.set(false);
                                this.navigate([goingTo], {});
                                if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                                    super.unlockRecord(this.domain.gtSelectRow().gtsn);
                                }
                                //this.domain.lockedByOther = false;
                                this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow().gtsn + this.userData.businessUnit, this);
                                if (!transitionInfo.goingToState.includes("/app/gtprocess")) {
                                    this.clearStatusList();
                                }
                            }
                        });
                        break;
                    } else {
                        if (!transitionInfo.goingToState.includes("/app/gtprocess")) {
                            this.clearStatusList();
                        }
                    }
                }
                super.cleanup();
                if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow().gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow().gtsn + this.userData.businessUnit, this);
                }
                //this.domain.lockedByOther = false
                break;
            }
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if (this.domain.gtSelectRow() && this.domain.gtSelectRow().gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow().gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow().gtsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }


    openAssetNumberFindFormModal() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        let dataList = rows.selectedRows;
        if (dataList && dataList[0].toolNum) {
            let existingTools = this.criteriaToolUsageData ? this.criteriaToolUsageData.map(row => row.toolNum) : [];
            if (existingTools.includes(dataList[0].toolNum)) {
                this.warningMessage = this.lang().DUPLICATE_TOOL_NUMBER_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", dataList[0].toolNum);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return;
            }
            //this.gridKey.toolNum = dataList[0].toolNum;
            this.toolNumEntry.toolNum = dataList[0].toolNum;
        }
    }

    setEditorConfigForIns() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.instructionHtmlEditorComponent, editorConfig);
    }


    setEditorConfigForRes() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.changedMemotext();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.resultHtmlEditorComponent, editorConfig);
    }

    // getEditorConfigForIns() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 200;
    //     // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
    //     editorConfig.onContentReady = (e) => {
    //         $log.info('onContentReady');
    //     };
    //     editorConfig.readOnly = 'true';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.selectedCriteria.instructionText',
    //         "readOnly": 'true',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    // getEditorConfigForRes() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
    //     editorConfig.onContentReady = (e) => {
    //         $log.info('onContentReady');
    //         let instance = e.component;
    //         let quillInstane = instance.getQuillInstance();
    //         quillInstane.on('text-change', function(delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 self.changedMemotext();
    //             }
    //         });
    //     };
    //     editorConfig.readOnly = '!vm.hasCurrentSkillValidationPassed()';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.selectedCriteria.resultText',
    //         "readOnly": '!vm.hasCurrentSkillValidationPassed()',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    openSkillLevelOverride() {
        if (this.selectedCriteria()) {
            this.findFormLoaded.skillLevelOverrideModal = true;
            this.skillLevelOverrideModal.loadComponent().then( (element) => {
                element.setup('GT_CAL_RESULT','GT', this.selectedCriteria().gtCalResultPk );
            });
        }
    }

    removeDuplicateCriteria(toolCriteriaFromDb) {
        //remove duplicate blank criteria
        //As two blank criteria can only be differentiated by criteria desc and GT_NUM_RESULT table
        //in database does not have CRIT_DESC, therefore joining GT_CAL_RESULT with GT_NUM_RESULT can return duplicate records
        let toolCriteria = [];
        if (toolCriteriaFromDb && toolCriteriaFromDb.length  > 0) {
            toolCriteriaFromDb.forEach(crit => {
                let alreadyEnteredCrit = toolCriteria.find(row => row.gtsn == crit.gtsn && row.critCode == crit.critCode
                    && row.businessUnit == crit.businessUnit && row.rstatus == crit.rstatus
                    && row.critType == crit.critType && row.critDesc == crit.critDesc && row.critSn == crit.critSn);
                if (this.isNullOrEmpty(alreadyEnteredCrit)) {
                    toolCriteria.push(crit);
                }
            });
        }
        return toolCriteria;
    }

    isEligibleForSkillLevelValidation() {
        return this.domain.gtSelectRow().inspStatus != 'C' || this.domain.gtData().gtPwadmin?.editClosedCal == "T" || this.domain.gtData().gtPwadmin?.insertCriteria == "T";
    }

    loadActionCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.gtProcessToolCriteriaService.listActionCodes(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.actionList.set(data.actionCodeList);
                this.actionList.update(list => [...list, {}]);
                this.actionList.update(list => list.sort());
            }
        });
    }

    loadFindings() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.gtProcessToolCriteriaService.listFindingCodes(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.findingList.set(data.findingCodeList);
                this.findingList.update(list => [...list, {}]);
                this.findingList.update(list => list.sort());
            }
        });
    }

    openAssetUsageEntryModal() {
        this.critAssetUsageEntry.loadComponent().then((element)=>{
            element.openAssetUsageEntry("GT");
        });
    }

    showAuditTrail(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail('GT_CAL_RESULT', this.selectedCriteria().gtCalResultPk, this.selectedCriteria().businessUnit);
            });
    }

    getIndexOfCriteriaInGrid(criteiraRow) {
        return this.gtToolCriteriaGridData().findIndex(item => criteiraRow.gtNumResultPk + '#' + criteiraRow.gtCalResultPk == item.gtNumResultPk + '#' + item.gtCalResultPk);
    }

    updateDmWhereUsedList(): void {
        const instructionSettings = this.instructionEditAttachmentBar.settings();
        const resultSettings = this.resultRemarksAttachmentBar.settings();
        this.instructionAttachSettingsSignal.set({
            ...instructionSettings,
            prevAttachGrp: instructionSettings.attachmentGrp,
            attachmentGrp: this.insertCriteriaObj().attachmentGroup,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.gtSelectRow().toolNum,
                null, "Inserted Criteria Instructions", this.domain.gtSelectRow().gtsn)
        });

        this.resultAttachSettings = {
            ...resultSettings,
            prevAttachGrp: resultSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        };
        for (let savedRow of this.gtToolCriteriaGridData()) {
            let prevRow = this.domain.toolCriteriaOrg?.find(row => row.gtCalResultPk == savedRow.gtCalResultPk);
            if (!prevRow || savedRow.resultAttachmentGrp != prevRow.resultAttachmentGrp) {
                this.resultAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.resultAttachmentGrp : 0,
                    attachmentGrp: savedRow.resultAttachmentGrp,
                    moduleType:    this.resultAttachSettings.moduleType,
                    businessUnit:  this.resultAttachSettings.businessUnit,
                    attachBarName: "Result",
                    critTaskSerial:savedRow.critCode,
                    partAssetNum:  this.domain.gtSelectRow().toolNum,
                    seqSuppNum:    this.domain.gtSelectRow().gtsn,
                });
            }
        }

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.resultAttachSettings, this.instructionAttachSettingsSignal()],
            this.resultRemarksAttachmentBar.attachmentService,
            this.resultRemarksAttachmentBar.lang()
        );
    }

    async handleSelection(data: gtToolCriteriaDTO[]) {
            if (this.handlingSelection()) {
                return;
            }
            let selectedRowsData = data;

            if (selectedRowsData.length > 0 && this.selectedCriteria() && (selectedRowsData[0].critCode != this.selectedCriteria().critCode || this.selectedCriteria().critType != selectedRowsData[0].critType)) {
                if (this.selectedCriteria().measure != null && this.selectedCriteria().target == null && this.selectedCriteria().toleranceType === "R") {
                    this.showWarningIfTargetNull();
                    return;
                }
                if (this.domain.recordEdited()) {
                    this.futureRowIndex = this.getIndexOfCriteriaInGrid(selectedRowsData[0]);
                    if (this.checkPassFail() && this.checkResultText()) {
                        this.handlingSelection.set(true);
                        this.saveCritRows().then((isSaved) => {
                            setTimeout(() => {
                                this.handlingSelection.set(false);
                                if (isSaved) {
                                    this.selectedCriteria.set(lodash.cloneDeep(this.gtToolCriteriaGridData()[this.futureRowIndex]));
                                    this.selectedRowIndex.set(lodash.cloneDeep(this.futureRowIndex));
                                    this.futureRowIndex = null;
                                    // this.loadInspectionData();
                                    this.changeSelectedRecord();
                                    if (this.selectedCriteria() && this.isEligibleForSkillLevelValidation()) {
                                        let params: SkillValidationParams = {
                                            "value": this.selectedCriteria().critCode,
                                            "valueSn": this.selectedCriteria().gtCalResultPk,
                                            "valueType": "gtCriteria",
                                            "modLinkFrom": "GT_CAL_RESULT",
                                            "module": "GT"
                                        };
                                        this.validationData = this.selectedCriteria();
                                        this.checkSkillValidation(params);
                                    }

                                } else {
                                    this.changeSelectedRecord();
                                }

                            }, 100)
                        });

                    } else {
                        this.changeSelectedRecord();
                    }

                } else {
                    this.selectedCriteria.set(selectedRowsData[0]);
                    this.selectedRowIndex.set(this.getIndexOfCriteriaInGrid(this.selectedCriteria()));
                    this.loadInspectionData();
                    if (this.selectedCriteria() && this.isEligibleForSkillLevelValidation()) {
                        let params: SkillValidationParams = {
                            "value": this.selectedCriteria().critCode,
                            "valueSn": this.selectedCriteria().gtCalResultPk,
                            "valueType": "gtCriteria",
                            "modLinkFrom": "GT_CAL_RESULT",
                            "module": "GT"
                        };
                        this.validationData = this.selectedCriteria();
                        this.checkSkillValidation(params);
                    }
                }
            } else {
                if (this.futureRowIndex == null) {
                    if (selectedRowsData.length > 0) {
                        this.selectedCriteria.set(selectedRowsData[0]);
                    }
                    this.selectedRowIndex.set(this.getIndexOfCriteriaInGrid(this.selectedCriteria()));
                    this.loadInspectionData();
                }
            }
        }

    updateSelectedCriteriaResultText(value: string) {
        this.selectedCriteria.update(c => ({ ...c, resultText: value }));
        this.gtToolCriteriaGridData.update(data => {
            if (data[this.selectedRowIndex()]) {
                data[this.selectedRowIndex()].resultText = value;
            }
            return data;
        });
    }

    updateInsertCriteriaCommonCriteria(value: string) {
        this.insertCriteriaObj.update(o => ({ ...o, commonCriteria: value }));
    }

    updateInsertCriteriaBlankCriteria(value: string) {
        this.insertCriteriaObj.update(o => ({ ...o, blankCriteria: value }));
    }

    updateInsertCriteriaBlankDescription(value: string) {
        this.insertCriteriaObj.update(o => ({ ...o, blankDescription: value }));
    }
}
