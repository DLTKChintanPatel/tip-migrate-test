import * as lodash from 'lodash';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, effect, signal, viewChild, viewChildren } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxNumberBoxModule } from 'devextreme-angular';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { AuditProcessCommonController } from "../auditProcessCommon.controller";
import { AuditResultService } from "./auditResult.service";
import { AuditProcessService } from "../auditProcess.service";
import { AmRecordAndDescriptionDTOModified, AuditProcessDomain } from "../auditProcess.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AmTypeDomain } from '../../auditAdministration/amType/amType.domain';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { AmType } from 'src/sm_client/app/common/dataservice/domain/amType.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { dateToFrmtDate, frmtDateDetailedToDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { AmCustomData } from 'src/sm_client/app/common/dataservice/domain/amCustomData.model';
import { AmCommCrit } from 'src/sm_client/app/common/dataservice/domain/amCommCrit.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { StandardTextFindFormComponent, StandardTextFindFormOkClickEvent } from 'src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.component';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { isNullOrEmptyString, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { AuditIdentificationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/auditIdentificationResponseDTO.model';
import { ReassignFindFormReassignEvent, ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SavedCriteriaListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/savedCriteriaListResponseDTO.model';
import { Correct } from 'src/sm_client/app/common/dataservice/domain/correct.model';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { UpdateCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateCriteriaRequestDTO.model';
import { AmResult } from 'src/sm_client/app/common/dataservice/domain/amResult.model';
import { CreateOrUpdateAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/createOrUpdateAuditRequestDTO.model';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { CriteriaDetailsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaDetailsResponseDTO.model';
import { AmAuditToCommCodeTabDTO } from 'src/sm_client/app/common/dataservice/dto/amAuditToCommCodeTabDTO.model';
import { AmAuditToPartNumTabDTO } from 'src/sm_client/app/common/dataservice/dto/amAuditToPartNumTabDTO.model';
import { AmAuditToProcTabDTO } from 'src/sm_client/app/common/dataservice/dto/amAuditToProcTabDTO.model';
import { AmAuditToPgrpTabDTO } from 'src/sm_client/app/common/dataservice/dto/amAuditToPgrpTabDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { AmApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amApprovalRequestDTO.model';
import { AuditResultAddRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditResultAddRequestDTO.model';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { SavedCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/savedCriteriaListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AuditIdentificationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditIdentificationRequestDTO.model';
import { AmCustomDataGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amCustomDataGetRequestDTO.model';
import { CreateLinkedCAFromAMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/createLinkedCAFromAMRequestDTO.model';
import { SupplierDefaultContactRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model';
import { FindFormCommonCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormCommonCriteriaRequestDTO.model';
import { UpdateBlankResultRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateBlankResultRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, TIP_POPUP_IDS } from 'src/sm_client/app/components/common/enums-angular';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { CombineAttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/combineAttachmentRequestDTO.model';
import { AllCombineAttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/allCombineAttachmentRequestDTO.model';
import { CaTypesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypesRequestDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipQaUiLabelComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.component';
import { TipQaUiSignalComponent } from '../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';

interface AmCommCritModified extends AmCommCrit {
    critGroupOrder?: number
}

type InsertCriteriaObjType = {
    editBlank?: boolean,
    editInstructions?: boolean,
    blankInstructions?: string,
    commonCriteria?: string,
    crit?: AmCommCritModified,
    blankCriteria?: string,
    blankDescription?: string,
    insertCommon?: boolean,
    insertBlank?: boolean
}

interface CriteriaDetailsResponseDTOModified extends CriteriaDetailsResponseDTO {
    instructionText?: string,
    resultText?: string
}

type CriteriaMemoType = {
    criteriaCode?: string,
    instructionText?: string,
    resultText?: string,
    instMtsn?: number,
    resultMtsn?: number
}

@Component({
    selector: 'audit-result',
    templateUrl: './auditResult.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipDateFieldModule,
        GridComponent,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxNumberBoxModule,
        TipZoomMemoFormComponent,
        TipUiSortableComponent,
        StandardTextFindFormComponent,
        CommonCriteriaFindFormComponent,
        ReassigneeFindFormComponent,
        DataSegmentFindFormComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        TipQaUiLabelComponent
    ]})
export class AuditResultComponent extends AuditProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    auditCriteriaGridData = signal<CriteriaDetailsResponseDTOModified[]>([]);
    auditToCaListGridData = signal<Correct[]>([]);
    criteriaSectionElements = signal<TipQaUiElement[]>([]);
    resultSectionElements = signal<TipQaUiElement[]>([]);
    caTypeListGridData = signal<CaType[]>([]);
    generatingCaSelectListGridData = signal<CriteriaDetailsResponseDTOModified[]>([]);
    gridContainer: string;
    generatingCaSelectListGridContainer: string;
    caTypeListGridContainer: string;
    auditResultGenericName: string;
    gridConfig: TipGridConfig<CriteriaDetailsResponseDTOModified>;
    fromState: string;
    params: any;
    hasRequiredSkill: boolean;
    stateParams: any;
    stateName: string;
    unsavedDataIsOk: boolean;
    dataChanged: boolean;
    uiDataSource = signal<any>({});
    isAuditApprReq: string;
    gridCanEdit: boolean;
    isRecordViewOnly: boolean;
    instructionText: string;
    placeholderText: string;
    internalUser: boolean;
    resultAttachSettings: TipAttachmentSettings;
    instructionAttachSettings: TipAttachmentSettings;
    auditorsRemarksAttachSettings: TipAttachmentSettings;
    selRowKey: CriteriaDetailsResponseDTOModified;
    selRowData: CriteriaDetailsResponseDTOModified;
    auditCriteriaGridHelper: GridHelper;
    auditToCaListGridHelper: GridHelper;
    caTypeListGridHelper: GridHelper;
    isFirstLoad: boolean;
    auditCriteriaAndDetails: SavedCriteriaListResponseDTO;
    sortableObptions: TipUiSortableOptions;
    sortableObptions2: TipUiSortableOptions;
    sortableObptions3: TipUiSortableOptions;
    gridConfigForAuditToCaList: TipGridConfig<Correct>;
    auditToCaListGridContainer: string;
    auditToCaListGeneraicName: string;
    selectedRows: CriteriaDetailsResponseDTOModified;
    totalPossibleScoreElement: TipQaUiElement = {};
    totalScoreElement: TipQaUiElement = {};
    totalPossibleWeightedScoreElement: TipQaUiElement = {};
    totalWeightedScoreElement: TipQaUiElement = {};
    percentQuantityPassedElement: TipQaUiElement = {};
    percentOfWeightedScoreElement: TipQaUiElement = {};
    totalPassedElement: TipQaUiElement = {};
    totalFailedElement: TipQaUiElement = {};
    auditApprovedLabelElement: TipQaUiElement = {};
    whoApprovedLabelElement: TipQaUiElement = {};
    dateApprovedLabelElement: TipQaUiElement = {};
    resultText: string;
    rowDataToSave: UpdateCriteriaRequestDTO;
    updatedRow: CriteriaDetailsResponseDTOModified;
    auditorsRemarksText: string;
    caTypeListGridGenericName: string;
    caTypeListGridConfig: TipGridConfig<CaType>;
    customDataDivArrayforCA: number[];
    customElementsDataforCA: AmCustomData[];
    attachmentGrp: number;
    gridInstance: any;
    insertCriteriaObj: InsertCriteriaObjType = {};
    reassignmentSiteCode: string;
    reassignmentSupplier: string;
    generatingCaSelectListGridConfig: TipGridConfig<CriteriaDetailsResponseDTOModified>;
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {};
    clickNo: Function;
    clickYes: Function;
    pfCodeToStatus: Map<string, string>;
    standartTextAppliesTo: string;

    adminUiDrawer = viewChild(TipAdminUiDrawerComponent);
    zoomMemoFormRef = viewChild(TipZoomMemoFormComponent);
    auditCriteriaGridComponent = viewChild<GridComponent>('auditCriteriaGrid');
    auditToCaListGridComponent = viewChild<GridComponent>('auditToCaListGrid');
    generatingCaSelectListGridComponent = viewChild<GridComponent>('generatingCaSelectListGrid');
    caTypeListGridComponent = viewChild<GridComponent>('caTypeListGrid');

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    dataSegmentFindFormRef = viewChild(DataSegmentFindFormComponent);

    standardTextFindForm = new LazyLoadedChildHelper<StandardTextFindFormComponent>();
    standardTextFindFormRef = viewChild(StandardTextFindFormComponent);

    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    commonCriteriaFindFormRef = viewChild(CommonCriteriaFindFormComponent);

    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    reassigneeFindFormRef = viewChild(ReassigneeFindFormComponent);

    elementComponentList = viewChildren(TipQaUiSignalComponent);

    constructor(private auditResultService: AuditResultService, public auditProcessService: AuditProcessService, public domain: AuditProcessDomain, public amTypeDomain: AmTypeDomain, public tipSharedSevice: TipSharedService, public notificationService: NotificationService, protected router: Router) {
        super('auditResult', auditProcessService, domain, tipSharedSevice, notificationService, router);
        
        this.name = 'auditResult';
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_RESULT_GRID_CONTAINER;
        this.auditResultGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_RESULT_GRID_GENERIC_NAME;
        this.generatingCaSelectListGridContainer = 'generatingCaSelectListGridContainer';
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caTypeListGridGenericName = 'caTypeListGridGenericName';
        this.gridInstance = null;
        this.gridConfig = null;

        effect(() => { const c = this.zoomMemoFormRef(); if (c) this.zoomMemoForm.set(c); });
        effect(() => { const c = this.dataSegmentFindFormRef(); if (c) this.dataSegmentFindForm.componentSetter(c); });
        effect(() => { const c = this.standardTextFindFormRef(); if (c) this.standardTextFindForm.componentSetter(c); });
        effect(() => { const c = this.commonCriteriaFindFormRef(); if (c) this.commonCriteriaFindForm.componentSetter(c); });
        effect(() => { const c = this.reassigneeFindFormRef(); if (c) this.reassigneeFindForm.componentSetter(c); });

        // Effect to propagate uiDataSource changes to element data sources (OnPush CD)
        effect(() => {
            const data = this.uiDataSource();
            this.criteriaSectionElements.update(els =>
                els.map(el => el.isCustomElement ? el : {...el, dataSource: data})
            );
            this.resultSectionElements.update(els =>
                els.map(el => el.isCustomElement ? el : {...el, dataSource: data})
            );
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        // TODO: Fix hlog usage - $log.info("auditResult fromState:", this.fromState);
        this.auditCriteriaGridData.set([]);
        this.auditToCaListGridData.set([]);
        this.params = this.domain.getAuditIdentificationParams() ?? {};
        if (!this.domain.isAuditReadOnly()) {
            this.domain.isAuditReadOnly.set((this.params && this.params.isAuditViewOnly) ? true : false);
        } else if (this.params) {
            this.params.isAuditViewOnly = true;
        }
        this.hasRequiredSkill = true;
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();;
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.domain.defaultContacts = [];
        this.unsavedDataIsOk = false;
        this.dataChanged = false;
        this.uiDataSource.set({});
        this.isFromAmUIConfig = false;
        this.isAuditApprReq = "F";
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('amtypeuiconfig')) {
            this.isFromAmUIConfig = true;
            this.domain.isFromUIConfiguration.set(true);
            this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
            this.uiDataSource.set(this.amTypeDomain.currentSelectedRecord);
            this.isAuditApprReq = this.domain.getAmType().reqApprovalBeforeComplete;
            this.loadUILayoutResult(this.domain.getAmType().auditTypeCode, this.domain.getAmType().typeRev);
        }
        this.loadDataBasedOnPreviousState();
        if (this.fromState && !this.fromState.startsWith("/audit")) {
            this.setHeaderInfo(this.domain.getSelectedListRow());
        }
        this.gridCanEdit = this.params?.isAuditViewOnly ? false : true;
        this.isRecordViewOnly = this.params?.isAuditViewOnly ? true : false;
        this.instructionText = "Describe Instruction";
        this.placeholderText = "Placeholder Text";
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.selRowKey = {};
        this.selRowData = {};

        this.subscribeToEventQueueService(this.domain, 'AM_RECORD_SAVE', () => {
            this.saveAudit();
        });

        this.subscribeToEventQueueService(this.domain, 'AM_COMPLETE', () => {
            this.complete();
        });

        this.subscribeToEventQueueService(this.domain, 'AM_RECORD_CHANGED', () => {
            this.params = this.domain.getAuditIdentificationParams() ?? {};
            delete this.selRowKey;
            delete this.selRowData;
            this.loadCriteria(this.params);
        });

        this.subscribeToEventQueueService(this.domain, 'AM_RELOAD', () => {
            this.loadCriteria(this.params);
        });

        this.subscribeToEventQueueService(this.domain, 'AM_REASSIGN', () => {
            this.reassignAmPrompt();
        });

        this.subscribeToEventQueueService(this.domain, 'AM_GENERATE_CA', () => {
            this.generateCA();
        });

        this.subscribeToEventQueueService(this.domain, 'AM_OFFLINE_AUDIT', () => {
            this.offlineAudit();
        });

        this.subscribeToEventQueueService(this.amTypeDomain, 'SAVE_CONFIGURATION', () => {
            this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.amTypeDomain, 'AM_TYPE_RECORD_CHANGED_CHILD', () =>{
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
        });

        this.subscribeToEventQueueService(this.amTypeDomain, 'UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.amTypeDomain, 'AM_SHOW_HISTORY_CHANGED', () =>{
            this.reflectChangesInAmTypeRecord();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.auditCriteriaGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.auditResultGenericName, this.auditCriteriaGridComponent().getGridInstance());
        this.auditToCaListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.auditToCaListGridContainer, this.auditToCaListGeneraicName, this.auditToCaListGridComponent().getGridInstance());
        this.caTypeListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.caTypeListGridContainer, this.caTypeListGridGenericName, this.caTypeListGridComponent().getGridInstance());
        this.getAttachmentSettingsOfResultTab();
        
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.activate();
            });
        } else {
            this.activate();
        }
        this.initUISortingOptions();

        //If auditTypeCode is present in parameter that means, User is in UI config mode so we do not need to load data
        if (this.params) {
            if (!this.params.auditTypeCode) {
                this.offlineStatus(this.params);
                this.loadCriteria(this.params);
            } else {
                let amTypeRev = this.params.auditTypeRev ?? this.params.typeRev;
                this.loadUILayoutResult(this.params.auditTypeCode, amTypeRev);
            }
        }
        if (this.isFromAmUIConfig) {
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer()?.handleAdminUIPaneOpenClose("parentId", false);
        }

    }

    getAttachmentSettingsOfResultTab() {
        this.resultAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "additionalDmWhereUsedData": {}};
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.auditorsRemarksAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "AM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "additionalDmWhereUsedData": {}};
    }

    reflectChangesInAmTypeRecord() {
        this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
        this.uiDataSource.set(this.amTypeDomain.currentSelectedRecord);
        this.initUISortingOptions();
        this.loadUILayoutResult(this.domain.getAmType().auditTypeCode, this.domain.getAmType().typeRev);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "amTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    setAttachmentBars() {
        // TODO: Fix hlog usage - $log.info('setAttachmentBars');
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.auditorsRemarksAttachSettings);
    }

    loadDataBasedOnPreviousState() {
        if (this.tipSharedService.stateInfoService.getPreviousState() == "/app/auditprocess/auditresult") {
            console.log("AmIdentification params from CA Info:", this.stateParams);
            this.domain.setAuditIdentificationParams(this.stateParams.amIdentificationPrams);
        }
    }

    activate() {
        super.activate();
        this.isFirstLoad = true;
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableObptions = {
            "stop":        () => {
                let logEntry = this.adminDrawerView().map((i) => {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
                this.updateAmType(this);
            }
        };
        this.sortableObptions2 = {
            "stop":        () => {
                let logEntry2 = this.criteriaSectionElements().map((i) => {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry2);
                this.updateAmType(this);
            }
        };
        this.sortableObptions3 = {
            "stop":        () => {
                let logEntry3 = this.resultSectionElements().map((i) => {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry3);
                this.updateAmType(this);
            }
        };

        if (!this.userData.isWebAdmin || !this.domain.isFromUIConfiguration() || (this.amTypeDomain && this.amTypeDomain.isScreenReadOnly)) {
            this.sortableObptions = {
                "disabled": true
            };
            this.sortableObptions2 = {
                "disabled": true
            };
            this.sortableObptions3 = {
                "disabled": true
            };
        }
    }

    setGridConfigForCriteriaGrid() {
        let self1 = this;
        this.gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer, true); //Load default config from Grid Component
        this.gridConfig.columns = this.auditResultService.getAuditResultGridColumns(this.lang(), this, this.auditCriteriaAndDetails);
        this.gridConfig.columnAutoWidth = true;
        this.gridConfig.wordWrapEnabled = true;
        this.gridConfig.export = {
            "enabled": true
        };
        this.gridConfig.scrolling = {
            "mode": 'standard'
        };
        this.gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit && this.params?.auditApproved == 'F'
        };
        let superOnContentReady = this.gridConfig.onContentReady;
        this.gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            this.gridInstance = e.component;
            if ((!this.selRowKey || (this.selRowKey && !this.selRowData.amResult))  && this.auditCriteriaGridData() && this.auditCriteriaGridData().length > 0) {
                this.gridInstance.selectRowsByIndexes(0);
            } else {
                let selectedRowKeys = e.component.getSelectedRowKeys();
                if (selectedRowKeys.length < 1) {
                    let index = e.component.getRowIndexByKey(this.selRowKey);
                    e.component.selectRowsByIndexes([index]);
                }
            }
        };
        this.gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            let cont = true;
            let dataGrid = e.component;
            if (!this.objectIsEmpty(this.selRowData) && this.selRowData.amResult) {
                if (e.selectedRowsData.length > 0 && e.selectedRowsData[0] && e.selectedRowsData[0].amResult.amResultPk != this.selRowData.amResult.amResultPk) {
                    let dataGrid = this.auditCriteriaGridComponent().getGridInstance();
                    let deferred = dataGrid.saveEditData();
                    deferred.then(() => {
                        self1.saveCriteriaRow(self1.selRowData.amResult, self1.selRowData.amResult, self1.selRowKey).then(() => {
                            self1.changeRow(e.selectedRowKeys[0]);
                        });
                    });
                }
            } else {
                if (cont) {
                    this.changeRow(e.selectedRowKeys[0]);
                }
            }
        };
        this.gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType == 'data') {
                e.component.selectRows(e.key, true);
            }
        };

        this.gridConfig.onCellClick = (e) =>{
            // TODO: Fix hlog usage - $log.info('onCellClick ', e);
            if ( e.data && e.rowType == 'data') {
                this.selectedRows = e.key;
                e.component.selectRows(e.key, false);
            }
            if (e.column.allowEditing) {
                e.component.editCell(e.rowIndex, e.columnIndex);
            }
        };

        this.gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            //Need to check this.selectedRows == e.data because onEditingStart start called every row if boolean column exist in grid
            if (this.gridInstance && (!isNullOrUndefined(this.selectedRows) && this.selectedRows.amResult.amResultPk == e.data.amResult.amResultPk)) {
                let rowData = e.data;
                this.hasRequiredSkill = true;
                if (rowData.amResult.skillLevel) {
                    var hasSkill = this.auditCriteriaAndDetails.employeeSkills.some(skill => {
                        return skill === rowData.amResult.skillLevel;
                    });
                    if (!hasSkill) {
                        if ( !self1.isFirstLoad ) {
                            let tmsg = self1.lang().NO_REQUIRED_SKILL;
                            self1.warningMessage = tmsg.replace("%1%", rowData.amResult.skillLevel);
                            showModal('#warningMessAm');
                        }
                        self1.hasRequiredSkill = false;
                        e.cancel = true;
                    }
                }
                self1.isFirstLoad = false;
            } else {
                //If we don't cancel this editing and if we click on any boolean cell, then onCellClick won't called.
                //Hence selected row data would be different then actual selected data in grid
                if (e.column && e.column.dataField == 'amResult.caRequired') {
                    e.cancel = true;
                }
            }
        };
        this.gridConfig.onRowUpdated = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            //this.saveCriteriaRow(e.data.amResult, e.key.amResult, e.key);
            self1.isFirstLoad = false;
        };
        this.gridConfig.onRowPrepared = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowPrepared', e);
            if (this.lookUpUIElementById) {
                this.lookUpUIElementById.get("resultText").isReadOnly = this.domain.isAuditReadOnly();
                this.resultAttachSettings.isViewOnly = this.domain.isAuditReadOnly();
            }
        };

        this.gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = function (args) {
                    self1.recChanged();
                    if ( e.dataField == "amResult.pfCode" ) {
                        // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                        e.row.data.amResult.pfCode = args.value;
                    }
                    if ( e.dataField == "amResult.caRequired" ) {
                        // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                        e.row.data.amResult.caRequired = args.value;
                    }
                    if ( e.dataField == "amResult.operationStatus" ) {
                        // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                        e.row.data.amResult.operationStatus = args.value;
                    }
                    if ( e.dataField == "amResult.operationStatus" ) {
                        // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                        e.row.data.amResult.operationStatus = args.value;
                    }
                    e.component.selectRows(e.row.data, false);
                };
            }
        };
        this.gridConfig.paging = { "pageSize": 8 };
        this.gridConfig.stateStoring = this.auditCriteriaGridHelper.initGridStateStoring();
        this.gridConfig.toolbar = this.auditCriteriaGridHelper.getToolBarConfig(this.gridConfig.columns);
    }

    setAuditToCaListGrid() {
        this.auditToCaListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_TO_CA_LIST_GRID_CONTAINER;
        this.auditToCaListGeneraicName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_TO_CA_LIST_GRID_GENERIC_NAME;
        this.gridConfigForAuditToCaList = GridComponent.getGridDefaultConfig(this.auditToCaListGridContainer);
        this.gridConfigForAuditToCaList.columns = this.auditResultService.getAuditToCaListGridColumns(this.lang());
        this.gridConfigForAuditToCaList.stateStoring = this.auditToCaListGridHelper.initGridStateStoring();
        this.gridConfigForAuditToCaList.toolbar = this.auditToCaListGridHelper.getToolBarConfig(this.gridConfigForAuditToCaList.columns);        
        this.gridConfigForAuditToCaList.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rowData = e.data;
                if (gridDoubleClick(e)) {
                    let params = {
                        "casn":                   rowData.casn,
                        "amIdentificationParams": this.params
                    };
                    this.navigate(['/app/correctiveaction/caidentification'], params);
                }
            }
        };

        this.auditToCaListGridData.set(this.auditCriteriaAndDetails.caRecordsList);
    }

    goToCA(index: number) {
        const gridData = this.auditCriteriaGridData();
        const caListData = this.auditToCaListGridData();
        if (gridData[index] && gridData[index].amResult.caNumber && caListData.length > 0) {
            for (var i = 0; i < caListData.length;i++) {
                if (gridData[index].amResult.caNumber == caListData[i].canumber) {
                    let params = {
                        "casn":                   caListData[i].casn,
                        "amIdentificationParams": this.params
                    };
                    this.navigate(['/app/correctiveaction/caidentification'], params);
                }
            }
        }
    }

    changeRow(rowData: CriteriaDetailsResponseDTOModified) {
        this.selRowKey = rowData;
        this.selRowData = rowData;
        this.updateCriteriaSection(rowData);
    }

    defaultUiFields() {
        this.adminDrawerView.set([

        ]);

        this.criteriaSectionElements.set([
            {
                "id":                     "instructionText",
                "elementType":            "attachmentbarWithTextarea",
                "displayLabelID":         "INSTRUCTION",
                "isVisible":              true,
                "isReadOnly":             true,
                "dataSource":             this.uiDataSource(),
                "bindValue":              "instructionText",
                "attachmentSettings":     this.instructionAttachSettings,
                "zoomMemoEvent":          this.openZoomMemoForm.bind(this),
                "helpdoc_key":            "INSTRUCTIONS"
            }, {
                "id":                      "resultText",
                "elementType":             "attachmentbarWithTextareaAndButton",
                "displayLabelID":          "RESULT",
                "displayButtonID":         "STANDARD_TEXT",
                "ngClickEvent":            this.insertMemoText.bind(this),
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.uiDataSource(),
                "bindValue":               "resultText",
                "attachmentSettings":      this.resultAttachSettings,
                "attachmentSaveEvent":     this.saveResultAttachments.bind(this),
                "ngChangeEvent":           this.recChanged.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "helpdoc_key":             "RESULTS"
            }, {
                "id":             "revision",
                "elementType":    "input",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.uiDataSource,
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            }, {
                "id":             "revisionDate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.uiDataSource,
                "bindValue":      "revisionDate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            }
        ]);

        this.resultSectionElements.set([
            {
                "id":                      "auditorsRemarks",
                "elementType":             "attachmentbarWithTextareaAndButton",
                "displayLabelID":          "AUDITORS_REMARKS",
                "displayButtonID":         "STANDARD_TEXT",
                "ngClickEvent":            this.insertMemoText.bind(this),
                "isVisible":               true,
                "dataSource":              this.uiDataSource(),
                "bindValue":               "auditorsRemarks",
                "attachmentSettings":      this.auditorsRemarksAttachSettings,
                "attachmentSaveEvent":     this.saveAuditorRemarksAttachments.bind(this),
                "ngChangeEvent":           this.recChanged.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }, {
                "id":                "passFail",
                "elementType":       "dropdown",
                "displayLabelID":    "PASS_OR_FAIL",
                "isVisible":         true,
                "dataSource":        this.uiDataSource(),
                "bindValue":         "passFail",
                "dropdownselection": "fracasIdentifierList",
                "ngChangeEvent":     this.recChanged.bind(this),
                "helpdoc_key":       "PASS_OR_FAIL_CODE"
            }, {
                "id":                "dateAuditCompleted",
                "elementType":       "datetime",
                "displayLabelID":    "DATE_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        this.domain.amType.alwDateCompleteEdit == "T" ? false : true,
                "dataSource":        this.uiDataSource(),
                "bindValue":         "dateAuditCompleted",
                "ngChangeEvent":     this.recChanged.bind(this),
                "helpdoc_key":       "DATE_COMPLETED"
            }, {
                "id":                      "revisedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.uiDataSource(),
                "bindValue":               "revisedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownStandaloneRevisedBy.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            }, {
                "id":                      "completedByName",
                "elementType":             "input",
                "displayLabelID":          "COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.uiDataSource(),
                "bindValue":               "completedByName",
                "isDrilldown":             false,
                "drilldownClickEvent":     this.drilldownCompletedBy.bind(this),
                "helpdoc_key":             "COMPLETED_BY"
            },
            {
                "id":                "dateStarted",
                "elementType":       "datetime",
                "displayLabelID":    "DATE_STARTED",
                "isVisible":         true,
                "isReadOnly":        this.domain.amType.alwDateInspEdit == "T" ? false : true,
                "dataSource":        this.uiDataSource(),
                "bindValue":         "dateStarted",
                "ngChangeEvent":     this.recChanged.bind(this),
                "helpdoc_key":       "DATE_STARTED"
            },
            {
                "id":                      "auditPerformedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "PERFORMED_BY",
                "isVisible":               true,
                "dataSource":              this.uiDataSource(),
                "bindValue":               "auditPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownStandalonePerfromedBy.bind(this),
                "ngChangeEvent":           this.recChanged.bind(this),
                "helpdoc_key":             "PERFORMED_BY"
            }
        ]);

        if (this.isFromAmUIConfig && this.amTypeDomain) {
            [ ...this.criteriaSectionElements(),
                ...this.resultSectionElements()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.amTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.amTypeDomain.isScreenReadOnly;
                    }
                });
        }
        this.totalPossibleScoreElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_POSSIBLE_SCORE");
        this.totalScoreElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_SCORE");
        this.totalPossibleWeightedScoreElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_POSSIBLE_WEIGHTED_SCORE");
        this.totalWeightedScoreElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_WEIGHTED_SCORE");
        this.percentQuantityPassedElement = this.createTipUiElementForNonUiConfigLabel("PERCENT_QUANTITY_PASSED");
        this.percentOfWeightedScoreElement = this.createTipUiElementForNonUiConfigLabel("PERCENT_OF_WEIGHTED_SCORE");
        this.totalPassedElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_PASSED");
        this.totalFailedElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_FAILED");
        this.auditApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("AUDIT_APPROVED");
        this.whoApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("APPROVED_BY");
        this.dateApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("DATE_APPROVED");
    }

    createTipUiElementForNonUiConfigLabel(displayLabelID: string) {
        let element: TipQaUiElement =  {
            displayLabelID,
            localizationService: null,
            labelEditEnabled: null
        };
        if (this.isFromAmUIConfig && this.amTypeDomain) {
            element.localizationService = this.amTypeDomain.localizationService;
            element.labelEditEnabled = this.userData.isWebAdmin;
        }
        return element;
    }

    drilldownStandaloneRevisedBy() {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.uiDataSource().revisedBy, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownStandalonePerfromedBy() {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.uiDataSource().auditPerformedBy, this.lang().PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownCompletedBy() {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.uiDataSource().completedByName, this.lang().COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    saveCriteriaRow(modifiedData: AmResult, rowData: AmResult, key: CriteriaDetailsResponseDTOModified) {
        this.checkForCaRequired();
        //If user do not have required skill to pass/fail criteria then allow row change without saving
        if (!this.domain.isAuditReadOnly()  && this.hasRequiredSkill) {
            let params: UpdateCriteriaRequestDTO = {
                "amResultPk":          rowData.amResultPk,
                "amsn":                rowData.amsn,
                "critSn":              rowData.critSn,
                "critCode":            rowData.critCode,
                "critType":            rowData.critType,
                "passFailCode":        modifiedData.pfCode ? modifiedData.pfCode : rowData.pfCode,
                "score":               rowData.score,
                "operationStatus":     modifiedData.operationStatus ? modifiedData.operationStatus : rowData.operationStatus,
                "caRequired":          rowData.caRequired,
                "caNumber":            rowData.caNumber,
                "blankCritDesc":       rowData.blankCritDesc,
                "critCodeOrder":       rowData.critCodeOrder,
                "resultMtsn":          rowData.resultMtsn,
                "resultMemoText":      this.resultText == this.uiDataSource().resultText ? null : this.uiDataSource().resultText,
                "resultAttachmentGrp": this.uiDataSource().attachmentUpdated ? this.resultAttachSettings.attachmentGrp : rowData.resultAttachmentGrp,
                "businessUnit":        rowData.businessUnit
            };
            this.rowDataToSave = params; //Need to access params from html as vm.rowDataToSave
            this.updatedRow = key;
            return this.validateRowSave(key, params);
        } else {
            return Promise.resolve([]);
        }
    }

    validateRowSave(key: CriteriaDetailsResponseDTOModified, rowDataToSave: UpdateCriteriaRequestDTO) {
        if (this.domain.recordChanged()) {
            return this.doSave(rowDataToSave, key, true);
        } else {
            return Promise.resolve([]);
        }
    }

    canGoSupplier() {
        let result = true;
        if (!this.domain.getAmPwadmin() || (this.domain.getAmPwadmin().allowViewSupplierStatus != 'T' && this.domain.getAmPwadmin().allowEditSupplierStatus != 'T' )) {
            result = false;
        }
        if ( !this.domain.getSelectedListRow() || !this.domain.getSelectedListRow().supplier ) {
            result = false;
        }
        if ( this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && (!this.domain.getSelectedListRow() || !this.domain.getSelectedListRow().siteCode) ) {
            result = false;
        }
        return result;
    }

    gotoSupplierStatus() {
        let params = {
            "supplier": this.domain.getSelectedListRow().supplier,
            "siteCode": this.domain.getSelectedListRow().siteCode ? this.domain.getSelectedListRow().siteCode : this.userData.businessUnitObj.defaultSiteCode,
            "amsn": this.domain.getSelectedListRow().amsn,
            "readOnly": this.domain.getAmPwadmin().allowEditSupplierStatus != 'T' || this.domain.getSelectedListRow().auditStatus == 'C' || false,
            "returnDest": "/app/auditprocess/auditresult",
            "businessUnit": this.domain.getSelectedListRow().businessUnit
        };
        this.navigate(['/app/suppliermaster/smstatusupdate'], params);
     }

    passFailWarnNo() {
        let gridInstance = this.auditCriteriaGridComponent().getGridInstance();
        gridInstance.selectRowsByIndexes([ gridInstance.getRowIndexByKey(this.updatedRow) ]);
    }

    passFailWarnYes() {
        this.doSave(this.rowDataToSave, this.updatedRow);
        let gridInstance = this.auditCriteriaGridComponent().getGridInstance();
        this.changeRow(gridInstance.getSelectedRowKeys()[0]);
    }

    doSave(rowDataToSave: UpdateCriteriaRequestDTO, key: CriteriaDetailsResponseDTOModified, hideLoadPanel?: boolean) {
        this.clearRecordChanged();
        let params: CreateOrUpdateAuditRequestDTO = {
            "amRecord":                lodash.cloneDeep(this.domain.amRecord),
            "isAuditCreating":         false,
            "isAuditUpdating":         true,
            "userAcceptedAllWarnings": true
        };
        params.amRecord.attachmentGrp = this.auditorsRemarksAttachSettings.attachmentGrp || 0;
        params.amRecord.isAuditRemarkTextRevised = "F";
        if (this.uiDataSource().dateAuditCompleted) {
            params.amRecord.dateCompleted = frmtDateDetailedToDate(this.uiDataSource().dateAuditCompleted, true);
        }
        if (this.uiDataSource().dateStarted) {
            params.amRecord.dateStarted = frmtDateDetailedToDate(this.uiDataSource().dateStarted, true);
        }
        if (this.auditorsRemarksText != this.uiDataSource().auditorsRemarks) {
            params.amRecord.auditRemarksText = this.uiDataSource().auditorsRemarks;
            params.amRecord.isAuditRemarkTextRevised = "T";
        }
        this.updateAmRecordOnSave(params.amRecord);
        return firstValueFrom(this.auditResultService.createOrUpdateAudit(params)).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#warningMessAm');
            }
            this.updateDmWhereUsedListForAmRecord();
            this.domain.amRecord = data.auditIdentificationData.amRecord;
            this.auditCriteriaAndDetails.auditRecord = this.domain.amRecord;
            this.domain.selectedListRow = this.domain.amRecord;
            this.setHeaderInfo(this.domain.amRecord);
            this.saveCustomElementsData();
            this.updateResultSection(this.domain.amRecord);
            return this.saveCriteriaRowData(rowDataToSave, hideLoadPanel, key);
        });
    }

    saveCriteriaRowData(rowDataToSave: UpdateCriteriaRequestDTO, hideLoadPanel: boolean, key: CriteriaDetailsResponseDTOModified) {
        return firstValueFrom(this.auditResultService.saveCriteriaRow(rowDataToSave, hideLoadPanel))
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#warningMessAm');
                } else {
                    if (data.isSuccess) {
                        this.updateDmWhereUsedListForCriteria(key.amResult.resultAttachmentGrp);
                        lodash.merge(key.amResult, data.amResult);
                        key.amResult.isTextRevised = 'F';
                        this.dataChanged = false;
                        this.resultText = this.uiDataSource().resultText;
                        this.uiDataSource.update(src => ({...src, attachmentUpdated: false}));
                        this.unlockAudit();
                    }
                }
            });
    }

    loadUILayoutResult(auditType: string, revision: number) {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        let amTypeBusinessUnit = this.domain.getAmType() ? this.domain.getAmType().businessUnit : null;
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   'auditResult',
                "typeCode":     auditType,
                "typeRev":      revision,
                "businessUnit": amTypeBusinessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                    let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criteriaSectionElements(), this.resultSectionElements(), this.adminDrawerView() ]);
                    if (uiLayoutObj) {
                        // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                        if (uiLayoutObj.criticalView) {
                            this.criteriaSectionElements.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criteriaSectionElements(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.standardView) {
                            this.resultSectionElements.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.resultSectionElements(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
                        }
                    }
                } else {
                    // TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + auditType);
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                // this.assingViewDataSources(this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerView);
                this.setEmptyDataSourceIfNullAndDefaultValues();
                let combinedArrayOfAllSection = [ this.criteriaSectionElements(), this.resultSectionElements(), this.adminDrawerView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                $("#1").attr('contenteditable', `${false}`);
                $("#2").attr('contenteditable', `${true}`);
                $("#5").attr('contenteditable', `${true}`);
                this.applyMenuItemAccess();
                this.loadCustomElementsData();
                if (this.isRecordViewOnly) {
                    this.lookUpUIElementById.get("auditorsRemarks").isReadOnly = true;
                    this.auditorsRemarksAttachSettings.isViewOnly = true;
                    this.lookUpUIElementById.get("passFail").isReadOnly = true;
                    this.lookUpUIElementById.get("auditPerformedBy").isReadOnly = true;
                    this.refreshDataSource.update(v => v + 1);
                }
                if (this.internalUser) {
                    this.lookUpUIElementById.get("resultText").isReadOnly = this.domain.isAuditReadOnly();
                    this.resultAttachSettings.isViewOnly = this.domain.isAuditReadOnly();
                    this.refreshDataSource.update(v => v + 1);
                }
                if(this.params?.auditApproved == 'T'){
                    setTimeout(() => {
                        this.setAuditReadOnlyWhenApproved();
                    }, 0);
                }
                //not needed handled at method applyMenuItemAccess()
                // if (!this.canEditThisRecord(this.uiDataSource)) {
                //     this.setScreenViewOnly();
                // }

                if (this.uiDataSource() && this.uiDataSource().amsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.uiDataSource().amsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                showModal('#warningMessAm');
                            } else if ( data.isLocked && this.domain.lockedByOther()) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    showModal('#warningMessAm');
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.uiDataSource());
                            }
                        }
                    });
                }
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
            });
        });
    }

    setEmptyDataSourceIfNullAndDefaultValues(): void {
        const criteria = this.criteriaSectionElements();
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criteria);
        this.criteriaSectionElements.set([...criteria]);

        const result = this.resultSectionElements();
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(result);
        this.resultSectionElements.set([...result]);

        const adminDrawer = this.adminDrawerView();
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawer);
        this.adminDrawerView.set([...adminDrawer]);
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criteriaSectionElements().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.resultSectionElements().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    saveResultAttachments(attachmentGrp: number) {
        this.resultAttachSettings.attachmentGrp = attachmentGrp;
        //Mark criteria row as updated so it saves.
        //Get editing row and update a value?
        this.uiDataSource.update(src => ({...src, attachmentUpdated: true}));
        this.recChanged();
    }

    saveAuditorRemarksAttachments(attachmentGrp: number) {
        this.auditorsRemarksAttachSettings.attachmentGrp = attachmentGrp;
        this.recChanged();
    }

    saveAudit(cleanup?: boolean) {
        let self2 = this;
        let deferred = this.auditCriteriaGridComponent().getGridInstance().saveEditData();
        let resolveFunc;
        let deferred1 = new Promise<void>(resolve => resolveFunc = resolve);
        deferred.then(() => {
            let dataGrid = this.auditCriteriaGridComponent().getGridInstance();
            let selRowData = dataGrid.getSelectedRowsData();
            let selRowKey = dataGrid.getSelectedRowKeys()[0];
            let cont = false;
            if (selRowData && selRowData[0] && selRowKey) {
                self2.saveCriteriaRow(selRowData[0], selRowData[0].amResult, selRowKey).then(() => {
                    resolveFunc();
                });
                //defaulted back to false because saveCriteriaRow also has save method and was causing duplicate history record error
                cont = false;
            } else {
                cont = true;
            }
            let resolveFunc2;
            let deferred2 = new Promise<any>(resolve => resolveFunc2 = resolve);
            if (cont) {
                //Save Auditor's remarks
                let params = {
                    "loginId":          self2.userData.loginId,
                    "businessUnit":     self2.userData.businessUnit,
                    "amSn":             self2.uiDataSource().amsn,
                    "inspMtsn":         self2.uiDataSource().inspMtsn,
                    "auditRemarksText": '',
                    "attachmentGrp":    self2.auditorsRemarksAttachSettings.attachmentGrp,
                    "passFailCode":     self2.uiDataSource().passFail,
                    "auditPerformedBy": self2.uiDataSource().auditPerformedBy,
                    "memoChanged": false
                };
                if (cleanup) {
                    self2.auditResultService.saveAuditRecordAndCleanup(params, cleanup).subscribe(() => {
                        resolveFunc2();
                    });
                } else {
                    if (self2.auditorsRemarksText != self2.uiDataSource().auditorsRemarks) {
                        //TODO need to be able to handle change to empty comments
                        params.auditRemarksText = self2.uiDataSource().auditorsRemarks;
                        params.memoChanged = true;
                    }
                    self2.auditResultService.saveAuditRecord(params).subscribe(data => {
                        if (data.message) {
                            resolveFunc2(data.message);
                        } else {
                            resolveFunc2();
                        }
                    });
                }
            } else {
                resolveFunc2();
            }
            deferred2.then(message => {
                if (message) {
                    self2.warningMessage = this.getVariMessage(message);
                    showModal('#warningMessAm');
                    self2.unsavedDataIsOk = true;
                    resolveFunc();
                } else {
                    this.updateDmWhereUsedListForAmRecord();
                    self2.clearRecordChanged();
                    self2.saveCustomElementsData().then(() => {
                        self2.unlockAudit();
                        self2.unsavedDataIsOk = true;
                        resolveFunc();
                    });
                }
            });
        });
        return deferred1;
    }

    saveUILayoutConfiguration(auditType: string, auditTypeRev: number) {
        //remove dataSource so the object is not saved in the json string in the database.
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criteriaSectionElements(), true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.resultSectionElements(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

        let uiLayout = { "criticalView": criticalView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.
        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     auditType,
            "typeRev":      auditTypeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().ERROR_SAVING_UI_LAYOUT + result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let auditType = this.domain.getAmType();
        this.saveUILayoutConfiguration(auditType.auditTypeCode, auditType.typeRev);
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        showModal('#warningMessAm');
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ((this.userData.menuAccessMap.AMfrmAMAudit384.accessType == "V") || !this.auditCriteriaAndDetails
            || ( this.auditCriteriaAndDetails && (this.auditCriteriaAndDetails.auditRecord.auditStatus == "W" || (this.auditCriteriaAndDetails.auditRecord.auditStatus == "C" && (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().editCompletedAudit == 'F') )) )
            || ( this.auditCriteriaAndDetails && this.auditCriteriaAndDetails.auditRecord.rstatus == "I")
            || (this.auditCriteriaAndDetails.auditRecord && this.auditCriteriaAndDetails.auditRecord.businessUnit != this.userData.businessUnit)
            || (this.auditCriteriaAndDetails.auditRecord && this.auditCriteriaAndDetails.auditRecord.amsn && this.auditCriteriaAndDetails.auditRecord.assignedTo != this.userData.loginId && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwAssignedToEditOnly == 'T' )
            && !(this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.auditCriteriaAndDetails.auditRecord.assignedTo, "AM"))) {
            this.setScreenViewOnly();
        } else {
            if(this.params?.auditApproved == 'T'){
                setTimeout(() => {
                    this.setAuditReadOnlyWhenApproved();
                }, 0);
            }else{
                setTimeout(() => {
                    this.setAuditInEditModeWhenUnapproved();
                }, 0);  
            } 
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.gridCanEdit = false;
        this.domain.isAuditReadOnly.set(true);
        this.auditorsRemarksAttachSettings.isViewOnly = true;
        $("#2").attr('contenteditable', `${false}`);
        $("#5").attr('contenteditable', `${false}`);
        this.resultAttachSettings.isViewOnly = true;
        const criteria = this.criteriaSectionElements();
        const result = this.resultSectionElements();
        let combinedArrayOfAllSection = [];
        if ( criteria ) {
            combinedArrayOfAllSection.push(criteria);
        }
        if ( result ) {
            combinedArrayOfAllSection.push(result);
        }
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        // Update signals after mutation
        if ( criteria ) {
            this.criteriaSectionElements.set([...criteria]);
        }
        if ( result ) {
            this.resultSectionElements.set([...result]);
        }
        this.refreshDataSource.update(v => v + 1);
    }

    // Set screen in edit mode
    setScreenEditable() {
        this.gridCanEdit = true;
        this.domain.isAuditReadOnly.set(false);
        this.auditorsRemarksAttachSettings.isViewOnly = false;
        $("#2").attr('contenteditable', `${true}`);
        $("#5").attr('contenteditable', `${true}`);
        this.resultAttachSettings.isViewOnly = false;
        const criteria = this.criteriaSectionElements();
        const result = this.resultSectionElements();
        let combinedArrayOfAllSection = [];
        if (criteria) {
            combinedArrayOfAllSection.push(criteria);
        }
        if (result) {
            combinedArrayOfAllSection.push(result);
        }
        uiLayoutUtils.restoreScreenViewable(combinedArrayOfAllSection);
        // Update signals after mutation
        if (criteria) {
            this.criteriaSectionElements.set([...criteria]);
        }
        if (result) {
            this.resultSectionElements.set([...result]);
        }
    }

    reassignAudit() {
        let params = {
            "supplier":                   this.userData.loginId,
            "businessUnit":               this.userData.businessUnit,
            "amsn":                       this.uiDataSource().amsn,
            "siteCode":                   this.userData.businessUnitObj.defaultSiteCode,
            "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        this.auditResultService.reassignAudit(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info(' this.auditResultService.reassignAudit data: ', data);
            if (data.message) {
                this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + data.message;
                showModal('#warningMessAm');
            } else {
                this.warningMessage = this.lang().AUDIT_HAS_BEEN_REASSIGNED_BACK_TO + " " + "SQE" + ".";
                showModal('#warningMessAm');
            }
        });
    }

    loadCriteria(params) {
        this.selRowData = {};
        this.selRowKey = {};
        this.uiDataSource.set({});

        let request: SavedCriteriaListRequestDTO = {
            "amSn":          params.amsn,
            "loginId":       this.userData.loginId,
            "businessUnit":  params.businessUnit,
            "auditTypeCode": params.auditType,
            "auditTypeRev":  params.auditTypeRev,
            "lockRecord":    !this.isRecordViewOnly
        };
        if (request.amSn && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.domain.isAuditReadOnly.set(false);
            this.auditResultService.getCriteria(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received getCriteria: ', data);

                    if (data.message && data.messageType == 'ERROR') {
                        this.navigate(['/error'], {"data": data.message});
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        showModal('#warningMessAm');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true;
                        this.setScreenViewOnly();
                        this.gridCanEdit = false;
                    }
                    this.auditCriteriaAndDetails = data;
                    if (!this.objectIsEmpty(data.amType)) {
                        this.domain.setAmType(data.amType);
                    }
                    this.isAuditApprReq = this.auditCriteriaAndDetails.amType.reqApprovalBeforeComplete;
                    this.domain.auditCriteriaAndDetails = this.auditCriteriaAndDetails;
                    this.auditCriteriaGridData.set(this.auditCriteriaAndDetails.criteriaDetailsResponseListDTO);
                    this.loadUILayoutResult(data.auditRecord.auditType, data.auditRecord.auditTypeRev);
                    this.updateResultSection(this.auditCriteriaAndDetails.auditRecord);
                    this.domain.amRecord = this.auditCriteriaAndDetails.auditRecord;
                    this.domain.selectedListRow = this.domain.amRecord;
                    this.setHeaderInfo(this.domain.amRecord);
                    this.setAttachmentBars();
                    this.setGridConfigForCriteriaGrid();
                    
                    this.setAuditToCaListGrid();
                    this.mapPfCodeToStatus();
                    if ((params && params.isAuditViewOnly) ) {
                        this.setScreenViewOnly();
                    } else if (this.userData.restrictSupplier) {
                        this.getDefaultContacts();
                    }
                    if((this.params?.auditApproved == 'T')){
                        setTimeout(() => {
                            this.setAuditReadOnlyWhenApproved();
                        }, 0);
                    }
                    this.checkForCaRequired();
                    if (this.auditCriteriaGridData() && this.auditCriteriaGridData().length > 0 && this.gridInstance) {
                        this.changeRow( this.auditCriteriaGridData()[0]);
                        this.gridInstance.clearSelection(0);
                    }
                });
        }
    }

    updateCriteriaSection(rowData: CriteriaDetailsResponseDTOModified) {
        if (rowData) {
            this.uiDataSource.update(src => ({
                ...src,
                revision: rowData.amResult.revision,
                revisionDate: rowData.amResult.revisionDate,
                instMtsn: rowData.instMtsn,
                resultMtsn: rowData.amResult.resultMtsn
            }));
            //If criteria is from MBU then load attachment from MBU
            this.instructionAttachSettings.businessUnit = rowData.amResult.origBusinessUnit;
            this.instructionAttachSettings.attachmentGrp = rowData.amResult.instAttachmentGrp;
            this.resultAttachSettings.attachmentGrp = rowData.amResult.resultAttachmentGrp;
            this.getCriteriaSectionMemoText(rowData);
        }
    }

    updateResultSection(auditRecord: AmRecordAndDescriptionDTOModified) {
        // TODO: Fix hlog usage - $log.info('auditRecord: ', auditRecord);
        let auditorRemarksMemoReqDto = {
            "mtsn":         auditRecord.inspMtsn,
            "businessUnit": auditRecord.businessUnit
        };
        if (auditorRemarksMemoReqDto.mtsn != null && auditorRemarksMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(auditorRemarksMemoReqDto)
                .subscribe(data => {
                    this.uiDataSource.update(src => ({...src, auditorsRemarks: data.text}));
                    this.auditorsRemarksText = data.text;
                });
        } else {
            this.uiDataSource.update(src => ({...src, auditorsRemarks: ''}));
            this.auditorsRemarksText = '';
        }
        this.auditorsRemarksAttachSettings.attachmentGrp = auditRecord.attachmentGrp;
        this.uiDataSource.set({
            ...this.uiDataSource(),
            amsn: auditRecord.amsn,
            inspMtsn: auditRecord.inspMtsn,
            auditType: auditRecord.auditType,
            auditTypeRev: auditRecord.auditTypeRev,
            passFail: auditRecord.passFail,
            qtyPassedPercent: auditRecord.pcntPassed,
            completedByName: auditRecord.inspBy,
            dateAuditCompleted: auditRecord.dateCompleted ? ((typeof auditRecord.dateCompleted) == "string" ? frmtDateToDate(auditRecord.dateCompleted) : dateToFrmtDate(auditRecord.dateCompleted)) : auditRecord.dateCompleted,
            auditPerformedBy: auditRecord.auditPerformedBy,
            dateStarted: auditRecord.dateStarted ? ((typeof auditRecord.dateStarted) == "string" ? frmtDateToDate(auditRecord.dateStarted) : dateToFrmtDate(auditRecord.dateStarted)) : auditRecord.dateStarted,
            revisedBy: auditRecord.whoModified,
            totalPossible: auditRecord.totalPossible,
            totalScore: auditRecord.totalScore,
            totalPosWeighted: auditRecord.totalPosWeighted,
            totalWeighted: auditRecord.totalWeighted,
            pcntMaxWeighted: auditRecord.pcntMaxWeighted,
            totalPassed: auditRecord.totalPassed,
            totalFailed: auditRecord.totalFailed,
            fracasIdentifierList: [ '', 'P', 'F' ]
        });
        this.clearRecordChanged();
    }

    getCriteriaSectionMemoText(rowData: CriteriaDetailsResponseDTOModified) {
        let instMemoReqDto: MemoRequestDTO = {
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.amResult.origBusinessUnit,
            "moduleType": null,
            "rStatus": null
        };
        if ( rowData.amResult.critType == 'X') {
            instMemoReqDto.mtsn = rowData.amResult.blankInstMtsn;
        }
        if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0 && (rowData.rStatus == 'A' || rowData.amResult.critType == 'X')) {
            this.auditResultService.getMemoText(instMemoReqDto)
                .subscribe(data => {
                    this.uiDataSource.update(src => ({...src, instructionText: data.text}));
                    rowData.instructionText = data.text;
                });
        } else if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0 && rowData.rStatus == 'I') {
            instMemoReqDto.moduleType = "AM";
            instMemoReqDto.rStatus = "A";
            this.auditResultService.getMemoHistText(instMemoReqDto)
                .subscribe(data => {
                    this.uiDataSource.update(src => ({...src, instructionText: data.text}));
                    rowData.instructionText = data.text;
                });
        } else {
            this.uiDataSource.update(src => ({...src, instructionText: ''}));
        }

        let resultMemoReqDto: MemoRequestDTO = {
            "mtsn":         rowData.amResult.resultMtsn,
            "businessUnit": rowData.amResult.businessUnit
        };
        if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(resultMemoReqDto)
                .subscribe(data => {
                    this.uiDataSource.update(src => ({...src, resultText: data.text}));
                    rowData.resultText = data.text;
                    this.resultText = data.text;
                });
        } else {
            this.uiDataSource.update(src => ({...src, resultText: ''}));
            this.resultText = '';
        }
    }

    complete () {
        this.saveAudit(false).then(() => {
            if (this.auditCriteriaAndDetails.amType.reqApprovalBeforeComplete == 'T' && this.domain.amPwadmin.allowAuditApprove == 'T' && this.params.auditApproved != 'T') {
                this.warningMessage = this.getVariMessage('AUDIT_MUST_BE_APPROVED_PRIOR_TO_COMPLETION');
                showModal('#warningMessAm');
                return;
            }
            let offendingRecords = [];
            if (this.auditCriteriaAndDetails.amType.pventClsWOpnCa == 'T') {
                for (let caRecord of this.auditToCaListGridData()) {
                    if (caRecord.caStatus != 'CLS') {
                        offendingRecords.push(caRecord.canumber);
                    }
                }
                if (offendingRecords.length > 0) {
                    this.warningMessage = this.getVariMessage('AUDIT_CANNOT_BE_COMPLETED_CA_DOCUMENTS_ARE_OPEN').replace('%1%', offendingRecords.join(', '));
                    showModal('#warningMessAm');
                    return;
                }
                // Also block when criteria require a CA but none has been generated yet — a non-existent CA
                // cannot satisfy the "linked CA must be closed" rule, so completion must be prevented.
                // This overrides the allowCompleteWithoutCa setting because pventClsWOpnCa is the stricter rule.
                let criteriaMissingCa: string[] = [];
                for (let criteria of this.auditCriteriaGridData()) {
                    if (criteria.amResult.caRequired == 'T' && !criteria.amResult.caNumber) {
                        criteriaMissingCa.push(criteria.amResult.critCode);
                    }
                }
                if (criteriaMissingCa.length > 0) {
                    this.warningMessage = this.getVariMessage('CA_RECORD_IS_REQUIRED_FOR_CRITERIA_ROW').replace('%1%', criteriaMissingCa.join(', '));
                    showModal('#warningMessAm');
                    return;
                }
            }
            offendingRecords = [];
            if (this.auditCriteriaAndDetails.amType.allowCompleteWithoutCa != 'N') {
                for (let criteria of this.auditCriteriaGridData()) {
                    if (criteria.amResult.caRequired == 'T' && !criteria.amResult.caNumber) {
                        offendingRecords.push(criteria.amResult.critCode);
                    }
                }
                if (offendingRecords.length > 0) {
                    if (this.auditCriteriaAndDetails.amType.allowCompleteWithoutCa == 'M') {
                        this.warningMessage = this.getVariMessage('CA_RECORD_IS_REQUIRED_FOR_CRITERIA_ROW_BUT_NONE_IS_RECORDED_CONTINUE').replace('%1%', offendingRecords.join(', '));
                        this.clickNo = () => {};
                        this.clickYes = () => {
                            this.continueComplete();
                        };
                        showModal('#OKCancelWarn');
                    } else {
                        this.warningMessage = this.getVariMessage('CA_RECORD_IS_REQUIRED_FOR_CRITERIA_ROW').replace('%1%', offendingRecords.join(', '));
                        showModal('#warningMessAm');
                    }
                } else {
                    if (this.validateStatusAndScore()) {
                        this.continueComplete();
                    }
                }
            } else {
                if (this.validateStatusAndScore()) {
                    this.continueComplete();
                }
            }
        });
    }

    validateStatusAndScore(): boolean {
        return this.validateCritStatus() && this.validateScores();
    }

    validateCritStatus(): boolean {
        let isValid = true;
        if (this.auditCriteriaAndDetails.amType.statusRequired == 'T') {
            let offendingRecords = [];
            offendingRecords = this.auditCriteriaGridData().filter(row => !row.amResult.operationStatus ).map(row => row.amResult.critCode);
            if (offendingRecords.length > 0) {
                this.warningMessage = this.getVariMessage('PLEASE_ENTER_CRIT_STATUS_BEFORE_COMPLETING').replace('%1%', offendingRecords.join(', '));
                showModal('#warningMessAm');
                isValid = false;
            }
        }
        return isValid;
    }

    validateScores(): boolean {
        let isValid = true;
        if(this.auditCriteriaAndDetails.amType.showAuditScoring == 'O') {
            let offendingRecords = this.auditCriteriaGridData()
            .filter(row => {
                return (row.minScore != null &&
                       row.maxScore != null &&
                       row.amResult.score == null) &&
                       this.getPfStatusFromCode(row.amResult.pfCode) != 'N';
            })
            .map(row => row.amResult.critCode);
            if (offendingRecords.length > 0) {
                this.warningMessage = this.getVariMessage('PLEASE_ENTER_CRITERIA_SCORE_BEFORE_COMPLETING').replace('%1%', offendingRecords.join(', '));
                showModal('#warningMessAm');
                isValid = false;
            }
        }

        return isValid;
    }

    continueComplete () {
        let offendingRecords = [];
        if (this.auditCriteriaAndDetails.amType.reqPassFail != 'N') {
            for (let criteria of this.auditCriteriaGridData()) {
                if (!criteria.amResult.pfCode) {
                    offendingRecords.push(criteria.amResult.critCode);
                }
            }
            if (offendingRecords.length > 0) {
                if (this.auditCriteriaAndDetails.amType.reqPassFail == 'M') {
                    this.warningMessage = this.getVariMessage('PASS_FAIL_VALUE_REQUIRED_ON_CRITERIA_ROW_CONTINUE').replace('%1%', offendingRecords.join(', '));
                    this.clickNo = () => {};
                    this.clickYes = () => {
                        this.continueComplete1();
                    };
                    showModal('#OKCancelWarn');
                } else {
                    this.warningMessage = this.getVariMessage('PASS_FAIL_VALUE_REQUIRED_ON_CRITERIA_ROW').replace('%1%', offendingRecords.join(', '));
                    showModal('#warningMessAm');
                }
            } else {
                this.continueComplete1();
            }
        } else {
            this.continueComplete1();
        }
    }

    continueComplete1 () {
        if (this.auditCriteriaAndDetails.amType && this.auditCriteriaAndDetails.amType.reqApprovalBeforeComplete == 'T' &&
            (!this.params.auditApproved || 'T' != this.params.auditApproved)) {
            this.warningMessage = this.lang()["AUDIT_MUST_BE_APPROVED_BEFORE_COMPLETION"];
            showModal('#warningMessAm');
            return;
        }

        let auditParams = this.domain.getAuditIdentificationParams();
        let request: AuditIdentificationRequestDTO = {
            "amSn":          auditParams.amsn,
            "auditTypeRev":  auditParams.auditTypeRev,
            "loginId":       this.userData.loginId,
            "businessUnit":  auditParams.businessUnit,
            "auditTypeCode": auditParams.auditType,
            "lockRecord":    false
        };
        if (request.amSn && request.loginId && request.businessUnit) {
            this.lockAudit(request.amSn).then(data => {
                if (request.amSn == this.domain.lockedSn() ) {
                    this.auditResultService.getAuditIdentificationData(request).subscribe(data => {
                        // TODO: Fix hlog usage - $log.info('Received: ', data);
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal('#warningMessAm');
                            this.unlockAudit();
                        } else {
                            let params1: CreateOrUpdateAuditRequestDTO = {
                                "amRecord":                data.amRecord,
                                "isAuditUpdating":         true,
                                "isAuditCreating":         false,
                                "amAuditToCommList":       data.amAuditToCommCodeTabDTO,
                                "amAuditToPnList":         data.amAuditToPartNumTabDTO,
                                "amAuditToPartGrp":        data.amAuditToPgrpTabDTO,
                                "amAuditToProcessCode":    data.amAuditToProcTabDTO,
                                "userAcceptedAllWarnings": true
                            };
                            this.updateAmRecordOnSave(params1.amRecord);
                            this.updateAmRecordOnComplete(params1.amRecord);
                            this.auditResultService.createOrUpdateAudit(params1).subscribe(data1 => {
                                if (data1?.message == "POPUP_MUST_COMPELETE_BEFORE_COMPLETION") {
                                    this.tipSharedService.messageDialogBoxService.show("POPUP_MUST_COMPELETE_BEFORE_COMPLETION", this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    if (data1?.message) {
                                        this.warningMessage = this.getVariMessage(data1.message);
                                        showModal('#warningMessAm');
                                    }
                                    this.updateDmWhereUsedListForAmRecord();
                                    this.domain.amRecord = data1.auditIdentificationData.amRecord;
                                    this.auditCriteriaAndDetails.auditRecord = this.domain.amRecord;
                                    this.domain.selectedListRow = this.domain.amRecord;
                                    let auditList = this.domain.getAuditList();
                                    auditList.forEach((row) => {
                                        if (row.amsn == this.domain.amRecord.amsn) {
                                            row.auditStatus = "C";
                                            return;
                                        }
                                    });
                                    this.setHeaderInfo(this.domain.amRecord);
                                    this.updateResultSection(this.domain.amRecord);
                                    this.applyMenuItemAccess();
                                    if (this.auditCriteriaAndDetails.amType.freqNumber && this.auditCriteriaAndDetails.amType.freqNumber > 0 &&
                                        this.auditCriteriaAndDetails.amType.freqType) {
                                        this.createFutureAmRecord(lodash.cloneDeep(this.domain.amRecord),
                                            data.amAuditToCommCodeTabDTO ? lodash.cloneDeep(data.amAuditToCommCodeTabDTO) : [],
                                            data.amAuditToPartNumTabDTO ? lodash.cloneDeep(data.amAuditToPartNumTabDTO) : [],
                                            data.amAuditToPgrpTabDTO ? lodash.cloneDeep(data.amAuditToPgrpTabDTO) : [],
                                            data.amAuditToProcTabDTO ? lodash.cloneDeep(data.amAuditToProcTabDTO) : []);
                                    }
                                    this.unlockAudit();
                                }
                            });
                        }
                    });
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    updateAmRecordOnComplete (amRecord: AmRecordAndDescriptionDTOModified) {
        amRecord.auditStatus = 'C';
        amRecord.lastEscLoginid = null;
        amRecord.nextEscDate = null;
        amRecord.inspBy = this.userData.loginId;
        amRecord.auditPerformedBy = this.uiDataSource().auditPerformedBy || this.userData.loginId;
        amRecord.inspBy = this.userData.loginId;
    }

    updateAmRecordOnSave (amRecord: AmRecordAndDescriptionDTOModified) {
        let totalPossible = 0;
        let totalScore = 0;
        let totalPosWeighted = 0;
        let totalWeighted = 0;
        let totalPassed = 0;
        let totalFailed = 0;
        let totalCalculateQty = 0;
        let statusPfCode = this.auditCriteriaAndDetails.passFailCodesListDTO.filter(element => element.pfCodeStaus == "P").map(row => row.pfCode);
        let statusFailfCode = this.auditCriteriaAndDetails.passFailCodesListDTO.filter(element =>  element.pfCodeStaus == 'F').map(row => row.pfCode);
        let statusNACode = this.auditCriteriaAndDetails.passFailCodesListDTO.filter(element => element.pfCodeStaus == "N").map(row => row.pfCode);
        for (let row of this.auditCriteriaGridData()) {
            if (!statusNACode.includes(row.amResult.pfCode)) {
                totalCalculateQty++;
                let maxScore = row.maxScore || row.maxScore == 0 ? row.maxScore : 1;
                let minScore = row.minScore || row.minScore == 0 ? row.minScore : 0;
                let weight = row.weight || row.weight == 0 ? row.weight : 1;
                let score = row.amResult.score ? row.amResult.score : 0;
                totalPossible += maxScore;
                totalScore += score;
                totalPosWeighted += maxScore * weight;
                totalWeighted += score * weight;
                if (statusPfCode.includes(row.amResult.pfCode)) {
                    totalPassed++;
                } else if (statusFailfCode.includes(row.amResult.pfCode)) {
                    totalFailed++;
                }
            }
        }
        if (this.auditCriteriaAndDetails.amType.showAuditScoring == 'O') {
            amRecord.pcntMaxWeighted = (totalWeighted / totalPosWeighted) * 100;
            amRecord.totalPossible = totalPossible;
            amRecord.totalScore = totalScore;
            amRecord.totalPosWeighted = totalPosWeighted;
            amRecord.totalWeighted = totalWeighted;
            amRecord.totalPassed = totalPassed;
            amRecord.totalFailed = totalFailed;
            amRecord.pcntPassed = (totalPassed / totalCalculateQty) * 100;
        }
        amRecord.passFail = totalPassed === totalCalculateQty ? "P" : "F";
    }

    createFutureAmRecord(amRecord: AmRecordAndDescriptionDTOModified, 
        amAuditToCommCodeTabDTO: AmAuditToCommCodeTabDTO[], amAuditToPartNumTabDTO: AmAuditToPartNumTabDTO[],
        amAuditToPgrpTabDTO: AmAuditToPgrpTabDTO[], amAuditToProcTabDTO: AmAuditToProcTabDTO[]) {
        let currentDate = new Date();
        let supplier = null;
        if (this.auditCriteriaAndDetails.amType.clearSupplier != 'T') {
            supplier = amRecord.supplier;
        }
        let project = null;
        if (this.auditCriteriaAndDetails.amType.clearProject != 'T') {
            project = amRecord.project;
        }
        let siteCode = null;
        if (this.auditCriteriaAndDetails.amType.clearSiteCode != 'T') {
            siteCode = amRecord.siteCode;
        }
        let location = null;
        if (this.auditCriteriaAndDetails.amType.clearLocation != 'T') {
            location = amRecord.location;
        }
        let factoryCode = null;
        if (this.auditCriteriaAndDetails.amType.clearFactory != 'T') {
            factoryCode = amRecord.factoryCode;
        }
        let scheduledDate = new Date(amRecord.dateCompleted);
        if (this.auditCriteriaAndDetails.amType.schedDateRelTo == 'C' && amRecord.scheduledDate) {
            scheduledDate = new Date(amRecord.scheduledDate);
        }
        scheduledDate = this.getClonedAmRecordScheduleDate(scheduledDate);
        let delay = null;
        if ((this.auditCriteriaAndDetails.amType.assigneeDelay || this.auditCriteriaAndDetails.amType.assigneeDelay == 0) && (this.auditCriteriaAndDetails.amType.auditedDelay || this.auditCriteriaAndDetails.amType.auditedDelay == 0)) {
            if (this.auditCriteriaAndDetails.amType.assigneeDelay < this.auditCriteriaAndDetails.amType.auditedDelay) {
                delay = this.auditCriteriaAndDetails.amType.assigneeDelay;
            } else {
                delay = this.auditCriteriaAndDetails.amType.auditedDelay;
            }
        } else if (this.auditCriteriaAndDetails.amType.assigneeDelay || this.auditCriteriaAndDetails.amType.assigneeDelay == 0) {
            delay = this.auditCriteriaAndDetails.amType.assigneeDelay;
        } else if (this.auditCriteriaAndDetails.amType.auditedDelay || this.auditCriteriaAndDetails.amType.auditedDelay == 0) {
            delay = this.auditCriteriaAndDetails.amType.auditedDelay;
        }
        let nextEscDate = null;
        if (delay != null) {
            nextEscDate = new Date(scheduledDate);
            nextEscDate.setDate(nextEscDate.getDate() + delay);
        }
        let newAmRecord = {
            "auditType":      amRecord.auditType,
            "auditTypeRev":   amRecord.auditTypeRev,
            "revision":       1,
            "whoModified":    'system',
            "summary":        amRecord.summary,
            "dateModified":   frmtDateDetailedToDate(new Date(currentDate), true),
            "auditStatus":    'W',
            "toBeAudited":    amRecord.toBeAudited,
            "assignedTo":     amRecord.assignedTo,
            "supplier":       supplier,
            "project":        project,
            "siteCode":       siteCode,
            "location":       location,
            "programCode":    amRecord.programCode,
            "customerNumber": amRecord.customerNumber,
            "fracasIdentifier": amRecord.fracasIdentifier,
            "factoryCode":    factoryCode,
            "scheduledDate":  dateToFrmtDate(scheduledDate),
            "nextEscDate":    dateToFrmtDate(nextEscDate),
            "objCommentMtsn": amRecord.objCommentMtsn,
            "businessUnit":   this.userData.businessUnit
        };
        for (let row of amAuditToCommCodeTabDTO) {
            row.whoModified = 'system';
            row.dateModified = dateToFrmtDate(new Date(currentDate));
        }
        for (let row of amAuditToPartNumTabDTO) {
            row.whoModified = 'system';
            row.dateModified = dateToFrmtDate(new Date(currentDate));
        }
        for (let row of amAuditToPgrpTabDTO) {
            row.whoModified = 'system';
            row.dateModified = dateToFrmtDate(new Date(currentDate));
        }
        for (let row of amAuditToProcTabDTO) {
            row.whoModified = 'system';
            row.dateModified = dateToFrmtDate(new Date(currentDate));
        }
        let params = {
            "amRecord":                newAmRecord,
            "isAuditUpdating":         false,
            "isAuditCreating":         true,
            "amAuditToCommList":       amAuditToCommCodeTabDTO,
            "amAuditToPnList":         amAuditToPartNumTabDTO,
            "amAuditToPartGrp":        amAuditToPgrpTabDTO,
            "amAuditToProcessCode":    amAuditToProcTabDTO,
            "userAcceptedAllWarnings": true,
            "isCreatingScheduleAudit": true
        };
        this.auditResultService.createOrUpdateAudit(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#warningMessAm');
            }
        });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordChanged()) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.YESNO);
                    return false;
                }
                this.unlockAudit();
                //this.domain.lockedByOther = false;
                this.notificationService.unsubscribe("AM" + this.uiDataSource().amsn + this.userData.businessUnit, this);
                break;
            case "tip:download":
                if (this.resultAttachSettings.viewingDoc || this.instructionAttachSettings.viewingDoc || this.auditorsRemarksAttachSettings.viewingDoc) {
                    this.resultAttachSettings.viewingDoc = false;
                    this.instructionAttachSettings.viewingDoc = false;
                    this.auditorsRemarksAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.saveAudit(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    unlockAudit() {
        if ( !this.domain.lockedByOther() ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "amSn":         this.uiDataSource().amsn
            };
            this.auditProcessService.unlockAudit(params, false).subscribe();
            this.domain.lockedSn.set(0);
        }
    }

    //offline
    offlineStatus(params) {
        var indexedDB = (window as any).indexedDB || (window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = (window as any).IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = (window as any).IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        var open = indexedDB.open("offlineAudit", 1);

        open.onupgradeneeded = function (event) {
            var db = event.target.result;
            var store = db.createObjectStore("offlineAudit", { "keypath": "audit" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction("offlineAudit", "readwrite");
            var store = tx.objectStore("offlineAudit");
            if (params && params.amsn) {
                var getStatus = store.get(params.amsn);
                getStatus.onsuccess = function () {
                    if (getStatus.result == params.amsn) {
                        $("#offlineButton").removeClass("btn btn-primary btn-md").addClass("btn btn-warning btn-md");
                    }
                };
            }
        };
    }

    offlineAudit() {
        if (this.gridCanEdit == true) {
            this.storedbNames(this.params);
            this.loadCriteriaIndexeddb(this.params);
            this.loadAuditIdentificationDataIndexeddb(this.params);
            $("#offlineButton").removeClass("btn btn-primary btn-md").addClass("btn btn-warning btn-md");
            this.navigate(['/app/auditprocess/offlineaudit']);
        }
    }

    loadCriteriaIndexeddb(params) {
        let request: SavedCriteriaListRequestDTO = {
            "amSn":          params.amsn,
            "loginId":       this.userData.loginId,
            "businessUnit":  params.businessUnit,
            "auditTypeCode": params.auditType,
            "auditTypeRev":  params.auditTypeRev,
            "lockRecord":    !this.isRecordViewOnly
        };
        if (request.amSn && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.auditResultService.getCriteria(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Criteria Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.navigate(['/error'], {"data": data.message});
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        showModal('#warningMessAm');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true;
                        this.gridCanEdit = false;
                    }
                    this.auditCriteriaAndDetails = data;
                    this.domain.auditCriteriaAndDetails = this.auditCriteriaAndDetails;
                    this.mapPfCodeToStatus();
                    this.storeCriteriaIndexeddb(this.auditCriteriaAndDetails);
                    this.getAuditRemarksIndexeddb(this.auditCriteriaAndDetails.auditRecord.businessUnit, this.auditCriteriaAndDetails.auditRecord.inspMtsn);
                });
        }
    }

    getAuditRemarksIndexeddb(businessUnit: string, inspMtsn: number) {
        let auditorRemarksMemoReqDto: MemoRequestDTO = {
            "mtsn":         inspMtsn,
            "businessUnit": businessUnit
        };
        this.auditResultService.getMemoText(auditorRemarksMemoReqDto)
            .subscribe(data => {
                this.storeAuditRemarksIndexedb(this.params, data.text);
            });
    }

    getCriteriaSectionMemoTextIndexeddb(criteriaCode: CriteriaDetailsResponseDTO, criteria: SavedCriteriaListResponseDTO, i: number) {
        var resultText = null;
        var CriteriaMemo: CriteriaMemoType = {
            "criteriaCode":    criteriaCode.amResult.critCode,
            "instructionText": " ",
            "resultText":      " ",
            "instMtsn":        criteriaCode.instMtsn,
            "resultMtsn":      criteriaCode.amResult.resultMtsn
        };

        let resultMemoReqDto = {
            "mtsn":         criteriaCode.amResult.resultMtsn,
            "businessUnit": criteriaCode.amResult.origBusinessUnit
        };
        if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(resultMemoReqDto)
                .subscribe(data => {
                    CriteriaMemo.resultText = data.text;
                    resultText = data.text;
                    this.getResultInstructions(criteriaCode, CriteriaMemo, criteria, i, resultText);
                });
        } else {
            CriteriaMemo.resultText = '';
            resultText = " ";
            this.getResultInstructions(criteriaCode, CriteriaMemo, criteria, i, resultText);
        }
    }

    getResultInstructions(criteriaCode: CriteriaDetailsResponseDTO, CriteriaMemo: CriteriaMemoType, criteria: SavedCriteriaListResponseDTO, i: number, resultText: string) {
        var instructionText = null;
        let instMemoReqDto: MemoRequestDTO = {
            "mtsn":         criteriaCode.instMtsn,
            "businessUnit": criteriaCode.amResult.origBusinessUnit
        };
        if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(instMemoReqDto)
                .subscribe(data => {
                    CriteriaMemo.instructionText = data.text;
                    instructionText = data.text;
                    this.storeMemoTextIndexeddb(CriteriaMemo, criteria, i, resultText, instructionText);
                });
        } else {
            CriteriaMemo.instructionText = " ";
            instructionText = " ";
            this.storeMemoTextIndexeddb(CriteriaMemo, criteria, i, resultText, instructionText);
        }
    }

    loadAuditIdentificationDataIndexeddb(auditParams) {
        let userData = this.tipSharedService.angularDataService.getUser().getUserData();
        let request: AuditIdentificationRequestDTO = {
            "amSn":          auditParams.amsn,
            "auditTypeRev":  auditParams.auditTypeRev,
            "loginId":       userData.loginId,
            "businessUnit":  auditParams.businessUnit,
            "auditTypeCode": auditParams.auditType,
            "lockRecord":    !this.domain.isAuditReadOnly()
        };
        if (request.amSn && request.auditTypeRev && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.auditResultService.getAuditIdentificationData(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Ident Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.navigate(['/error'], {"data": data.message});
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        showModal('#warningMessAm');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true;
                        this.storeIdentificationIndexeddb(data, userData);
                    } else {
                        this.storeIdentificationIndexeddb(data, userData);
                    }
                });
        }
    }

    storeCriteriaIndexeddb(criteria: SavedCriteriaListResponseDTO) {
        var _this = this;
        var indexedDB = (window as any).indexedDB || (Window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = (window as any).IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = (window as any).IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.lang().BROWSER_DOESNT_SUPPORT_INDEXDB);
        }
        // TODO: Fix hlog usage - $log.info("criteria: " + criteria);

        var open = indexedDB.open(criteria.auditRecord.amsn, 1);

        open.onupgradeneeded = function (event) {
            var db = event.target.result;
            var store = db.createObjectStore(criteria.auditRecord.amsn, { "keypath": "dataType" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(criteria.auditRecord.amsn, "readwrite");
            var store = tx.objectStore(criteria.auditRecord.amsn);
            var addCriteria = store.add(criteria, "criteria");
            addCriteria.onsuccess = function () {
                for (var i = 0; i < criteria.criteriaDetailsResponseListDTO.length; i++) {
                    _this.getCriteriaSectionMemoTextIndexeddb(criteria.criteriaDetailsResponseListDTO[i], criteria, i);
                }
            };
        };
    }

    storeIdentificationIndexeddb(identification: AuditIdentificationResponseDTO, userData: any) {
        var indexedDB = (window as any).indexedDB || (window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = (window as any).IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = (window as any).IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.lang().BROWSER_DOESNT_SUPPORT_INDEXDB);
        }

        var open = indexedDB.open(identification.amRecord.amsn, 1);

        open.onupgradeneeded = function (event) {
            var db = event.target.result;
            var store = db.createObjectStore(identification.amRecord.amsn, { "keypath": "dataType" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(identification.amRecord.amsn, "readwrite");
            var store = tx.objectStore(identification.amRecord.amsn);

            var addIdentification = store.add(identification, "identification");

            var addUser = store.add(userData.loginId, "user");
        };
    }

    storeAuditRemarksIndexedb(params: any, remarks: string) {
        let auditRemarks = {
            "text": remarks,
            "isMemoChanged": false
        };
        var indexedDB = (window as any).indexedDB || (window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = (window as any).IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = (window as any).IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.lang().BROWSER_DOESNT_SUPPORT_INDEXDB);
        }
        var open = indexedDB.open(params.amsn, 1);

        open.onupgradeneeded = function (event) {
            var db = event.target.result;
            var store = db.createObjectStore(params.amsn, { "keypath": "dataType" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(params.amsn, "readwrite");
            var store = tx.objectStore(params.amsn);

            var addremarks = store.add(auditRemarks, "auditRemarks");
        };
    }

    storeMemoTextIndexeddb(memo: CriteriaMemoType, criteria: SavedCriteriaListResponseDTO, i: number, resultText: string, instructionText: string) {
        var indexedDB = (window as any).indexedDB || (window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = (window as any).IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = (window as any).IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.lang().BROWSER_DOESNT_SUPPORT_INDEXDB);
        }
        var open = indexedDB.open(criteria.auditRecord.amsn, 1);

        open.onupgradeneeded = function (event) {
            var db = event.target.result;
            var store = db.createObjectStore(criteria.auditRecord.amsn, { "keypath": "dataType" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(criteria.auditRecord.amsn, "readwrite");
            var store = tx.objectStore(criteria.auditRecord.amsn);

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function (C) {
                var data = C.target.result;

                data.criteriaDetailsResponseListDTO[i].memo = memo;

                var test = memo.resultText;

                data.criteriaDetailsResponseListDTO[i].memo.resultText = resultText;
                data.criteriaDetailsResponseListDTO[i].memo.instructionText = instructionText;

                var addMemo = store.put(data, "criteria");
                // TODO: Fix hlog usage - $log.info("revised criteria: " + data);
            };
        };
    }

    storedbNames(params) {
        var indexedDB = (window as any).indexedDB || (window as any).mozIndexedDB || (window as any).webkitIndexedDB || (window as any).msIndexedDB;
        window.IDBTransaction = (window as any).IDBTransaction || (window as any).webkitIDBTransaction || (window as any).msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = (window as any).IDBKeyRange || (window as any).webkitIDBKeyRange || (window as any).msIDBKeyRange;

        var open = indexedDB.open("offlineAudit", 1);

        open.onupgradeneeded = function (event) {
            var db = event.target.result;
            var store = db.createObjectStore("offlineAudit", { "keypath": "audit" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction("offlineAudit", "readwrite");
            var store = tx.objectStore("offlineAudit");

            var addName = store.add(params.amsn, params.amsn);
            // TODO: Fix hlog usage - $log.info('storedbNames - params: ', params);
            //downloadlink
            addName.onsuccess = function () {
                var pathname = window.location.pathname; // Returns path only
                var url = window.location.href;
                var test = '';
                var fields = url.split("/");
                if (fields[3].toLowerCase() === "tipqaweb" ) {
                    test = "[InternetShortcut] \n URL=" + fields[0] + "//" + fields[1] + fields[2] + "/TipQAWeb/views/offlineAuditFallback.html";
                } else {
                    test = "[InternetShortcut] \n URL=" + fields[0] + "//" + fields[1] + fields[2] + "/app/components/auditProcess/offlineAudit/offlineAuditFallback.html";
                }
                var hiddenElement = document.createElement('a');

                hiddenElement.href = 'data:attachment/text,' + encodeURI(test);
                hiddenElement.target = '_blank';
                hiddenElement.download = 'offlineaudit_' + params.amsn + '.URL';
                hiddenElement.click();
            };
        };
    }

    //CA Generation
    checkForCaRequired() {
        let isCaRequired = false;
        let displayGenerateCa = false;
        this.convertToTorFValues();
        if (this.auditCriteriaGridData()) {
            for (let i = 0;i < this.auditCriteriaGridData().length;i++) {
                if (this.auditCriteriaGridData()[i].amResult.caRequired == "T") {
                    this.auditCriteriaGridData()[i].amResult.caRequired = "T";
                    if (this.auditCriteriaGridData()[i].amResult.caNumber == null || this.auditCriteriaGridData()[i].amResult.caNumber === "") {
                        isCaRequired = true;
                        break;
                    }
                } else {
                    this.auditCriteriaGridData()[i].amResult.caRequired = "F";
                }
            }
            if (this.isRecordViewOnly == false && isCaRequired == true) {
                if (this.auditCriteriaAndDetails.caPwadmin.allowDocumentCreation == "T" && this.auditCriteriaAndDetails.auditRecord.auditStatus == "S") {
                    displayGenerateCa = true;
                }
            } else {
                displayGenerateCa = false;
            }
        }
        this.setCaRequired(displayGenerateCa);
        return displayGenerateCa;
    }

    convertToTorFValues() {
        // Somehow it will setting caRequired to "true" or "false". Have to convert back to T and F
        if (this.auditCriteriaGridData()) {
            for (let i = 0;i < this.auditCriteriaGridData().length;i++) {
                let value: any = this.auditCriteriaGridData()[i].amResult.caRequired;
                if (value === "T" || value === true) {
                    this.auditCriteriaGridData()[i].amResult.caRequired = "T";
                } else {
                    this.auditCriteriaGridData()[i].amResult.caRequired = "F";
                }
            }
        }
    }

    generateCA() {
        let element: CriteriaDetailsResponseDTOModified[] = [];
        const gridData = this.auditCriteriaGridData();
        for (let i = 0;i < gridData.length;i++) {
            if (gridData[i].amResult.caRequired == "T") {
                if (gridData[i].amResult.caNumber == null || gridData[i].amResult.caNumber == "") {
                    element.push(gridData[i]);
                }
            }
        }

        this.generatingCaSelectListGridConfig = this.getGeneratingCaSelectListGrid();
        this.generatingCaSelectListGridData.set(element);
        showModal('#generateCaSelect');
    }

    getGeneratingCaSelectListGrid() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.generatingCaSelectListGridContainer); //Load default config from Grid Component
        gridConfig.selection = { "mode": "multiple" };
        gridConfig.columns = this.auditResultService.getGeneratingCaSelectGridColumns(this.lang());
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.generatingCaSelectListGridComponent().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick(e) ) {
                    this.generatingCaSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            // TODO: Fix hlog usage - $log.info('onKeyDown', e.event.key);
            switch ( e.event.key ) {
                case "Enter":
                    e.handled = true;
                    this.generatingCaSelectOKClick();
                    break;
                case "Escape":
                    e.handled = true;
                    hideModal('#generateCaSelect');
                    break;
            }
        };

        return gridConfig;
    }

    generatingCaSelectOKClick() {
        let dataGrid = this.generatingCaSelectListGridComponent().getGridInstance();
        let selectedCriterias = dataGrid.getSelectedRowsData();
        if (selectedCriterias?.length > 0) {
            hideModal('#generateCaSelect');
            this.caTypeListGridData.set([]);
            this.caTypeListGridConfig = this.getCaTypeListGrid();
            let request: CaTypesRequestDTO = {
                "moduleCode":   "AM",
                "typeCode":     this.auditCriteriaAndDetails.amType.auditTypeCode,
                "typeRev":      this.auditCriteriaAndDetails.amType.typeRev,
                "businessUnit": this.userData.businessUnit
            };

            this.auditResultService.getCaTypesToGenerateCa(request)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal('#warningMessAm');
                    } else {
                        this.caTypeListGridData.set(data.caTypes);
                        showModal('#CaTypeSelect');
                    }
                    for (let selectedCrit of selectedCriterias) {
                        this.getCriteriaSectionMemoText(selectedCrit);
                    }
                });
        }
    }

    getCaTypeListGrid() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caTypeListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.auditResultService.getCaTypeListGridColumns(this.lang());
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.caTypeListGridComponent().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick(e) ) {
                    this.caTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            // TODO: Fix hlog usage - $log.info('onKeyDown', e.event.key);
            switch ( e.event.key ) {
                case "Enter":
                    e.handled = true;
                    this.caTypeSelectOKClick();
                    break;
                case "Escape":
                    e.handled = true;
                    hideModal('#CaTypeSelect');
                    break;
            }
        };
        gridConfig.stateStoring = this.caTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.caTypeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    caTypeSelectOKClick() {
        this.generateLinkedCA();
    }

    loadCustomElementsforCA () {
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     this.domain.getAmType().amTypeKey,
            "moduleRev":    this.domain.getAmType().typeRev,
            "moduleSn":     this.domain.amRecord.amsn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "AM",
            "screenName":   "auditIdentification"
        };
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.auditResultService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (!message) {
                    this.customDataDivArrayforCA = [];
                    if (data.elements && data.elements.length > 0) {
                        for (let i = 0; i < data.elements.length; i++) {
                            if (data.elements[i].canFlowOver == "T") {
                                this.customDataDivArrayforCA.push(data.elements[i].elementId);
                            }
                        }
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    loadCustomElementsDataforCA() {
        this.customElementsDataforCA = [];
        //No need to call if there are no custom elements in screen
        if (this.domain.amRecord && this.domain.amRecord.amsn && this.customDataDivArrayforCA && this.customDataDivArrayforCA.length > 0) {
            let params: AmCustomDataGetRequestDTO = {
                "elementId":    this.customDataDivArrayforCA,
                "amsn":         this.domain.amRecord.amsn,
                "screenName":   "auditIdentification",
                "businessUnit": this.domain.amRecord.businessUnit
            };
            return firstValueFrom(this.auditResultService.getSavedCustomElementDataForAm(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.customElementsData) {
                        this.customElementsDataforCA = data.customElementsData;
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    saveCustomElementsAttachment() {
        if (this.customElementsDataforCA && this.customElementsDataforCA.length > 0) {
            let processPromiseList = [];
            for (let index = 0; index < this.customElementsDataforCA.length; index++) {
                this.attachmentGrp = 0;
                if (this.customElementsDataforCA[index].attachmentGrp > 0) {
                    let promise = this.copyAttachmentGrpFrmCustomData(this.customElementsDataforCA[index], "AM").then(()=>{
                        this.customElementsDataforCA[index].attachmentGrp = this.attachmentGrp;
                    });
                    processPromiseList.push(promise);
                }
            }
            return Promise.all(processPromiseList).then(()=>{
                return Promise.resolve([]);
            });
        } else {
            return Promise.resolve([]);
        }
    }

    copyAttachmentGrpFrmCustomData (element, moduleType: string) {
        let customDataFromAttachSettings  = {
            "moduleType":    "G",
            "businessUnit":  "",
            "attachmentGrp": 0
        };
        let customDataToAttachSettings = {
            "moduleType":    "CA",
            "businessUnit":  this.userData.businessUnit,
            "attachmentGrp": 0
        };

        customDataFromAttachSettings.businessUnit = element.businessUnit;
        customDataFromAttachSettings.moduleType = moduleType || "CA";
        customDataFromAttachSettings.attachmentGrp = element.attachmentGrp || 0;

        let responsePromise = Promise.resolve();
        if ( customDataFromAttachSettings.attachmentGrp != 0 ) {
            let copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {
                    "moduleType": customDataFromAttachSettings.moduleType,
                    "rStatus": "A",
                    "businessUnit": customDataFromAttachSettings.businessUnit,
                    "attachmentGrp": customDataFromAttachSettings.attachmentGrp
                },
                "copyToAttachmentDTO":   {
                    "moduleType": customDataToAttachSettings.moduleType,
                    "rStatus": "A",
                    "businessUnit": customDataToAttachSettings.businessUnit,
                    "attachmentGrp": customDataToAttachSettings.attachmentGrp
                }
            };
            responsePromise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments( copyAttachmentsDTO ))
                .then( data => {
                    this.attachmentGrp = data;
                });
        }
        return responsePromise;
    }

    generateLinkedCA() {
        this.loadCustomElementsforCA().then(() => {
            this.loadCustomElementsDataforCA().then(() => {
                this.saveCustomElementsAttachment().then(async () => {
                    let dataGridCaType = this.caTypeListGridComponent().getGridInstance();
                    let selectedRowCaType = dataGridCaType.getSelectedRowsData();
                    if (selectedRowCaType && selectedRowCaType.length > 0) {
                        hideModal("#CaTypeSelect");
                        let caObj = {
                            "typeRev":          selectedRowCaType[0].typeRev,
                            "modLinkFrom":      "AM",
                            "modLinkSn":        this.auditCriteriaAndDetails.auditRecord.amsn,
                            "businessUnit":     this.userData.businessUnit,
                            "caSummary":        '',
                            "caPn":             '',
                            "caPo":             '',
                            "caLn":             0,
                            "releaseNum":       0,
                            "mfgPartNumber":    '',
                            "caCommodity":      '',
                            "caSupPn":          '',
                            "caLotQty":         0,
                            "caQtyInsp":        0,
                            "caQtyNc":          0,
                            "caBuyer":          '',
                            "caInspector":      this.userData.loginId,
                            "caType":           selectedRowCaType[0].type,
                            "caSupplier":       this.auditCriteriaAndDetails.auditRecord.supplier,
                            "siteCode":         this.auditCriteriaAndDetails.auditRecord.siteCode,
                            "caRev":            '',
                            "caWhoResp":        this.userData.loginId,
                            "caLocation":       this.auditCriteriaAndDetails.auditRecord.location,
                            "caFactoryCode":    this.auditCriteriaAndDetails.auditRecord.factoryCode,
                            "fracasIdentifier": this.auditCriteriaAndDetails.auditRecord.fracasIdentifier,
                            "caProject":        this.auditCriteriaAndDetails.auditRecord.project,
                            "caProgramcode":    this.auditCriteriaAndDetails.auditRecord.programCode
                        };
                        let caRecordDataInfo = {
                            "loginId":          this.userData.loginId,
                            "isCaCreating":     true,
                            "isCaUpdating":     false,
                            "isCaDeleting":     false,
                            "correct":          caObj,
                            "typeRev":          selectedRowCaType[0].typeRev,
                            "modLinkFrom":      "AM",
                            "modLinkSn":        this.auditCriteriaAndDetails.auditRecord.amsn,
                            "businessUnit":     this.userData.businessUnit,
                            "caSummary":        '',
                            "caPn":             '',
                            "caPo":             '',
                            "caLn":             0,
                            "releaseNum":       0,
                            "mfgPartNumber":    '',
                            "caCommodity":      '',
                            "caSupPn":          '',
                            "caLotQty":         0,
                            "caQtyInsp":        0,
                            "caQtyNc":          0,
                            "caBuyer":          '',
                            "caInspector":      this.userData.loginId,
                            "caType":           selectedRowCaType[0].type,
                            "caSupplier":       this.auditCriteriaAndDetails.auditRecord.supplier,
                            "siteCode":         this.auditCriteriaAndDetails.auditRecord.siteCode,
                            "caRev":            '',
                            "caWhoResp":        this.userData.loginId,
                            "caLocation":       this.auditCriteriaAndDetails.auditRecord.location,
                            "caFactoryCode":    this.auditCriteriaAndDetails.auditRecord.factoryCode,
                            "fracasIdentifier": this.auditCriteriaAndDetails.auditRecord.fracasIdentifier,
                            "caProject":        this.auditCriteriaAndDetails.auditRecord.project,
                            "caProgramcode":    this.auditCriteriaAndDetails.auditRecord.programCode
                        };
                        let dataGrid = this.generatingCaSelectListGridComponent().getGridInstance();
                        let selectedCriterias = dataGrid.getSelectedRowsData();
                        let amResultList = [];
                        if (selectedCriterias) {
                            for (let i = 0; i < selectedCriterias.length; i++) {
                                amResultList.push(selectedCriterias[i].amResult);
                            }
                        }

                        let params: CreateLinkedCAFromAMRequestDTO = {
                            "caRecordDataInfo": caRecordDataInfo,
                            "calineList":       await this.generateCalineDList(),
                            "amResultList":     amResultList,
                            "customElementsData": null
                        };

                        if (this.customElementsDataforCA && this.customElementsDataforCA.length > 0) {
                            params.customElementsData = this.customElementsDataforCA;
                        }

                        this.auditResultService.createLinkedCA(params).subscribe(data => {
                            if (data.message) {
                                this.warningMessage = data.message;
                                showModal('#warningMessAm');
                            } else {
                                let stateParams = {
                                    "caParams":               data,
                                    "amIdentificationParams": this.params
                                };
                                this.navigate(['/app/correctiveaction/caidentification'], stateParams);
                            }
                        });
                    }
                });
            });
        });
    }

    getLetterFromNumber(currentNumber: number) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    async createInstResultCombinedAttachmentGrp(listToPopulateWithAttachmentGrp: any[], criteriaList: any[]) {
        let allAttachListToCombine: CombineAttachmentRequestDTO[] = [];

        for (let i = 0;i < criteriaList.length;i++) {
            let attachListToCombine: AttachmentRequestDTO[] = [];
            if (this.auditCriteriaAndDetails.amType.passCritInstToCa == 'T') {
                let attachment = {
                    attachmentGrp:  criteriaList[i].amResult ? criteriaList[i].amResult.instAttachmentGrp : 0,
                    businessUnit:   criteriaList[i].amResult ? criteriaList[i].amResult.businessUnit : "",
                    moduleType:     "AM"
                };
                attachListToCombine.push(attachment);

                attachment = {
                    attachmentGrp:  criteriaList[i].amResult ? criteriaList[i].amResult.resultAttachmentGrp : 0,
                    businessUnit:   criteriaList[i].amResult ? criteriaList[i].amResult.businessUnit : "",
                    moduleType:     "AM"
                }
                attachListToCombine.push(attachment);
                let list: CombineAttachmentRequestDTO = {
                    attachListToCombine: attachListToCombine,
                    destBusinessUnit:    criteriaList[i].amResult? criteriaList[i].amResult.businessUnit : "",
                    destModuleType:      "CA"
                }
                allAttachListToCombine.push(list);
            }

        }

        if (allAttachListToCombine.length > 0) {
            let params: AllCombineAttachmentRequestDTO = {
                allAttachListToCombine: allAttachListToCombine}
            const data = await firstValueFrom(this.auditResultService.getCombinedAttachmentGrp(params));
            let combinedAttachGrpList = data.combinedAttachmentGrpList;
            for ( let i = 0; i < criteriaList.length; i++) {
                listToPopulateWithAttachmentGrp[i].attachmentGrp = combinedAttachGrpList[i];
            }
        }
    }

    async generateCalineDList() {
        let dataGrid = this.generatingCaSelectListGridComponent().getGridInstance();
        let selectedCriterias = dataGrid.getSelectedRowsData();

        let caLineDList = [];
        for (let i = 0;i < selectedCriterias.length;i++) {
            let descriptionText = "";
            if (this.auditCriteriaAndDetails.amType.passCritInstToCa == 'T') {
                if (selectedCriterias[i].instructionText && selectedCriterias[i].instructionText.trim() != "") {
                    descriptionText = "Instructions: " + '\n' + selectedCriterias[i].instructionText;
                }
                if (selectedCriterias[i].resultText && selectedCriterias[i].resultText.trim() != "") {
                    descriptionText = descriptionText + '\n' + "Result: " + '\n' + selectedCriterias[i].resultText;
                }
            }
            let caLineObject = {
                "casn":                       0,
                "caLetter":                   this.getLetterFromNumber(i),
                "discrepMtsn":                0,
                "revisedBy":                  null,
                "revisedDate":                null,
                "popupComplete":              'F',
                "attachmentGrp":              0,
                "caCategory":                 '',
                "businessUnit":               this.userData.businessUnit,
                "revision":                   1,
                "isTextRevised":              'T',
                "processCode":                '',
                "caLetterOrd":                0,
                "isPopupRevised":             'F',
                "isAttachmentRevised":        'F',
                "eraImplemented":             'F',
                "eraPerformedBy":             '',
                "dateEraComplete":            null,
                "eraMtsn":                    0,
                "eraAttachmentGrp":           0,
                "isEraTextRevised":           'F',
                "isEraAttachmentRevised":     'F',
                "containImplemented":         'F',
                "containPerformedBy":         '',
                "dateContainComplete":        null,
                "containMtsn":                0,
                "containAttachmentGrp":       0,
                "isContainTextRevised":       'F',
                "isContainAttachmentRevised": 'F',
                "d2ProblemDefined":           'F',
                "dateContainmentDue":         null,
                "isLetterDeleted":            'F',
                "defectLocation":             '',
                "riskCompleted":              'F',
                "riskCompletedBy":            '',
                "dateRiskCompleted":          null,
                "riskMtsn":                   0,
                "riskAttachmentGrp":          0,
                "isRiskTextRevised":          'F',
                "isRiskAttachmentRevised":    'F',
                "riskAssessmentLevel":        '',
                "descriptionText":            descriptionText
            };
            caLineDList.push(caLineObject);
        }

        await this.createInstResultCombinedAttachmentGrp(caLineDList, selectedCriterias);

        return caLineDList;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    getDefaultContacts() {
        let selected = this.domain.getSelectedListRow();
        if (selected && selected.supplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     selected.supplier,
                "siteCode":     this.isNullOrEmpty(selected.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : selected.siteCode,
                "businessUnit": selected.businessUnit
            };
            this.auditResultService.getSupplierDefaultContacts(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.lang().VIEW_PERSON_APPR_GRP;
                    showModal('#warningMessAm');
                } else {
                    this.domain.defaultContacts = [];
                    if ( data.contactList.length > 0 ) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if ( data.contactList[1] ) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    reassignAmPrompt() {
        if ( this.isNullOrEmpty(this.uiDataSource().amsn) || this.uiDataSource().amsn == 0 ) {
            this.warningMessage = this.lang().SAVE_BEFORE_REASSIGN;
            showModal('#warningMessAm');
            return;
        }
        this.lockAuditRecord(this.uiDataSource().amsn).then(data => {
            if (this.domain.selectedListRow.amsn == this.domain.lockedSn() ) {
                this.reassignmentSupplier = this.uiDataSource().supplier;
                this.reassignmentSiteCode = this.uiDataSource().siteCode;
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.amRecord.supplier, this.domain.amRecord.siteCode, true, true, true);
                this.reassignFindFormSettings = {
                    fromModule: "AM",
                    approvalOnly: false,
                    supplierRestObj,
                    parentType: this.uiDataSource().auditType,
                    showCCLoginFld: false
                }
                this.reassigneeFindForm.loadComponent().then(component => {
                    component.openReassignModal(false, supplierRestObj)
                });
            } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelReassignModal() {
        this.unlockAudit();
    }

    reassignAm(event: ReassignFindFormReassignEvent) {
        let toWho = event.newWhoResp;
        if (!this.isNullOrEmpty(this.domain.amRecord.assignedTo) && this.domain.amRecord.assignedTo == toWho) {
            this.warningMessage = this.lang().SAME_WHO_RESP_REASSIGN_WARN;
            showModal('#warningMessAm');
            this.unlockAudit();
        } else if (!this.isNullOrEmpty(this.uiDataSource().amsn) && this.uiDataSource().amsn != 0) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    toWho,
                "supplier":                   this.uiDataSource().supplier,
                "siteCode":                   this.uiDataSource().siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode
            };
            this.auditResultService.validateDocumentReassignmentUser(validationParams).subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockAudit();
                } else if (!data.valid) {
                    this.warningMessage = this.lang().INVALID_REASSIGNMENT;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockAudit();
                } else {
                    let params = {
                        "amsn":     this.uiDataSource().amsn,
                        "assignTo": toWho
                    };
                    this.auditResultService.reassignAudit(params).subscribe(data =>{
                        // TODO: Fix hlog usage - $log.info("reassignAm: " + data);
                        // TODO: Fix hlog usage - $log.info("message: " + data.message);
                        if (data.message) {
                            this.warningMessage = this.lang()[data.message];
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.applyMenuItemAccess();
                            this.warningMessage = this.lang().RECORD_REASSIGNED + " " + data.assignedTo;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        this.unlockAudit();
                    });
                }
            })
        } else {
            this.warningMessage = this.lang().SAVE_BEFORE_REASSIGN;
            showModal('#warningMessAm');
            this.unlockAudit();
        }
    }

    inputChanged() {
        let dataGrid = this.auditCriteriaGridComponent().getGridInstance();
        let selRowData = dataGrid.getSelectedRowsData();
        if (selRowData && selRowData[0]) {
            this.dataChanged = true;
            this.unsavedDataIsOk = false;
        }
    }

    unsavedDataOk() {
        this.unsavedDataIsOk = true;
    }

    drilldownRevisedBy(index: number) {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let dataGrid = this.auditCriteriaGridComponent().getGridInstance();
            let key = dataGrid.getKeyByRowIndex(index);
            if (key) {
                dataGrid.byKey(key).then(data => {
                    this.viewInfoDrilldown(data.amResult.whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                });
            }
        }, 0);
    }

    canMarkApproved() {
        if (!this.auditCriteriaAndDetails || !this.auditCriteriaAndDetails.amType || !this.domain.amPwadmin || !this.domain.amRecord) {
            return false;
        }
        let amType = this.auditCriteriaAndDetails.amType;
        if (this.domain.amRecord.auditStatus != 'S' || amType.reqApprovalBeforeComplete != 'T' || this.domain.amPwadmin.allowAuditApprove != 'T' || this.params.auditApproved == 'T' || this.domain.isAuditReadOnly()) {
            return false;
        }
        return true;
    }

    updateApprovalChanges (data) {
        this.params.auditApproved = data.auditApproved;
        this.params.whoApproved = data.whoApproved;
        this.params.dateApproved = data.dateApproved;
        this.params.whoModified = data.whoModified;
        this.params.dateModified = data.dateModified;

        //Update Am Record as well
        this.domain.amRecord.auditApproved = data.auditApproved;
        this.domain.amRecord.whoApproved = data.whoApproved;
        this.domain.amRecord.dateApproved = data.dateApproved;
        this.domain.amRecord.whoModified = data.whoModified;
        this.domain.amRecord.dateModified = data.dateModified;
        if(this.params?.auditApproved == 'T'){
           setTimeout(() => {
            this.setAuditReadOnlyWhenApproved();
        }, 0);
        }else{
            setTimeout(() => {
                this.setAuditInEditModeWhenUnapproved();
            }, 0);  
        }
        
    }

    updateApproved(req: AmApprovalRequestDTO) {
        this.auditResultService.setAuditApproval(req).subscribe( data => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal('#warningMessAm');
            } else {
                this.updateApprovalChanges(data);
            }
        });
    }

    markApproved() {
        let req = {
            "amsn": this.params.amsn,
            "businessUnit": this.params.businessUnit,
            "auditApproved": 'T',
            "whoApproved": this.userData.loginId
        };
        this.updateApproved(req);
    }

    canMarkUnapproved() {
        if (this.auditCriteriaAndDetails && this.auditCriteriaAndDetails.amType) {
            let amType = this.auditCriteriaAndDetails.amType;
            if ((this.domain.amRecord.auditStatus != 'S' && this.domain.amRecord.auditStatus != 'C') || amType.reqApprovalBeforeComplete != 'T' || this.domain.amPwadmin.allowAuditUnapprove != 'T' || this.params.auditApproved != 'T') {
                return false;
            }
            return true;
        }
    }

    markUnapproved() {
        let req = {
            "amsn": this.params.amsn,
            "businessUnit": this.params.businessUnit,
            "auditApproved": 'F'
        };
        this.updateApproved(req);
    }

    dataModified() {
        this.recChanged();
    }

    recChanged() {
        this.markRecordChanged();
        //Lock the record
        if (this.uiDataSource().amsn && this.domain.lockedSn() != this.uiDataSource().amsn) {
            super.lockAuditRecord(this.uiDataSource().amsn);
        }
        this.refreshDataSource.update(v => v + 1);
    }

    //Audit Objective/ memo Text
    insertMemoText(event?: Event, element?: TipQaUiElement) {
        if (this.isFromAmUIConfig) {
            return;
        }
        let copyToAttachmentDTO = {
            "moduleType":    element.id == 'auditorsRemarks' ? this.auditorsRemarksAttachSettings.moduleType : this.resultAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  element.id == 'auditorsRemarks' ? this.auditorsRemarksAttachSettings.businessUnit : this.resultAttachSettings.businessUnit,
            "attachmentGrp": element.id == 'auditorsRemarks' ? this.auditorsRemarksAttachSettings.attachmentGrp : this.resultAttachSettings.attachmentGrp
        };
        this.standartTextAppliesTo = element.id == 'auditorsRemarks' ? 'appliesToAmResult' : 'appliesToAmCriteria';
        this.openStandardTextFindForm(copyToAttachmentDTO);
    }

    openStandardTextFindForm(copyToAttachmentDTO: any) {
        this.standardTextFindForm.loadComponent().then(component => {
            component.showFindForm(false, copyToAttachmentDTO, this.standartTextAppliesTo)
        });
    }

    standardTextFindFormGridClickOK(selectedRows: StandardTextFindFormOkClickEvent): void {
        let memo = selectedRows.memoText;
        let attachmentGrp = selectedRows.attachmentGrp;
        let attachmentGrpUpdated = selectedRows.attachmentGrpUpdated;
        if (this.standartTextAppliesTo == 'appliesToAmResult') {
            const currentRemarks = this.uiDataSource().auditorsRemarks;
            this.uiDataSource.update(src => ({...src, auditorsRemarks: !isNullOrEmptyString(currentRemarks) ? currentRemarks + "\n" + memo : memo}));
            if (attachmentGrpUpdated) {
                this.auditorsRemarksAttachSettings.attachmentGrp = attachmentGrp;
            }
        } else {
            const currentResultText = this.uiDataSource().resultText;
            this.uiDataSource.update(src => ({...src, resultText: !isNullOrEmptyString(currentResultText) ? currentResultText + "\n" + memo : memo}));
            if (attachmentGrpUpdated) {
                this.saveResultAttachments(attachmentGrp);
            }
        }

        this.recChanged();
    }

    openInsertCriteria() {
        this.insertCriteriaObj = {};
        showModal('#amInsertCriteria');
    }

    insertCriteriaType(common: boolean) {
        // TODO: Fix hlog usage - $log.info("insertCriteriaType common: ", common);
        this.insertCriteriaObj = {};
        this.insertCriteriaObj.insertCommon = common;
        this.insertCriteriaObj.insertBlank = !common;
    }

    deleteCriteria() {
        // TODO: Fix hlog usage - $log.info("deleteCriteria");
        if (!this.objectIsEmpty(this.selRowData) && this.selRowData.amResult && this.selRowData.amResult.amResultPk && (this.selRowData.amResult.critType == 'X' || this.selRowData.amResult.critType == 'I')) {
            this.tipSharedService.messageDialogBoxService.show("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "amResultPk": this.selRowData.amResult.amResultPk
                    };
                    this.auditResultService.deleteBlankResult(params).subscribe( data => {
                        // TODO: Fix hlog usage - $log.info("deleteBlankResult: ", data);
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data.success) {
                            let dataGrid = this.auditCriteriaGridComponent().getGridInstance();
                            if (!this.objectIsEmpty(this.selRowData)) {
                                let index = dataGrid.getRowIndexByKey(this.selRowData);
                                if (index > -1) {
                                    this.auditCriteriaGridData.update(data => {
                                        const newData = [...data];
                                        newData.splice(index, 1);
                                        return newData;
                                    });
                                }
                            }
                        } else {
                            this.tipSharedService.messageDialogBoxService.show("FAILED_TO_DELETE", this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    });
                }
            });
        } else {
            // shouldn't get here, ever
            this.tipSharedService.messageDialogBoxService.show("CANNOT_DELETE", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    editCriteria(val: boolean) {
        // TODO: Fix hlog usage - $log.info("editCriteria val: ", val);
        this.insertCriteriaObj = {};
        if ( val == true ) {
            this.insertCriteriaObj.editBlank = true;
        } else {
            this.insertCriteriaObj.editInstructions = true;
            let instMemoReqDto = {
                "mtsn":         this.selRowData.amResult.blankInstMtsn,
                "businessUnit": this.selRowData.amResult.origBusinessUnit
            };
            if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0 && this.selRowData.amResult.critType == 'X') {
                this.auditResultService.getMemoText(instMemoReqDto)
                    .subscribe(data => {
                        this.insertCriteriaObj.blankInstructions = data.text;
                    });
            }
        }
    }

    changedMemotext() {
        // TODO: Fix hlog usage - $log.info("changedMemotext");
    }

    insertCriteriaDone() {
        // TODO: Fix hlog usage - $log.info("insertCriteriaDone: ", this.insertCriteriaObj);
        if ( this.insertCriteriaObj.commonCriteria) {
            if (!this.insertCriteriaObj.crit || this.insertCriteriaObj.crit.critCode != this.insertCriteriaObj.commonCriteria) {
                // get the common criteria
                let params: FindFormCommonCriteriaRequestDTO = {
                    "businessUnit": this.userData.businessUnit,
                    "critCode":     this.insertCriteriaObj.commonCriteria
                };
                this.auditResultService.findCommonCriteriaAmList(params).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info("findCommonCriteriaAmList: ", data);
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.commonCriteriaList && data.commonCriteriaList.length > 0) {
                        //
                        this.insertCriteriaObj.crit = data.commonCriteriaList[0];
                        this.createCommonRow();
                    } else {
                        this.tipSharedService.messageDialogBoxService.show("COMM_CRIT_NOT_FOUND", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            } else {
                // we have that info, go ahead and insert
                this.createCommonRow();
            }
        } else if ( this.insertCriteriaObj.blankCriteria != null ) {
            let params = {
                "amsn":                this.domain.auditIdentificationTabParams.amsn,
                "blankCritDesc":       this.insertCriteriaObj.blankCriteria,
                "blankInstMtsn":       0,
                "blankInstructions":   "",
                "critSn":              0,
                "critCode":            this.selRowData.amResult.critCode,
                "critCodeOrder":       this.auditCriteriaGridData() ? this.auditCriteriaGridData().length + 1 : this.selRowData.amResult.critCodeOrder,
                "critGroupOrder":      this.selRowData.amResult.critGroupOrder,
                "critRev":             null,
                "critType":            "X",
                "passFailCode":        null,
                "score":               null,
                "operationStatus":     "",
                "caRequired":          "F",
                "caNumber":            null,
                "instAttachmentGrp":   0,
                "resultAttachmentGrp": 0,
                "businessUnit":        this.userData.businessUnit,
                "origBusinessUnit":    this.userData.businessUnit,
                "amCommCritPk":        0
            };
            this.newRow( params );
        } else if ( this.insertCriteriaObj.blankDescription ) {
            let params: UpdateBlankResultRequestDTO = {
                "amResultPk":        this.selRowData.amResult.amResultPk,
                "blankCritDesc":     this.insertCriteriaObj.blankDescription,
                "blankInstructions": ""
            };
            this.auditResultService.updateBlankResult(params).subscribe( data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( !data.isSuccess) {
                    this.tipSharedService.messageDialogBoxService.show("UPDATE_FAILED", this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.selRowData.amResult = data.amResult;
                    this.selRowData.critDesc = data.amResult.blankCritDesc;
                    this.uiDataSource.update(src => ({...src, revision: data.amResult.revision, revisionDate: data.amResult.revisionDate}));
                }
            });
        } else if ( this.insertCriteriaObj.blankInstructions ) {
            let params: UpdateBlankResultRequestDTO = {
                "amResultPk":        this.selRowData.amResult.amResultPk,
                "blankCritDesc":     "",
                "blankInstructions": this.insertCriteriaObj.blankInstructions
            };
            this.auditResultService.updateBlankResult(params).subscribe( data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( !data.isSuccess) {
                    this.tipSharedService.messageDialogBoxService.show("UPDATE_FAILED", this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.selRowData.amResult = data.amResult;
                    this.uiDataSource.update(src => ({
                        ...src,
                        instructionText: this.insertCriteriaObj.blankInstructions,
                        revision: data.amResult.revision,
                        revisionDate: data.amResult.revisionDate
                    }));
                }
            });
        }
    }

    createCommonRow() {
        let params: AuditResultAddRequestDTO = {
            "amsn":                this.domain.auditIdentificationTabParams.amsn,
            "blankCritDesc":       "",
            "blankInstMtsn":       0,
            "blankInstructions":   "",
            "critSn":              this.insertCriteriaObj.crit.critSn,
            "critCode":            this.insertCriteriaObj.crit.critCode,
            "critCodeOrder":       this.insertCriteriaObj.crit.critCodeOrder,
            "critGroupOrder":      this.insertCriteriaObj.crit.critGroupOrder,
            "critRev":             this.insertCriteriaObj.crit.critRev,
            "critType":            "Common",
            "passFailCode":        null,
            "score":               null,
            "operationStatus":     "",
            "caRequired":          "F",
            "caNumber":            null,
            "instAttachmentGrp":   0,
            "resultAttachmentGrp": 0,
            "businessUnit":        this.userData.businessUnit,
            "origBusinessUnit":    this.insertCriteriaObj.crit.businessUnit,
            "amCommCritPk":        this.insertCriteriaObj.crit.amCommCritPk
        };
        this.newRow( params );
    }

    newRow(params: AuditResultAddRequestDTO) {
        this.auditResultService.addAuditResult( params ).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("addAuditResult: ", data);
            let dto = data;
            let dataGrid = this.auditCriteriaGridComponent().getGridInstance();
            let selRowData = dataGrid.getSelectedRowsData();
            if (selRowData && selRowData[0]) {
                let index = dataGrid.getRowIndexByKey(selRowData[0]);
                if (index > -1 && index < (this.auditCriteriaGridData().length - 1) ) {
                    index++;
                    this.auditCriteriaGridData.update(data => {
                        const newData = [...data];
                        newData.splice(index, 0, dto);
                        return newData;
                    });
                } else {
                    this.auditCriteriaGridData.update(data => [...data, dto]);
                }
            } else {
                this.auditCriteriaGridData.update(data => [...data, dto]);
            }
        });
    }

    findFormCommonCrit() {
        this.commonCriteriaFindForm.loadComponent().then(component => {
            component.showFindForm('AM', false)
        });
    }

    commonCriteriaFindFormGridClickOK(rows: CommonCriteriaFindFormEvent) {
        if(lodash.size(rows) > 0) {
            this.insertCriteriaObj.crit = rows[0];
            this.insertCriteriaObj.commonCriteria = rows[0].critCode;
        }
    }

    // memoTextFindFormGridClickOK(data) {
    //     angular.element("#memoTextQuery").modal("hide");

    //     if (this.uiDataSource.auditorsRemarks) {
    //         this.uiDataSource.auditorsRemarks = data + "\n" + this.uiDataSource.auditorsRemarks;
    //     } else {
    //         this.uiDataSource.auditorsRemarks = data;
    //     }
    //     this.recChanged();
    // }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateAmType(scope) {
        let self = scope;
        //set auditType record to edited
        self.amTypeDomain.recordEdited = true;
        self.amTypeDomain.saveDataDisable = false;
    }

    getClonedAmRecordScheduleDate(scheduledDate: Date) {
        if (this.auditCriteriaAndDetails.amType.freqType == 'D') {
            scheduledDate.setDate(scheduledDate.getDate() +
                this.auditCriteriaAndDetails.amType.freqNumber);
        } else if (this.auditCriteriaAndDetails.amType.freqType == 'W') {
            scheduledDate.setDate(scheduledDate.getDate() +
                (this.auditCriteriaAndDetails.amType.freqNumber * 7));
        } else if (this.auditCriteriaAndDetails.amType.freqType == 'M') {
            scheduledDate.setMonth(scheduledDate.getMonth() +
                this.auditCriteriaAndDetails.amType.freqNumber);
        } else if (this.auditCriteriaAndDetails.amType.freqType == 'Y') {
            scheduledDate.setFullYear(scheduledDate.getFullYear() +
                this.auditCriteriaAndDetails.amType.freqNumber);
        }
        return scheduledDate;
    }
    
    mapPfCodeToStatus() {
        this.pfCodeToStatus = new Map<string, string>();
        this.auditCriteriaAndDetails.passFailCodesListDTO.forEach(item => {
            this.pfCodeToStatus.set(item.pfCode, item.pfCodeStaus);
        });
    }

    getPfStatusFromCode(code: string | null): string | undefined {
        return this.pfCodeToStatus.get(code);
    }

    updateDmWhereUsedListForAmRecord(): void {
        let dmAttachmentBarComponent = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "auditorsRemarks");
        if (dmAttachmentBarComponent) {
            const currentSettings = dmAttachmentBarComponent.settings();
            this.auditorsRemarksAttachSettings = {
                ...this.auditorsRemarksAttachSettings,
                prevAttachGrp: this.domain.amRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                    null, "Auditor's Remarks", this.domain.amRecord.amsn)
            };
            this.domain.amRecord.attachmentGrp = this.auditorsRemarksAttachSettings.attachmentGrp;

            // Update element reference with complete settings
            // This ensures tip-qa-ui receives updated data when input signal triggers
            this.updateElementAttachmentSettings("auditorsRemarks", this.auditorsRemarksAttachSettings);

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.auditorsRemarksAttachSettings],
                dmAttachmentBarComponent.attachmentService,
                dmAttachmentBarComponent.lang()
            );
        }
    }

    updateDmWhereUsedListForCriteria(prevResultAttachmentGrp: number): void {
        let dmAttachmentBarComponent = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "resultText");
        if (dmAttachmentBarComponent) {
            const currentSettings = dmAttachmentBarComponent.settings();
            this.resultAttachSettings = {
                ...this.resultAttachSettings,
                prevAttachGrp: prevResultAttachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                    this.selRowData.amResult.critCode, "Results", this.domain.amRecord.amsn)
            };

            // Update element reference with complete settings
            // This ensures tip-qa-ui receives updated data when input signal triggers
            this.updateElementAttachmentSettings("resultText", this.resultAttachSettings);

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.resultAttachSettings],
                dmAttachmentBarComponent.attachmentService,
                dmAttachmentBarComponent.lang()
            );
        }
    }

    onScoreValueInput(): void {
        this.recChanged();
    }

    onScoreValueChanged(event: any): void {
        let dataGrid = this.auditCriteriaGridComponent().getGridInstance();
        let selRowData = dataGrid.getSelectedRowsData();
        let row = null;
        if (selRowData && selRowData[0]) {
            row = selRowData[0];
        } else {
            return;
        }
        if (event.value !== null && event.value !== undefined) {
            if (row.maxScore !== null && row.maxScore !== undefined && event.value > row.maxScore) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('THE_ENTERED_SCORE_IS_TOO_LARGE'), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (row.minScore !== null && row.minScore !== undefined && event.value < row.minScore) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('THE_ENTERED_SCORE_IS_TOO_SMALL'), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                row.amResult.score = event.value;
            }
        } else {
            row.amResult.score = null;
        }
    }

    setAuditReadOnlyWhenApproved() {
        this.gridCanEdit = false;
        this.auditorsRemarksAttachSettings.isViewOnly = true;
        $("#2").attr('contenteditable', `${false}`);
        $("#5").attr('contenteditable', `${false}`);
        const criteria = this.criteriaSectionElements();
        const result = this.resultSectionElements();
        let combinedArrayOfAllSection = [];
        if ( criteria ) {
            combinedArrayOfAllSection.push(criteria);
        }
        if ( result ) {
            combinedArrayOfAllSection.push(result);
        }
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        // Update signals after mutation
        if ( criteria ) {
            this.criteriaSectionElements.set([...criteria]);
        }
        if ( result ) {
            this.resultSectionElements.set([...result]);
        }
        this.lookUpUIElementById.get("resultText").isReadOnly = true;
        this.resultAttachSettings.isViewOnly = true;
        this.refreshDataSource.update(v => v + 1);
        this.setGridConfigForCriteriaGrid();

    }

    setAuditInEditModeWhenUnapproved(){
        // Check if audit is completed and user doesn't have permission to edit completed audits
        if (this.domain.amRecord && this.domain.amRecord.auditStatus == "C" &&
            (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().editCompletedAudit == 'F')) {
            this.setAuditReadOnlyWhenApproved();
            return;
        }
        this.gridCanEdit = true;
        this.domain.isAuditReadOnly.set(false);
        this.auditorsRemarksAttachSettings.isViewOnly = false;
        $("#2").attr('contenteditable', `${true}`);
        $("#5").attr('contenteditable', `${true}`);
        this.resultAttachSettings.isViewOnly = false;
        const criteria = this.criteriaSectionElements();
        const result = this.resultSectionElements();
        let combinedArrayOfAllSection = [];
        if (criteria) {
            combinedArrayOfAllSection.push(criteria);
        }
        if (result) {
            combinedArrayOfAllSection.push(result);
        }
        uiLayoutUtils.restoreScreenViewable(combinedArrayOfAllSection);
        // Update signals after mutation
        if (criteria) {
            this.criteriaSectionElements.set([...criteria]);
        }
        if (result) {
            this.resultSectionElements.set([...result]);
        }
        this.lookUpUIElementById.get("resultText").isReadOnly = false;
        this.resultAttachSettings.isViewOnly = false;
        this.refreshDataSource.update(v => v + 1);
        this.setGridConfigForCriteriaGrid();
    }

    openPopup(popUpType: string): void{
        let additionalParams =   {"modalWidth" : "1500px"}
        let popupVal = popUpType == 'M' ? TIP_POPUP_IDS.AM_MARINE_LOCATION_POPUP : null;
        if(popupVal) {
            this.openAmPopup(popupVal, !this.canEditPopup(), this.domain.amRecord, (this.domain.getAmType()?.popupComplete == 'T') ? true : false, additionalParams);
        }
    }

    canEditPopup(): boolean {
        return !this.isRecordViewOnly && (this.domain.amRecord.auditStatus == "S"
                || (this.domain.amRecord.auditStatus == "C" && this.domain.amPwadmin.alwCompleteAudit == "T"));
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through criteriaSectionElements and resultSectionElements to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.criteriaSectionElements(),
            this.resultSectionElements()
        ];

        // Search across all view arrays to find the element
        for (const viewArray of allViews) {
            if (!viewArray) continue; // Skip null/undefined arrays

            const elementIndex = viewArray.findIndex(e => e && e.id === elementId);
            if (elementIndex !== -1) {
                // Found the element - update it with new settings
                viewArray[elementIndex] = {
                    ...viewArray[elementIndex],
                    attachmentSettings: newSettings
                };
                return; // Element updated, exit
            }
        }

        // Element not found in any view - log warning for debugging
        console.warn(`updateElementAttachmentSettings: Element "${elementId}" not found in any view array`);
    }

}
