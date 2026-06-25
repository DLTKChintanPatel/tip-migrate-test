import * as lodash from 'lodash';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, effect, untracked, viewChild, viewChildren } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuditProcessCommonController } from "../auditProcessCommon.controller";
import { AuditIdentificationService } from "./auditIdentification.service";
import { AmRecordAndDescriptionDTOModified, AuditIdentificationResponseDTOModified, AuditProcessDomain } from "../auditProcess.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AuditProcessService } from "../auditProcess.service";
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProcessFindFormComponent, ProcessFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ReassignFindFormReassignEvent, ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { MemoTextFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.component';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipQaUiElement, TipQaUiElementId } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { AmTypeDomain } from '../../auditAdministration/amType/amType.domain';
import { AmType } from 'src/sm_client/app/common/dataservice/domain/amType.model';
import { AuditListResultDTO } from 'src/sm_client/app/common/dataservice/dto/auditListResultDTO.model';
import { AmAuditToProc } from 'src/sm_client/app/common/dataservice/domain/amAuditToProc.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AmAuditToPgrp } from 'src/sm_client/app/common/dataservice/domain/amAuditToPgrp.model';
import { AmAuditToComm } from 'src/sm_client/app/common/dataservice/domain/amAuditToComm.model';
import { AmAuditToPn } from 'src/sm_client/app/common/dataservice/domain/amAuditToPn.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CriteriaDetailsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaDetailsResponseDTO.model';
import { SaveAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveAuditRequestDTO.model';
import { AuditIdentificationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditIdentificationRequestDTO.model';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { FindFormProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model';
import { SupplierDefaultContactRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model';
import { ReassignAuditResponseDTO } from 'src/sm_client/app/common/dataservice/dto/reassignAuditResponseDTO.model';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { CreateOrUpdateAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/createOrUpdateAuditRequestDTO.model';
import { AmAuditToCommSaveOrDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amAuditToCommSaveOrDeleteRequestDTO.model';
import { AmAuditToPartGroupSaveOrDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amAuditToPartGroupSaveOrDeleteRequestDTO.model';
import { AmAuditToProcessCodeSaveOrDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amAuditToProcessCodeSaveOrDeleteRequestDTO.model';
import { AuditInitiateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditInitiateRequestDTO.model';
import { GProject } from 'src/sm_client/app/common/dataservice/domain/gProject.model';
import { AmAuditToPartNumberSaveOrDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amAuditToPartNumberSaveOrDeleteRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { getAdditionalDmWhereUsedData, prepareSingularMessage } from 'src/sm_client/app/utils/tipUtils';
import { AmRecordAndDescriptionDTO } from 'src/sm_client/app/common/dataservice/dto/amRecordAndDescriptionDTO.model';
import { getCustomerName, populateCustomerName } from 'src/sm_client/app/utils/customerUtils';
import { AuditIdentificationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/auditIdentificationResponseDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipQaUiSignalComponent } from '../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';

type SetParamsType = {
    supplier?: string,
    siteCode?: string,
    project?: string,
    locationCode?: string,
    factoryCode?: string
}

@Component({
    selector: 'audit-identification',
    templateUrl: './auditIdentification.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipQaUiSignalComponent,
        TipZoomMemoFormComponent,
        TipUiSortableComponent,
        CommodityFindFormComponent,
        CustomerFindFormComponent,
        DataSegmentFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        PartGroupFindFormComponent,
        PartNumberFindFormComponent,
        ProcessFindFormComponent,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        ReassigneeFindFormComponent,
        SupplierFindFormComponent,
        MemoTextFindFormComponent,
        TipAdminUiDrawerComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]})
export class AuditIdentificationComponent extends AuditProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateParams: any;
    auditParams: any;
    auditamsn: string;
    showRecordLinkData: boolean;
    auditIdentificationData: AuditIdentificationResponseDTOModified;
    params: AuditListResultDTO;
    processCodeListData = signal<AmAuditToProc[]>([]);
    partGroupListData = signal<AmAuditToPgrp[]>([]);
    commodityCodeListData = signal<AmAuditToComm[]>([]);
    partNumberListData = signal<AmAuditToPn[]>([]);
    criticalView = signal<TipQaUiElement[]>([]);
    standardView = signal<TipQaUiElement[]>([]);
    amRecord = signal<AmRecordAndDescriptionDTOModified>({});
    isRecordLocked: boolean;
    isFromPreview: boolean;
    isFromInitiate: boolean;
    isFromAmUIConfig: boolean;
    commCodeTabVisible: boolean;
    partGroupTabVisible: boolean;
    partNumTabVisible: boolean;
    procCodeTabVisible: boolean;
    fromAssignedTo: boolean;
    fromToBeAudited: boolean;
    supplierMRUValues: string[];
    amsn: number;
    standardAuditObjectiveAttachSettings: TipAttachmentSettings;
    objCommentAttachmentSettings: TipAttachmentSettings;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    receiving: boolean;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    setParams: SetParamsType = {};
    previewSiteCodeList: string[];
    dataChanged: boolean;
    goingToStateWithoutSaving: string;
    amTypeData: AmType;
    gridContainerForProcessCodeList: string;
    processCodeListGenericName: string;
    gridConfigForProcessCodeList: TipGridConfig<AmAuditToProc>;
    gridContainerForCommodityCodeList: string;
    commodityCodeListGenericName: string;
    gridConfigForCommodityCodeList: TipGridConfig<AmAuditToComm>;
    gridContainerForPartGroupList: string;
    partGroupListGenericName: string;
    gridConfigForPartGroupList: TipGridConfig<AmAuditToPgrp>;
    gridContainerForPartNumberList: string;
    partNumberListGenericName: string;
    gridConfigForPartNumberList: TipGridConfig<AmAuditToPn>;
    isNcViewOnly: boolean;
    isLocationCodeReq = signal(false);
    isSupplierReq     = signal(false);
    isFactoryCodeReq  = signal(false);
    isProjectReq      = signal(false);
    isSiteCodeReq     = signal(false);
    isStatusViewOnly: boolean;
    canEditWithoutReverse: boolean;
    previewCritGridContainer: string;
    previewCritGridConfig: TipGridConfig<CriteriaDetailsResponseDTO>;

    previewGridVisible = signal<boolean>(false);
    reassignFindFormVisible = signal<boolean>(false);
    focusId: string;

    validData: boolean;
    savedDataWarningMsgs: string[];
    processCodeListGridHelper: GridHelper;
    commodityCodeListGridHelper: GridHelper;
    partGroupListGridHelper: GridHelper;
    partNumberListGridHelper: GridHelper;
    reassignmentSiteCode: string;
    reassignmentSupplier: string;
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}

    partGroupListGridComponent = viewChild<GridComponent>('partGroupListGrid');
    processCodeListGridComponent = viewChild<GridComponent>('processCodeListGrid');
    commodityCodeListGridComponent = viewChild<GridComponent>('commodityCodeListGrid');
    partNumberListGridComponent = viewChild<GridComponent>('partNumberListGrid');
    previewCritGridComponent = viewChild<GridComponent>('previewCritGrid');
    adminUiDrawer = viewChild(TipAdminUiDrawerComponent);
    zoomMemoFormComponent = viewChild(TipZoomMemoFormComponent);

    memoTextFindFormComponent = viewChild(MemoTextFindFormComponent);
    commodityFindFormComponent = viewChild(CommodityFindFormComponent);
    partNumberFindFormComponent = viewChild(PartNumberFindFormComponent);
    processCodeFindFormComponent = viewChild(ProcessFindFormComponent);
    partGroupFindFormComponent = viewChild(PartGroupFindFormComponent);
    reassigneeFindFormComponent = viewChild(ReassigneeFindFormComponent);
    supplierFindFormComponent = viewChild(SupplierFindFormComponent);
    programFindFormComponent = viewChild(ProgramFindFormComponent);
    projectFindFormComponent = viewChild(ProjectFindFormComponent);
    factoryFindFormComponent = viewChild(FactoryFindFormComponent);
    locationFindFormComponent = viewChild(LocationFindFormComponent);
    customerFindFormComponent = viewChild(CustomerFindFormComponent);
    dataSegmentFindFormRef = viewChild(DataSegmentFindFormComponent);

    elementComponentList = viewChildren(TipQaUiSignalComponent);

    constructor(private auditIdentificationService: AuditIdentificationService, public auditProcessService: AuditProcessService, public domain: AuditProcessDomain, public amTypeDomain: AmTypeDomain, public angularDataService: AngularDataService, public tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {
        super('auditIdentification', auditProcessService, domain, tipSharedService, notificationService, router);

        this.angularDataService = angularDataService;
        this.name = 'auditIdentification';

        effect(() => { const c = this.dataSegmentFindFormRef(); if (c) this.dataSegmentFindForm.componentSetter(c); });

        effect(() => {
            const record = this.amRecord();
            this.criticalView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );
            this.standardView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );

            // For adminDrawerView: track it but prevent infinite loop by checking if update needed
            const adminElements = this.adminDrawerView();
            if (adminElements && adminElements.length > 0) {
                // Only update if dataSource actually changed for at least one element
                const needsUpdate = adminElements.some(el =>
                    !el.isCustomElement && el.dataSource !== record
                );

                if (needsUpdate) {
                    this.adminDrawerView.set(
                        adminElements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
                    );
                }
            }
        });

        // Effect to set base class zoomMemoForm property
        effect(() => {
            const component = this.zoomMemoFormComponent();
            if (component) this.zoomMemoForm.set(component);
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.auditParams = this.stateParams.auditDTO;
        this.auditamsn = this.stateParams.amsn;
        this.showRecordLinkData = false;
        //if redirected from an am-link
        let url = new URL(window.location.href);
        console.log("URLLLLLLLLLLLLLLLLLL: ", url);
        if (url && url.searchParams && url.searchParams.get("amsn"))  {
            let amsn = url.searchParams.get("amsn");
            if (amsn && !this.domain.ignoreUrl) {
                this.auditamsn = amsn;
                this.auditParams = [];
                //need to clear the amsn from URL
                this.domain.ignoreUrl = true;
                this.showRecordLinkData = true;
            }
        } else {
            this.auditamsn = this.stateParams.amsn;
        }
        console.log('toStateData--------', this.auditParams);
        this.auditIdentificationData = {};
        this.domain.amRecord = {};
        this.params = this.domain.getAuditIdentificationParams();
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;
        this.domain.defaultContacts = [];
        this.processCodeListData.set([]);
        this.partGroupListData.set([]);
        this.commodityCodeListData.set([]);
        this.partNumberListData.set([]);
        this.isRecordLocked = false;
        this.isFromPreview = false;
        this.isFromInitiate = false;
        this.assignVariables();
        this.isFromAmUIConfig = false;
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('amtypeuiconfig')) {
            this.isFromAmUIConfig = true;
            this.domain.isFromUIConfiguration.set(true);
            this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
            this.domain.setAuditIdentificationParams(this.amTypeDomain.currentSelectedRecord);
            this.auditIdentificationData = this.amTypeDomain.currentSelectedRecord;
            if (isNullOrUndefined(this.auditIdentificationData.amRecord)) {
                this.auditIdentificationData.amRecord = {};
            }
            this.setIsStatusViewOnly(true);
            this.loadUILayoutIdentification(this.domain.getAmType().auditTypeCode, this.domain.getAmType().typeRev);
        } else {
            this.commCodeTabVisible = false;
            this.partGroupTabVisible = false;
            this.partNumTabVisible = false;
            this.procCodeTabVisible = false;
        }

        //Check if fromState is Ui configuration state, if it is, load data without data
        if (this.auditParams) {
            this.domain.setAuditIdentificationParams(this.auditParams);
        }

        const auditParams = this.domain.getAuditIdentificationParams();
        if (auditParams?.auditTypeCode) {
            const amTypeRev = auditParams.auditTypeRev ?? auditParams.typeRev;
            this.loadUILayoutIdentification(auditParams.auditTypeCode, amTypeRev);
        }
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.loadFracasIdentifier();

        this.subscribeToEventQueueService(this.domain, 'AM_RECORD_CHANGED', () => {
            this.dataChanged = false;
            this.params = this.domain.getSelectedListRow();
            this.auditParams = this.domain.getSelectedListRow();
            this.assignVariables();
            this.activate();
            this.clearRecordChanged();
        });

        this.subscribeToEventQueueService(this.domain, 'AM_RELOAD', () => {
            this.dataChanged = false;
            this.params = this.domain.getSelectedListRow();
            this.auditParams = this.domain.getSelectedListRow();
            this.activate();
        });

        this.subscribeToEventQueueService(this.domain, 'AM_RECORD_SAVE', () => {
            this.clickSaveIdentification();
        });

        this.subscribeToEventQueueService(this.domain, 'AM_INITIATE', () => {
            this.isFromInitiate = true;
            this.openAuditSetParameters();
        });

        this.subscribeToEventQueueService(this.domain, 'AM_PREVIEW', () => {
            this.openAuditSetParameters(true);
        });

        this.subscribeToEventQueueService(this.domain, 'AM_REASSIGN', () => {
            this.reassignAmPrompt();
        });

        this.subscribeToEventQueueService(this.amTypeDomain, 'SAVE_CONFIGURATION', () => {
            this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.amTypeDomain, 'AM_TYPE_RECORD_CHANGED_CHILD', () =>{
           this.reflectChangesInAmTypeRecord();
        });

        this.subscribeToEventQueueService(this.domain, 'ESCAPE_PRESSED_MODAL_CLOSED', () => {
            if (this.isFromPreview || this.isFromInitiate) {
                this.cancelSetAuditParameters(this.isFromPreview);
            }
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
        this.activate();
        if (this.isFromAmUIConfig) {
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer()?.handleAdminUIPaneOpenClose("auditIdentificationParentId", false);
        }
        if(!isNullOrUndefined(this.params) && !isNullOrUndefined(this.params.auditApproved) && this.params.auditApproved === 'T') {
            setTimeout(() => {
            this.setAuditIdentificationReadOnlyWhenApproved();
            }, 0);
        }
    }

    reflectChangesInAmTypeRecord() {
        this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
        this.domain.setAuditIdentificationParams(this.amTypeDomain.currentSelectedRecord);
        this.setIsStatusViewOnly(true);
        this.activate();
        this.loadUILayoutIdentification(this.domain.getAmType().auditTypeCode, this.domain.getAmType().typeRev);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "amTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    assignVariables() {
        this.fromAssignedTo = false;
        this.fromToBeAudited = true;
        this.domain.isAuditReadOnly.set(true);
        if (this.userData.menuAccessMap.AMfrmAMAudit384) {
            if (this.userData.menuAccessMap.AMfrmAMAudit384.accessType == "E") {
                this.domain.isAuditReadOnly.set(false);
            }
        }
        this.isAmSchedulingDisabled = true;
    }

    activate() {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        //Do not load data if fromState is UI config
        if (this.auditParams && this.showRecordLinkData == false) {
            this.loadAuditIdentificationData(this.auditParams);
            this.domain.setAuditIdentificationParams(this.auditParams);
        } else if (this.auditamsn) {
            let params = {
                "amSn":            this.auditamsn,
                "loginId":         this.userData.loginId,
                "businessUnit":    this.userData.businessUnit,
                "isAuditReadOnly": true};
            this.loadAuditIdentificationDataFromAmsn(params);
        } else {
            this.loadAuditIdentificationData(this.domain.getAuditIdentificationParams());
        }
        this.setProcessCodeListGridAndData();
        this.setCommodityCodeListGridAndData();
        this.setPartGroupListGridAndData();
        this.setPartNumberListGridAndData();
        this.supplierMRUValues = this.tipSharedService.angularDataService.getMRUList("supplierMRU");
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                return false;
            case "stateChange":
                if (this.domain.recordChanged()) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                this.unlockAudit(false);
                this.domain.stateToReturn = null;
                //this.domain.lockedByOther = false;
                this.notificationService.unsubscribe("AM" + this.amsn + this.userData.businessUnit, this);
                return true;
            case "tip:download":
                if (this.standardAuditObjectiveAttachSettings.viewingDoc) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    return false;
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockAudit(true);
                this.notificationService.unsubscribe("AM" + this.amsn + this.userData.businessUnit, this);
                return false;
        }
        return true;
    }

    initAttachmentBars() {
        this.standardAuditObjectiveAttachSettings = {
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
        this.standardAuditObjectiveAttachSettings.isViewOnly = false;
        this.setupAttachBars(this.standardAuditObjectiveAttachSettings);
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = {
            "stop":        () => {
                this.updateAmType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                const adminDrawer = this.adminDrawerView();
                uiLayoutUtils.checkValidationType(adminDrawer, this.receiving, this.updateAmType.bind(this));
                // Update signal after mutation
                this.adminDrawerView.set([...adminDrawer]);
            }
        };
        this.sortableOptionsCriticalView = {
            "stop":        () => {
                this.updateAmType();
            }
        };
        this.sortableOptionsStandardView = {
            "stop":        () => {
                this.updateAmType();
            }
        };
        //Disable drag and drop when user not webAdmin
        if (!this.userData.isWebAdmin || !this.domain.isFromUIConfiguration() || (this.amTypeDomain && this.amTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
        }
    }
    /** loadUILayout will attempt to load any custom layout from the server and apply it to the 3 ui areas.  If no result is found on the server then
     * the layout is set to the default layout.
     */
    loadUILayoutIdentification(auditType: string, revision: number) {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        let amTypeBusinessUnit = this.domain.getAmType() ? this.domain.getAmType().businessUnit : null;
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     auditType,
                "typeRev":      revision,
                "businessUnit": amTypeBusinessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.standardView(), this.adminDrawerView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView(), allSavedElements, allDefaultElements));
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
                this.setEmptyDataSourceIfNullAndDefaultValues();
                let combinedArrayOfAllSection = [ this.criticalView(), this.standardView(), this.adminDrawerView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.lookUpUIElementById.get("supplier").elementType = this.userData.restrictSupplier ? "dropdown" : "searchableinput"; //for Supplier
                this.applyMenuItemAccess();
                this.enableDisableFields();

                if (!this.canEditThisRecord(this.auditIdentificationData.amRecord)) {
                    this.setScreenViewOnly();
                }
                if(this.params?.auditApproved === 'T'){
                    setTimeout(() => {
                        this.setAuditIdentificationReadOnlyWhenApproved();
                    }, 0);
                }

                if (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.amsn > 0) {
                    // Need this for buttons as well as screen read only status...
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.auditIdentificationData.amRecord.amsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther()) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    let warningMessage = this.generateRecordLockInfoMessage(data);
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.auditIdentificationData.amRecord);
                            }
                        }
                    });
                }
                this.drawAsterisks();
                if (this.tipSharedService.stateInfoService.getCurrentState().includes('amtypeuiconfig')) {
                    this.enableDisableTypeFields();
                }
                this.loadCustomElementsData();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                //Updating datasource may fire on change event
                setTimeout(() => {
                    this.dataChanged = false;
                }, 250);
            });
        });
    }
    setAuditIdentificationReadOnlyWhenApproved() {
        if (this.standardAuditObjectiveAttachSettings) {
            this.standardAuditObjectiveAttachSettings.isViewOnly = true;
        }
        $("#2").attr('contenteditable', `${false}`);
        const critical = this.criticalView();
        const standard = this.standardView();
        let combinedArrayOfAllSection = [];
        if ( critical ) {
            combinedArrayOfAllSection.push(critical);
        }
        if ( standard ) {
            combinedArrayOfAllSection.push(standard);
        }
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        // Update signals after mutation
        if ( critical ) {
            this.criticalView.set([...critical]);
        }
        if ( standard ) {
            this.standardView.set([...standard]);
        }
    }
    updateViews() {
        this.updateFracasIdentifierList();
        this.populateSiteCodes();
        this.setEmptyDataSourceIfNullAndDefaultValues();
        this.updateIsAmSchedulingDisabled();
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    updateIsAmSchedulingDisabled () {
        this.isAmSchedulingDisabled = true;
        if ( this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == 'T' && (this.domain.isAuditReadOnly() == false) && this.auditIdentificationData.amRecord.auditStatus == "W" ) {
            this.isAmSchedulingDisabled = false;
        }
    }

    updateFracasIdentifierList() {
        this.auditIdentificationData.amRecord.fracasIdentifierList = this.domain.fracasIdentifierList;
        this.auditIdentificationData.amRecord.fracasIdentifierList.sort((a, b) => a.localeCompare(b));
    }

    populateSiteCodes() {
        this.auditIdentificationData.amRecord.supplierList = [];
        if (this.userData.suppliers) {
            for (var i = 0; i < this.userData.suppliers.length; i++) {
                this.auditIdentificationData.amRecord.supplierList.push(this.userData.suppliers[i]);
            }
        }

        this.updateSiteCode();
    }

    onSupplierChange() {
        this.updateSiteCode();
        this.dataUpdated();
    }

    updateSiteCode() {
        if (!this.domain.isAuditReadOnly()) {
            if (!this.isFromPreview && !this.isFromInitiate) {
                this.markRecordChanged();
            }
            if (this.userData.restrictSupplier && isNullOrEmptyZeroAsNotNull(this.auditIdentificationData.amRecord.siteCode)) {
                this.auditIdentificationData.amRecord.siteCodeList = [];
                let supplier = this.auditIdentificationData.amRecord.supplier;
                for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                    this.auditIdentificationData.amRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[supplier][i]);
                }
                this.auditIdentificationData.amRecord.siteCode = this.auditIdentificationData.amRecord.siteCodeList[0];
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
            if (this.auditIdentificationData.amRecord.siteCodeList) {
                this.auditIdentificationData.amRecord.siteCodeList.sort();
            }
        }
    }

    validateSupplierAndGetSiteCodes() {
        // Handle Supplier validation and site code population for preview and nonpreview state
        let supplier = "";
        let shouldVerifySupplier = false;
        if (!this.isFromPreview && !this.isFromInitiate && lodash.get(this, "auditIdentificationData.amRecord.supplier", null)) {
            shouldVerifySupplier = true;
            supplier = this.auditIdentificationData.amRecord.supplier;
        } else if ((this.isFromPreview || this.isFromInitiate) && lodash.get(this, "setParams.supplier", null)) {
            shouldVerifySupplier = true;
            supplier = this.setParams.supplier;
        }

        if (shouldVerifySupplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     supplier
            };
            this.auditIdentificationService.validateSupplier(params).subscribe(data=>{
                let currentSiteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (!this.isFromPreview && !this.isFromInitiate) {
                    this.auditIdentificationData.amRecord.siteCodeList = currentSiteCodeList;
                    this.auditIdentificationData.amRecord.vname = data.supplierName;
                } else {
                    this.previewSiteCodeList = currentSiteCodeList;
                    this.setParams.siteCode = "";
                }
            });
        } else if (this.isFromPreview || this.isFromInitiate) {
            this.previewSiteCodeList = [];
            this.setParams.siteCode = "";
        } else {
            this.auditIdentificationData.amRecord.siteCodeList = [];
            this.auditIdentificationData.amRecord.siteCode = "";
            this.auditIdentificationData.amRecord.vname = "";
        }
    }

    setEmptyDataSourceIfNullAndDefaultValues(): void {
        const adminDrawer = this.adminDrawerView();
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawer);
        this.adminDrawerView.set([...adminDrawer]);

        const critical = this.criticalView();
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(critical);
        this.criticalView.set([...critical]);

        const standard = this.standardView();
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(standard);
        this.standardView.set([...standard]);
    }

    /** saveUILayout takes the current audit type and saves the 3 ui views to the server. */
    saveUIConfiguration(auditType: string, auditTypeRev: number) {
        //remove dataSource so the object is not saved in the json string in the database.
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
        //Create the layout object for persistence.
        let uiLayout = { "criticalView": criticalView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        //Convert layout object to a string.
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
                let warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let auditType = this.domain.getAmType();
        this.saveUIConfiguration(auditType.auditTypeCode, auditType.typeRev);
    }

    setFieldReadOnlyStatus() {
        return (!(this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T") || (this.params?.auditApproved === 'T'));
    }

    defaultUiFields() {
        this.adminDrawerView.set([
            {
                "id":                      "approvedBy",
                "elementType":             "input",
                "displayLabelID":          "APPROVED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "whoApproved",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownApprovedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "APPROVED_BY"
            },
            {
                "id":                      "assignedToName",
                "elementType":             "input",
                "displayLabelID":          "ASSIGNED_TO_NAME",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "assignedToName",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ASSIGNED_TO"
            },
            {
                "id":                      "auditApproved",
                "elementType":             "checkbox",
                "displayLabelID":          "AUDIT_APPROVED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "auditApproved",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               1,
                "helpdoc_key":             "AUDIT_APPROVED"
            },
            {
                "id":                      "auditPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "AUDIT_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "auditPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownAuditPerformedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "PERFORMED_BY"
            },
            {
                "id":                      "auditPerformedByName",
                "elementType":             "input",
                "displayLabelID":          "AUDIT_PERFORMED_BY_NAME",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "auditPerformedByName",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "completedByName",
                "elementType":             "input",
                "displayLabelID":          "COMPLETED_BY_NAME",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "completedByName",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "completedBy",
                "elementType":             "input",
                "displayLabelID":          "COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "inspBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownCompletedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "COMPLETED_BY"
            },
            {
                "id":                      "customerName",
                "elementType":             "mixedcasesearchableinputnouserentry",
                "displayLabelID":          "CUSTOMER_NAME",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus() || !!this.userData.restrictCustomer,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "customerName",
                "ngClickEvent":            this.openCustomerFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               80,
                "helpdoc_key":             "CUSTOMER_NAME"
            },
            {
                "id":                      "dateApproved",
                "elementType":             "input",
                "displayLabelID":          "DATE_APPROVED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "dateApproved",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_APPROVED"
            },
            {
                "id":                      "passFail",
                "elementType":             "input",
                "displayLabelID":          "PASS_OR_FAIL",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "passFail",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               1,
                "helpdoc_key":             "PASS_OR_FAIL_CODE"
            },
            {
                "id":                      "scheduleComments",
                "elementType":             "textarea",
                "displayLabelID":          "SCHEDULE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "scheduleComments",
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "auditTypeRev",
                "elementType":             "input",
                "displayLabelID":          "TYPE_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "auditTypeRev",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISION"
            },
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.amRecord(),
                "bindValue":               "projectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            }
        ]);
        this.criticalView.set([
            {
                "id":                      "summary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "AUDIT_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "summary",
                "isRequired":              false,
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "SUMMARY",
                "maxlength":               255
            },
            {
                "id":                      "objCommentText",
                "elementType":             "attachmentbarWithTextareaAndButton",
                "displayLabelID":          "STANDARD_AUDIT_OBJECTIVE", //"Standard Audit Objective",
                "displayButtonID":         "INSERT",
                "ngClickEvent":            this.insertMemoText.bind(this),
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSource":              this.amRecord(),
                "bindValue":               "objCommentText",
                "ngChangeEvent":           this.updatedObjComment.bind(this),
                "attachmentSettings":      this.standardAuditObjectiveAttachSettings,
                "attachmentSaveEvent":     this.saveObjectiveAttachments.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "Standard_Audit_Objective"
            },
            {
                "id":                      "vname",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER_NAME", //Supplier Name",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "vname",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "supplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "bindValue":               "supplier",
                "dropdownselection":       "supplierList",
                "ngChangeEvent":           this.onSupplierChange.bind(this),
                "ngClickEvent":            this.openAmSupplierFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.supplierDrillDownOpen.bind(this),
                "maxlength":               30,
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSource":              this.amRecord(),
                "bindValue":               "siteCode",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "dropdownselection":       "siteCodeList",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": true,
                "maxlength":               15,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "scheduledDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_AUDIT_DUE",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus() || !this.domain.getAmPwadmin() || this.domain.getAmPwadmin().alwCreateSchedAudit != 'T',
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "scheduledDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_AUDIT_DUE",
                "max":                     "9999-12-31"
            },
            {
                "id":                      "toBeAudited",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "TO_BE_AUDITED",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSource":              this.amRecord(),
                "bindValue":               "toBeAudited",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openToBeAuditedFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "TO_BE_AUDITED"
            },
            {
                "id":                      "dateCompleted",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "dateCompleted",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_COMPLETED"
            },
            {
                "id":                      "assignedTo",
                "elementType":             "mixedcasesearchableinputnouserentry",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isLookupReadOnly":        this.setFieldReadOnlyStatus(),
                "dataSource":              this.amRecord(),
                "bindValue":               "assignedTo",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openAssignedToFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "ASSIGNED_TO"
            }
        ]);
        this.standardView.set([
            {
                "id":                      "location",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "location",
                "ngClickEvent":            this.openLocationFindForm.bind(this),
                "ngBlurEvent":             this.locationCodeOrFactoryCodeChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               60,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "factoryCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "factoryCode",
                "ngClickEvent":            this.openFactoryFindForm.bind(this),
                "ngBlurEvent":             this.locationCodeOrFactoryCodeChanged.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               10,
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "programCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSource":              this.amRecord(),
                "bindValue":               "programCode",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openProgramFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               20,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "dateStarted",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_STARTED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "dateStarted",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_STARTED"
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "startedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownStartedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "STARTED_BY"
            },
            {
                "id":                      "project",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.amRecord(),
                "bindValue":               "project",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openProjectFindForm.bind(this),
                "ngBlurEvent":             this.lookUpProject.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               50,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "fracasIdentifier",
                "elementType":             "dropdown",
                "displayLabelID":          "FRACAS_IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus(),
                "dataSource":              this.amRecord(),
                "dropdownselection":       "fracasIdentifierList",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "fracasIdentifier",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               15,
                "helpdoc_key":             "FRACAS_IDENTIFIER"
            },
            {
                "id":                      "revision",
                "elementType":             "input",
                "displayLabelID":          "REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "revision",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               9,
                "helpdoc_key":             "REVISION"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "whoModified",
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              this.setFieldReadOnlyStatus() || !!this.userData.restrictCustomer,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "customerNumber",
                "ngClickEvent":            this.openCustomerFindForm.bind(this),
                "ngBlurEvent":             () => populateCustomerName(this.auditIdentificationData.amRecord, this.angularDataService),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               30,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "auditStatus",
                "elementType":             "input",
                "displayLabelID":          "AUDIT_STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "auditStatus",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               1,
                "helpdoc_key":             "AUDIT_STATUS"
            },
            {
                "id":                      "auditType",
                "elementType":             "input",
                "displayLabelID":          "AUDIT_TYPE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "auditType",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               10,
                "helpdoc_key":             "AUDIT_TYPE"
            },
            {
                "id":                      "businessUnit",
                "elementType":             "input",
                "displayLabelID":          "BUSINESS_UNIT",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "businessUnit",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               3,
                "helpdoc_key":             "BUSINESS_UNIT"
            },
            {
                "id":                      "amsn",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.amRecord(),
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "amsn",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            }
    ]);
        if (!this.userData.isWebAdmin || !this.domain.isFromUIConfiguration() || (this.amTypeDomain && this.amTypeDomain.isScreenReadOnly)) {
            const adminDrawer = this.adminDrawerView();
            uiLayoutUtils.disableValidationIcons(adminDrawer);
            this.adminDrawerView.set([...adminDrawer]);

            const critical = this.criticalView();
            uiLayoutUtils.disableValidationIcons(critical);
            this.criticalView.set([...critical]);

            const standard = this.standardView();
            uiLayoutUtils.disableValidationIcons(standard);
            this.standardView.set([...standard]);
        }

        if (this.isFromAmUIConfig && this.amTypeDomain) {
            [ ...this.adminDrawerView(),
                ...this.criticalView(),
                ...this.standardView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.amTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.amTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    loadAuditIdentificationData(auditParams) {
        // Reset stale lock state before each load so that applyMenuItemAccess() and
        // checkRecordLockStatus() re-derive the correct editable/read-only state from
        // the server response. Without this reset, isRecordLocked and isAuditReadOnly
        // remain stuck as true after a lock is released, permanently blocking edits.
        this.isRecordLocked = false;
        this.domain.isAuditReadOnly.set((auditParams && auditParams.isAuditViewOnly) ? true : false);
        let request: AuditIdentificationRequestDTO = {
            "amSn":          auditParams?.amsn,
            "auditTypeRev":  auditParams?.auditTypeRev,
            "loginId":       this.userData.loginId,
            "businessUnit":  auditParams?.businessUnit,
            "auditTypeCode": auditParams?.auditType,
            "lockRecord":    !this.domain.isAuditReadOnly()
        };
        if (request.amSn && request.loginId && request.businessUnit) {
            this.auditIdentificationService.getAuditIdentificationData(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (data.messageType == 'INFO') {
                            /*Make read only screen when record is locked*/
                            this.isAmSchedulingDisabled = true;
                            this.isRecordLocked = true;
                            this.bindDataToScreen(data);
                        }
                    } else {
                        this.bindDataToScreen(data);
                        this.updateIsAmSchedulingDisabled();
                    }
                });
        } else if ((!auditParams?.amsn || auditParams?.amsn == 0) && auditParams?.auditType) {
            let auditType = this.domain.getAmType();
            let data: AuditIdentificationResponseDTO = {
                "amAuditToCommCodeTabDTO": [],
                "amAuditToPartNumTabDTO":  [],
                "amAuditToPgrpTabDTO":     [],
                "amAuditToProcTabDTO":     [],
                "amRecord":                {
                    "auditType":      auditType.auditTypeCode,
                    "auditTypeRev":   auditType.typeRev,
                    "auditStatus":    "W",
                    "businessUnit":   this.userData.businessUnit,
                    "supplier":       this.userData.restrictSupplier,
                    "siteCode":       this.userData.restrictSupplierSite,
                    "customerNumber": this.userData.restrictCustomer ? this.userData.restrictCustomer : null,
                    "assignedTo":     this.userData.loginId,
                    "customerName":   ""},
                "objCommentText": "",
                "fracasIdentifierList": this.domain.fracasIdentifierList
            };
            let loadDataPromise: Promise<string> = Promise.resolve("");
            if(!isNullOrEmptyString(data.amRecord.customerNumber)) {
                loadDataPromise = getCustomerName(data.amRecord.customerNumber, this.userData.businessUnit, this.angularDataService);
            }
            loadDataPromise.then(customerName => {
                data.amRecord.customerName = customerName;
                this.bindDataToScreen(data, true);
                if (auditParams.isNew) {
                    this.dataUpdated();
                }
            }).catch(error => {
                this.bindDataToScreen(data, true);
                if (auditParams.isNew) {
                    this.dataUpdated();
                }
            });
        }
    }

    dataModified() {
        this.dataUpdated();
    }

    dataUpdated() {
        if (!this.domain.isAuditReadOnly()) {
            this.dataChanged = true;
            this.markRecordChanged();
            //Lock the record
            if (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.amsn && this.domain.lockedSn() != this.auditIdentificationData.amRecord.amsn) {
                super.lockAuditRecord(this.auditIdentificationData.amRecord.amsn);
            }
        }
        this.refreshDataSource.update(v => v + 1);
    }

    changeState() {
        this.dataChanged = false;
        hideModal('#warnOnUnSavedData');
        if (this.goingToStateWithoutSaving) {
            this.navigate([this.goingToStateWithoutSaving]);
        }
    }

    loadAuditIdentificationDataFromAmsn(auditParams) {
        this.domain.isAuditReadOnly.set(true);
        this.isAmSchedulingDisabled = true;
        this.auditIdentificationService.getAuditIdentificationData(auditParams)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message && data.messageType == 'ERROR') {
                    if (data.message == 'AM_DOC_CAN_NOT_BE_VIEWED') {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( ()=> {
                            this.navigate(['/error'], { "data": this.warningMessage });
                        });
                    } else {
                        this.navigate(['/error'], { "data": data.message });
                    }
                } else {
                    this.domain.auditResults = [];
                    this.domain.currentGridResults = [];
                    this.domain.amType = [];
                    this.domain.currentAuditRecordIndex.set(null);
                    this.amRecord.set(data.amRecord);
                    this.amRecord.update(record => ({...record, isAuditViewOnly: true}));
                    this.domain.selectedListRow = this.amRecord();
                    this.domain.setAuditIdentificationParams(this.amRecord());
                    super.setHeaderInfo(data.amRecord);
                    let passData = data;
                    passData.amRecord.isAuditViewOnly = true;
                    this.bindDataToScreen(passData);
                }
            });
    }

    checkSummaryLength() {
        if (this.auditIdentificationData.amRecord.summary && this.auditIdentificationData.amRecord.summary.length > 255) {
            let characterLimit = '255';
            let warningMessage = this.lang().FIELD_EXCEEDS_CHARACTER_LIMIT.replace('%1%', this.lang().AUDIT_SUMMARY).replace('%2%', characterLimit);
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                $( '#' + this.criticalView()[0].id ).focus();
            });
            return false;
        } else {
            return true;
        }
    }

    /** bindDataToScreen binds the audit information to the UI: Fields, grids and the Audit Objective attachment bar. */
    bindDataToScreen(data: AuditIdentificationResponseDTO, dontClearDataChanged: boolean = false): void {
        this.assignDataToElements(data, dontClearDataChanged);
        this.loadUILayoutIdentification(data.amRecord.auditType, data.amRecord.auditTypeRev);
        this.updateViews();
        this.clearRecordChanged();
        super.setHeaderInfo(data.amRecord);
    }

    assignDataToElements(data: AuditIdentificationResponseDTO, dontClearDataChanged: boolean): void {
        data.amRecord.scheduledDate = data.amRecord.scheduledDate ? ((typeof data.amRecord.scheduledDate) == "string" ? frmtDateToDate(data.amRecord.scheduledDate) : dateToFrmtDate(data.amRecord.scheduledDate)) : data.amRecord.scheduledDate;
        data.amRecord.dateApproved = data.amRecord.dateApproved ? ((typeof data.amRecord.dateApproved) == "string" ? frmtDateToDate(data.amRecord.dateApproved) : dateToFrmtDate(data.amRecord.dateApproved)) : data.amRecord.dateApproved;
        data.amRecord.dateCompleted = data.amRecord.dateCompleted ? ((typeof data.amRecord.dateCompleted) == "string" ? frmtDateToDate(data.amRecord.dateCompleted) : dateToFrmtDate(data.amRecord.dateCompleted)) : data.amRecord.dateCompleted;
        data.amRecord.dateStarted = data.amRecord.dateStarted ? ((typeof data.amRecord.dateStarted) == "string" ? frmtDateToDate(data.amRecord.dateStarted) : dateToFrmtDate(data.amRecord.dateStarted)) : data.amRecord.dateStarted;
        data.amRecord.dateModified = data.amRecord.dateModified ? ((typeof data.amRecord.dateModified) == "string" ? frmtDateToDate(data.amRecord.dateModified) : dateToFrmtDate(data.amRecord.dateModified)) : data.amRecord.dateModified;

        // Server stores objCommentText at AuditIdentificationResponseDTO top-level (not inside amRecord).
        // The constructor effect always sets element dataSource = amRecord for non-custom elements,
        // so copy the top-level text into amRecord.objCommentText before setting signals.
        if (data.objCommentText !== undefined) {
            // AmRecordAndDescriptionDTO doesn't declare objCommentText (it lives at response top-level),
            // but AmRecord (the save request DTO) does. Cast to any to bridge the gap.
            (data.amRecord as any).objCommentText = data.objCommentText;
        }
        this.auditIdentificationData = data;
        this.domain.amRecord = data.amRecord;
        this.amTypeData = data.amType ? data.amType : this.domain.getAmType();
        if (!this.objectIsEmpty(this.amTypeData)) {
            this.domain.setAmType(this.amTypeData);
        }

        this.commCodeTabVisible = (('T' == this.amTypeData.showTabCommCode) ? true : false);
        this.partGroupTabVisible = (('T' == this.amTypeData.showTabPartGroup) ? true : false);
        this.partNumTabVisible =  (('T' == this.amTypeData.showTabPartNumber) ? true : false);
        this.procCodeTabVisible = (('T' == this.amTypeData.showTabProcessCode) ? true : false);

        this.amRecord.set(data.amRecord);
        this.amsn = data.amRecord.amsn;
        this.domain.fracasIdentifierList = this.auditIdentificationData.fracasIdentifierList;
        this.processCodeListData.set(this.auditIdentificationData.amAuditToProcTabDTO);
        this.partGroupListData.set(this.auditIdentificationData.amAuditToPgrpTabDTO);
        this.commodityCodeListData.set(this.auditIdentificationData.amAuditToCommCodeTabDTO);
        this.partNumberListData.set(this.auditIdentificationData.amAuditToPartNumTabDTO);
        this.standardAuditObjectiveAttachSettings.attachmentGrp = this.auditIdentificationData.amRecord.attachmentGrp2;
        this.auditIdentificationData.amRecord.isTextRevised = "F";
        this.auditIdentificationData.amRecord.isObjCommentModified = "F";
        this.auditIdentificationData.amRecord.whoModified = this.auditIdentificationData.amRecord.whoModified ? this.auditIdentificationData.amRecord.whoModified : this.userData.loginId;
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        //Updating datasource may fire on change event
        setTimeout(() => {
            if (!dontClearDataChanged) {
                this.dataChanged = false;
                this.clearRecordChanged();
            }
        }, 250);
    }

    setProcessCodeListGridAndData() {
        this.gridContainerForProcessCodeList = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_PROCESS_CODE_GRID_CONTAINER;
        this.processCodeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_PROCESS_CODE_GRID_GENERIC_NAME;
        this.processCodeListGridHelper = new GridHelper(this.angularDataService, this.gridContainerForProcessCodeList, this.processCodeListGenericName, this.processCodeListGridComponent()?.getGridInstance());
        this.gridConfigForProcessCodeList = GridComponent.getGridDefaultConfig(this.gridContainerForProcessCodeList);
        this.gridConfigForProcessCodeList.selection = { "mode": "multiple" };
        this.gridConfigForProcessCodeList.columns = this.auditIdentificationService.getProcessCodeListGridColumns(this.lang());
        this.gridConfigForProcessCodeList.stateStoring = this.processCodeListGridHelper.initGridStateStoring();
        this.gridConfigForProcessCodeList.toolbar = this.processCodeListGridHelper.getToolBarConfig(this.gridConfigForProcessCodeList.columns);
    }

    setCommodityCodeListGridAndData() {
        this.gridContainerForCommodityCodeList = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_COMMODITY_CODE_GRID_CONTAINER;
        this.commodityCodeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_COMMODITY_CODE_GRID_GENERIC_NAME;
        this.commodityCodeListGridHelper = new GridHelper(this.angularDataService, this.gridContainerForCommodityCodeList, this.commodityCodeListGenericName, this.commodityCodeListGridComponent()?.getGridInstance());
        this.gridConfigForCommodityCodeList = GridComponent.getGridDefaultConfig(this.gridContainerForCommodityCodeList);
        this.gridConfigForCommodityCodeList.selection = { "mode": "multiple" };
        this.gridConfigForCommodityCodeList.columns = this.auditIdentificationService.getCommodityCodeListGridColumns(this.lang());
        this.gridConfigForCommodityCodeList.stateStoring = this.commodityCodeListGridHelper.initGridStateStoring();
        this.gridConfigForCommodityCodeList.toolbar = this.commodityCodeListGridHelper.getToolBarConfig(this.gridConfigForCommodityCodeList.columns);
    }

    setPartGroupListGridAndData() {
        this.gridContainerForPartGroupList = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_PART_GROUP_GRID_CONTAINER;
        this.partGroupListGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_PART_GROUP_GRID_GENERIC_NAME;
        this.partGroupListGridHelper = new GridHelper(this.angularDataService, this.gridContainerForPartGroupList, this.partGroupListGenericName, this.partGroupListGridComponent()?.getGridInstance());
        this.gridConfigForPartGroupList = GridComponent.getGridDefaultConfig(this.gridContainerForPartGroupList);
        this.gridConfigForPartGroupList.selection = { "mode": "multiple" };
        this.gridConfigForPartGroupList.columns = this.auditIdentificationService.getPartGroupListGridColumns(this.lang());
        this.gridConfigForPartGroupList.stateStoring = this.partGroupListGridHelper.initGridStateStoring();
        this.gridConfigForPartGroupList.toolbar = this.partGroupListGridHelper.getToolBarConfig(this.gridConfigForPartGroupList.columns);
    }

    setPartNumberListGridAndData() {
        this.gridContainerForPartNumberList = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_PART_NUMBER_GRID_CONTAINER;
        this.partNumberListGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_PART_NUMBER_GRID_GENERIC_NAME;
        this.partNumberListGridHelper = new GridHelper(this.angularDataService, this.gridContainerForPartNumberList, this.partNumberListGenericName, this.partNumberListGridComponent()?.getGridInstance());
        this.gridConfigForPartNumberList = GridComponent.getGridDefaultConfig(this.gridContainerForPartNumberList);
        this.gridConfigForPartNumberList.selection = { "mode": "multiple" };
        this.gridConfigForPartNumberList.columns = this.auditIdentificationService.getPartNumberListGridColumns(this.lang());
        this.gridConfigForPartNumberList.stateStoring = this.partNumberListGridHelper.initGridStateStoring();
        this.gridConfigForPartNumberList.toolbar = this.partNumberListGridHelper.getToolBarConfig(this.gridConfigForPartNumberList.columns);
    }

    applyMenuItemAccess() {
        // TODO: Fix hlog usage - $log.info("applyMenuItemAccess");
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( this.isRecordLocked || this.domain.isAuditReadOnly()
            || ( this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.rstatus == "I")
            || (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.businessUnit != this.userData.businessUnit)
            || (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.assignedTo != this.userData.loginId && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwAssignedToEditOnly == 'T'
            && !(this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.auditIdentificationData.amRecord.assignedTo, "AM")))
            || (this.auditIdentificationData.amRecord && this.auditIdentificationData.amRecord.auditStatus == "C" && (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().editCompletedAudit == 'F') )) {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.domain.isAuditReadOnly.set(true);
        if (this.standardAuditObjectiveAttachSettings) {
            this.standardAuditObjectiveAttachSettings.isViewOnly = true;
        }
        $("#2").attr('contenteditable', `${false}`);
        const critical = this.criticalView();
        const standard = this.standardView();
        let combinedArrayOfAllSection = [];
        if ( critical ) {
            combinedArrayOfAllSection.push(critical);
        }
        if ( standard ) {
            combinedArrayOfAllSection.push(standard);
        }
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        // Update signals after mutation
        if ( critical ) {
            this.criticalView.set([...critical]);
        }
        if ( standard ) {
            this.standardView.set([...standard]);
        }
    }

    enableDisableFields() {
        // TODO: Fix hlog usage - $log.info("enableDisableFields");
        if (this.amTypeData) {
            $("#2").attr('contenteditable', `${!this.lookUpUIElementById.get("objCommentText").isReadOnly}`);

            if (this.amTypeData.locationValidate == "D") {
                this.lookUpUIElementById.get("location").isVisible = false;
            } else {
                this.lookUpUIElementById.get("location").isVisible = true;
            }

            if (this.amTypeData.supplierValidate == "D") {
                this.lookUpUIElementById.get("supplier").isVisible = false;
                this.lookUpUIElementById.get("vname").isVisible = false;
            } else {
                this.lookUpUIElementById.get("supplier").isVisible = true;
                this.lookUpUIElementById.get("vname").isVisible = true;
            }

            if (this.amTypeData.factoryValidate == "D") {
                this.lookUpUIElementById.get("factoryCode").isVisible = false;
            } else {
                this.lookUpUIElementById.get("factoryCode").isVisible = true;
            }

            if (this.amTypeData.programValidate == "D") {
                this.lookUpUIElementById.get("programCode").isVisible = false;
            } else {
                this.lookUpUIElementById.get("programCode").isVisible = true;
            }

            if (this.amTypeData.projectValidate == "D") {
                this.lookUpUIElementById.get("project").isVisible = false;
            } else {
                this.lookUpUIElementById.get("project").isVisible = true;
            }

            if (this.amTypeData.fracasValidate == "D") {
                this.lookUpUIElementById.get("fracasIdentifier").isVisible = false;
            } else {
                this.lookUpUIElementById.get("fracasIdentifier").isVisible = true;
            }

            if (this.amTypeData.customerValidate == "D") {
                this.lookUpUIElementById.get("customerNumber").isVisible = false;
            } else {
                this.lookUpUIElementById.get("customerNumber").isVisible = true;
            }

            if (this.amTypeData.customerNameValidate == "D") {
                this.lookUpUIElementById.get("customerName").isVisible = false;
            } else {
                this.lookUpUIElementById.get("customerName").isVisible = true;
            }

            if (this.amTypeData.activateScheduleComments == "F") {
                this.lookUpUIElementById.get("scheduleComments").isVisible = false;
            } else {
                this.lookUpUIElementById.get("scheduleComments").isVisible = true;
            }

            if (!this.domain.isAuditReadOnly()) {
                this.lookUpUIElementById.get("siteCode").isReadOnly = !(this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T") || this.domain.supplierRestrictionObj.supplierRestricted;
                if (this.amTypeData.lockSiteCode == "T") {
                    this.lookUpUIElementById.get("siteCode").isReadOnly = true;
                }

                this.lookUpUIElementById.get("factoryCode").isReadOnly = false;
                if (this.amTypeData.lockFactoryFld == "T" || !(this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T")) {
                    this.lookUpUIElementById.get("factoryCode").isReadOnly = true;
                }

                this.lookUpUIElementById.get("project").isReadOnly = this.domain.supplierRestrictionObj.supplierRestricted;
                if (this.amTypeData.lockProjectFld == "T") {
                    this.lookUpUIElementById.get("project").isReadOnly = true;
                }

                this.lookUpUIElementById.get("dateCompleted").isReadOnly = false;
                if (this.amTypeData.lockDateCompleted == "T") {
                    this.lookUpUIElementById.get("dateCompleted").isReadOnly = true;
                }

                this.lookUpUIElementById.get("dateStarted").isReadOnly = true;
                if (this.amTypeData.alwDateInspEdit == "T") {
                    this.lookUpUIElementById.get("dateStarted").isReadOnly = false;
                }

                this.lookUpUIElementById.get("dateCompleted").isReadOnly = true;
                if (this.amTypeData.alwDateCompleteEdit == "T") {
                    this.lookUpUIElementById.get("dateCompleted").isReadOnly = false;
                }
                this.lookUpUIElementById.get("supplier").isReadOnly = this.domain.supplierRestrictionObj.supplierRestricted && this.domain.supplierRestrictionObj.supplierRestrictedWithSingleSupplier;
                this.lookUpUIElementById.get("customerNumber").isReadOnly = this.domain.supplierRestrictionObj.supplierRestricted;
                this.lookUpUIElementById.get("customerName").isReadOnly = this.domain.supplierRestrictionObj.supplierRestricted;
            }

            if (this.auditIdentificationData.amRecord.auditStatus == "S") {
                this.lookUpUIElementById.get("supplier").isReadOnly = true;
                this.lookUpUIElementById.get("vname").isReadOnly = true;
                this.lookUpUIElementById.get("location").isReadOnly = true;
            }
        }
    }

    getFieldsForDrawingAsterisks() {
        return [
            {requiredField: "location", validationField: "locationValidate"},
            {requiredField: "factoryCode", validationField: "factoryValidate"},
            {requiredField: "supplier", validationField: "supplierValidate"},
            {requiredField: "project", validationField: "projectValidate"},
            {requiredField: "programCode", validationField: "programValidate"},
            {requiredField: "project", validationField: "projectValidate"},
            {requiredField: "fracasIdentifier", validationField: "fracasValidate"},
            {requiredField: "customerNumber", validationField: "customerValidate"},
            {requiredField: "summary", validationField: "forceSummary"},
            {requiredField: "customerName", validationField: "customerNameValidate"}
        ];
    }

    drawAsterisks() {
        if (this.amTypeData) {
            let drawAsterisksList = this.getFieldsForDrawingAsterisks();
            drawAsterisksList.forEach(fieldObj => {
                this.lookUpUIElementById.get(fieldObj.requiredField).isRequired = false;
                if (this.amTypeData[fieldObj.validationField] == "V" || this.amTypeData[fieldObj.validationField] == "T") {
                    this.lookUpUIElementById.get(fieldObj.requiredField).isRequired = true;
                }
            });

            this.lookUpUIElementById.get("siteCode").isRequired = false;
            if (this.userData.businessUnitObj.activateSupplierBySiteCode == "T" && this.lookUpUIElementById.get("supplier").isRequired) {
                this.lookUpUIElementById.get("siteCode").isRequired = true;
            }


            this.lookUpUIElementById.get("scheduledDate").isRequired = false;
            if (!this.lookUpUIElementById.get("scheduledDate").isReadOnly) {
                this.lookUpUIElementById.get("scheduledDate").isRequired = true;
            }
        }
    }

    clickSaveIdentification(userAcceptedAllWarnings?: boolean) {
        if (!this.checkSummaryLength()) {
            return;
        }
        //phase 2 implementation.
        if (this.validateFields()) {
            let amAuditToCommList = [];
            let amAuditToPnList = [];
            let amAuditToPartGrp = [];
            let amAuditToProcessCode = [];
            let isAuditCreating = true;
            if (this.auditIdentificationData.amRecord.amRecordPk && this.auditIdentificationData.amRecord.amRecordPk != 0) {
                isAuditCreating = false;
            }
            if (isAuditCreating) {
                this.auditIdentificationData.amRecord.objCommentMtsn = 0;
                this.auditIdentificationData.amRecord.revision = 0;
                amAuditToCommList = this.commodityCodeListData();
                amAuditToPnList = this.partNumberListData();
                amAuditToPartGrp = this.partGroupListData();
                amAuditToProcessCode = this.processCodeListData();
            }
            if (this.auditIdentificationData.amRecord.scheduledDate) {
                this.auditIdentificationData.amRecord.scheduledDate = dateToFrmtDate(this.auditIdentificationData.amRecord.scheduledDate);
            }
            if (this.auditIdentificationData.amRecord.dateApproved) {
                this.auditIdentificationData.amRecord.dateApproved = dateToFrmtDate(this.auditIdentificationData.amRecord.dateApproved);
            }

            if (this.auditIdentificationData.amRecord.dateCompleted) {
                this.auditIdentificationData.amRecord.dateCompleted = dateToFrmtDateDetailedWithoutAmPm(this.auditIdentificationData.amRecord.dateCompleted, true);
            }

            if (this.auditIdentificationData.amRecord.dateStarted) {
                this.auditIdentificationData.amRecord.dateStarted = dateToFrmtDateDetailedWithoutAmPm(this.auditIdentificationData.amRecord.dateStarted, true);
            }

            if (this.auditIdentificationData.amRecord.dateModified) {
                this.auditIdentificationData.amRecord.dateModified = dateToFrmtDateDetailedWithoutAmPm(this.auditIdentificationData.amRecord.dateModified, true);
            }

            this.auditIdentificationData.amRecord.isAuditViewOnly = this.domain.auditIdentificationTabParams.isAuditViewOnly;

            let params: CreateOrUpdateAuditRequestDTO = {
                "amRecord":                this.auditIdentificationData.amRecord,
                "isAuditUpdating":         !isAuditCreating,
                "isAuditCreating":         isAuditCreating,
                "amAuditToCommList":       amAuditToCommList,
                "amAuditToPnList":         amAuditToPnList,
                "amAuditToPartGrp":        amAuditToPartGrp,
                "amAuditToProcessCode":    amAuditToProcessCode,
                "userAcceptedAllWarnings": userAcceptedAllWarnings
            };
            //Only scheduledDate is editable in the screen so we will not worry about other dates
            this.auditIdentificationService.createOrUpdateAudit(params).subscribe(data =>{
                if (data.message) {
                    this.handleValidationErrors(data.message);
                } else {
                    this.updateDmWhereUsedList(data.auditIdentificationData.amRecord);
                    if (this.auditIdentificationData.amRecord.amsn) {
                        this.auditIdentificationData = data.auditIdentificationData;
                        this.domain.amRecord = this.auditIdentificationData.amRecord;
                        this.saveCustomElementsData();
                        this.bindDataToScreen(data.auditIdentificationData);
                        this.pushObjCommentToEditor();
                        this.setHeaderInfo(data.auditIdentificationData.amRecord);
                        this.setRecord(data.auditIdentificationData.amRecord);
                    } else {
                        this.auditIdentificationData = data.auditIdentificationData;
                        this.domain.amRecord = this.auditIdentificationData.amRecord;
                        this.saveCustomElementsData();
                        this.bindDataToScreen(data.auditIdentificationData);
                        this.pushObjCommentToEditor();
                        this.setHeaderInfo(data.auditIdentificationData.amRecord);
                        this.setRecord(data.auditIdentificationData.amRecord);
                        let auditList = this.domain.getAuditList();
                        auditList.push(data.auditIdentificationData.amRecord);
                        this.domain.setAuditList(auditList);
                        let currentGridResults = this.domain.getCurrentGridResults();
                        currentGridResults.push(data.auditIdentificationData.amRecord);
                        this.domain.setCurrentGridResults(currentGridResults);
                        this.domain.currentAuditRecordIndex.set(this.domain.getCurrentGridResults().length - 1);

						if (isAuditCreating) {
							this.domain.isGridUninitializedAfterRecordCreation = true;
						}
                    }
                    this.unlockAudit(false);
                    this.clearRecordChanged();
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("ENTER_REQUIRED_FIELDS"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    displayErrorMessage(message) {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getValidationFieldWithCorrespondingAmRecordField() {
        return [
            {requiredField: "location", amRecordBindField: "location"},
            {requiredField: "supplier", amRecordBindField: "supplier"},
            {requiredField: "project", amRecordBindField: "project"},
            {requiredField: "factoryCode", amRecordBindField: "factoryCode"},
            {requiredField: "programCode", amRecordBindField: "programCode"},
            {requiredField: "project", amRecordBindField: "project"},
            {requiredField: "fracasIdentifier", amRecordBindField: "fracasIdentifier"},
            {requiredField: "customerNumber", amRecordBindField: "customerNumber"},
            {requiredField: "summary", amRecordBindField: "summary"},
            {requiredField: "siteCode", amRecordBindField: "siteCode"},
            {requiredField: "scheduledDate", amRecordBindField:"scheduledDate"},
            {requiredField: "customerName", amRecordBindField: "customerName"}
        ];
    }

    validateFields() {
        let isValid = true;
        let validatingFieldObjectList = this.getValidationFieldWithCorrespondingAmRecordField();
        let availableFieldMap: Map<TipQaUiElementId, TipQaUiElement> = new Map<string, TipQaUiElement>();
        [...this.criticalView(), ...this.standardView()].forEach(fieldObj => {
            availableFieldMap.set(fieldObj.id, fieldObj);
        });
        validatingFieldObjectList.forEach(fieldObj => {
            if (!isNullOrUndefined(availableFieldMap.get(fieldObj.requiredField)) && availableFieldMap.get(fieldObj.requiredField).isRequired
                && this.isNullOrEmpty(this.auditIdentificationData.amRecord[fieldObj.amRecordBindField])) {
                this.lookUpUIElementById.get(fieldObj.requiredField).drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById.get(fieldObj.requiredField).drawRedBorder = false;
            }
        });

        return isValid;
    }

    //Commodity Code tab
    insertCommodityCode() {
        const component = this.commodityFindFormComponent();
        if (component) {
            component.showFindForm();
        }
    }

    commodityFindFormGridClickOK(selectedRows: CommodityFindFormEvent) {
        if (selectedRows) {
            let isCommodityExist = false;
            let duplicateCode = "";
            parentLoop: for (let j = 0; j < selectedRows.length; j++) {
                for (let i = 0; i < this.commodityCodeListData().length; i++) {
                    if (selectedRows[j].commRefNum == this.commodityCodeListData()[i].commRefNum) {
                        isCommodityExist = true;
                        duplicateCode = selectedRows[j].commRefNum;
                        break parentLoop;
                    }
                }
            }

            if (isCommodityExist) {
                let message = "A duplicate Commodity Code already exist in the database. Please re re-enter.";
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // save grid data
                for (let i = 0; i < selectedRows.length; i++) {
                    let element = {
                        "commRefNum":       selectedRows[i].commRefNum,
                        "description":      selectedRows[i].commDesc,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "amsn":             this.auditIdentificationData.amRecord.amsn,
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": selectedRows[i].businessUnit
                    };
                    this.commodityCodeListData.update(list => [...list, element]);
                }

                if (this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.amsn > 0) {
                    let params: AmAuditToCommSaveOrDeleteRequestDTO = {
                        "amAuditToCommList": this.commodityCodeListData(),
                        "amsn":              this.auditIdentificationData.amRecord.amsn
                    };

                    this.auditIdentificationService.saveAmAuditToCommodity(params).subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.commodityCodeListData.set(data.amAuditToCommList);
                        }
                    });
                }
            }
        }
    }

    deleteCommodityCode() {
        let dataGrid = this.commodityCodeListGridComponent()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            if (!this.auditIdentificationData.amRecord.amsn) {
                // TODO: Fix hlog usage - $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();
                lodash.forEach(rowKeys, (row) => {
                    // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                    let rIndex = dataGrid.getRowIndexByKey(row);
                    dataGrid.deleteRow(rIndex);
                });
            } else {
                let params: AmAuditToCommSaveOrDeleteRequestDTO = {
                    "amAuditToCommList": selectedRows,
                    "amsn":              this.auditIdentificationData.amRecord.amsn
                };
                this.auditIdentificationService.deleteAmAuditToCommodity(params).subscribe(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.commodityCodeListData.set(data.amAuditToCommList);
                    }
                });
            }
        }
    }

    openCustomerFindForm() {
        const component = this.customerFindFormComponent();
        if (component) {
            component.showFindForm('AM');
        }
    }

    customerFindFormGridClickOK(selectedRows: CustomerFindFormEvent) {
        if (lodash.size(selectedRows) > 0) {
            this.auditIdentificationData.amRecord.customerNumber = selectedRows[0].customer;
            this.auditIdentificationData.amRecord.customerName = selectedRows[0].customerName;
            this.dataUpdated();
        }
    }

    insertPartNumber() {
        const component = this.partNumberFindFormComponent();
        if (component) {
            component.showFindForm();
        }
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows) {
            let isPartNumberExist = false;
            let duplicatePn = "";
            parentLoop: for (let j = 0;j < selectedRows.length ;j++) {
                for (let i = 0;i < this.partNumberListData().length; i++) {
                    if (selectedRows[j].partNumber == this.partNumberListData()[i].partNumber) {
                        isPartNumberExist = true;
                        duplicatePn = selectedRows[j].partNumber;
                        break parentLoop;
                    }
                }
            }

            if (isPartNumberExist) {
                let message = "A duplicate Part Number already exist in the database. Please re-enter.";
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // save grid data
                for (let i = 0;i < selectedRows.length;i++) {
                    let element = {
                        "partNumber":       selectedRows[i].partNumber,
                        "description":      selectedRows[i].partDesc,
                        "partRevision":     selectedRows[i].partRevision,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "amsn":             this.auditIdentificationData.amRecord.amsn,
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": selectedRows[i].businessUnit
                    };
                    this.partNumberListData.update(list => [...list, element]);
                }
                if (this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.amsn > 0) {
                    let params: AmAuditToPartNumberSaveOrDeleteRequestDTO = {
                        "amAuditToPnList": this.partNumberListData(),
                        "amsn":            this.auditIdentificationData.amRecord.amsn
                    };
                    this.auditIdentificationService.saveAmAuditToPartNumber(params).subscribe(data =>{
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.partNumberListData.set(data.amAuditToPnList);
                        }
                    });
                }
            }
        }
    }

    deletePartNumber() {
        let dataGrid = this.partNumberListGridComponent()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            if (!this.auditIdentificationData.amRecord.amsn) {
                // TODO: Fix hlog usage - $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();

                lodash.forEach(rowKeys, (row, key) => {
                    // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                    let rIndex = dataGrid.getRowIndexByKey(row);
                    dataGrid.deleteRow(rIndex);
                });
            } else {
                let params: AmAuditToPartNumberSaveOrDeleteRequestDTO = {
                    "amAuditToPnList": selectedRows,
                    "amsn":            this.auditIdentificationData.amRecord.amsn
                };
                this.auditIdentificationService.deleteAmAuditToPartNumber(params).subscribe(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.partNumberListData.set(data.amAuditToPnList);
                    }
                });
            }
        }
    }

    unlockAudit(cleanup?: boolean) {
        if ( !this.domain.lockedByOther() ) {
            let params: AuditIdentificationRequestDTO | SaveAuditRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "amSn":        this.amsn
            };
            // TODO: Fix hlog usage - $log.info('params: ' + params);
            this.auditProcessService.unlockAudit(params, cleanup).subscribe();
            this.domain.lockedSn.set(0);
        }
    }

    openFindFormForPartGroup() {
        const component = this.partGroupFindFormComponent();
        if (component) {
            component.showFindForm();
        }
    }

    partGroupFindFormGridClickOK(selectedRows: PartGroupFindFormEvent) {
        if (selectedRows) {
            let isPartGroupExist = false;
            let duplicateGroup = "";
            parentLoop: for (let j = 0;j < selectedRows.length;j++) {
                for (let i = 0;i < this.partGroupListData().length; i++) {
                    if (selectedRows[j].partGroup == this.partGroupListData()[i].partGroup) {
                        isPartGroupExist = true;
                        duplicateGroup = selectedRows[j].partGroup;
                        break parentLoop;
                    }
                }
            }

            if (isPartGroupExist) {
                let message = "A duplicate Part Group already exists in the database. Please re-enter.";
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                //save grid data
                for (let i = 0;i < selectedRows.length;i++) {
                    let element = {
                        "amsn":             this.auditIdentificationData.amRecord.amsn,
                        "partGroup":        selectedRows[i].partGroup,
                        "description":      selectedRows[i].partGroupDesc,
                        "businessUnit":     this.userData.businessUnit,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "origBusinessUnit": selectedRows[i].businessUnit
                    };
                    this.partGroupListData.update(list => [...list, element]);
                }
                if (this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.amsn > 0) {
                    let params: AmAuditToPartGroupSaveOrDeleteRequestDTO = {
                        "amAuditToPartGrp": this.partGroupListData(),
                        "amsn":             this.auditIdentificationData.amRecord.amsn
                    };
                    this.auditIdentificationService.savePartGroupList(params).subscribe(data =>{
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.partGroupListData.set(data.amAuditToPartGrp);
                        }
                    });
                }
            }
        }
    }

    deletePartGroup() {
        let dataGrid = this.partGroupListGridComponent()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            if (!this.auditIdentificationData.amRecord.amsn) {
                // TODO: Fix hlog usage - $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();
                lodash.forEach(rowKeys, (row, key) => {
                    // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                    let rIndex = dataGrid.getRowIndexByKey(row);
                    dataGrid.deleteRow(rIndex);
                });
            } else {
                let params: AmAuditToPartGroupSaveOrDeleteRequestDTO = {
                    "amAuditToPartGrp": selectedRows,
                    "amsn":             this.auditIdentificationData.amRecord.amsn
                };
                this.auditIdentificationService.deletePartGroupList(params).subscribe(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.partGroupListData.set(data.amAuditToPartGrp);
                    }
                });
            }
        }
    }

    //ProcessCode Find Form

    openFindFormForProcessCode() {
        const component = this.processCodeFindFormComponent();
        if (component) {
            component.showFindForm();
        }
    }

    processCodeFindFormGridClickOK(selectedRows: ProcessFindFormEvent) {
        if (selectedRows) {
            let isProcessCodeExist = false;
            let duplicateGroup = "";
            parentLoop: for (let j = 0;j < selectedRows.length;j++) {
                for (let i = 0;i < this.processCodeListData().length; i++) {
                    if (selectedRows[j].processCode == this.processCodeListData()[i].processCode) {
                        isProcessCodeExist = true;
                        duplicateGroup = selectedRows[j].processCode;
                        break parentLoop;
                    }
                }
            }

            if (isProcessCodeExist) {
                let message = "A duplicate Process Code already exists in the database. Please re-enter.";
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                //save grid data
                for (let i = 0;i < selectedRows.length;i++) {
                    let element = {
                        "amsn":             this.auditIdentificationData.amRecord.amsn,
                        "processCode":      selectedRows[i].processCode,
                        "description":      selectedRows[i].processDesc,
                        "businessUnit":     this.userData.businessUnit,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "origBusinessUnit": selectedRows[i].businessUnit
                    };
                    this.processCodeListData.update(list => [...list, element]);
                }
                if (this.auditIdentificationData.amRecord.amsn && this.auditIdentificationData.amRecord.amsn > 0) {
                    let params: AmAuditToProcessCodeSaveOrDeleteRequestDTO = {
                        "amAuditToProcessCode": this.processCodeListData(),
                        "amsn":                 this.auditIdentificationData.amRecord.amsn
                    };
                    this.auditIdentificationService.saveProcessCodeList(params).subscribe(data =>{
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.processCodeListData.set(data.amAuditToProcessCode);
                        }
                    });
                }
            }
        }
    }

    deleteProcessCode() {
        let dataGrid = this.processCodeListGridComponent()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            if (!this.auditIdentificationData.amRecord.amsn) {
                // TODO: Fix hlog usage - $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();
                lodash.forEach(rowKeys, (row, key) => {
                    // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                    let rIndex = dataGrid.getRowIndexByKey(row);
                    dataGrid.deleteRow(rIndex);
                });
            } else {
                let params: AmAuditToProcessCodeSaveOrDeleteRequestDTO = {
                    "amAuditToProcessCode": selectedRows,
                    "amsn":                 this.auditIdentificationData.amRecord.amsn
                };
                this.auditIdentificationService.deleteProcessCodeList(params).subscribe(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.processCodeListData.set(data.amAuditToProcessCode);
                    }
                });
            }
        }
    }

    insertMemoText() {
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('amtypeuiconfig')) {
            const component = this.memoTextFindFormComponent();
            if (component) {
                component.showFindForm();
            }
        }
    }

    memoTextFindFormGridClickOK(selectedRows: any) {
        let text = (selectedRows.memoText) ? selectedRows.memoText : "";
        // Read from amRecord (authoritative source after constructor effect replaces dataSource)
        const existing = this.auditIdentificationData.amRecord.objCommentText || '';
        const newValue = existing ? text + existing : text;
        this.auditIdentificationData.amRecord.objCommentText = newValue;
        this.updatedObjComment();
        // Push the new value directly into the DevExtreme instance via the persistent component instance.
        const objCommentComp = this.elementComponentList()?.find(c => c.getElementId() === 'objCommentText');
        objCommentComp?.setHtmlEditorValue(newValue);
    }

    openAssignedToFindForm() {
        if (!this.domain.isAuditReadOnly()) {
            this.fromAssignedTo = true;
            let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.amRecord().supplier, this.amRecord().siteCode, true, true, true);
            this.reassignFindFormSettings = {
                fromModule: "AM_IDENTIFICATION_ASSIGN_TO",
                approvalOnly: false,
                supplierRestObj
            }
            // Bug 2673315 reopen: force-destroy any prior instance so the child re-mounts fresh
            // and cannot leak grid/query/MRU/default-contact state across reassign cycles.
            this.reassignFindFormVisible.set(false);
            setTimeout(() => {
                this.reassignFindFormVisible.set(true);
                setTimeout(() => {
                    const component = this.reassigneeFindFormComponent();
                    if (component) {
                        component.showPersonApprovalFindForm(false, supplierRestObj);
                    }
                });
            });
        }
    }

    openToBeAuditedFindForm() {
        if (!this.domain.isAuditReadOnly()) {
            this.fromToBeAudited = true;
            let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.amRecord().supplier, this.amRecord().siteCode, true, true, true);
            this.reassignFindFormSettings = {
                fromModule: "AM_IDENTIFICATION",
                approvalOnly: false,
                supplierRestObj
            }
            // Bug 2673315 reopen: force-destroy any prior instance so the child re-mounts fresh.
            this.reassignFindFormVisible.set(false);
            setTimeout(() => {
                this.reassignFindFormVisible.set(true);
                setTimeout(() => {
                    const component = this.reassigneeFindFormComponent();
                    if (component) {
                        component.showPersonApprovalFindForm(false, supplierRestObj);
                    }
                });
            });
        }
    }

    setValueFromAssigneeFindForm(newValue: any) {
        if (this.fromAssignedTo) {
            if (this.amRecord().supplier) {
                let params = {
                    "loginId":  newValue,
                    "supplier": this.amRecord().supplier,
                    "siteCode": this.amRecord().siteCode
                };
                this.angularDataService.validateAssignToData(params, true).subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.auditIdentificationData.amRecord.assignedTo = newValue;
                        this.fromAssignedTo = false;
                    }
                });
            } else {
                this.auditIdentificationData.amRecord.assignedTo = newValue;
                this.fromAssignedTo = false;
            }
        } else if (this.fromToBeAudited) {
            this.auditIdentificationData.amRecord.toBeAudited = newValue;
            this.fromToBeAudited = false;
        }
        this.dataUpdated();
    }

    openAmSupplierFindForm() {
        if (this.isNcViewOnly != true) {
            const component = this.supplierFindFormComponent();
            if (component) {
                component.showFindForm(this);
            }
        }
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (!supplierRowData.length) {
            return;
        }
        let rowData = supplierRowData[0];
        let supplierNumber = lodash.get(rowData, "supplierNumber", "");
        let vName = lodash.get(rowData, "vName", "");

        if (this.isFromPreview || this.isFromInitiate) {
            this.setParams.supplier = supplierNumber;
            this.updateSiteCode();
            return;
        }
        if (rowData && rowData.siteCode) {
            this.auditIdentificationData.amRecord.siteCode = rowData.siteCode;
        } else {
            this.auditIdentificationData.amRecord.siteCode = "";
        }

        //To differentiate incase of mutiple supplier fields, set a flag and then assign the value
        this.auditIdentificationData.amRecord.supplier = supplierNumber;
        this.auditIdentificationData.amRecord.vname = vName;
        this.dataUpdated();
        this.validateSupplierAndGetSiteCodes();
    }

    updatedObjComment() {
        if (!this.domain.isAuditReadOnly()) {
            this.auditIdentificationData.amRecord.isTextRevised = "T";
            this.dataUpdated();
        }
    }

    /**
     * After save/bindDataToScreen, DevExtreme html-editor doesn't reliably pick up [value] binding
     * changes in OnPush mode. Push the value directly into the editor instance after a tick so that
     * Angular effects (which rebuild element references) have already run.
     */
    pushObjCommentToEditor(): void {
        const value = this.auditIdentificationData.amRecord.objCommentText;
        setTimeout(() => {
            const comp = this.elementComponentList()?.find(c => c.getElementId() === 'objCommentText');
            comp?.setHtmlEditorValue(value || '');
        }, 0);
    }

    saveObjectiveAttachments(attachmentGrp: number) {
        this.auditIdentificationData.amRecord.attachmentGrp2 = attachmentGrp;
        this.dataUpdated();
    }

    getDefaultContacts() {
        if (this.amRecord() && this.amRecord().supplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.amRecord().supplier,
                "siteCode":     this.isNullOrEmpty(this.amRecord().siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.amRecord().siteCode,
                "businessUnit": this.amRecord().businessUnit
            };
            this.auditIdentificationService.getSupplierDefaultContacts(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("VIEW_PERSON_APPR_GRP"), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        if ( this.isNullOrEmpty(this.amRecord().amsn) || this.amRecord().amsn == 0 ) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_BEFORE_REASSIGN"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.lockAuditRecord(this.amRecord().amsn).then(data => {
            if (this.domain.selectedListRow.amsn == this.domain.lockedSn() ) {
                this.reassignmentSupplier = this.amRecord().supplier;
                this.reassignmentSiteCode = this.amRecord().siteCode;
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.amRecord().supplier, this.amRecord().siteCode, true, true, true);
                this.reassignFindFormSettings = {
                    fromModule: "AM",
                    approvalOnly: false,
                    supplierRestObj,
                    parentType: this.amRecord().auditType,
                    showCCLoginFld: false
                }
                // Bug 2673315 reopen: force-destroy any prior instance so the child re-mounts fresh.
                this.reassignFindFormVisible.set(false);
                setTimeout(() => {
                    this.reassignFindFormVisible.set(true);
                    setTimeout(() => {
                        const component = this.reassigneeFindFormComponent();
                        if (component) {
                            component.openReassignModal(false, supplierRestObj);
                        }
                    });
                });
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelReassignModal() {
        this.reassignFindFormVisible.set(false);
        this.unlockAudit();
    }

    reassignAm(event: ReassignFindFormReassignEvent) {
        let toWho = event.newWhoResp;
        if (!this.isNullOrEmpty(this.amRecord().assignedTo) && this.amRecord().assignedTo == toWho) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAME_WHO_RESP_REASSIGN_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.reassignFindFormVisible.set(false);
            this.unlockAudit();
        } else if (!this.isNullOrEmpty(this.amRecord().amsn) && this.amRecord().amsn != 0) {
            if (!this.isNullOrEmpty(this.amRecord().supplier)) {
                let params = {
                    "loginId":  toWho,
                    "supplier": this.amRecord().supplier,
                    "siteCode": this.amRecord().siteCode
                };
                this.angularDataService.validateAssignToData(params, true).subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.reassignFindFormVisible.set(false);
                    } else {
                        this.validateDocumentReassignment(toWho);
                    }
                });
            } else {
                this.validateDocumentReassignment(toWho);
            }
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_BEFORE_REASSIGN"), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.reassignFindFormVisible.set(false);
            this.unlockAudit();
        }
    }

    validateDocumentReassignment(toWho) {
        let validationParams = {
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    toWho,
            "supplier":                   this.amRecord().supplier,
            "siteCode":                   this.amRecord().siteCode,
            "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode
        };
        this.angularDataService.validateDocumentReassignmentUser(validationParams).subscribe( data => {
            if ( data.message ) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.reassignFindFormVisible.set(false);
                this.unlockAudit();
            } else if (!data.valid) {
                this.warningMessage = this.lang().INVALID_REASSIGNMENT;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.reassignFindFormVisible.set(false);
                this.unlockAudit();
            } else {
                let params = {
                    "amsn":     this.amRecord().amsn,
                    "assignTo": toWho
                };
                this.angularDataService.reassignAudit(params).pipe(map(response => response.body)).subscribe(data =>{
                    // TODO: Fix hlog usage - $log.info("reassignAm: " + data);
                    // TODO: Fix hlog usage - $log.info("message: " + data?.message);
                    if (data?.message) {
                        this.warningMessage = this.lang()[data.message];
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateRecordFieldAfterReassign(data);
                        this.applyMenuItemAccess();
                        this.warningMessage = this.lang().RECORD_REASSIGNED + " " + data.assignedTo;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.reassignFindFormVisible.set(false);
                    this.unlockAudit();
                });
            }
        });
    }

    updateRecordFieldAfterReassign(rec: ReassignAuditResponseDTO) {
        this.amRecord.update(record => ({
            ...record,
            whoModified: rec.whoModified,
            dateModified: rec.dateModified,
            revision: rec.revision,
            assignedTo: rec.assignedTo,
            assignedToName: rec.assignedToName
        }));
        this.setHeaderInfo(this.amRecord());
    }

    isNullOrEmpty(field) {
        if (!field) {
            if (field === 0) {
                return false;
            }
            return true;
        }
        return false;
    }

    // Audit set Parameters
    openAuditSetParameters(isPreview: boolean = false) {
        this.setParams = {
            "supplier":     this.auditIdentificationData.amRecord.supplier,
            "siteCode":     this.auditIdentificationData.amRecord.siteCode,
            "project":      this.auditIdentificationData.amRecord.project,
            "locationCode": this.auditIdentificationData.amRecord.location,
            "factoryCode":  this.auditIdentificationData.amRecord.factoryCode
        };

        this.previewSiteCodeList = this.auditIdentificationData.amRecord.siteCodeList;

        this.isLocationCodeReq.set(this.amTypeData?.locationValidate == 'V');
        this.isSupplierReq.set(this.amTypeData?.supplierValidate == 'V' || this.amTypeData?.reqSupSiteCode == 'T');
        this.isFactoryCodeReq.set(this.amTypeData?.factoryValidate == 'V');
        this.isProjectReq.set(this.amTypeData?.projectValidate == 'V');
        this.isSiteCodeReq.set(this.amTypeData?.siteCodeValidate == 'V' || this.amTypeData?.reqSupSiteCode == 'T');

        this.isFromPreview = isPreview;
        if (isPreview) {
            showModal('#setAuditParams');
        } else {
            this.lockAuditRecord(this.domain.selectedListRow.amsn).then(data => {
                if (this.domain.selectedListRow.amsn == this.domain.lockedSn() ) {
                    showModal('#setAuditParams');
                } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    cancelSetAuditParameters(isPreview: boolean = false) {
        if (!isPreview) {
            this.unlockAudit();
        }
        this.isFromPreview = false;
        this.isFromInitiate = false;
    }

    clickOkSetAuditParameters(userAcceptedAllWarnings = false): void {
        if (this.amTypeData?.reqSupSiteCode == 'T' &&
            (!this.setParams.siteCode || !this.setParams.supplier)) {
            this.warningMessage = this.getVariMessage("SUPPLIER_SITECODE_REQ_ON_AM_INITIATE");
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        if (this.amTypeData?.projectValidate == 'V' && this.isNullOrEmpty(this.setParams.project)) {
            this.warningMessage = this.getVariMessage("ENTER_REQUIRED_FIELDS");
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        if (this.setParams.supplier) {
            this.tipSharedService.angularDataService.addMRUEntry('supplierMRU', this.setParams.supplier);
        }
        let params: AuditInitiateRequestDTO = {
            "amsn":                    this.auditIdentificationData.amRecord.amsn,
            "supplier":                this.setParams.supplier,
            "siteCode":                this.setParams.siteCode,
            "project":                 this.setParams.project,
            "locationCode":            this.setParams.locationCode,
            "factoryCode":             this.setParams.factoryCode,
            "auditType":               this.auditIdentificationData.amRecord.auditType,
            "typeRev":                 this.auditIdentificationData.amRecord.auditTypeRev,
            "businessUnit":            this.userData.businessUnit,
            "isPreview":               this.isFromPreview,
            "userAcceptedAllWarnings": userAcceptedAllWarnings
        };
        this.auditIdentificationService.auditInitiate(params).subscribe(data =>{
            if (data.message) {
                this.handleValidationErrors(data.message);
            } else {
                hideModal('#setAuditParams');
                if (this.isFromPreview) {
                    this.domain.previewCritDataList = data.criteriaDetailsResponseListDTO || [];
                    this.openPreviewCritGridModal();
                    this.isFromPreview = false;
                } else {
                    this.auditIdentificationData.amRecord = data.amRecord;
                    this.amRecord.set(data.amRecord);
                    this.domain.amRecord = data.amRecord;
                    this.domain.selectedListRow = this.amRecord();
                    let auditList = this.domain.getAuditList();
                    auditList.forEach((row) => {
                        if (row.amsn == this.auditIdentificationData.amRecord.amsn) {
                            row.auditStatus = "S";
                        }
                    });
                    this.loadUILayoutIdentification(data.amRecord.auditType, data.amRecord.auditTypeRev);
                    this.updateViews();
                    this.setHeaderInfo(this.amRecord());
                    this.dataChanged = false;
                    this.unlockAudit();
                    this.clearRecordChanged();
                    this.navigate(['/app/auditprocess/auditresult']);
                }
            }
        });
    }

    //program find form
    openProgramFindForm() {
        const component = this.programFindFormComponent();
        if (component) {
            component.showFindForm();
        }
    }

    programFindFormGridClickOK(programRowData: ProgramFindFormEvent) {
        if (lodash.size(programRowData) > 0) {
            this.auditIdentificationData.amRecord.programCode = programRowData[0].programCode;
            this.dataUpdated();
        }
    }

    //project find form
    openProjectFindForm() {
        const component = this.projectFindFormComponent();
        if (component) {
            component.showFindForm();
        }
    }

    projectFindFormGridClickOK(projectRowData: ProjectFindFormEvent) {
        if (lodash.size(projectRowData) > 0) {
            if(this.isFromInitiate){
                this.setParams.project = projectRowData[0].project;
                return;
            } else {
                this.auditIdentificationData.amRecord.project = projectRowData[0].project;
                this.populateProjectRelatedFields(projectRowData[0]);
            }
        }
    }

    lookUpProject() {
        let project = lodash.get(this, "auditIdentificationData.amRecord.project", null);
        if (!this.isNullOrEmpty(project)) {
            let params: FindFormProjectListRequestDTO = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.auditIdentificationService.getProjectList(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.projectList && data.projectList.length > 0) {
                    this.populateProjectRelatedFields(data.projectList[0]);
                } else {
                    this.populateProjectRelatedFields({});
                    if (this.isProjectReq()) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("INVALID_PROJECT"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        } else {
            this.populateProjectRelatedFields({});
        }
    }

    populateProjectRelatedFields(projectRecord: GProject) {
        if (this.auditIdentificationData.amRecord) {
            this.auditIdentificationData.amRecord.projectDesc = projectRecord.projectDesc;
            this.auditIdentificationData.amRecord.priorityRating = projectRecord.priorityRating;
            if (projectRecord.contract) {
                this.auditIdentificationData.amRecord.contract = projectRecord.contract;
            }
            this.dataUpdated();
        }
    }

    //factory find form
    openFactoryFindForm() {
        const locationCode = this.domain.getAmType()?.useLocationFactoryRel == 'T' ? this.getLocationCode() : null;
        const component = this.factoryFindFormComponent();
        if (component) {
            component.showFindForm("AM", false, locationCode);
        }
    }

    factoryFindFormGridClickOK(rows: FactoryFindFormEvent) {
        if (lodash.size(rows) > 0) {
            this.setFactoryCode(rows[0].factoryCode);
            this.locationCodeOrFactoryCodeChanged();
        }
    }

    //Location find form
    openLocationFindForm() {
        const component = this.locationFindFormComponent();
        if (component) {
            let findFormParams = {
                moduleType: "AM"
            };
            component.showFindForm(findFormParams);
        }
    }

    locationFindFormGridClickOK(rows: LocationFindFormEvent) {
        if (lodash.size(rows) > 0) {
            this.setLocationCode(rows[0].locateCode);
            this.locationCodeOrFactoryCodeChanged();
        }
    }

    locationCodeOrFactoryCodeChanged(): void {
        this.dataUpdated();
        if (this.domain.getAmType()?.useLocationFactoryRel != 'T') {
            return;
        }
        const factoryCode = this.getFactoryCode();
        const locationCode = this.getLocationCode();
        if (isNullOrEmptyString(factoryCode) || isNullOrEmptyString(locationCode)) {
            return;
        }
        const params: LocationCodeListRequestDTO = {
            locateCode:      locationCode,
            businessUnit:    this.userData.businessUnit}
        this.auditIdentificationService.getLocationFactoryRelList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const isMatchFound = data.locationFactoryRelList?.some(relation => relation.factoryCode == factoryCode);
                if (!isMatchFound) {
                    this.setFactoryCode('');
                    this.showMessageBox('FACTORY_INVALID_AGAINST_LOCATION', this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    getLocationCode(): string {
        if (this.isFromInitiate || this.isFromPreview) {
            return this.setParams.locationCode;
        }
        return this.auditIdentificationData.amRecord.location;
    }

    setLocationCode(locationCode: string): void {
        if (this.isFromInitiate || this.isFromPreview) {
            this.setParams.locationCode = locationCode;
        } else {
            this.auditIdentificationData.amRecord.location = locationCode;
        }
    }

    getFactoryCode(): string {
        if (this.isFromInitiate || this.isFromPreview) {
            return this.setParams.factoryCode;
        }
        return this.auditIdentificationData.amRecord.factoryCode;
    }

    setFactoryCode(factoryCode: string): void {
        if (this.isFromInitiate || this.isFromPreview) {
            this.setParams.factoryCode = factoryCode;
        } else {
            this.auditIdentificationData.amRecord.factoryCode = factoryCode;
        }
    }

    drilldownApprovedBy() {
        this.viewInfoDrilldown(this.auditIdentificationData.amRecord.whoApproved, this.lang().APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownAuditPerformedBy() {
        this.viewInfoDrilldown(this.auditIdentificationData.amRecord.auditPerformedBy, this.lang().AUDIT_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownCompletedBy() {
        this.viewInfoDrilldown(this.auditIdentificationData.amRecord.inspBy, this.lang().COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownStartedBy() {
        if (this.isFromAmUIConfig) {
            return;
        }
        this.viewInfoDrilldown(this.auditIdentificationData.amRecord.startedBy, this.lang().STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownRevisedBy() {
        this.viewInfoDrilldown(this.auditIdentificationData.amRecord.whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    setIsStatusViewOnly(disabled?: boolean) {
        this.isStatusViewOnly = disabled;
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.auditIdentificationData);
    }

    hideReassign() {
        return (!this.auditIdentificationData.amRecord || this.domain.isAuditReadOnly());
    }

    /** Disable and enable field based on Am type */
    setElementState(element: string, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !( this.domain.isAuditReadOnly() ||
                ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isViewOnlyUser = !this.domain.userHasViewAccessAmType();
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView().length; i++) {
                let hiddenElement = this.adminDrawerView()[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = uiLayoutUtils.getClonedElementWithoutComponents(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.criticalView.update(view => view.filter(el => el.id != element));
                this.standardView.update(view => view.filter(el => el.id != element));
                this.adminDrawerView.update(view => [...view, elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableTypeFields () {
        let amType = this.domain.getAmType();
        this.setElementState( "summary", "F", "N", amType.forceSummary);
        this.setElementState( "supplier", "F", amType.supplierValidate, "F" );
        this.setElementState( "siteCode", amType.lockSiteCode, amType.siteCodeValidate, "F" );
        this.setElementState( "scheduledDate", "F", "N", "T");
        this.setElementState( "dateCompleted", amType.lockDateCompleted, "O", "F" );
        this.setElementState("location", "F", amType.locationValidate, "F" );
        this.setElementState("factoryCode", amType.lockFactoryFld, amType.factoryValidate, "F" );
        this.setElementState("programCode", "F", amType.programValidate, "F" );
        this.setElementState("project", amType.lockProjectFld, amType.projectValidate, "F" );
        this.setElementState("fracasIdentifier", "F", amType.fracasValidate, "F" );
        this.setElementState("customerNumber", this.userData.restrictCustomer ? "T" : "F", amType.customerValidate, "F" );
        this.setElementState("customerName", this.userData.restrictCustomer ? "T" : "F", amType.customerNameValidate, "F" );

        this.uiConfigSetup();
    }

    /**Prepare for Am Type setup. This function will be called only if user is coming from Am Type setup */
    uiConfigSetup() {
        this.setScreenViewOnly();
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    // took it from auditProcess.component.ts
    updateCustomElementValidations() {
        if (this.lookUpUIElementById) {
            for (let key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById.get(key).isCustomElement) {
                    if ( this.name == "auditIdentification") {
                        if (this.lookUpUIElementById.get(key).orignalCanFlowOver != this.lookUpUIElementById.get(key).canFlowOver) {
                            this.lookUpUIElementById.get(key).orignalCanFlowOver = this.lookUpUIElementById.get(key).canFlowOver;
                            this.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateAmType() {
        if (this.amTypeDomain && !this.amTypeDomain.isScreenReadOnly) {
            // Rebuild the lookup map from the current views so we read the just-toggled element (not stale/orphaned objects from a prior rebuild).
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.standardView(), this.adminDrawerView() ]);
            this.updateCustomElementValidations();
            this.amTypeDomain.currentSelectedRecord.forceSummary = this.lookUpUIElementById.get("summary").forceRequired ? "T" : "F";
            this.amTypeDomain.currentSelectedRecord.supplierValidate = this.lookUpUIElementById.get("supplier").validationType;
            this.lookUpUIElementById.get("scheduledDate").forceRequired = true;
            this.amTypeDomain.currentSelectedRecord.lockSiteCode = this.lookUpUIElementById.get("siteCode").isLocked ? "T" : "F";
            this.amTypeDomain.currentSelectedRecord.siteCodeValidate = this.lookUpUIElementById.get("siteCode").validationType;
            this.amTypeDomain.currentSelectedRecord.lockDateCompleted = this.lookUpUIElementById.get("dateCompleted").isLocked ? "T" : "F";
            this.amTypeDomain.currentSelectedRecord.locationValidate = this.lookUpUIElementById.get("location").validationType;
            this.amTypeDomain.currentSelectedRecord.lockFactoryFld = this.lookUpUIElementById.get("factoryCode").isLocked ? "T" : "F";
            this.amTypeDomain.currentSelectedRecord.factoryValidate = this.lookUpUIElementById.get("factoryCode").validationType;
            this.amTypeDomain.currentSelectedRecord.programValidate = this.lookUpUIElementById.get("programCode").validationType;
            this.amTypeDomain.currentSelectedRecord.lockProjectFld = this.lookUpUIElementById.get("project").isLocked ? "T" : "F";
            this.amTypeDomain.currentSelectedRecord.projectValidate = this.lookUpUIElementById.get("project").validationType;
            this.amTypeDomain.currentSelectedRecord.fracasValidate = this.lookUpUIElementById.get("fracasIdentifier").validationType;
            this.amTypeDomain.currentSelectedRecord.customerValidate = this.lookUpUIElementById.get("customerNumber").validationType;
            this.amTypeDomain.currentSelectedRecord.customerNameValidate = this.lookUpUIElementById.get("customerName").validationType;

            //set auditType record to edited
            this.amTypeDomain.recordEdited = true;
            this.amTypeDomain.saveDataDisable = false;

            const adminDrawer = this.adminDrawerView();
            const critical = this.criticalView();
            const standard = this.standardView();
            uiLayoutUtils.setValidationIconDisableForAdminDrawerAndEnableForOtherViews(adminDrawer, [critical, standard]);
            // Update signals after mutation
            this.adminDrawerView.set([...adminDrawer]);
            this.criticalView.set([...critical]);
            this.standardView.set([...standard]);
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        const critical = this.criticalView();
        const standard = this.standardView();
        const adminDrawer = this.adminDrawerView();
        let combinedArrayOfAllSection = [];
        if ( critical ) {
            combinedArrayOfAllSection.push(critical);
        }
        if ( standard ) {
            combinedArrayOfAllSection.push(standard);
        }
        combinedArrayOfAllSection.push(adminDrawer);
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
        // Update signals after mutation
        if ( critical ) {
            this.criticalView.set([...critical]);
        }
        if ( standard ) {
            this.standardView.set([...standard]);
        }
        this.adminDrawerView.set([...adminDrawer]);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        const critical = this.criticalView();
        const standard = this.standardView();
        const adminDrawer = this.adminDrawerView();
        let combinedArrayOfAllSection = [];
        if ( critical ) {
            combinedArrayOfAllSection.push(critical);
        }
        if ( standard ) {
            combinedArrayOfAllSection.push(standard);
        }
        combinedArrayOfAllSection.push(adminDrawer);
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateAmType.bind(this));
        // Update signals after mutation
        if ( critical ) {
            this.criticalView.set([...critical]);
        }
        if ( standard ) {
            this.standardView.set([...standard]);
        }
        this.adminDrawerView.set([...adminDrawer]);
    }

    openPreviewCritGridModal() {
        // Destroy any previous grid instance so the next one initializes inside a visible modal.
        this.previewGridVisible.set(false);
        this.previewCritGridContainer = "previewCritGridContainer";
        this.previewCritGridConfig = this.getPreviewCritGridConfig();
        // Create the grid only after the modal has finished its show transition so the DxDataGrid
        // computes its layout against a visible parent. Setting a signal triggers CD even outside
        // Angular zone, which is needed because jQuery event callbacks run outside zone.
        $('#previewCritModal').one('shown.bs.modal', () => {
            this.previewGridVisible.set(true);
        });
        showModal("#previewCritModal");
    }

    getPreviewCritGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.previewCritGridContainer);
        gridConfig.columns = this.auditIdentificationService.getCriteriaColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.previewCritGridComponent()?.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if ((!selectedRows || selectedRows.length == 0) && this.domain.previewCritDataList[0]) {
                dataGrid.selectRows([this.domain.previewCritDataList[0]], false);
            }
        };

        return gridConfig;
    }

    supplierDrillDownOpen() {
        if (this.isFromAmUIConfig) {
            return;
        }
        this.viewInfoDrilldown(this.auditIdentificationData.amRecord.supplier, this.lang().SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.auditIdentificationData.amRecord.siteCode);
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";

            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    this.validData = false;

                    let element: TipQaUiElement = {};
                    for(let value of this.lookUpUIElementById.values()) {
                        if(value.displayLabelID === errors[i].fieldName) {
                            element = value;
                            break;
                        }
                    }
                    str = this.lang().ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get(element.id).displayLabelID]) + '\n';
                    if (this.focusId == "") {
                        this.focusId = errors[i].fieldName;
                    }
                } else {
                    this.savedDataWarningMsgs.push(errors[i].fieldName);
                }
            }

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (!isNullOrUndefined(this.savedDataWarningMsgs) && this.savedDataWarningMsgs.length > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage(): void {
        if (this.savedDataWarningMsgs.length > 0) {
            let key = this.savedDataWarningMsgs[0];
            this.focusId = key;
            let notFoundFieldLabels: string[] = [];
            this.savedDataWarningMsgs.forEach(key => {
                notFoundFieldLabels.push(this.lang()[key]);
            });
            this.warningMessage = prepareSingularMessage(notFoundFieldLabels, this.lang());
            showModal('#warningMessYesNoAmIdent');
        } else if (this.isFromPreview || this.isFromInitiate) {
            this.clickOkSetAuditParameters(true);
        } else {
            this.clickSaveIdentification(true);
        }
    }

    IsJsonString(str: string) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    clickWarningYes() {
        this.savedDataWarningMsgs = [];
        hideModal('#warningMessYesNoAmIdent');
        this.showNextWarningMessage();
    }

    clickWarningNo() {
        hideModal('#warningMessYesNoAmIdent');
        // this.doFocus();
    }

    viewInfoDrillDownForCellTemplate(value: any, caption: string, type: InfoDrillDownType) {
        this.viewInfoDrilldown(value, caption, type);
    }

    updateDmWhereUsedList(amRecord: AmRecordAndDescriptionDTO): void {
        let objCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "objCommentText");
        if (objCommentAttach) {
            const objCommentSettings = objCommentAttach.settings();
            this.objCommentAttachmentSettings = {
                ...objCommentSettings,
                prevAttachGrp: objCommentSettings.attachmentGrp,
                attachmentGrp: amRecord.attachmentGrp2,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                    null, "Audit Objective", amRecord.amsn)
            };

            // Update element reference with complete settings
            // This ensures tip-qa-ui receives updated data when input signal triggers
            this.updateElementAttachmentSettings("objCommentText", this.objCommentAttachmentSettings);

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.objCommentAttachmentSettings],
                objCommentAttach.attachmentService,
                objCommentAttach.lang()
            );
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through criticalView and standardView to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.criticalView(),
            this.standardView()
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
    }
}
