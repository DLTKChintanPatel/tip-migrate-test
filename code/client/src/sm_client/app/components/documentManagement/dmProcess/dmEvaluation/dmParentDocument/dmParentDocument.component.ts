import { Component, OnInit, OnDestroy, viewChild, signal, AfterViewInit, viewChildren, effect, ChangeDetectionStrategy } from "@angular/core";
import { DxHtmlEditorModule, DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "../../dmProcess.domain";
import { DmProcessService } from "../../dmProcess.service";
import { AttachmentUploadDTO, DmProcessCommonController } from "../../dmProcessCommon.controller";
import { DmParentDocumentService } from "./dmParentDocument.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { DmCategoryFindFormComponent, DmCategoryFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { KeywordFindFormComponent, KeywordFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/keywordFindForm/keywordFindForm.component";
import { FactoryFindFormComponent, FactoryFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { FracasIdentifierFindFormComponent, fracasIdentifierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { DmTypeDomain } from "src/sm_client/app/components/codeMaintenance/dmType/dmType.domain";
import { copyProperties, isNullOrEmpty, isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import lodash from "lodash";
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { DmDocument } from "src/sm_client/app/common/dataservice/domain/dmDocument.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { NcPwadmin } from "src/sm_client/app/common/dataservice/domain/ncPwadmin.model";
import $log from 'hlog';
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { DmDocumentRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentRequestDTO.model";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { GProject } from "src/sm_client/app/common/dataservice/domain/gProject.model";
import { LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { DmDocumentToKeyword } from "src/sm_client/app/common/dataservice/domain/dmDocumentToKeyword.model";
import { LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { DmDocumentManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { DmAttachmentToRiLinkRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmAttachmentToRiLinkRequestDTO.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { DmDocumentCheckInOutRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentCheckInOutRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { upload } from "src/sm_client/app/utils/fileReadUtils";
import { DocumentFamilyTreeView } from "src/sm_client/app/common/dataservice/dto/documentFamilyTreeView.model";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { DocumentFamilyViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/documentFamilyViewRequestDTO.model";
import { DocumentFamilyNodeView } from "src/sm_client/app/common/dataservice/dto/documentFamilyNodeView.model";
import { TipTreeListColumn, TipTreeListConfig } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { Nonconform } from "src/sm_client/app/common/dataservice/domain/nonconform.model";
import { TipUiSortableOptions, TipUiSortableComponent } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { DmRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmRecordGetRequestDTO.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { AuditFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/auditFindForm/auditFindForm.component";
import { ReceiverFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component";
import { PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipChartNode, TipNodeViewComponent } from "src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.component";
import {
    LinkedNcCreationParams, LinkedNcEmittedEventsType,
    TipLinkedNcCreationPromptComponent
} from "../../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component";
import { FileFormComponent, FileFormParamsType, FileFormSubmitEvent } from "src/sm_client/app/components/common/findFormAngular/fileForm/fileForm.component";
import { DmNotificationListRequestDTO } from "src/sm_client/app/common/dataservice/service/dmNotificationListRequestDTO.model";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationFactoryRelDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelDTO.model";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";

@Component({
    selector: 'dmParentDocument',
    templateUrl: './dmParentDocument.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        TipTreeListComponent,
        FormsModule,
        CommonModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        GridComponent,
        TipNodeViewComponent,
        TipZoomMemoFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        ProgramFindFormComponent,
        DepartmentFindFormComponent,
        DmCategoryFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        KeywordFindFormComponent,
        FactoryFindFormComponent,
        FracasIdentifierFindFormComponent,
        DataSegmentFindFormComponent,
        TipLinkedNcCreationPromptComponent,
        TipDownloadFileComponent,
        FileFormComponent
    ]
})
export class DmParentDocumentComponent extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    keyWordDmGrid = viewChild.required<GridComponent>('keyWordDmGrid');
    treeListComponent = viewChild.required<TipTreeListComponent>(TipTreeListComponent);
    tipDownloadFileComponent = viewChild.required<TipDownloadFileComponent>(TipDownloadFileComponent);
    tipNodeViewComponent = viewChild.required<TipNodeViewComponent>(TipNodeViewComponent);
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    angularDataService: AngularDataService;
    projectFindFormRef = viewChild<ProjectFindFormComponent>(ProjectFindFormComponent);
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormRef = viewChild<ContractFindFormComponent>(ContractFindFormComponent);
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    programFindFormRef = viewChild<ProgramFindFormComponent>(ProgramFindFormComponent);
    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    departmentFindFormRef = viewChild<DepartmentFindFormComponent>(DepartmentFindFormComponent);
    dmCategoryFindForm = new LazyLoadedChildHelper<DmCategoryFindFormComponent>();
    dmCategoryFindFormRef = viewChild<DmCategoryFindFormComponent>(DmCategoryFindFormComponent);
    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    productGroupFindFormRef = viewChild<ProductGroupFindFormComponent>(ProductGroupFindFormComponent);
    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    productSubGroupFindFormRef = viewChild<ProductSubGroupFindFormComponent>(ProductSubGroupFindFormComponent);
    keywordFindForm = new LazyLoadedChildHelper<KeywordFindFormComponent>();
    keywordFindFormRef = viewChild<KeywordFindFormComponent>(KeywordFindFormComponent);
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    factoryFindFormRef = viewChild<FactoryFindFormComponent>(FactoryFindFormComponent);
    fracasIdentifierFindForm = new LazyLoadedChildHelper<FracasIdentifierFindFormComponent>();
    fracasIdentifierFindFormRef = viewChild<FracasIdentifierFindFormComponent>(FracasIdentifierFindFormComponent);
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    dataSegmentFindFormRef = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    linkedNcCreationPrompt = new LazyLoadedChildHelper<TipLinkedNcCreationPromptComponent>();
    linkedNcCreationPromptRef = viewChild<TipLinkedNcCreationPromptComponent>(TipLinkedNcCreationPromptComponent);
    fileForm = new LazyLoadedChildHelper<FileFormComponent>();
    fileFormRef = viewChild<FileFormComponent>(FileFormComponent);
    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);

    adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);
    checkOutCommentsComponent = viewChild<DxHtmlEditorComponent>('checkOutCommentsContainer');
    checkInCommentsComponent = viewChild<DxHtmlEditorComponent>('checkInCommentsContainer');

	// adminDrawerView inherited from parent class as signal
	criticalView = signal<TipQaUiElement[]>([]);
	projectView = signal<TipQaUiElement[]>([]);
	classificationView = signal<TipQaUiElement[]>([]);
	linkView = signal<TipQaUiElement[]>([]);
	confManagementView = signal<TipQaUiElement[]>([]);
	nonconfomView = signal<TipQaUiElement[]>([]);

    sortableOptionsAdminDrawer = signal<TipUiSortableOptions>(null);
    sortableOptionsCriticalView = signal<TipUiSortableOptions>(null);
    sortableOptionsProjectView = signal<TipUiSortableOptions>(null);
    sortableOptionsClassificationView = signal<TipUiSortableOptions>(null);
    sortableOptionsLinkView = signal<TipUiSortableOptions>(null);
    sortableOptionsNonconformView = signal<TipUiSortableOptions>(null);
    sortableOptionsConfManagementView = signal<TipUiSortableOptions>(null);

    stateName: string;
    keywordDmGridContainer: string = "keywordDmGridContainer";
    treeViewListGridContainer: string = "treeViewListGridContainer";
    dmDocumentToKeywordList = signal<DmDocumentToKeyword[]>([]);
    showChartView = signal<boolean>(true);
    dropAutoLink = signal<boolean>(false);
    keywordEditable = signal<boolean>(false);
    stateParams: any;
    dmsn: number;
    keywordDmGridConfig = signal<TipGridConfig<DmDocumentToKeyword>>(null);
    createdNcsn: number;
    ncPwadmin = signal<NcPwadmin>(null);
    idSwitch: string;
    selectedRelationIndex = signal<number>(null);
    keywordGridEdited = signal<boolean>(false);
    keywordGridNew = signal<boolean>(false);
    keyWordRow = signal<DmDocumentToKeyword>(null);
	commentAttachmentSetting = signal<TipAttachmentSettings>(null);
    commentsForType: string;
    focusId: string;
    checkInReqDto: DmDocumentCheckInOutRequestDTO;
    agingCommentModel = signal<string>('');
    activateCheckOut = signal<boolean>(false);
    activateCheckIn = signal<boolean>(false);
    attachedDocuments = signal<any[]>([]);
    documentNames = signal<any[]>([]);
    checkInFileChooser: HTMLElement;
    fileRef: File;
    disableSubmitBtn = signal<boolean>(false);
    dmTreeGridList = signal<DocumentFamilyTreeView[]>([]);
    parentDmNumber = signal<number>(null);
    dmNodeView = signal<DocumentFamilyNodeView>(null);
    treeListOptions = signal<TipTreeListConfig<DocumentFamilyTreeView>>(null);
    zoomElement = signal<TipQaUiElement>(null);
    chartWidth: string = "col-md-12";
    fileParams = signal<FileFormParamsType>(null);
    displayCheckOutModalResolve: (value: {success: boolean, comment: string}) => void;
    displayCheckInModalResolve:(value: {success: boolean, comment: string}) => void;
    displayUndoCheckOutModalResolve:(value: boolean) => void;

	constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, private dmTypeDomain: DmTypeDomain, public dmProcessService: DmProcessService, private dmParentDocumentService: DmParentDocumentService, notificationService: NotificationService, angularDataService: AngularDataService, protected router: Router, private featureFlagService: FeatureFlagService) {
        super("dmParentDocument", domain, tipSharedService, dmProcessService, notificationService, router);
        this.domain = domain;
        this.notificationService = notificationService;
        this.angularDataService = angularDataService;

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            this.initializeLazyLoadedComponents();
        });

        // Sync UI element dataSource with domain data changes
        // NOTE: Keep separate - tracks different signals to avoid cross-triggering and performance issues
        effect(() => {
            this.syncUiElementsWithDomainData();
        });
    }

    /**
     * Initialize lazy loaded component references.
     * Called reactively by effect() when components appear in DOM.
     */
    private initializeLazyLoadedComponents(): void {
        const projectForm = this.projectFindFormRef();
        if (projectForm) {
            this.projectFindForm.componentSetter(projectForm);
        }

        const contractForm = this.contractFindFormRef();
        if (contractForm) {
            this.contractFindForm.componentSetter(contractForm);
        }

        const programForm = this.programFindFormRef();
        if (programForm) {
            this.programFindForm.componentSetter(programForm);
        }

        const departmentForm = this.departmentFindFormRef();
        if (departmentForm) {
            this.departmentFindForm.componentSetter(departmentForm);
        }

        const dmCategoryForm = this.dmCategoryFindFormRef();
        if (dmCategoryForm) {
            this.dmCategoryFindForm.componentSetter(dmCategoryForm);
        }

        const productGroupForm = this.productGroupFindFormRef();
        if (productGroupForm) {
            this.productGroupFindForm.componentSetter(productGroupForm);
        }

        const productSubGroupForm = this.productSubGroupFindFormRef();
        if (productSubGroupForm) {
            this.productSubGroupFindForm.componentSetter(productSubGroupForm);
        }

        const keywordForm = this.keywordFindFormRef();
        if (keywordForm) {
            this.keywordFindForm.componentSetter(keywordForm);
        }

        const factoryForm = this.factoryFindFormRef();
        if (factoryForm) {
            this.factoryFindForm.componentSetter(factoryForm);
        }

        const fracasForm = this.fracasIdentifierFindFormRef();
        if (fracasForm) {
            this.fracasIdentifierFindForm.componentSetter(fracasForm);
        }

        const dataSegmentForm = this.dataSegmentFindFormRef();
        if (dataSegmentForm) {
            this.dataSegmentFindForm.componentSetter(dataSegmentForm);
        }

        const linkedNcPrompt = this.linkedNcCreationPromptRef();
        if (linkedNcPrompt) {
            this.linkedNcCreationPrompt.componentSetter(linkedNcPrompt);
        }

        const fileFormComp = this.fileFormRef();
        if (fileFormComp) {
            this.fileForm.componentSetter(fileFormComp);
        }
    }

    /**
     * Synchronize UI element dataSource with domain data changes.
     * Called reactively by effect() when domain.dmData or customElementData changes.
     * Mutates dataSource property but returns new array reference for OnPush change detection.
     * IMPORTANT: Elements must remain same object references as lookUpUIElementById for property mutations to work.
     */
    private syncUiElementsWithDomainData(): void {
        const dmData = this.domain.dmData(); // Track dmData signal changes
        const record = dmData.dmRecord;
        const customData = this.customElementData(); // Track custom element data changes

        // Update dataSource on elements immutably
        this.criticalView.update(elements =>
            elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : record
            }))
        );

        this.projectView.update(elements =>
            elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : record
            }))
        );

        this.classificationView.update(elements =>
            elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : record
            }))
        );

        this.linkView.update(elements =>
            elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : record
            }))
        );

        this.confManagementView.update(elements =>
            elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : record
            }))
        );

        this.nonconfomView.update(elements =>
            elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : record
            }))
        );

        this.adminDrawerView.update(elements =>
            elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : record
            }))
        );
    }

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.domain.loginIdFindFormOkMethod = this.loginIdFindFormGridClickOK.bind(this);
        this.domain.locationFindFormGridClickOKMethod = this.locationFindFormGridClickOK.bind(this);
        this.initAttachmentBars();
        this.domain.updateDmType = this.updateDMType.bind(this);
        this.domain.openZoomMemoForm = this.openZoomMemoForm.bind(this);

        this.subscribeToEventQueueService(this.domain, "DM_PROCESS_SAVE", () => {
            this.process();
        });

        this.subscribeToEventQueueService(this.dmTypeDomain, "RECORD_CHANGED", () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            if(!this.dmsn) {
                this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
            }
        });

        this.subscribeToEventQueueService(this.domain, "DM_SAVE_CHANGES", () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "DM_CANCEL_CHANGES", () => {
            this.cancelChanges();
        });

        this.subscribeToEventQueueService(this.dmTypeDomain, "SAVE_CONFIGURATION", () => {
            copyProperties(this.dmTypeDomain.dmType, this.domain.dmData().dmType);
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.dmTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if (this.stateParams.ncsn) {
            this.createdNcsn = this.stateParams.ncsn;
            this.stateParams.ncsn = null;
        }

        this.dmsn = null;
        //if redirected from an dm-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("dmsn"))  {
            let dmsn = url.searchParams.get("dmsn");
            if (dmsn && !this.domain.ignoreUrl) {
                this.dmsn = parseInt(dmsn);
                //need to clear the ncsn from URL
                this.domain.ignoreUrl = true;
            }
        } else if (this.stateParams.dmsn) {
            this.dmsn = parseInt(this.stateParams.dmsn);
            this.goToApprovals = this.stateParams.goToApprovals;
        }

        this.isFromUIConfiguration = this.stateName.includes('dmtypeuiconfig');

        //super.recordLockCheck();

	}

    ngAfterViewInit(): void {
        if (this.stateName.includes('dmtypeuiconfig')) {
            this.domain.dmData.set({"dmRecord": {}, "dmType": {}});
            if (this.dmTypeDomain) {
                copyProperties(this.dmTypeDomain.dmType, this.domain.dmData().dmType);
                this.loadDmUILayout(this.domain.dmData().dmType.dmTypeCode);
            }
            this.setLanguageFromUiConfiguration();
        } else if(this.dmsn == null) {
            const dmData = this.domain.dmData();
            if (dmData && dmData.dmRecord) {
                this.loadDmUILayout(dmData.dmRecord.dmTypeCode);
            } else {
                this.defaultScreenSetup();
            }
        }
        this.keywordDmGridConfig.set(this.getKeywordDmGridConfig());
        if (this.isFromUIConfiguration && this.userData.isWebAdmin) {
            this.adminUiDrawer()?.handleAdminUIPaneOpenClose("parentDocumentId", false);
        }
        this.getEditorConfig();
        this.activate();
    }

	ngOnDestroy(): void {
		super.onDestroy();
	}

	setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "dmTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
        GridHelper.updateGridColumns(this.keyWordDmGrid(), this.getSerialAssignGridColumns(this.lang()));
    }

    activate(): void {
        super.activate();
        this.initUISortingOptions();
        this.loadFracasIdentifier();
        this.getNcPwadmin();
        if (this.dmsn && this.dmsn > 0) {
            let getObj: DmDocument = {
                "dmsn":         this.dmsn,
                "businessUnit": this.userData.businessUnit
            };
            this.listGridSelect(getObj, false, false, true).then(() => {
                 const dmData = this.domain.dmData();
                 if(dmData && dmData.dmRecord) {
                   this.loadDmUILayout(dmData.dmRecord.dmTypeCode);
                   this.loadCommentData(dmData.dmRecord);
                   if(dmData.keyword && dmData.keyword.length > 0) {
                        this.dmDocumentToKeywordList.set(dmData.keyword);
                   }
                 } else {
                   this.defaultScreenSetup();
                 }
            });
        } else {
            const dmData = this.domain.dmData();
            this.loadCommentData(dmData.dmRecord);
            if (dmData.keyword && dmData.keyword.length > 0) {
                this.dmDocumentToKeywordList.set(dmData.keyword);
            }
        }
        this.recordLockCheck();

    }

    setAccess(): void {
        if (this.isFromUIConfiguration) {
            this.setScreenViewOnly();
        } else {
            if (this.userData.menuAccessMap.DMtsEvaluation659.accessType === "E") {
                if (this.domain.dmData().dmRecord.dmStatus === 'WE' &&
                    !this.domain.screenViewOnly() && this.hasTypeEditAccess()) {
                    this.screenIsViewOnly.set(false);
                } else {
                    this.screenIsViewOnly.set(true);
                    this.setScreenViewOnly();
                }
            } else {
                this.screenIsViewOnly.set(true);
                this.setScreenViewOnly();
            }
        }
    }

    getNcPwadmin(): void {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dmParentDocumentService.getNcPwAdmin(params)
            .subscribe(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.ncPwadmin.set(data.ncPwAdmin);
                }
            });
    }

    loadFracasIdentifier(): Promise<void> {
        let params: BaseRequestDTO = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.fracasIdentifierList && this.domain.fracasIdentifierList().length <= 0) {
            return firstValueFrom(this.dmParentDocumentService.getFracasIdentifierList(params)).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.fracasIdentifierList.set(data.fracasIdentifierStringList);
                }
            });
        }
    }

    process(): void {
        const dmRecord = this.domain.dmData().dmRecord;
        let params: DmDocumentRequestDTO = {
            'dmsn':         dmRecord.dmsn,
            'businessUnit': dmRecord.businessUnit,
            'dmStatus':     dmRecord.dmStatus
        };
        this.dmProcessService.documentProcessToNextStatus(params)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.setProcessEnabled(true);
                    this.domain.dmData.update(dmData => ({
                        ...dmData,
                        dmRecord: data.dmDocument
                    }));
                    const updatedStatus = this.domain.dmData().dmRecord.dmStatus;
                    if (updatedStatus === 'WA') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmapprovals']);
                    } else if (updatedStatus === 'WR') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmrelease']);
                    } else if (updatedStatus === 'REL') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmrelease']);
                    }
                }
            });
    }

    openProjectFindForm(): void {
        this.projectFindForm.loadComponent().then(element => element.showFindForm({}, false));
    }

    projectFindFormGridClickOK(selectedRow: ProjectFindFormEvent): void {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                project: selectedRow[0].project
            }
        }));
        this.populateProjectRelatedFields(selectedRow[0]);
    }

    projectChanged(): void {
        let project = lodash.get(this, "domain.dmData().dmRecord.project", null);
        if (!this.isNullOrEmpty(project)) {
            let params: FindFormProjectListRequestDTO = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.dmParentDocumentService.getProjectList(params).subscribe(data =>{
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.projectList && data.projectList.length > 0) {
                    this.populateProjectRelatedFields(data.projectList[0]);
                } else {
                    this.populateProjectRelatedFields({});
                }
            });
        } else {
            this.populateProjectRelatedFields({});
        }
    }

    populateProjectRelatedFields(projectRecord: GProject): void {
        if (this.domain.dmData().dmRecord) {
            this.domain.dmData.update(dmData => ({
                ...dmData,
                dmRecord: {
                    ...dmData.dmRecord,
                    contract: projectRecord.contract,
                    priorityRating: projectRecord.priorityRating,
                    projectDesc: projectRecord.projectDesc
                }
            }));
            this.recordEdited();
        }
    }

    openContractFindForm(): void {
        this.contractFindForm.loadComponent().then(element => element.showFindForm(false));
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent) {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                project: selectedRow[0].project,
                contract: selectedRow[0].contract,
                priorityRating: selectedRow[0].priorityRating
            }
        }));
        this.recordEdited();
    }

    openProgramFindForm(): void {
        const dmRecord = this.domain.dmData().dmRecord;
        let findFormParams = {
            "moduleType": "",
            "useContractToProgram": "F",
            "contract": dmRecord.contract,
            "useProjectToProgram": "F",
            "project": dmRecord.project
        };
        this.programFindForm.loadComponent().then(element => element.showFindForm(findFormParams, false));
    }

    programFindFormGridClickOK(selectedRow: ProgramFindFormEvent): void {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                programCode: selectedRow[0].programCode
            }
        }));
        this.recordEdited();
    }

    openLocationForm(): void {
        this.domain.locationFindForm.loadComponent().then(element => element.showFindForm());
    }

    locationFindFormGridClickOK(selectedRow: LocationFindFormEvent): void {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                location: selectedRow[0].locateCode
            }
        }));
        this.locationCodeOrFactoryCodeChanged();
    }

    openFactoryFindForm(): void {
        const dmData = this.domain.dmData();
        let useLocationToFactoryRel = dmData.dmType.useLocationFactoryRel=='T'
        this.factoryFindForm.loadComponent().then(element =>
            element.showFindForm('DM', false, useLocationToFactoryRel ? dmData.dmRecord.location : null)
        );
    }

    factoryFindFormGridClickOK(selectedRow: FactoryFindFormEvent): void {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                factoryCode: selectedRow[0].factoryCode
            }
        }));
        this.locationCodeOrFactoryCodeChanged();
    }

    locationCodeOrFactoryCodeChanged(){
        let self = this;
        const dmData = self.domain.dmData();
        if(dmData?.dmType?.useLocationFactoryRel=='T'){
            if(!isNullOrEmptyString(dmData.dmRecord.factoryCode) && !isNullOrEmptyString(dmData.dmRecord.location)){
                let params: LocationCodeListRequestDTO = {
                    locateCode:     dmData.dmRecord.location,
                    appliesToDm:    'T',
                    businessUnit:   self.userData.businessUnit,
                    queryLbu:       false}
                self.dmParentDocumentService.getLocationFactoryRelList(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = self.getVariMessage(data.message);
                        self.tipSharedService.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let relations: LocationFactoryRelDTO[] = data.locationFactoryRelList;
                        const currentFactoryCode = self.domain.dmData().dmRecord.factoryCode;
                        let isMatchFound = relations.some(relation => relation.factoryCode == currentFactoryCode);
                        if(!isMatchFound){
                            self.domain.dmData.update(dmData => ({
                                ...dmData,
                                dmRecord: {
                                    ...dmData.dmRecord,
                                    factoryCode: ""
                                }
                            }));
                            let warningMessage = self.getVariMessage("FACTORY_INVALID_AGAINST_LOCATION");
                            self.tipSharedService.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                });
            }
        }
        this.recordEdited();
    }

    openDepartmentFindForm(): void {
        this.departmentFindForm.loadComponent().then(element => element.showFindForm());
    }

    departmentFindFormGridClickOK(selectedRow: DepartmentFindFormEvent): void {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                deptNumber: selectedRow[0].deptNumber
            }
        }));
        this.recordEdited();
    }

    openAuthorFindForm(): void {
        this.domain.loginIdFindForm.loadComponent().then(element => element.showFindForm());
        this.idSwitch = 'author';
    }

    openOwnerFind(): void {
        let supplierRestObj: any = this.getSupplieRestObj();
        this.domain.reassignFindFormSettings = {
            fromModule: "DM_OWNER",
            parentType: null,
            showCCLoginFld: false,
            supplierRestObj: supplierRestObj,
            context: this
        }
        this.domain.reassignFindForm.loadComponent()
            .then(element => {
                element.showPersonApprovalFindForm(false);
            })
    }

    openProductSubgroup(): void {
        this.productSubGroupFindForm.loadComponent().then(element => element.showFindForm());
    }

    productSubGroupFindFormGridClickOK(selectedRow: ProductSubGroupFindFormEvent): void {
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.domain.dmData.update(dmData => ({
                ...dmData,
                dmRecord: {
                    ...dmData.dmRecord,
                    productSubgroup: selectedRow[0].productSubgroup
                }
            }));
            this.recordEdited();
        }
    }

    openFracasIdentifierFind(): void {
        this.fracasIdentifierFindForm.loadComponent().then(element => element.showFindForm());
    }

    fracasIdentifierFindFormGridClickOK(rows: fracasIdentifierFindFormEvent): void {
        if (rows && rows[0].fracasIdentifier) {
            this.domain.dmData.update(dmData => ({
                ...dmData,
                dmRecord: {
                    ...dmData.dmRecord,
                    fracasIdentifier: rows[0].fracasIdentifier
                }
            }));
            this.recordEdited();
        }
    }

    openProductgroup(): void {
        this.productGroupFindForm.loadComponent().then(element => element.showFindForm());
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent): void {
        if (selectedRow && selectedRow[0].productGroup) {
            this.domain.dmData.update(dmData => ({
                ...dmData,
                dmRecord: {
                    ...dmData.dmRecord,
                    productGroup: selectedRow[0].productGroup
                }
            }));
            this.recordEdited();
        }
    }

    openDmCategory(): void {
        this.dmCategoryFindForm.loadComponent().then(element => element.showFindForm());
    }

    dmCategoryFindFormGridClickOK(selectedRows: DmCategoryFindFormEvent): void {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                dmCategory: selectedRows[0].dmCategory
            }
        }));
        this.recordEdited();
    }

    keywordDisable(): boolean {
        if (this.isFromUIConfiguration) {
            return true;
        } else {
            if (!this.screenIsViewOnly()) {
                return false;
            } else {
                if (this.keywordEditable()) {
                    return false;
                } else {
                    return true;
                }
            }
        }
    }

    keywordChanged(e: ValueChangedEvent) {
        this.dmDocumentToKeywordList()[this.selectedRelationIndex()].keyword = e.value.toUpperCase();
        this.recordEdited();
    }

    openKeyword(): void {
        this.keywordFindForm.loadComponent().then(element => element.showFindForm());
    }

    keywordFindFormGridClickOK(selectedRows: KeywordFindFormEvent): void {
        this.dmDocumentToKeywordList.update(list =>
            list.map((item, i) => i === this.selectedRelationIndex() ? {...item, keyword: selectedRows[0].keyword} : item)
        );
        this.recordEdited();
    }

    addKeywordRelation(): void {
        let row: DmDocumentToKeyword = {
            "dmDocumentToKeywordPk": 0,
            "dmsn":                  this.domain.dmData().dmRecord.dmsn,
            "keyword":               "",
            "businessUnit":          this.userData.businessUnit
        };
        this.keywordGridEdited.set(true);
        this.keywordGridNew.set(true);
        this.dmDocumentToKeywordList.update(list => [...list, row]);
        this.selectedRelationIndex.set(this.dmDocumentToKeywordList().length - 1);
        let dataGrid = this.keyWordDmGrid().getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex()]);
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                keywordsUpdated: true
            }
        }));
        this.recordEdited();
    }

    deleteKeywordRelation(confirm: boolean = false): void {
        if (confirm) {
            this.dmDocumentToKeywordList.update(list =>
                list.filter((_, i) => i !== this.selectedRelationIndex())
            );
            if (this.selectedRelationIndex() != 0) {
                this.selectedRelationIndex.update(idx => idx - 1);
            }
            let dataGrid = this.keyWordDmGrid().getGridInstance();
            dataGrid.selectRowsByIndexes([this.selectedRelationIndex()]);
            this.domain.dmData.update(dmData => ({
                ...dmData,
                dmRecord: {
                    ...dmData.dmRecord,
                    keywordsUpdated: true
                }
            }));
            this.recordEdited();
        } else {
            let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.deleteKeywordRelation(true);
                    }
                });
        }
    }

    saveKeywordRelation(): void {
        let dataGrid = this.keyWordDmGrid().getGridInstance();
        dataGrid.saveEditData().then(() => {
            if (this.dmDocumentToKeywordList()[this.selectedRelationIndex()].keyword !== null && this.dmDocumentToKeywordList()[this.selectedRelationIndex()].keyword !== '') {
                this.keywordGridEdited.set(false);
                this.keywordGridNew.set(false);
            } else {
                this.showWarningMessage("ENTER_KEYWORD");
            }
        });
    }

    cancelKeywordChanges(): void {
        if (this.keywordGridNew()) {
            this.dmDocumentToKeywordList.update(list => list.slice(0, -1));
            if (this.dmDocumentToKeywordList().length > 0) {
                this.selectedRelationIndex.set(this.dmDocumentToKeywordList().length - 1);
                let dataGrid = this.keyWordDmGrid().getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex()]);
            }
        } else {
            this.dmDocumentToKeywordList.update(list =>
                list.map((item, i) => i === this.selectedRelationIndex() ? lodash.cloneDeep(this.keyWordRow()) : item)
            );
        }
        this.keywordGridEdited.set(false);
        this.keywordGridNew.set(false);
    }

    getKeywordDmGridConfig(): TipGridConfig<DmDocumentToKeyword> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.keywordDmGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getSerialAssignGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (this.dmDocumentToKeywordList().length > 0) {
                if (this.selectedRelationIndex()) {
                    e.component.selectRowsByIndexes([this.selectedRelationIndex()]);
                } else {
                    e.component.selectRowsByIndexes([0]);
                }
                this.keyWordRow.set(lodash.cloneDeep(this.dmDocumentToKeywordList()[this.selectedRelationIndex()]));
            }
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true};
        gridConfig.height = 300;
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRelationIndex.set(this.dmDocumentToKeywordList().indexOf(e.data));
                this.keyWordRow.set(lodash.cloneDeep(e.data));
                e.component.selectRowsByIndexes([this.selectedRelationIndex()]);
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            this.selectedRelationIndex.set(this.dmDocumentToKeywordList().indexOf(e.data));
            this.keyWordRow.set(lodash.cloneDeep(e.data));
            e.component.selectRowsByIndexes([this.selectedRelationIndex()]);
        };
        gridConfig.onRowUpdated = (e) => {
            $log.info('onRowUpdated', e);
            this.domain.dmData.update(dmData => ({
                ...dmData,
                dmRecord: {
                    ...dmData.dmRecord,
                    keywordsUpdated: true
                }
            }));
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent): void {
        switch (this.idSwitch) {
            case 'author':
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmRecord: {
                        ...dmData.dmRecord,
                        docAuthor: rowData[0].loginId
                    }
                }));
                this.recordEdited();
                break;
            case 'owner':
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmRecord: {
                        ...dmData.dmRecord,
                        owner: rowData[0].loginId
                    }
                }));
                this.recordEdited();
                break;
            default:
        }
    }

    approvalGroupFindFormGridClickOK(rowData: string): void {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                owner: rowData
            }
        }));
        this.recordEdited();
    }

    saveData(doNotUnlock: boolean = false): void {
        const copyDmData = this.domain.copyDmData();
        if (copyDmData && copyDmData.dmRecord && copyDmData.dmRecord.dmsn) {
            this.unlockDocument();
        }
        let params: DmDocumentManagementRequestDTO = {};
        const dmRecord = this.domain.dmData().dmRecord;
        copyProperties(dmRecord, params);
        params.dmDocumentToKeywordList = this.dmDocumentToKeywordList() ? this.dmDocumentToKeywordList() : [];
        params.keywordsUpdated = dmRecord.keywordsUpdated ? dmRecord.keywordsUpdated : false;
        params.dropAutoLink = this.dropAutoLink();
        params.fromDmEvaluation = true;

        params.dmsn = params.dmsn ?? 0;

        params.userAcceptedWarnings = this.userAcceptedAllWarnings();
        this.validateFields().then(success => {
            if (success) {
                let uploadPromise = Promise.resolve(true);
                const dmData = this.domain.dmData();
                if (params.dmsn == 0 && dmData && dmData.attachedDocuments && dmData.attachedDocuments.length > 0) {
                    let uploadedFile = dmData.attachedDocuments.slice(0, 1)[0].file;
                    uploadPromise = this.uploadMultipleFilesAndGetAttachObjectWithDmrsn(dmData.attachedDocuments.slice(0, 1)).then(({ uploadedAttachmentList, errorUploadingFiles }) => {
                        if (uploadedAttachmentList && uploadedAttachmentList.length) {
                            this.domain.dmData.update(dmData => ({
                                ...dmData,
                                attachedDocuments: uploadedAttachmentList
                            }));
                            params.uploadedAttachment = {};
                            copyProperties(uploadedAttachmentList[0], params.uploadedAttachment);
                            params.filename = uploadedAttachmentList[0].filename;
                            return true;
                        } else {
                            this.showUploadErrorMessage();
                            return false;
                        }
                    });
                }
                uploadPromise.then(uploadSuccessful => {
                    if (uploadSuccessful) {
                        params.docReviewDate = params.docReviewDate ? dateToFrmtDate(params.docReviewDate) : null;
                        this.dmProcessService.saveOrUpdateDmDocument(params).subscribe(data => {
                            if (data.message && data.message != "AUTO_PROCESS") {
                                this.handleValidationErrors(data.message, false, true);
                            } else if (data.dmDocument) {
                                if (this.domain.dmCreating) {
                                    this.domain.isGridUninitializedAfterRecordCreation = true;
                                }
                                this.updateDmWhereUsedList(data.dmDocument);
                                if (!this.domain.dmData().dmRecord.dmsn) {
                                    this.domain.dmResults.update(arr => [...arr, data.dmDocument]);
                                    this.domain.getCurrentGridResults().push(data.dmDocument);
                                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                                    this.domain.selectedListRow.set(data.dmDocument);
                                    this.subscribeRecordLockUpdate(data.dmDocument);
                                    this.domain.viewOnlyMethod = this.setScreenViewOnly.bind(this);
                                }
                                this.domain.dmData.update(dmData => {
                                    this.dmDocumentToKeywordList.set(data.dmDocumentToKeywordList);
                                    return {
                                        ...dmData,
                                        dmRecord: lodash.merge({}, dmData.dmRecord, data.dmDocument),
                                        keyword: lodash.cloneDeep(this.dmDocumentToKeywordList())
                                    };
                                });
                                this.domain.createNewDisable.set(false);
                                this.domain.deleteDisable.set(false);
                                this.domain.saveDataDisable.set(true);
                                this.dropAutoLink.set(false);
                                this.domain.dmCreating = false;
                                const currentDmRecord = this.domain.dmData().dmRecord;
                                if (currentDmRecord.risn) {
                                    //link to risn. link document with RI;
                                    let dmToRiAttachmentUpdateParams: DmAttachmentToRiLinkRequestDTO = {
                                        'risn':       currentDmRecord.risn,
                                        'dmDocument': {
                                            ...currentDmRecord,
                                            'dmrsn': params.uploadedAttachment.dmrsn
                                        },
                                        'businessUnit': this.userData.businessUnit};
                                    this.tipSharedService.angularDataService.linkDmAttachmentToRi(dmToRiAttachmentUpdateParams);
                                }
                                const dmRecord2 = this.domain.dmData().dmRecord;
                                if (!doNotUnlock && dmRecord2 && dmRecord2.dmsn && !this.domain.lockedByOther) {
                                    this.unlockDocument(false);
                                }
                                // TODO: shouldn't we clean this.domain.dmData().attachments?
                                this.domain.makeDmCopy();
                                this.createdNcsn = null;
                                this.saveCustomElementsData();
                                if (data.message && data.message === "AUTO_PROCESS") {
                                    this.domain.dispatchEvent("PROCESS_DM");
                                }
                            }
                        });
                    }
                });
            }
        });
    }

    initAttachmentBars(): void {
        this.commentAttachmentSetting.set({
            "isViewOnly":          this.screenIsViewOnly(),
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.setupAttachBars(this.commentAttachmentSetting());
    }

    loadCommentData(dmType): void {
        this.commentsForType = undefined;
        this.commentAttachmentSetting.update(settings => ({
            ...settings,
            attachmentGrp: dmType ? dmType.attachGrpEval : 0
        }));
        if (dmType && dmType.evalMtsn > 0) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType":   "DM",
                "rStatus":      "A",
                "mtsn":         dmType.evalMtsn,
                "businessUnit": dmType.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dmParentDocumentService.getMemo(memoRequestDto)
                    .subscribe(data => {
                        //$("#commentsText").html(data.data.memoHtml);
                        this.commentsForType = lodash.cloneDeep(data.text);
                        this.domain.dmData.update(dmData => ({
                            ...dmData,
                            dmRecord: {
                                ...dmData.dmRecord,
                                evalStringMtsn: lodash.cloneDeep(data.text)
                            }
                        }));
                    });
            } else {
                this.commentsForType = "";
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmRecord: {
                        ...dmData.dmRecord,
                        evalStringMtsn: ""
                    }
                }));
            }
        } else {
            this.commentsForType = "";
            const dmData = this.domain.dmData();
            if (dmData && dmData.dmRecord) {
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmRecord: {
                        ...dmData.dmRecord,
                        evalStringMtsn: ""
                    }
                }));
            }
        }
    }

    commentAttachmentSaveEvent(attachmentGrp: number): void {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                attachGrpEval: attachmentGrp
            }
        }));
        this.recordEdited();
    }

    commentChanged(_event?: Event, element?: any): void {
        this.domain.dmData.update(dmData => {
            const newRecord: any = { ...dmData.dmRecord, evalMtsnEdited: true };
            // Guard against stale-reference divergence: if the caller already wrote the new
            // value to element.dataSource[bindValue] (sync, before this debounce/callback
            // fires), copy it explicitly so the spread never resurrects an older signal
            // snapshot that hasn't been updated yet by syncUiElementsWithDomainData.
            if (element?.bindValue && element?.dataSource) {
                newRecord[element.bindValue] = element.dataSource[element.bindValue];
            }
            return { ...dmData, dmRecord: newRecord };
        });
        this.recordEdited();
    }

    recordEdited(): void {
        // Bug 2677044: do not mark the record dirty when the field-level handler
        // (e.g. locationCodeOrFactoryCodeChanged via ngBlurEvent) fires without a
        // real value change — the prior behavior treated focus-then-blur on a
        // free-text selection field as an edit, so just copying a value popped
        // the "You have not saved your data yet" prompt on tab change. Compare
        // the live dmRecord against the persisted copyDmData snapshot and only
        // mark dirty + acquire the record lock when something actually changed.
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.DM_SKIP_DIRTY_ON_NO_VALUE_CHANGE)) {
            const current = this.domain.dmData();
            const saved = this.domain.copyDmData();
            if (current?.dmRecord && saved?.dmRecord && lodash.isEqual(current.dmRecord, saved.dmRecord)) {
                return;
            }
        }
        this.domain.saveDataDisable.set(false);
        //Lock the record
        const dmsn = this.domain.dmData().dmRecord.dmsn;
        super.lockDmRecord(dmsn);
    }

    cancelChanges(): void {
        const copyDmData = this.domain.copyDmData();
        const dmData = this.domain.dmData();
        if (copyDmData && copyDmData.dmRecord && dmData.dmRecord.dmsn == copyDmData.dmRecord.dmsn) {
            this.domain.saveDataDisable.set(true);
            this.domain.resetDmData();
            const resetDmData = this.domain.dmData();
            this.dmDocumentToKeywordList.set(resetDmData ? resetDmData.keyword : []);

            if (this.dmDocumentToKeywordList() && this.dmDocumentToKeywordList().length > 0) {
                this.selectedRelationIndex.set(0);
            } else {
                this.selectedRelationIndex.set(null);
            }
            this.keywordGridEdited.set(false);
            this.keywordGridNew.set(false);
            const currentDmData = this.domain.dmData();
            this.loadCommentData(currentDmData ? currentDmData.dmRecord : null);
            const finalDmData = this.domain.dmData();
            if (finalDmData && finalDmData.dmRecord) {
                this.loadDmUILayout(finalDmData.dmRecord.dmTypeCode);
            } else {
                this.defaultScreenSetup();
            }
        } else {
            this.domain.saveDataDisable.set(true);
            this.listGridSelect(this.domain.selectedListRow(), false);
        }
    }

    clickDownload(includeReportHeader: boolean): void {
        const dmData = this.domain.dmData();
        const dmRecord = dmData.dmRecord;
        const dmType = dmData.dmType;
        let params = {
            "dmsn":         dmRecord.dmsn,
            "pageHeader":   dmType.rptHeader,
            "businessUnit": this.userData.businessUnit
        };
        let paramsNotification: DmNotificationListRequestDTO = {
            "dmsn":  dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit
        }
        if (this.isFromUIConfiguration) {
            return;
        }
        if (!includeReportHeader || !dmType.rptHeader || this.domain.getPwadmin().alwProcessRptPrint == "F") {
           let promise1 =  this.downloadFile(dmRecord);
           Promise.all( [ promise1 ] ).then( () => {
            this.refreshNotificationListAfterDownload(paramsNotification);
          //  return Promise.resolve();
           });
          return;
        }

        let promise2 = this.tipDownloadFileComponent().downloadFileFromServer({method: "PUT", name: 'dm/printReportHeader', fields: params}).then(() => this.downloadFile(dmRecord));
        Promise.all( [ promise2 ] ).then( () => {
            this.refreshNotificationListAfterDownload(paramsNotification);
        });

    }

    downloadFile(data: DmDocument): Promise<boolean> {
        if (this.allowObsVdDocPrint()) {
            let downloadFileParams = {
                "dmsn": data.dmsn,
                "docRev": data.docRev,
                "fileName": data.filename,
                "businessUnit": data.businessUnit,
                "useDmDocument": true,
                "_csrf": data._csrf,
                "checkForCustomerRelation": true,
                "documentStoredAs" : "P"
            };
            return this.tipDownloadFileComponent().downloadFileFromServer(
                {method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
        }
    }

    refreshNotificationListAfterDownload(params: DmNotificationListRequestDTO) : void {
        this.angularDataService.getDmNotificationList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            }else{
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmNotoficationsList: data.dmNotifications
                }));
            }
        });
    }

    useSecuredFileSystemAccess(): boolean {
        return (this.lang().ACTIVATE_SECURED_FILE_SYSTEM_ACCESS === 'TRUE');
    }

    checkInLegacy(fileSelected: boolean): void {
        if (fileSelected) {
            const dmRecord = this.domain.dmData().dmRecord;
            let params: DmDocumentCheckInOutRequestDTO = this.checkInReqDto;
            params.checkIn = true;
            params.dmsn = dmRecord.dmsn;
            params.businessUnit = dmRecord.businessUnit;
            params.agingComments = this.agingCommentModel();
            params.loginId = this.userData.loginId;
            this.dmParentDocumentService.checkInCheckOutDmDocument(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.dmDocument) {
                    this.agingCommentModel.set("");
                    this.domain.dmData.update(dmData => ({
                        ...dmData,
                        dmRecord: lodash.merge({}, dmData.dmRecord, data.dmDocument)
                    }));
                    this.domain.makeDmCopy();
                    const dmType = this.domain.dmData().dmType;
                    this.loadDmUILayout(dmType.dmTypeCode);
                }
            });
        } else {
            this.selectFilesForCheckInLegacy();
        }
    }

    undoCheckOut(): Promise<void> {
        const dmType = this.domain.dmData().dmType;
        if (dmType) {
            if (this.useSecuredFileSystemAccess() && window.showDirectoryPicker) {
                return this.displayUndoCheckOutModal().then(success => {
                    if (success) {
                        return this.accessDirectoryAndVerifyFile().then(fileData => {
                            if (fileData) {
                                return this.registerUndoCheckOut().then(success => {
                                    if (success) {
                                        const filename = this.domain.dmData().dmRecord.filename;
                                        fileData.directoryHandle.removeEntry(filename).then(() => {
                                        }, () => {
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
            } else {
                return this.undoCheckOutLegacy();
            }
        } else {
            return Promise.resolve();
        }
    }

    accessDirectoryAndVerifyNoFile(): Promise<FileSystemDirectoryHandle> {
        return window.showDirectoryPicker().then(directoryHandle => {
            return directoryHandle.requestPermission({ "mode": 'readwrite' }).then(isGranted => {
                if (isGranted == 'granted') {
                    const filename = this.domain.dmData().dmRecord.filename;
                    return directoryHandle.getFileHandle(filename, { "create": false }).then(fileHandle => {
                        return this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_FILE_EXISTS_IN_THE_SELECTED_DIRECTORY'), MESSAGE_DIALOG_BOX.OK).then(() => {
                            return null;
                        });
                    }, () => {
                        return directoryHandle;
                    });
                } else {
                    return null;
                }
            });
        });
    }

    displayCheckOutModal(): Promise<{'success': boolean, "comment": string}> {
        this.agingCommentModel.set('');
        return new Promise<{'success': boolean, "comment": string}>(resolve => {
            this.displayCheckOutModalResolve = resolve;
            showModal('#checkOutModal')
        });
    }

    checkOutModalOk(): void {
        hideModal('#checkOutModal')
        const dmType = this.domain.dmData().dmType;
        if (dmType.promptForCommentsStatus != 'T' || this.agingCommentModel()) {
            this.displayCheckOutModalResolve({
                "success": true,
                "comment": this.agingCommentModel()
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_FILE_STATUS_COMMENT'), MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == MESSAGE_DIALOG_BOX.OK) {
                    showModal("#checkOutModal");
                }
            });
        }
    }

    checkOutModalCancel(): void {
        this.displayCheckOutModalResolve({
            "success": false,
            "comment": null
        });
    }

    displayCheckInModal(): Promise<{'success': boolean, "comment": string}> {
        this.agingCommentModel.set('');
        return new Promise<{'success': boolean, "comment": string}>(resolve => {
            this.displayCheckInModalResolve = resolve;
            showModal('#checkInModal');
        });
    }

    checkInModalOk(): void {
        hideModal('#checkInModal');
        const dmType = this.domain.dmData().dmType;
        if (dmType.promptForCommentsStatus != 'T' || this.agingCommentModel()) {
            this.displayCheckInModalResolve({
                "success": true,
                "comment": this.agingCommentModel()
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_FILE_STATUS_COMMENT'), MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == MESSAGE_DIALOG_BOX.OK) {
                    showModal("#checkInModal");
                }
            });
        }
    }

    checkInModalCancel(): void {
        this.displayCheckInModalResolve({
            "success": false,
            "comment": null
        });
    }

    displayUndoCheckOutModal(): Promise<boolean>{
        return new Promise(resolve => {
            this.displayUndoCheckOutModalResolve = resolve;
            showModal('#undoCheckOutModal');
        });
    }

    undoCheckOutModalOk(): void {
        hideModal('#undoCheckOutModal');
        this.displayUndoCheckOutModalResolve(true);
    }

    undoCheckOutModalCancel(): void {
        this.displayUndoCheckOutModalResolve(false);
    }

    checkOutPrepare(): void {
        const dmType = this.domain.dmData().dmType;
        if (dmType) {
            if (this.useSecuredFileSystemAccess() && window.showDirectoryPicker) {
                this.displayCheckOutModal().then(data => {
                    if (data.success) {
                        this.accessDirectoryAndVerifyNoFile().then(directoryHandle => {
                            if (directoryHandle) {
                                this.checkOut(directoryHandle, data.comment);
                            }
                        });
                    }
                });
            } else {
                this.checkOutPrepareLegacy();
            }
        }
    }

    checkOut (directoryHandle: FileSystemDirectoryHandle, comment: string) {
        const dmRecord = this.domain.dmData().dmRecord;
        let downloadFileParams = {
            "dmsn":          dmRecord.dmsn,
            "docRev":        dmRecord.docRev,
            "fileName":      dmRecord.filename,
            "businessUnit":  dmRecord.businessUnit,
            "useDmDocument": true,
            "_csrf":         dmRecord._csrf,
            "checkForCustomerRelation": true};
        return this.tipDownloadFileComponent().downloadFileAsDataFromServer(
            {method: "POST", name: 'downloadDMDocument', fields: downloadFileParams}).then(data => {
            if (data) {
                return directoryHandle.getFileHandle(dmRecord.filename, { "create": true }).then(fileHandle => {
                    return fileHandle.createWritable({ "keepExistingData": false }).then(stream => {
                        return stream.truncate(0).then(() => {
                            return stream.write(data.data).then(() => {
                                return stream.close().then(() => {
                                    return this.registerCheckOut(comment);
                                }, () => {
                                    return this.unableToWriteToFile();
                                });
                            }, () => {
                                return this.unableToWriteToFile();
                            });
                        }, () => {
                            return this.unableToWriteToFile();
                        });
                    }, () => {
                        return this.unableToWriteToFile();
                    });
                }, () => {
                    return this.unableToWriteToFile();
                });
            }
            let params: DmNotificationListRequestDTO = {
                "dmsn":  dmRecord.dmsn,
                "businessUnit": dmRecord.businessUnit
            }
            this.refreshNotificationListAfterDownload(params);
        });
    }

    checkInPrepare(): void {
        const dmType = this.domain.dmData().dmType;
        if (dmType) {
            if (this.useSecuredFileSystemAccess() && window.showDirectoryPicker) {
                this.displayCheckInModal().then(data => {
                    if (data.success) {
                        this.accessDirectoryAndVerifyFile().then(fileData => {
                            if (fileData.directoryHandle) {
                                this.checkIn(fileData.directoryHandle, fileData.fileHandle, data.comment);
                            }
                        });
                    }
                });
            } else {
                this.checkInPrepareLegacy();
            }
        }
    }

    checkIn(directoryHandle: FileSystemDirectoryHandle, fileHandle: FileSystemFileHandle, comment: string): Promise<void> {
        return this.registerCheckIn(fileHandle, comment).then(success => {
            if (success) {
                const filename = this.domain.dmData().dmRecord.filename;
                return directoryHandle.removeEntry(filename).then(() => {
                }, () => {
                });
            } else {
                return Promise.resolve();
            }
        });
    }

    unableToWriteToFile () {
        return this.showWarningMessage('UNABLE_TO_WRITE_TO_FILE');
    }

    registerCheckOut(comment: string): Promise<void> {
        const dmRecord = this.domain.dmData().dmRecord;
        let params: DmDocumentCheckInOutRequestDTO = {
            "checkIn":       true,
            "dmsn":          dmRecord.dmsn,
            "businessUnit":  dmRecord.businessUnit,
            "agingComments": comment,
            "checkOut":      true,
            "loginId":       this.userData.loginId
        };
        return firstValueFrom(this.dmParentDocumentService.checkInCheckOutDmDocument(params)).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.dmDocument) {
                this.agingCommentModel.set("");
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmRecord: lodash.merge({}, dmData.dmRecord, data.dmDocument)
                }));
                this.domain.makeDmCopy();
                const dmType = this.domain.dmData().dmType;
                return this.loadDmUILayout(dmType.dmTypeCode);
            }
        });
    }

    registerUndoCheckOut(): Promise<boolean> {
        const dmRecord = this.domain.dmData().dmRecord;
        let params: DmDocumentCheckInOutRequestDTO = {
            "dmsn":         dmRecord.dmsn,
            "businessUnit": dmRecord.businessUnit,
            "loginId":      this.userData.loginId,
            "unCheckOut":   true};
        return firstValueFrom(this.dmParentDocumentService.checkInCheckOutDmDocument(params)).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
                return false;
            } else if (data.dmDocument) {
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmRecord: lodash.merge({}, dmData.dmRecord, data.dmDocument)
                }));
                this.domain.makeDmCopy();
                const dmType = this.domain.dmData().dmType;
                return this.loadDmUILayout(dmType.dmTypeCode).then(() => {
                    return true;
                });
            }
        });
    }

    registerCheckIn(fileHandle: FileSystemFileHandle, comment: string): Promise<boolean> {
        return new Promise<boolean> (resolve => {
            fileHandle.getFile().then(file => {
                let BYTES_PER_CHUNK = 1000 * 1024;
                return upload(0, file.size, file.size < BYTES_PER_CHUNK ? file.size : 0 + BYTES_PER_CHUNK, '', file).then(content => {
                    const dmRecord = this.domain.dmData().dmRecord;
                    let params: DmDocumentCheckInOutRequestDTO = {
                        "filename":         dmRecord.filename,
                        "businessUnit":     dmRecord.businessUnit,
                        "attachment":       window.btoa(content),
                        "checkIn":          true,
                        "dmsn":             dmRecord.dmsn,
                        "agingComments":    comment,
                        "loginId":          this.userData.loginId
                    };
                    return firstValueFrom(this.dmParentDocumentService.checkInCheckOutDmDocument(params)).then(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                            resolve(false);
                        } else if (data.dmDocument) {
                            this.domain.dmData.update(dmData => ({
                                ...dmData,
                                dmRecord: lodash.merge({}, dmData.dmRecord, data.dmDocument)
                            }));
                            this.domain.makeDmCopy();
                            const dmType = this.domain.dmData().dmType;
                            this.loadDmUILayout(dmType.dmTypeCode).then(() => {
                                resolve(true);
                            });
                        }
                    });
                });
            }, () => {
                this.messageDialogBoxService.show(this.getVariMessage('FILE_NOT_FOUND'), MESSAGE_DIALOG_BOX.OK);
                resolve(false);
            });
        });
    }

    undoCheckOutLegacy(): Promise<void> {
        const dmRecord = this.domain.dmData().dmRecord;
        let params: DmDocumentCheckInOutRequestDTO = {
            "dmsn":         dmRecord.dmsn,
            "businessUnit": dmRecord.businessUnit,
            "loginId":      this.userData.loginId,
            "unCheckOut":   true};
        return firstValueFrom(this.dmParentDocumentService.checkInCheckOutDmDocument(params)).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.dmDocument) {
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmRecord: lodash.merge({}, dmData.dmRecord, data.dmDocument)
                }));
                this.domain.makeDmCopy();
                const dmType = this.domain.dmData().dmType;
                this.loadDmUILayout(dmType.dmTypeCode);
            }
        });
    }

    accessDirectory(): Promise<FileSystemDirectoryHandle> {
        return window.showDirectoryPicker().then(directoryHandle => {
            return directoryHandle.requestPermission({ "mode": 'readwrite' }).then(isGranted => {
                if (isGranted == 'granted') {
                    return directoryHandle;
                } else {
                    return null;
                }
            }, () => {
                return null;
            });
        }, () => {
            return null;
        });
    }

    accessDirectoryAndVerifyFile(): Promise<{directoryHandle :FileSystemDirectoryHandle, fileHandle: FileSystemFileHandle}> {
        return this.accessDirectory().then(directoryHandle => {
            if (directoryHandle) {
                const filename = this.domain.dmData().dmRecord.filename;
                return directoryHandle.getFileHandle(filename, { "create": false }).then(fileHandle => {
                    return {
                        "directoryHandle": directoryHandle,
                        "fileHandle":      fileHandle
                    };
                }, () => {
                    return this.messageDialogBoxService.show(this.getVariMessage('FILE_NOT_FOUND'), MESSAGE_DIALOG_BOX.OK).then(() => {
                        return null;
                    });
                });
            } else {
                return null;
            }
        });
    }

    checkOutCancelLegacy(): void {
        this.domain.doNotWarnOnCheckout = false;
        hideModal("#warningMessYesNoCheckout");
    }

    checkOutPrepareLegacy(confirm: boolean = false): void {
        if (!confirm && !this.domain.doNotWarnOnCheckout) {
            this.warningMessage = this.lang().DM_DOCUMENT_CHECK_OUT_WARNING;
            showModal("#warningMessYesNoCheckout");
        } else {
            hideModal("#warningMessYesNoCheckout");
            const dmType = this.domain.dmData().dmType;
            if (dmType && dmType.promptForCommentsStatus == 'T') {
                this.activateCheckOut.set(true);
                this.activateCheckIn.set(false);
                this.agingCommentModel.set("");
                showModal("#agingMess");
            } else {
                this.checkOutLegacy();
            }
        }
    }

    openCheckInLegacy() {
        const filename = this.domain.dmData().dmRecord.filename;
        this.fileParams.set({
            "multi":     false,
            "nameMatch": filename,
            "nameError": this.lang().CHECK_IN_DOCUMENT_ERROR_ON_NEW_DOC
        });
        this.fileForm.loadComponent().then(element => element.openFileForm());
    }
    submitFiles(files: FileFormSubmitEvent) {
        this.fileRef = files[0];
        this.preparedCheckInFileLegacy(this.fileRef);
    }

    checkInPrepareLegacy(): void {
        const dmType = this.domain.dmData().dmType;
        if (dmType && dmType.promptForCommentsStatus == 'T') {
            this.activateCheckIn.set(true);
            this.activateCheckOut.set(false);
            this.agingCommentModel.set("");
            showModal("#agingMess");
        } else {
            this.openCheckInLegacy();
        }
    }

    selectFilesForCheckInLegacy(): void {
        this.attachedDocuments.set([]);
        this.documentNames.set([]);
        this.checkInFileChooser = document.createElement("INPUT");
        this.checkInFileChooser.setAttribute("type", "file");
        this.checkInFileChooser.setAttribute("ng-model", "file");
        this.checkInFileChooser.setAttribute("ng-change", "checkInFileChecks()");
        this.checkInFileChooser.addEventListener('change', (evt) => {
            let selectedFiles: FileList = (evt.target as HTMLInputElement).files;
            // this.handleFiles(selectedFiles);  METHOD not found
            (evt.target as HTMLInputElement).value = null;
        }, false);
        this.checkInFileChooser.click();
    }

    checkInFileChecksLegacy(): void {
        //User presses cancel on the file dialog the fileRef can be null.
        if (!this.fileRef) {
            return;
        }
        if (this.fileRef) {
            this.disableSubmitBtn.set(false);
            this.validateDocumentLegacy();
        }
    }

    preparedCheckInFileLegacy(fileInfo: File, originalName?: string): Promise<boolean> {
        let attachmentUploadDTO: AttachmentUploadDTO = {};

        attachmentUploadDTO.filename = originalName || fileInfo.name;
        attachmentUploadDTO.businessUnit = this.userData.businessUnit;
        attachmentUploadDTO.documentStoredAs = "P";

        var item = fileInfo; // item is a file
        var BYTES_PER_CHUNK = 1000 * 1024;
        var start = 0;
        var temp_end = start + BYTES_PER_CHUNK;
        var end = item.size;
        if (temp_end > end) {
            temp_end = end;
        }
        var content = ''; // to be filled by the content of the file
        var uploading_file = item;

        return upload(start, end, temp_end, content, uploading_file).then(content => {
            this.checkInReqDto = {};
            copyProperties(attachmentUploadDTO, this.checkInReqDto);
            this.checkInReqDto.attachment = window.btoa(content);
            this.checkInLegacy(true);
            return true;
        });
    }

    // DDD: Made changes as Badri Asked in the validation to Prevent Message from Yes No message.
    validateDocumentLegacy(): void {
        const filename = this.domain.dmData().dmRecord.filename;
        if (this.fileRef.name != filename) {
            this.showWarningMessage("CHECK_IN_DOCUMENT_ERROR_ON_NEW_DOC");
        } else {
            this.preparedCheckInFileLegacy(this.fileRef);
        }
    }

    agingCommentClickOk(): void {
        if (!this.agingCommentModel) {
            hideModal("#agingMess");
            let warningMessage = this.lang().ENTER_FILE_STATUS_COMMENT;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.OK) {
                        showModal("#agingMess");
                    }
                });
        } else {
            hideModal("#agingMess");
            if (this.activateCheckOut) {
                this.checkOutLegacy();
            } else if (this.activateCheckIn) {
                this.openCheckInLegacy();
            }
        }
    }

    checkOutLegacy(): void {
        const dmRecord = this.domain.dmData().dmRecord;
        this.downloadFile(dmRecord).then(success => {
            if (success) {
                let params: DmDocumentCheckInOutRequestDTO = {
                    "checkIn":       true,
                    "dmsn":          dmRecord.dmsn,
                    "businessUnit":  dmRecord.businessUnit,
                    "agingComments": this.agingCommentModel(),
                    "checkOut":      true,
                    "loginId":       this.userData.loginId
                };
                this.dmParentDocumentService.checkInCheckOutDmDocument(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (data.dmDocument) {
                        this.agingCommentModel.set("");
                        this.domain.dmData.update(dmData => ({
                            ...dmData,
                            dmRecord: lodash.merge({}, dmData.dmRecord, data.dmDocument)
                        }));
                        this.domain.makeDmCopy();
                        const dmType = this.domain.dmData().dmType;
                        this.loadDmUILayout(dmType.dmTypeCode);
                    }
                });
            } else {
                this.showWarningMessage('UNABLE_TO_CHECK_OUT_DUE_TO_UNKNOWN_ERROR');
            }
        });
    }

    allowCheckIn(): boolean {
        const dmData = this.domain.dmData();
        const pwAdmin = this.domain.pwAdmin();
        return (
            !this.screenIsViewOnly() &&
                dmData && dmData.dmRecord && dmData.dmRecord.dateCheckedout && dmData.dmRecord.checkedoutBy == this.userData.loginId &&
                pwAdmin && pwAdmin.allowChkinChkout == 'T'
                && !this.domain.screenViewOnly());
    }

    allowCheckOut(): boolean {
        const dmData = this.domain.dmData();
        const pwAdmin = this.domain.pwAdmin();
        return (
            !this.screenIsViewOnly() &&
            dmData && dmData.dmRecord && !dmData.dmRecord.dateCheckedout && dmData.dmRecord.dmsn &&
            pwAdmin && pwAdmin.allowChkinChkout == 'T' &&
            !this.domain.screenViewOnly());
    }

    allowUndoCheckout(): boolean {
        const dmData = this.domain.dmData();
        const pwAdmin = this.domain.pwAdmin();
        return (
            !this.screenIsViewOnly() &&
                dmData && dmData.dmRecord && dmData.dmRecord.dateCheckedout &&
                pwAdmin && pwAdmin.allowUndochkout == 'T' &&
                !this.domain.screenViewOnly());
    }

    allowTaskPlanning(): boolean {
        const dmData = this.domain.dmData();
        return (this.domain && dmData && dmData.dmRecord && dmData.dmRecord.detailTaskPlanReq === 'T');
    }

    allowPrintReportHeader(): boolean {
        const dmData = this.domain.dmData();
        const pwAdmin = this.domain.getPwadmin();
        return (this.domain && dmData && dmData.dmRecord &&
                pwAdmin && pwAdmin.alwProcessRptPrint == "T" &&
                (dmData.dmRecord.revSupersedesPreRev == 'F' || (dmData.dmRecord.revSupersedesPreRev == 'T' && pwAdmin.alwSupersededDocPrint == 'T')));
    }

    viewDocFamily(): void {
        const dmsn = this.domain.dmData().dmRecord.dmsn;
        let params: DocumentFamilyViewRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         dmsn,
            "showAll":      true
        };

        this.dmParentDocumentService.getDMFamilyViewerList(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.dmTreeGridList.set(data.documentFamilyTreeView);
                    if (this.dmTreeGridList().length > 0) {
                        let index = this.dmTreeGridList().findIndex(dm => dm.parentId === 0);
                        this.parentDmNumber.set(this.dmTreeGridList()[index].dmsn);
                        let treegrid = this.treeListComponent().getTreeListInstance();
                        treegrid.selectRowsByIndexes([0]);
                    }
                    this.dmNodeView.set(data.documentFamilyNodeView);
                    this.treeListOptions.set(this.getTreeListGridConfig());
                    showModal('#dmViewDocumentFamily');
                }
            });
    }

    showNodeView() {
        this.tipNodeViewComponent().updateChart(this.dmNodeView() as TipChartNode);
    }

    getTreeListGridConfig(): TipTreeListConfig<DocumentFamilyTreeView> {
        let gridConfig = TipTreeListComponent.getTreeListDefaultConfig();
        gridConfig['columns'] = this.getIndentureGridColumns(this.lang());
        gridConfig['height'] = 550;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'};
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig['onCellPrepared'] = (e) => {
            $log.info('onCellPrepared', e);
            if (e.rowType == "data" && e.column.dataField == "docRev") {
                if (e.data.docSuperseded == 'T') {
                    e.cellElement.classList.add('tip-yellow-background');
                } else if (e.data.dmStatus == 'OBS') {
                    e.cellElement.classList.add('tip-red-background');
                }
            }
        };

        return gridConfig;
    }

    generateNc() {
        const dmData = this.domain.dmData();
        const dmRecord = dmData.dmRecord;
        const dmType = dmData.dmType;

        let propertyMap: Map<string, string> = new Map( [
            ["ncContract",      "contract"],
            ["ncProject",       "project"],
            ["ncLocation",      "location"],
            ["ncProgramCode",   "programCode"],
            ["modLinkSn",       "dmsn"],
            ["productGroup",    "productGroup"],
            ["productSubgroup", "productSubgroup"],
            ["ncSummary",      "docTitle"]
        ]);

        let params : LinkedNcCreationParams = {
            "parentRecord":            dmRecord,     //Object from where you want to copy data to NC identification
            "parentLines":             [dmRecord],       //Object(s) from where you want to copy data to NC Discrepancy
            "propertyMap":             propertyMap,      //Map which map properties of two module
            "currentModule":           'DM',           //Module in which you are currently in
            "letterFieldName":         'chLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect":       false,     //If you want to create NC using multiple letter then true, else false
            "defaultLine":             dmRecord,     //allowLetterSelect is false than set the current line as default line
            "serialList":              [],
            "ncDataField":             'ncsn',       //ncsn or ncnumber in defaultLine/serialList
            "isSerialized":            false,
            "moduleFk":                (dmType ? dmType.dmTypePk : 0),
            "moduleRev":               (dmType && dmType.revision ? dmType.revision : 1),
            "moduleName":              "DM",
            "moduleSn":                dmRecord ? dmRecord.dmsn : 0,
            "screenNameforCustomData": "dmParentDocument"
        };
        // TODO: Migration after linked NC Creation
        //this.domain.findFormLoaded.tiplinkednccreationprompt = true;
        setTimeout(() => {
            this.linkedNcCreationPrompt.loadComponent()
                .then(element => element.openLinkedNcCreationPrompt(params))
        }, 0);
    }

    createLinkedNcCallback(value : LinkedNcEmittedEventsType): void {
        let ncRecord : Nonconform  = value.ncRecord;
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                ncsn: ncRecord.ncsn
            }
        }));
        this.saveData();
    }

    allowNc(): boolean {
        const dmData = this.domain.dmData();
        const dmType = dmData.dmType;
        if (!this.screenIsViewOnly() && dmData && dmData.dmRecord && dmData.dmRecord.dmStatus == "WE" && this.ncPwadmin() && this.ncPwadmin().allowDocumentCreation === "T" && !this.domain.screenViewOnly()) {
            if (dmType && dmType.usingNcTrace === "T" && this.domain.saveDataDisable() && !dmData.dmRecord.ncsn) {
                return true;
            }
        }
        return false;
    }

    showTaskPlanning(): void {
        this.saveData(true);
        this.navigate(['/app/documentmanagement/dmprocess/dmtaskplan'], { recordIsViewOnly: this.screenIsViewOnly() });
    }

    getSerialAssignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'keyword',
                "caption":      lang["KEYWORD"],
                "dataType":     'string',
                "allowEditing": true,
                "cellTemplate": "keyWordViewTemplate",
                "editCellTemplate": "keyWordEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "dataType":     'string',
                "allowEditing": false,
                "cssClass":     'readonly'}

        ];
        return columns;
    }

    getIndentureGridColumns(lang: Map<string, string>): TipTreeListColumn[] {
        let columns: TipTreeListColumn[] = [
            {
                "dataField": "dmsn",
                "caption":   lang["DOC_NUM"],
                "alignment": "center"},
            {
                "dataField": "docRev",
                "caption":   lang["DM_REVISION"],
                "alignment": "center",
                "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = value || "";
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "dataField": "dmStatus",
                "caption":   lang["DOC_STATUS"],
                "alignment": "center"},
            {
                "dataField": "docTitle",
                "caption":   lang["DOC_TITLE"],
                "alignment": "center"},
            {
                "dataField": "filename",
                "caption":   lang["DOCUMENT"],
                "alignment": "center"},
            {
                "dataField": "ownedByParent",
                "caption":   lang["OWNED_BY_PARENT"],
                "alignment": "center"},
            {
                "dataField":          "docSuperseded",
                "caption":            lang["DOC_SUPERESED"],
                "alignment":          "center",
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true) ? true : false;
                    return cellvalue;
                }},
            {
                "dataField": "documentRevision",
                "caption":   lang["DOCUMENT_REVISION"],
                "alignment": "center"},
            {
                "dataField": "dmCategory",
                "caption":   lang["DM_CATEGORY_CODE"],
                "alignment": "center"},
            {
                "dataField": "dmTypeCode",
                "caption":   lang["DM_TYPE_CODE"],
                "alignment": "center"},
            {
                "dataField": "dmReferenceDoc",
                "caption":   lang["REFERENCE_DOCUMENT"],
                "alignment": "center"},
            {
                "dataField": "documentIdentifier",
                "caption":   lang["IDENTIFIER"],
                "alignment": "center"}
        ];
        return columns;
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsAdminDrawer.set({
            "stop": () => {
                this.updateDMType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                uiLayoutUtils.checkValidationType(this.adminDrawerView(), this.receiving, this.updateDMType.bind(this));
                if (this.receiving) {
                    this.adminDrawerView().forEach((element) => {
                        if (element.bindValue === "documentIdentifier") {
                            this.dmTypeDomain.dmType.identifierValidate = "F";
                            this.dmTypeDomain.setEditedDMType('identifierValidate', this.dmTypeDomain.dmType.identifierValidate);
                        }
                        if (element.bindValue === "docTitle") {
                            this.dmTypeDomain.dmType.titleValidate = "F";
                            this.dmTypeDomain.setEditedDMType('titleValidate', this.dmTypeDomain.dmType.titleValidate);
                        }
                        if (element.bindValue === "dmReferenceDoc") {
                            this.dmTypeDomain.dmType.referencedocValidate = "F";
                            this.dmTypeDomain.setEditedDMType('referencedocValidate', this.dmTypeDomain.dmType.referencedocValidate);
                        }
                        if (element.bindValue === "documentRevision") {
                            this.dmTypeDomain.dmType.documentrevValidate = "F";
                            this.dmTypeDomain.setEditedDMType('documentrevValidate', this.dmTypeDomain.dmType.documentrevValidate);
                        }
                    });
                }
            }
        });
        this.sortableOptionsCriticalView.set(this.getSortableOptionsProperties(this.criticalView(), this.updateDMType.bind(this)));
        this.sortableOptionsProjectView.set(this.getSortableOptionsProperties(this.projectView(), this.updateDMType.bind(this)));
        this.sortableOptionsClassificationView.set(this.getSortableOptionsProperties(this.classificationView(), this.updateDMType.bind(this)));
        this.sortableOptionsLinkView.set(this.getSortableOptionsProperties(this.linkView(), this.updateDMType.bind(this)));
        this.sortableOptionsNonconformView.set(this.getSortableOptionsProperties(this.nonconfomView(), this.updateDMType.bind(this)));
        this.sortableOptionsConfManagementView.set(this.getSortableOptionsProperties(this.confManagementView(), this.updateDMType.bind(this)));
        //Disable drag and drop when user not webAdmin
        if (!this.userData.isWebAdmin || !this.isFromUIConfiguration || (this.dmTypeDomain && this.dmTypeDomain.screenIsViewOnly)) {
            this.sortableOptionsAdminDrawer.set({
                "disabled": true
            });
            this.sortableOptionsCriticalView.set({
                "disabled": true
            });
            this.sortableOptionsProjectView.set({
                "disabled": true
            });
            this.sortableOptionsClassificationView.set({
                "disabled": true
            });
            this.sortableOptionsLinkView.set({
                "disabled": true
            });
            this.sortableOptionsNonconformView.set({
                "disabled": true
            });
            this.sortableOptionsConfManagementView.set({
                "disabled": true
            });
        }
    }

    loadDmUILayout(dmType: string): Promise<void> {
        this.defaultUiFields();
        //dm does not have type so default to 1 always get the latest config
        let loadCustomElementPromise = this.loadCustomElements();
        return Promise.all([ loadCustomElementPromise ]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     dmType,
                "typeRev":      1,
                "businessUnit": this.domain.getDmType().businessUnit
            };
            return super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.projectView, uiLayoutObj.classificationView, uiLayoutObj.linkView, uiLayoutObj.nonconfomView, uiLayoutObj.adminDrawerView, uiLayoutObj.confManagementView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.projectView(), this.classificationView(), this.linkView(), this.nonconfomView(), this.adminDrawerView(), this.confManagementView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.projectView) {
                            this.projectView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.projectView, this.projectView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.classificationView) {
                            this.classificationView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.classificationView, this.classificationView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.linkView) {
                            this.linkView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.linkView, this.linkView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.nonconfomView) {
                            this.nonconfomView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.nonconfomView, this.nonconfomView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.confManagementView) {
                            this.confManagementView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.confManagementView, this.confManagementView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
                        }
                    }
                } else {
                    this.defaultUiFields();
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + dmType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                if (this.isFromUIConfiguration) {
                    this.uiConfigSetup(); //Only for Type maintenance
                }
                let combinedArrayOfAllSection = [ this.criticalView(), this.projectView(), this.classificationView(), this.linkView(), this.nonconfomView(), this.confManagementView(), this.adminDrawerView() ];
                combinedArrayOfAllSection.forEach(view => uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view));
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                this.enableDisableFields();
                const dmData = this.domain.dmData();
                if (this.domain && dmData && dmData.dmRecord && dmData.dmRecord.dmsn > 0) {
                    if (!this.screenIsViewOnly()) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(dmData.dmRecord.dmsn).then(data => {
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    this.showWarningMessage(data.message);
                                } else if (data.isLocked && this.domain.lockedByOther) {
                                    this.setScreenViewOnly();
                                    if (data.lockedBy != this.userData.loginId) {
                                        let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                                        this.showWarningMessage(warningMessage);
                                    }
                                } else {
                                    const dmRecord = this.domain.dmData().dmRecord;
                                    this.subscribeRecordLockUpdate(dmRecord);
                                    this.domain.viewOnlyMethod = this.setScreenViewOnly.bind(this);
                                }
                            }
                        });
                    }
                }
                if (this.isFromUIConfiguration) {
                    if (!this.userData.isWebAdmin || (this.dmTypeDomain && this.dmTypeDomain.screenIsViewOnly)) {
                        combinedArrayOfAllSection.forEach(view => uiLayoutUtils.disableValidationIcons(view));
                    }
                }
                this.enableLink();
                this.drawAsterisks();
                // Bump refreshDataSource so the OnPush tip-qa-ui/validation-setup components re-render the in-place field state (asterisk, red border, icons) without waiting for a field click.
                this.refreshDataSource.update(v => !v);
                this.loadCustomElementsData();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList() as any);
                setTimeout(() => {
                    if (this.createdNcsn) {
                        let eventParams: LinkedNcEmittedEventsType = {
                            ncRecord: {
                                ncsn: this.createdNcsn
                            },
                            selectedLetters: null
                        }
                        this.createLinkedNcCallback(eventParams);
                    }
                }, 250);
            });
        });
    }

    enableLink(): void {
        const dmRecord = this.domain.dmData().dmRecord;
        if (dmRecord && dmRecord.docLinkFrom && dmRecord.dmStatus == "WE") {
            this.lookUpUIElementById.get("relink").isDisabled = false;
        }
    }

    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.projectView(), this.classificationView(), this.linkView(), this.nonconfomView(), this.confManagementView(), this.adminDrawerView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.projectView(), this.classificationView(), this.linkView(), this.nonconfomView(), this.confManagementView(), this.adminDrawerView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateDMType.bind(this));
    }
    updateDMType(): void {
        if (this.dmTypeDomain && !this.dmTypeDomain.screenIsViewOnly) {
            uiLayoutUtils.setValidationTypeOffForAdminDrawerElements(this.adminDrawerView(), this.lookUpUIElementById);
            this.updateCustomElementValidations();
            if (this.lookUpUIElementById.get("contract")) {
                this.dmTypeDomain.dmType.contractValidate = this.lookUpUIElementById.get("contract").validationType;
                this.dmTypeDomain.dmType.lockContractFld = this.lookUpUIElementById.get("contract").isLocked ? "T" : "F";
            }
            if (this.lookUpUIElementById.get("project")) {
                this.dmTypeDomain.dmType.projectValidate = this.lookUpUIElementById.get("project").validationType;
                this.dmTypeDomain.dmType.lockProjectFld = this.lookUpUIElementById.get("project").isLocked ? "T" : "F";
            }
            if (this.lookUpUIElementById.get("programCode")) {
                this.dmTypeDomain.dmType.dmTypeExt.programValidate = this.lookUpUIElementById.get("programCode").validationType;
            }
            if (this.lookUpUIElementById.get("dmCategory")) {
                this.dmTypeDomain.dmType.categoryValidate = this.lookUpUIElementById.get("dmCategory").validationType;
            }
            if (this.lookUpUIElementById.get("priorityRating")) {
                this.dmTypeDomain.dmType.priorityValidate = this.lookUpUIElementById.get("priorityRating").validationType;
                this.dmTypeDomain.dmType.lockPriorityFld = this.lookUpUIElementById.get("priorityRating").isLocked ? "T" : "F";
            }
            if (this.lookUpUIElementById.get("factoryCode")) {
                this.dmTypeDomain.dmType.factoryValidate = this.lookUpUIElementById.get("factoryCode").validationType;
            }

            this.dmTypeDomain.createNewDisable = true;
            this.dmTypeDomain.deleteDisable = true;
            this.dmTypeDomain.saveDataDisable = false;
            this.dmTypeDomain.edited = true;

            this.setIsRequireForOwnerAndAuthorBasedOnDrawerView();
            uiLayoutUtils.setValidationIconDisableForAdminDrawerAndEnableForOtherViews(this.adminDrawerView(),
                [this.criticalView(), this.projectView(), this.classificationView(), this.linkView(), this.confManagementView(), this.nonconfomView()]);
        }
    }

    setIsRequireForOwnerAndAuthorBasedOnDrawerView() {
        let isAuthoreInAdminDrawer = this.adminDrawerView().find(element => element.id == 'docAuthor');
        let isOwnerInAdminDrawer = this.adminDrawerView().find(element => element.id == 'owner');
        this.lookUpUIElementById.get('docAuthor').isRequired = isAuthoreInAdminDrawer === undefined;
        this.lookUpUIElementById.get('owner').isRequired = isOwnerInAdminDrawer === undefined;
    }

    //
    /** Set element state based on CH type */
    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string): void {
        if (this.lookUpUIElementById.get(element)) {
            if (readOnlyValue == 'T' || this.screenIsViewOnly() == true) {
                this.lookUpUIElementById.get(element).isReadOnly = true;
            }
            this.lookUpUIElementById.get(element).isReadOnly = this.lookUpUIElementById.get(element).isReadOnly || this.readOnlyBasedOnSupplier(element);

            this.lookUpUIElementById.get(element).validationType = validateValue;
            this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
            this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
            this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
            this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
            this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessDmType;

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
                    let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById.get(element));
                    this.lookUpUIElementById.delete(element)
                    elmentToMove.isVisible = true;

                    this.criticalView.set(this.criticalView().filter(function (el) {
                        return el.id != element;
                    }));
                    this.projectView.set(this.projectView().filter(function (el) {
                        return el.id != element;
                    }));
                    this.classificationView.set(this.classificationView().filter(function (el) {
                        return el.id != element;
                    }));
                    this.linkView.set(this.linkView().filter(function (el) {
                        return el.id != element;
                    }));
                    this.nonconfomView.set(this.nonconfomView().filter(function (el) {
                        return el.id != element;
                    }));
                    this.confManagementView.set(this.confManagementView().filter(function (el) {
                        return el.id != element;
                    }));
                    this.adminDrawerView.update(arr => [...arr, elmentToMove]);
                    this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
                }
            }
        }
    }

    readOnlyBasedOnSupplier(element: TipQaUiElementId): boolean {
        if (!this.domain.supplierRestrictionObj.supplierRestricted) {
            return false;
        }

        let disableWhenSupRestricted = [ "contract", "project" ];
        if (disableWhenSupRestricted.includes(element as string)) {
            return true;
        }
        return false;
    }

    defaultScreenSetup(): void {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView(), this.projectView(), this.classificationView(), this.linkView(), this.nonconfomView(), this.confManagementView(), this.adminDrawerView() ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        combinedArrayOfAllSection.forEach(view => uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view));
        this.screenIsViewOnly.set(true);
        this.setScreenViewOnly();
    }

    setScreenViewOnly(): void {
        this.commentAttachmentSetting.update(settings => ({
            ...settings,
            isViewOnly: true
        }));
        let combinedArrayOfAllSection = [];
        if (this.criticalView()) {
            combinedArrayOfAllSection.push(this.criticalView());
        }
        if (this.projectView()) {
            combinedArrayOfAllSection.push(this.projectView());
        }
        if (this.classificationView()) {
            combinedArrayOfAllSection.push(this.classificationView());
        }
        if (this.linkView()) {
            combinedArrayOfAllSection.push(this.linkView());
        }
        if (this.nonconfomView()) {
            combinedArrayOfAllSection.push(this.nonconfomView());
        }
        if (this.confManagementView()) {
            combinedArrayOfAllSection.push(this.confManagementView());
        }
        if (this.adminDrawerView()) {
            combinedArrayOfAllSection.push(this.adminDrawerView());
        }
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        combinedArrayOfAllSection.forEach(view => uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view));
        const dmData = this.domain.dmData();
        if (dmData && dmData.dmRecord) {
            if (dmData.dmRecord.dmStatus === "WA" || dmData.dmRecord.dmStatus === "WR" || dmData.dmRecord.dmStatus === "REL") {
                this.checkEditPastWe();
            }
        }
    }

    checkEditPastWe(): void {
        this.keywordEditable.set(false);
        const dmType = this.domain.dmData().dmType;
        const pwAdmin = this.domain.pwAdmin();
        if (dmType && this.userData.menuAccessMap.DMtsEvaluation659.accessType === "E" && pwAdmin && pwAdmin.alwEditWoRev == "T") {
            if (dmType.editCommentsWoReverse === "T") {
                this.lookUpUIElementById.get("evalStringMtsn").isReadOnly = false;
                this.commentAttachmentSetting.update(settings => ({
                    ...settings,
                    isViewOnly: false
                }));
            }
            if (dmType.editKeywordsWoReverse === "T") {
                this.keywordEditable.set(true);
            }
            if (dmType.editTitleWoReverse === "T") {
                this.lookUpUIElementById.get("docTitle").isReadOnly = false;
            }
            if (dmType.editIdentifierWoReverse === "T") {
                this.lookUpUIElementById.get("documentIdentifier").isReadOnly = false;
            }
            if (dmType.editAuthorWoReverse === "T") {
                this.lookUpUIElementById.get("docAuthor").isReadOnly = false;
            }
            if (dmType.editOwnerWoReverse === "T") {
                this.lookUpUIElementById.get("owner").isReadOnly = false;
            }
            if (dmType.editDocRevisionWoReverse === "T") {
                this.lookUpUIElementById.get("documentRevision").isReadOnly = false;
            }
        }
    }

    enableDisableFields(): void {
        const dmData = this.domain.dmData();
        if (dmData && dmData.dmType) {
            const dmType = dmData.dmType;
            if (dmType.factoryValidate) {
                this.setElementState("factoryCode", "F", dmType.factoryValidate, "F");
            }
            if (dmType.lockProjectFld && dmType.projectValidate) {
                this.setElementState("project", dmType.lockProjectFld, dmType.projectValidate, "F");
            }
            if (dmType.lockContractFld && dmType.contractValidate) {
                this.setElementState("contract", dmType.lockContractFld, dmType.contractValidate, "F");
            }
            if (dmType.lockPriorityFld && dmType.priorityValidate) {
                this.setElementState("priorityRating", dmType.lockPriorityFld, dmType.priorityValidate, "F");
            }
            if (dmType.categoryValidate) {
                this.setElementState("dmCategory", "F", dmType.categoryValidate, "F");
            }
            if (dmData.dmRecord) {
                this.lookUpUIElementById.get("checkedOutLocation").isReadOnly = this.useSecuredFileSystemAccess() && dmData.dmRecord.dateCheckedout && !this.screenIsViewOnly() ? false :  true;
            }
            const programValidate = dmType.dmTypeExt?.programValidate || "F";
            this.setElementState("programCode", "F", programValidate, "F");
        }
    }

    drawAsterisks(): void {
        const dmData = this.domain.dmData();
        if (dmData && dmData.dmType && !this.isFromUIConfiguration) {
            const dmType = dmData.dmType;
            const status = dmData.dmRecord.dmStatus;
            const isPastWeEditable = (status === "WA" || status === "WR" || status === "REL")
                && this.userData?.menuAccessMap?.DMtsEvaluation659?.accessType === "E"
                && this.domain.pwAdmin()?.alwEditWoRev === "T"
                && this.featureFlagService.isEnabled(FeatureFlagKeys.DM_PAST_WE_FIELD_VALIDATE_FIX);
            if (status === "WE") {
                if (this.lookUpUIElementById.get("docTitle")) {
                    this.lookUpUIElementById.get("docTitle").isRequired = false;
                    if (dmType.titleValidate === "T") {
                        this.lookUpUIElementById.get("docTitle").isRequired = true;
                    }
                }
                if (this.lookUpUIElementById.get("documentIdentifier")) {
                    this.lookUpUIElementById.get("documentIdentifier").isRequired = false;
                    if (dmType.identifierValidate === "T") {
                        this.lookUpUIElementById.get("documentIdentifier").isRequired = true;
                    }
                }
                if (this.lookUpUIElementById.get("dmReferenceDoc")) {
                    this.lookUpUIElementById.get("dmReferenceDoc").isRequired = false;
                    if (dmType.referencedocValidate === "T") {
                        this.lookUpUIElementById.get("dmReferenceDoc").isRequired = true;
                    }
                }
                if (this.lookUpUIElementById.get("documentRevision")) {
                    this.lookUpUIElementById.get("documentRevision").isRequired = false;
                    if (dmType.documentrevValidate === "T") {
                        this.lookUpUIElementById.get("documentRevision").isRequired = true;
                    }
                }
            } else if (isPastWeEditable) {
                // Bug 2591644: mirror the WE validate-flag logic for fields explicitly
                // editable past WE. Field-level guard (editXWoReverse === "T") matches
                // checkEditPastWe()'s unlock conditions exactly. dmReferenceDoc has no
                // edit-without-reverse flag, so it stays read-only here and needs no
                // required-flag handling — kept out of this block intentionally.
                if (this.lookUpUIElementById.get("docTitle") && dmType.editTitleWoReverse === "T") {
                    this.lookUpUIElementById.get("docTitle").isRequired = false;
                    if (dmType.titleValidate === "T") {
                        this.lookUpUIElementById.get("docTitle").isRequired = true;
                    }
                }
                if (this.lookUpUIElementById.get("documentIdentifier") && dmType.editIdentifierWoReverse === "T") {
                    this.lookUpUIElementById.get("documentIdentifier").isRequired = false;
                    if (dmType.identifierValidate === "T") {
                        this.lookUpUIElementById.get("documentIdentifier").isRequired = true;
                    }
                }
                if (this.lookUpUIElementById.get("documentRevision") && dmType.editDocRevisionWoReverse === "T") {
                    this.lookUpUIElementById.get("documentRevision").isRequired = false;
                    if (dmType.documentrevValidate === "T") {
                        this.lookUpUIElementById.get("documentRevision").isRequired = true;
                    }
                }
            }
            if (this.lookUpUIElementById.get("dmCategory")) {
                this.lookUpUIElementById.get("dmCategory").isRequired = false;
                if (dmType.categoryValidate === "V") {
                    this.lookUpUIElementById.get("dmCategory").isRequired = true;
                }
            }
            if (this.lookUpUIElementById.get("factoryCode")) {
                this.lookUpUIElementById.get("factoryCode").isRequired = false;
                if (dmType.factoryValidate === "V") {
                    this.lookUpUIElementById.get("factoryCode").isRequired = true;
                }
            }
            if (this.lookUpUIElementById.get("contract")) {
                this.lookUpUIElementById.get("contract").isRequired = false;
                if (dmType.contractValidate === "V") {
                    this.lookUpUIElementById.get("contract").isRequired = true;
                }
            }
            if (this.lookUpUIElementById.get("project")) {
                this.lookUpUIElementById.get("project").isRequired = false;
                if (dmType.projectValidate === "V") {
                    this.lookUpUIElementById.get("project").isRequired = true;
                }
            }
            if (this.lookUpUIElementById.get("programCode")) {
                this.lookUpUIElementById.get("programCode").isRequired = false;
                if (dmType.dmTypeExt?.programValidate === "V") {
                    this.lookUpUIElementById.get("programCode").isRequired = true;
                }
            }
        }
        this.updateIsRequiredForOwnerAndAuthor();
    }

    updateIsRequiredForOwnerAndAuthor() {
        let isAuthoreInAdminDrawer = this.adminDrawerView().find(element => element.id == 'docAuthor');
        let isOwnerInAdminDrawer = this.adminDrawerView().find(element => element.id == 'owner');

        if (this.lookUpUIElementById.get("docAuthor") && isAuthoreInAdminDrawer === undefined) {
            this.lookUpUIElementById.get("docAuthor").isRequired = true;
        }
        if (this.lookUpUIElementById.get("owner") && isOwnerInAdminDrawer === undefined) {
            this.lookUpUIElementById.get("owner").isRequired = true;
        }
    }

    validateLoginId(loginId: string, elementId: string): Promise<boolean> {
        if (!this.lookUpUIElementById.get(elementId).isRequired) {
            return Promise.resolve(true);
        }
        if (loginId) {
            let params: NcBaseDTO = {
                "loginId": loginId};
            return firstValueFrom(this.dmParentDocumentService.validateLoginId(params, true)).then(result => {
                return result.message == null;
            });
        } else {
            return Promise.resolve(false);
        }
    }

    validateAssignTo(loginId: string, elementId: string): Promise<boolean> {
        if (!this.lookUpUIElementById.get(elementId).isRequired) {
            return Promise.resolve(true);
        }
        if (loginId) {
            let params: NcBaseDTO = {
                "loginId": loginId};
            return firstValueFrom(this.dmParentDocumentService.validateAssignToData(params, true)).then(result => {
                return result.message == null;
            });
        } else {
            return Promise.resolve(false);
        }
    }

    validateFields(): Promise<boolean> {
        return new Promise(resolve => {
            const dmRecord = this.domain.dmData().dmRecord;
            let isValid = true;
            let errorMsg = "";
            let str = "" ;
            if (this.lookUpUIElementById.get("docTitle").isRequired && isNullOrEmpty(dmRecord.docTitle)) {
                str = this.lang().ENTER_VALID_VARIABLE;
                errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("docTitle").displayLabelID]) + '\n';
                this.lookUpUIElementById.get("docTitle").drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById.get("docTitle").drawRedBorder = false;
            }
            if (this.lookUpUIElementById.get("documentIdentifier").isRequired && isNullOrEmpty(dmRecord.documentIdentifier)) {
                str = this.lang().ENTER_VALID_VARIABLE;
                errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("documentIdentifier").displayLabelID]) + '\n';
                this.lookUpUIElementById.get("documentIdentifier").drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById.get("documentIdentifier").drawRedBorder = false;
            }
            if (this.lookUpUIElementById.get("dmReferenceDoc").isRequired && isNullOrEmpty(dmRecord.dmReferenceDoc)) {
                str = this.lang().ENTER_VALID_VARIABLE;
                errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("dmReferenceDoc").displayLabelID]) + '\n';
                this.lookUpUIElementById.get("dmReferenceDoc").drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById.get("dmReferenceDoc").drawRedBorder = false;
            }
            if (this.lookUpUIElementById.get("documentRevision").isRequired && isNullOrEmpty(dmRecord.documentRevision)) {
                str = this.lang().ENTER_VALID_VARIABLE;
                errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("documentRevision").displayLabelID]) + '\n';
                this.lookUpUIElementById.get("documentRevision").drawRedBorder = true;
                isValid = false;
            } else {
                this.lookUpUIElementById.get("documentRevision").drawRedBorder = false;
            }
            this.validateLoginId(dmRecord.docAuthor, "docAuthor").then(success => {
                if (!success) {
                    str = this.lang().ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("docAuthor").displayLabelID]) + '\n';
                    this.lookUpUIElementById.get("docAuthor").drawRedBorder = true;
                    isValid = false;
                } else {
                    this.lookUpUIElementById.get("docAuthor").drawRedBorder = false;
                }
                this.validateAssignTo(dmRecord.owner, "owner").then(success => {
                    if (!success) {
                        str = this.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("owner").displayLabelID]) + '\n';
                        this.lookUpUIElementById.get("owner").drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById.get("owner").drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById.get("dmCategory").isRequired && isNullOrEmpty(dmRecord.dmCategory)) {
                        str = this.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("dmCategory").displayLabelID]) + '\n';
                        this.lookUpUIElementById.get("dmCategory").drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById.get("dmCategory").drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById.get("factoryCode").isRequired && isNullOrEmpty(dmRecord.factoryCode)) {
                        str = this.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("factoryCode").displayLabelID]) + '\n';
                        this.lookUpUIElementById.get("factoryCode").drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById.get("factoryCode").drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById.get("contract").isRequired && isNullOrEmpty(dmRecord.contract)) {
                        str = this.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("contract").displayLabelID]) + '\n';
                        this.lookUpUIElementById.get("contract").drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById.get("contract").drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById.get("project").isRequired && isNullOrEmpty(dmRecord.project)) {
                        str = this.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("project").displayLabelID]) + '\n';
                        this.lookUpUIElementById.get("project").drawRedBorder = true;
                        isValid = false;
                    } else {
                        this.lookUpUIElementById.get("project").drawRedBorder = false;
                    }
                    if (this.lookUpUIElementById.get("programCode").isRequired && isNullOrEmpty(dmRecord.programCode)) {
                        str = this.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.lang()[this.lookUpUIElementById.get("programCode").displayLabelID]) + '\n';
                        this.lookUpUIElementById.get("programCode").drawRedBorder = true;
                        isValid = false;
                        this.focusId = "programCode";
                    } else {
                        this.lookUpUIElementById.get("programCode").drawRedBorder = false;
                    }
                    if (!isValid) {
                        this.messageDialogBoxService.show(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.warningClickOk();
                        });
                    }
                    resolve(isValid);
                });
            });
        });
    }

    saveConfiguration(): void {
        const dmData = this.domain.dmData();
        if (dmData && dmData.dmType && !isNullOrEmpty(dmData.dmType.dmTypePk)) {
            let type = dmData.dmType.dmTypeCode;
            this.updateRecordsToElementsRelation();
            this.saveDmUILayout(type);
        }
    }

    /** saveUILayout */
    saveDmUILayout(type: string) {
        //remove dataSource so the object is not saved in the json string in the database.
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let projectView = uiLayoutUtils.getViewWithoutDataSources(this.projectView(), true);
        let classificationView = uiLayoutUtils.getViewWithoutDataSources(this.classificationView(), true);
        let linkView = uiLayoutUtils.getViewWithoutDataSources(this.linkView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
        let confManagementView = uiLayoutUtils.getViewWithoutDataSources(this.confManagementView(), true);
        let nonconfomView = uiLayoutUtils.getViewWithoutDataSources(this.nonconfomView(), true);
        //Create the layout object for persistence.
        let uiLayout = { "criticalView": criticalView, "projectView": projectView, "classificationView": classificationView, "linkView": linkView, "nonconfomView": nonconfomView, "confManagementView": confManagementView, "adminDrawerView": adminDrawerView };
        //Convert layout object to a string.
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.
        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     type,
            "typeRev":      1,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.showWarningMessage(result.message);
            }
        });
    }

    defaultUiFields(): void {
        const dmRecord = this.domain.dmData().dmRecord;
        this.adminDrawerView.set([
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              dmRecord,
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
                "id":                      "docTitle",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "TITLE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "docTitle",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               255,
                "helpdoc_key":             "TITLE"
            },
            {
                "id":                      "filename",
                "elementType":             "input",
                "displayLabelID":          "PRIMARY_DOCUMENT",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "filename",
                "ngDownloadEvent":         this.clickDownload.bind(this),
                "isDownload":              this.allowObsVdDocPrint(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIMARY_DOCUMENT"
            },
            {
                "id":                      "documentIdentifier",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "documentIdentifier",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               45,
                "helpdoc_key":             "IDENTIFIER"
            },
            {
                "id":                      "documentRevision",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "DOCUMENT_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "documentRevision",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "DOCUMENT_REVISION"
            },
            {
                "id":                      "docAuthor",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "docAuthor",
                "ngClickEvent":            this.openAuthorFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "AUTHOR"
            },
            {
                "id":                      "owner",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "owner",
                "ngClickEvent":            this.openOwnerFind.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "OWNER"
            },
            {
                "id":                      "factoryCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "factoryCode",
                "ngClickEvent":            this.openFactoryFindForm.bind(this),
                "ngBlurEvent":             this.locationCodeOrFactoryCodeChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               10,
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "dateCreate",
                "elementType":             "input",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "dateCreate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "checkedoutBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CHECKED_OUT_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "checkedoutBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHECKED_OUT_BY"
            },
            {
                "id":                      "checkedOutLocation",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CHECKED_OUT_LOCATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               this.useSecuredFileSystemAccess() ? "checkedoutDocPath" : "docPath",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHECKED_OUT_LOCATION"
            },
            {
                "id":                      "dateCheckedout",
                "elementType":             "input",
                "displayLabelID":          "DATE_CHECKED_OUT",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "dateCheckedout",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CHECKED_IN_CHECKED_OUT"
            },
            {
                "id":                      "location",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "location",
                "ngClickEvent":            this.openLocationForm.bind(this),
                "ngBlurEvent":             this.locationCodeOrFactoryCodeChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "LOCATION CODE"
            },
            {
                "id":                      "dmReferenceDoc",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REFERENCE_DOCUMENT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "dmReferenceDoc",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "REFERENCE_DOCUMENT"
            },
            {
                "id":                      "detailTaskPlanReq",
                "elementType":             "checkbox",
                "displayLabelID":          "TASK_PLAN_REQ",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "detailTaskPlanReq",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TASK_PLAN_REQUIRED"
            }
    ]);

        this.projectView.set([
            {
                "id":                      "project",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "bindValue":               "project",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openProjectFindForm.bind(this),
                "ngBlurEvent":             this.projectChanged.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               50,
                "helpdoc_key":             "PROJECT"
            },
            {
                "id":                      "contract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "bindValue":               "contract",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openContractFindForm.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               130,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "priorityRating",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "priorityRating",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "fracasIdentifier",
                "elementType":             "searchableinput",
                "displayLabelID":          "FRACAS_IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "fracasIdentifier",
                "ngClickEvent":            this.openFracasIdentifierFind.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               15,
                "helpdoc_key":             "FRACAS_IDENTIFIER"
            },
            {
                "id":                      "productGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "bindValue":               "productGroup",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openProductgroup.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               16,
                "helpdoc_key":             "PRODUCT_GROUP"
            },
            {
                "id":                      "productSubgroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_SUB_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "bindValue":               "productSubgroup",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openProductSubgroup.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               10,
                "helpdoc_key":             "PRODUCT_SUB_GROUP"
            },
            {
                "id":                      'programCode',
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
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
            }
    ]);
        this.classificationView.set([
            {
                "id":                      "dmTypeCode",
                "elementType":             "input",
                "displayLabelID":          "DM_TYPE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "dmTypeCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DM_TYPE_CODE"
            },
            {
                "id":                      "dmCategory",
                "elementType":             "searchableinput",
                "displayLabelID":          "DM_CATEGORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "bindValue":               "dmCategory",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openDmCategory.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               30,
                "helpdoc_key":             "DM_CATEGORY_CODE"
            },
            {
                "id":                      "deptNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "DEPARTMENT_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "bindValue":               "deptNumber",
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "ngClickEvent":            this.openDepartmentFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "DEPARTMENT_NUMBER"
            },
            {
                "id":                      "evalStringMtsn",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              dmRecord,
                "bindValue":               "evalStringMtsn",
                "ngChangeEvent":           this.commentChanged.bind(this),
                "attachmentSettings":      this.commentAttachmentSetting(),
                "attachmentSaveEvent":     this.commentAttachmentSaveEvent.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "width":                   'col-xs-12 col-sm-12 col-md-12',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
    ]);
        this.linkView.set([
            {
                "id":                      "docLinkFrom",
                "elementType":             "input",
                "displayLabelID":          "MODULE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "docLinkFrom",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MODULE_CODE"
            },
            {
                "id":                      "poNumber",
                "elementType":             "input",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "poNumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "releaseNum",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "docLinkSn",
                "elementType":             "input",
                "displayLabelID":          "SEQ_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "docLinkSn",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            },
            {
                "id":                      "poLine",
                "elementType":             "input",
                "displayLabelID":          "PO_LINE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "poLine",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "relink",
                "elementType":             "button",
                "displayLabelID":          "RE-LINK",
                "isVisible":               true,
                "isDisabled":              true,
                "ngClickEvent":            this.relinkClick.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELINK_BUTTON"
            }
    ]);
        this.nonconfomView.set([
            {
                "id":                      "ncnumber",
                "elementType":             "input",
                "displayLabelID":          "NC_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "ncnumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_NUMBER"
            },
            {
                "id":                      "ncDateCreat",
                "elementType":             "input",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "ncDateCreat",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "ncStatus",
                "elementType":             "input",
                "displayLabelID":          "STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "ncStatus",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_STATUS"
            },
            {
                "id":                      "ncDateCls",
                "elementType":             "input",
                "displayLabelID":          "DATE_CLOSED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "ncDateCls",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CLOSED"
            }
    ]);
        this.confManagementView.set([
            {
                "id":                      "cmNumber",
                "elementType":             "input",
                "displayLabelID":          "CM_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "cmNumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CM_NUMBER"
            },
            {
                "id":                      "cmDateCreated",
                "elementType":             "input",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "cmDateCreated",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "cmStatus",
                "elementType":             "input",
                "displayLabelID":          "STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "cmStatus",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CM_STATUS"
            },
            {
                "id":                      "cmDateClosed",
                "elementType":             "input",
                "displayLabelID":          "DATE_CLOSED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              dmRecord,
                "ngChangeEvent":           this.dataUpdated.bind(this),
                "bindValue":               "cmDateClosed",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CLOSED"
            }
    ]);

        if (this.isFromUIConfiguration && this.dmTypeDomain) {
            [ ...this.criticalView(),
                ...this.projectView(),
                ...this.classificationView(),
                ...this.linkView(),
                ...this.nonconfomView(),
                ...this.confManagementView(),
                ...this.adminDrawerView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.dmTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && this.dmTypeDomain.isUIConfigLabelEditable;
                    }
                });
        }
    }

    relinkClick(): void {
        let warningMessage = this.lang().DOCUMENT_RE_LINK_WARN;
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNOCANCEL)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES || response == MESSAGE_DIALOG_BOX.NO) {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.dropAutoLink.set(true);
                    } else {
                        this.dropAutoLink.set(false);
                    }
                    const docLinkFrom = this.domain.dmData().dmRecord.docLinkFrom;
                    if (docLinkFrom === "AM") {
                        this.openAuditFindForm();
                    } else if (docLinkFrom === "RI") {
                        this.openReceiverFindForm();
                    } else if (docLinkFrom === "PO") {
                        this.openPoNumberFindForm();
                    }
                }
            });
    }

    openAuditFindForm() {
        this.domain.auditFindFormOkMethod = this.auditFindFormGridClickOK.bind(this);
        this.domain.auditFindForm.loadComponent().then(element => element.showFindForm());
    }

    auditFindFormGridClickOK(rows: AuditFindFormEvent) {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                poNumber: "",
                docLinkSn: rows[0].amsn,
                poLine: 0
            }
        }));
        this.dataUpdated();
        const dmTypeCode = this.domain.dmData().dmType.dmTypeCode;
        this.loadDmUILayout(dmTypeCode);
    }

    openReceiverFindForm() {
        this.domain.receiverFindFormOkMethod = this.receiverFindFormGridClickOK.bind(this);
        this.domain.receiverFindForm.loadComponent().then(element => element.showFindForm());
    }

    receiverFindFormGridClickOK(row: ReceiverFindFormEvent) {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                poNumber: row[0].poNumber ? row[0].poNumber : null,
                docLinkSn: row[0].risn,
                poLine: row[0].lineNumber ? row[0].lineNumber : null,
                releaseNum: row[0].releaseNum ? row[0].releaseNum : 0
            }
        }));
        this.dataUpdated();
        const dmTypeCode = this.domain.dmData().dmType.dmTypeCode;
        this.loadDmUILayout(dmTypeCode);
    }

    openPoNumberFindForm() {
        this.domain.poNumberFindFormOkMethod = this.poNumberFindFormGridClickOK.bind(this);
        this.domain.receiverFindForm.loadComponent().then(element => element.showFindForm());
    }

    poNumberFindFormGridClickOK(rows: PoNumberFindFormEvent) {
        this.domain.dmData.update(dmData => ({
            ...dmData,
            dmRecord: {
                ...dmData.dmRecord,
                poNumber: rows[0].poNumber,
                docLinkSn: 0,
                poLine: rows[0].poLine,
                releaseNum: rows[0].releaseNum
            }
        }));
        this.dataUpdated();
        const dmTypeCode = this.domain.dmData().dmType.dmTypeCode;
        this.loadDmUILayout(dmTypeCode);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable()) {
                        this.goingToStateWithoutSaving =  transitionInfo.goingToState;
                        //added because state reload is used on cancel changes
                        if (this.stateName != this.goingToStateWithoutSaving) {
                            let warningMessage = this.lang().WARN_ON_NAVIGATION;
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == MESSAGE_DIALOG_BOX.YES) {
                                        if (this.goingToStateWithoutSaving) {
                                            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                                                this.domain.saveDataDisable.set(true);
                                                this.domain.resetDmData();
                                                this.navigate([this.goingToStateWithoutSaving]);
                                            });
                                        }
                                    }
                                });
                            return false;
                        }
                    }
                }
                super.cleanup();
                if (!transitionInfo.goingToState.includes("/dmprocess") || transitionInfo.goingToState.includes("/dmprocess/dmlist")) {
                    this.unlockDocument();
                }
                //this.domain.lockedByOther = false;
                const dmsn = this.domain.dmData().dmRecord.dmsn;
                this.notificationService.unsubscribe("DM" + dmsn + this.userData.businessUnit, this);
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
        }
        return true;
    }

    unlockDocument(cleanup: boolean = false) {
        const dmData = this.domain.dmData();
        const copyDmData = this.domain.copyDmData();
        let params: DmRecordGetRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "dmsn":         ((dmData && dmData.dmRecord) ? dmData.dmRecord.dmsn :
                ((copyDmData && copyDmData.dmRecord) ? copyDmData.dmRecord.dmsn : 0))
        };
        $log.info('params: ' + params);
        this.tipSharedService.angularDataService.unlockDocument(params, cleanup).subscribe(() => {});
        this.domain.lockedDmsn = 0;
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement.set(element);
        this.zoomMemoForm().openZoomMemoForm(element)
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        if(!lodash.isEmpty(this.checkOutCommentsComponent())) {
            setHtmlConfigToComponent(this.checkOutCommentsComponent(), editorConfig);
        }
        if(!lodash.isEmpty(this.checkInCommentsComponent())) {
            setHtmlConfigToComponent(this.checkInCommentsComponent(), editorConfig);
        }
    }

    allowObsVdDocPrint(): boolean {
        const dmRecord = this.domain.dmData().dmRecord;
        const pwAdmin = this.domain.getPwadmin();
        return !(dmRecord.dmStatus === "OBS" || dmRecord.dmStatus === "VD")
            || pwAdmin.alwObsoleteDocPrint == "T";
    }

    updateDmWhereUsedList(dmDocument: DmDocument): void {
        let evaluationCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList() as any, "evalStringMtsn");
        if (evaluationCommentAttach) {
            const settings = evaluationCommentAttach.settings();
            this.commentAttachmentSetting.set({
                ...settings,
                prevAttachGrp: settings.attachmentGrp,
                attachmentGrp: dmDocument.attachGrpEval,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                    null, "Evaluation Comments", dmDocument.dmsn)
            });

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.commentAttachmentSetting()],
                evaluationCommentAttach.attachmentService,
                evaluationCommentAttach.lang()
            );
        }
    }
}
