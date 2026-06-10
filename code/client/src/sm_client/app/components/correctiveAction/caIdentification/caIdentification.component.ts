import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, viewChild, viewChildren, signal, computed, effect } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import $log from 'hlog';
import lodash from "lodash";
import { CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CaData, CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaIdentificationService } from "./caIdentification.service";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { CaLinkedDocuments } from "src/sm_client/app/common/dataservice/domain/caLinkedDocuments.model";
import { NonconformanceDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model";
import { CaAssociatedPartsDTO } from "src/sm_client/app/common/dataservice/dto/caAssociatedPartsDTO.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { CaPwadmin } from "src/sm_client/app/common/dataservice/domain/caPwadmin.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm } from "src/sm_client/app/utils/dateUtils";
import { isValueInList, listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { CaCustomData } from "src/sm_client/app/common/dataservice/domain/caCustomData.model";
import { AlternatePartFindFormComponent, AlternatePartFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { LocationFindFormComponent, LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { WorkCenterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/workCenterListRequestDTO.model";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { FactoryFindFormComponent, FactoryFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { GProject } from "src/sm_client/app/common/dataservice/domain/gProject.model";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { CaType } from "src/sm_client/app/common/dataservice/domain/caType.model";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { CaCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/caCreateOrUpdateRequestDTO.model";
import { Correct } from "src/sm_client/app/common/dataservice/domain/correct.model";
import { CalineD } from "src/sm_client/app/common/dataservice/domain/calineD.model";
import Query from "devextreme/data/query"
import { CorrectiveActionFindFormComponent, CorrectiveActionFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component";
import { NonconformanceFindFormComponent, NonconformanceFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component";
import { ComplaintFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/complaintFindForm/complaintFindForm.component";
import { AuditFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/auditFindForm/auditFindForm.component";
import { ChangeManagementFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/changeManagementFindForm/changeManagementFindForm.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import NonconformanceDomain from "../../nonconformance/nonconformance.domain";
import { firstValueFrom } from "../../../utils/observableUtils";
import { ComplaintHandlingDomain } from "../../complaintHandling/complaintHandling.domain";
import { ChangeManagementDomain } from "../../changeManagement/changeManagement.domain";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { map } from "rxjs/operators";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationFactoryRelDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelDTO.model";
import { LocationWorkCenterRelDTO } from "src/sm_client/app/common/dataservice/dto/locationWorkCenterRelDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { DmWhereUsedRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmWhereUsedRequestDTO.model";
import { DmWhereUsedDTO } from "src/sm_client/app/common/dataservice/dto/dmWhereUsedDTO.model";
import { ValueChangedEvent } from "devextreme/ui/number_box";
import { ColumnEditCellTemplateData, EditingStartEvent, EditorPreparingEvent } from "devextreme/ui/data_grid";
import { prepareSingularMessage } from "src/sm_client/app/utils/tipUtils";
import { getCustomerName, populateCustomerName } from "src/sm_client/app/utils/customerUtils";
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { DxTextBoxModule } from "devextreme-angular";
import { TipQaUiSignalComponent } from "../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";

export interface ExtendedCaLinkedDocuments extends CaLinkedDocuments {
	ncLetters?: any[];
	modLinkFrom?: string;
	modLinkNum?: any;
}

@Component({
	selector: 'ca-identification',
	templateUrl: './caIdentification.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        GridComponent,
        TipZoomMemoFormComponent,
        WorkOrderFindFormComponent,
        AuditFindFormComponent,
        TipValidationTypeInfoComponent,
		TipValidationTypeInfoComponent,
		AlternatePartFindFormComponent,
		ContractFindFormComponent,
		CustomerFindFormComponent,
		FactoryFindFormComponent,
		LocationFindFormComponent,
		PartNumberFindFormComponent,
		ProductGroupFindFormComponent,
		ProductSubGroupFindFormComponent,
		ProgramFindFormComponent,
		PoNumberFindFormComponent,
		ProjectFindFormComponent,
		SupplierFindFormComponent,
		WorkCenterFindFormComponent,
		DataSegmentFindFormComponent,
		LoginIdFindFormComponent,
		CorrectiveActionFindFormComponent,
		NonconformanceFindFormComponent,
		ComplaintFindFormComponent,
		AuditFindFormComponent,
		ChangeManagementFindFormComponent,
		DxTextBoxModule
    ]
})
export class CaIdentificationComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	criticalView = signal<TipQaUiElement[]>([]);
	partView = signal<TipQaUiElement[]>([]);
	standardView = signal<TipQaUiElement[]>([]);
	quantityView = signal<TipQaUiElement[]>([]);
	sortableOptionsCriticalView: TipUiSortableOptions;
	sortableOptionsQuantityView: TipUiSortableOptions;
	sortableOptionsPartView: TipUiSortableOptions;
	sortableOptionsStandardView: TipUiSortableOptions;
	sortableOptionsPopupView: TipUiSortableOptions;
	associatedNcLetterListGridContainer: string = "associatedNcLetterListGridContainer";
	associatedNcLetterListConfigGenericName: string = 'ncletterlist';
	associatedPartNumbersListConfigGenericName: string = "associatedPartList";
	associatedPartNumbersListContainer: string = GRID_CONTAINERS_GENERIC_NAMES.ASSOCIATED_PART_NUMBERS_LIST_GRID_CONTAINER;
	associatedPartNumbersListGenericName: string = GRID_CONTAINERS_GENERIC_NAMES.ASSOCIATED_PART_NUMBERS_LIST_GRID_GENERIC_NAME;
	caLinkedDocumentGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_LINKED_DOCUMENT_GRID_CONTAINER;
	caLinkedDocumentGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_LINKED_DOCUMENT_GRID_GENERIC_NAME;
	associatedPartNumbersList = signal<CaAssociatedPartsDTO[]>([]);
	associatedPartNumbersListBeforeInsert = signal<CaAssociatedPartsDTO[]>([]);
	associatedPartNumbersListResult = signal<CaAssociatedPartsDTO[]>(null);
	associatedPartNumbersGridConfig: TipGridConfig<CaAssociatedPartsDTO>;
	associatedNcLetterListGridData = signal<NonconformanceDTO[]>([]);
	caLinkedDocumentGridConfig: TipGridConfig<ExtendedCaLinkedDocuments>;
	caLinkedDocumentGridHelper: GridHelper;
	associatedPartNumbersGridHelper: GridHelper;
	associatedNcLetterListGridHelper: GridHelper;
	associatedNcLetterListGridConfig: TipGridConfig<CaType>;
	caLinkedDocumentGridData = signal<ExtendedCaLinkedDocuments[]>([]);
	caLinkedDocumentGridDataOrig = signal<ExtendedCaLinkedDocuments[]>(null);
	caLinkedDocumentLocallySavedGridData = signal<ExtendedCaLinkedDocuments[]>(null);
	caLinkedDocumentGridDataDeleteData = signal<CaLinkedDocuments[]>([]);
	casn: number;ExtendedCaLinkedDocuments
	stateParams: any;
	goToApprovals: boolean;
	supportedModules: { modLinkFrom: string; }[];
	conditionalModules: string[];
	continueWithoutSaving = signal<boolean>(false);
	isPoValid = signal<boolean>(true);
	isOwnerValid = signal<boolean>(true);
	canEditThisStatus = signal<boolean>(false);
	savedDataWarningMsgs = signal<string[]>([]);
	userAcceptedAllWarnings = signal<boolean>(false);
	userAcceptedClientWarnings = signal<boolean>(false);
	canEditWithoutReverse = signal<boolean>(false);
	caLinkedDocumentModified = signal<boolean>(false);
	caLinkedDocToBeSaved = signal<boolean>(false);
	defaultContacts: SupplierContactDTO[] = [];
	lookUp: {};
	loadCustomDataFromOtherModule: boolean;
	caRecordOrig: ExtendedCaRecord;
	loginIdFormType: string;
	addingAssociatedPN: boolean;
	selectedAssociatedPN: CaAssociatedPartsDTO;
	origSelectedAssocPn: CaAssociatedPartsDTO;
	associatedPNRowIndex: number;
	selectedRelationIndex: number;
	dateExtendedComments: string;
	ncData: NonconformanceDTO;
	chData: any;
	findFormRowIndex: number;
	newMaster: ExtendedCaLinkedDocuments;
	linkedDocPkForLinkNcLetter: any;
	currentDateExtended?: string;
	linkedDocTempPk?: number = -1;
	warningMessage: string;
    originalPONumber: string;
    originalPOLineNumber: number;
    originalReleaseNumber: number;
	loadedPartNumber: string;

	elementComponentList = viewChildren(TipQaUiSignalComponent);
	poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    poNumberFindFormComponent = viewChild(PoNumberFindFormComponent);
	alternateFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    alternateFindFormComponent = viewChild(AlternatePartFindFormComponent);
	supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormComponent = viewChild(SupplierFindFormComponent);
	locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormComponent = viewChild(LocationFindFormComponent);
	loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormComponent = viewChild(LoginIdFindFormComponent);
	workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    workCenterFindFormComponent = viewChild(WorkCenterFindFormComponent);
	workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormComponent = viewChild(WorkOrderFindFormComponent);
	partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>('partNumberFindFormIdent');
	productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    productGroupFindFormComponent = viewChild(ProductGroupFindFormComponent);
	productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    productSubGroupFindFormComponent = viewChild(ProductSubGroupFindFormComponent);
	contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormComponent = viewChild(ContractFindFormComponent);
	factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    factoryFindFormComponent = viewChild(FactoryFindFormComponent);
	programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    programFindFormComponent = viewChild(ProgramFindFormComponent);
	projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormView = viewChild(ProjectFindFormComponent);
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormComponent = viewChild(CustomerFindFormComponent);
	correctiveActionFindForm = new LazyLoadedChildHelper<CorrectiveActionFindFormComponent>();
	correctiveActionFindFormComponent = viewChild(CorrectiveActionFindFormComponent);
	nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
	nonconformanceFindFormComponent = viewChild(NonconformanceFindFormComponent);
	complaintFindForm = new LazyLoadedChildHelper<ComplaintFindFormComponent>();
	complaintFindFormComponent = viewChild(ComplaintFindFormComponent);
	auditFindForm = new LazyLoadedChildHelper<AuditFindFormComponent>();
	auditFindFormComponent = viewChild(AuditFindFormComponent);
	changeManagementFindForm = new LazyLoadedChildHelper<ChangeManagementFindFormComponent>();
	changeManagementFindFormComponent = viewChild(ChangeManagementFindFormComponent);
	dataSegmentFindFormComponent = viewChild(DataSegmentFindFormComponent);
    caLinkedDocumentGrid = viewChild<GridComponent>('caLinkedDocumentGrid');
	associatedPartListGrid = viewChild<GridComponent>('associatedPartListGrid');
	caTypeUpdateListGrid = viewChild<GridComponent>('caTypeUpdateListGrid');
	associatedNcLetterListGrid = viewChild<GridComponent>('associatedNcLetterListGrid');
	adminUiDrawer = viewChild(TipAdminUiDrawerComponent);

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public caTypeDomain: CaTypeDomain, public correctiveActionService: CorrectiveActionService, private caIdentificationService: CaIdentificationService, public nonconformancedomain: NonconformanceDomain, public complainthandlingdomain: ComplaintHandlingDomain, public changeManagementDomain: ChangeManagementDomain, router: Router, public route: ActivatedRoute, private cdr: ChangeDetectorRef) {
        super('caIdentification', domain, tipSharedService, notificationService, correctiveActionService, router);

		this.isFromCaUIConfig.set(false);
		this.caTypeDomain = caTypeDomain;
		this.complainthandlingdomain = complainthandlingdomain;
		this.nonconformancedomain = nonconformancedomain;
		this.changeManagementDomain = changeManagementDomain;
		this.domain.updateCaType = this.updateCaType.bind(this);

		// Setup effects for viewChild signals with lazy-loaded components
		effect(() => { const c = this.poNumberFindFormComponent(); if (c) this.poNumberFindForm.componentSetter(c); });
		effect(() => { const c = this.alternateFindFormComponent(); if (c) this.alternateFindForm.componentSetter(c); });
		effect(() => { const c = this.supplierFindFormComponent(); if (c) this.supplierFindForm.componentSetter(c); });
		effect(() => { const c = this.locationFindFormComponent(); if (c) this.locationFindForm.componentSetter(c); });
		effect(() => { const c = this.loginIdFindFormComponent(); if (c) this.loginIdFindForm.componentSetter(c); });
		effect(() => { const c = this.workCenterFindFormComponent(); if (c) this.workCenterFindForm.componentSetter(c); });
		effect(() => { const c = this.workOrderFindFormComponent(); if (c) this.workOrderFindForm.componentSetter(c); });
		effect(() => { const c = this.partNumberFindFormComponent(); if (c) this.partNumberFindForm.componentSetter(c); });
		effect(() => { const c = this.productGroupFindFormComponent(); if (c) this.productGroupFindForm.componentSetter(c); });
		effect(() => { const c = this.productSubGroupFindFormComponent(); if (c) this.productSubGroupFindForm.componentSetter(c); });
		effect(() => { const c = this.contractFindFormComponent(); if (c) this.contractFindForm.componentSetter(c); });
		effect(() => { const c = this.factoryFindFormComponent(); if (c) this.factoryFindForm.componentSetter(c); });
		effect(() => { const c = this.programFindFormComponent(); if (c) this.programFindForm.componentSetter(c); });
		effect(() => { const c = this.projectFindFormView(); if (c) this.projectFindFormComponent.componentSetter(c); });
		effect(() => { const c = this.customerFindFormComponent(); if (c) this.customerFindForm.componentSetter(c); });
		effect(() => { const c = this.correctiveActionFindFormComponent(); if (c) this.correctiveActionFindForm.componentSetter(c); });
		effect(() => { const c = this.nonconformanceFindFormComponent(); if (c) this.nonconformanceFindForm.componentSetter(c); });
		effect(() => { const c = this.complaintFindFormComponent(); if (c) this.complaintFindForm.componentSetter(c); });
		effect(() => { const c = this.auditFindFormComponent(); if (c) this.auditFindForm.componentSetter(c); });
		effect(() => { const c = this.changeManagementFindFormComponent(); if (c) this.changeManagementFindForm.componentSetter(c); });
		effect(() => { const c = this.dataSegmentFindFormComponent(); if (c) this.dataSegmentFindForm.componentSetter(c); });


		 // ✨ Effect: Update dataSource for non-custom elements when caRecord changes - SIGNAL FRIENDLY
        effect(() => {
            const record = this.caRecord();
            //this.customElementData();
            // ✨ Immutable signal updates - but preserve custom element dataSource
            // Custom elements use customElementData signal, not apqRecord
            this.criticalView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );

            this.quantityView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );

            this.partView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );

            this.standardView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );

            this.adminDrawerView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );
        }, { allowSignalWrites: true });
	}

	ngOnInit(): void {
		super.onInit();

		// Initialize base class properties specific to this component
		this.caTypeListGridContainer = "caTypeListGridContainer";
		this.caTypeListConfigGenericName = 'catypelist';

		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		this.domain.sName = this.router.url;
		this.domain.caReturnState = this.domain.caReturnState ? this.domain.caReturnState : this.stateParams.caReturnState;
		this.domain.stateToReturnFromParent = this.domain.stateToReturnFromParent ? this.domain.stateToReturnFromParent : this.stateParams.stateToReturnFromParent;
		this.currentDateExtended = this.domain.caData()?.caResults?.caExtension;
		//if redirected from a ca-link
		let url = new URL(window.location.href);
		if (url && url.searchParams && url.searchParams.get("casn")) {
			let casn = url.searchParams.get("casn");
			if (casn) {
				this.casn = Number.parseInt(casn);
			}
		} else {
			this.casn = this.stateParams.casn;
			this.goToApprovals = this.stateParams.goToApprovals;
			if (this.stateParams && this.stateParams.caReturnStateCasn) {
				this.domain.caReturnStateCasn = this.stateParams.caReturnStateCasn;
			}
		}

		this.supportedModules = [{ "modLinkFrom": 'AM' },
		{ "modLinkFrom": 'CA' },
		{ "modLinkFrom": 'CH' },
		{ "modLinkFrom": 'NC' },
		{ "modLinkFrom": 'FME' },
		{ "modLinkFrom": 'RSK' },
		{ "modLinkFrom": 'CM' }
    ];
		this.conditionalModules = ['FME', 'RSK'];
		this.setIsStatusViewOnly(false);
		this.domain.setProcessEnabled(false); // cannot process from the Identifcation tab, discrepancy validations don't run if we do

		if (this.tipSharedService.stateInfoService.getCurrentState().includes('catypeuiconfig')) {
			this.isFromCaUIConfig.set(true);
			this.domain.clearDomainData();
			this.casn = null;
			this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
			this.getPwadmin();
			this.caType = this.domain.getCaType();
			// this.caTypeOrig = angular.copy(this.caType);

			this.subscribeToEventQueueService(this.caTypeDomain, "CANCEL_CA_TYPE_CHANGES", () => {
				// TODO: Fix hlog usage - $log.info("CANCEL_CA_TYPE_CHANGES");
				this.navigate(['/app/correctiveaction/caidentification'], {});
			});

			this.subscribeToEventQueueService(this.caTypeDomain, "CA_TYPE_RECORD_CHANGED", () => {
				$log.info("CA_TYPE_RECORD_CHANGED");
				// this.caTypeOrig = angular.copy(this.caTypeDomain.currentSelectedRecord);
			});

			this.subscribeToEventQueueService(this.caTypeDomain, "CA_TYPE_RECORD_CHANGED_CHILD", () => {
				// TODO: Fix hlog usage - $log.info("CA_TYPE_RECORD_CHANGED_CHILD");
				this.navigate(['/app/correctiveaction/caidentification'], {});
			});
			this.setLanguageFromUiConfiguration();
		}

		if (this.stateParams.isCreateFromOtherMod) {
			this.handleIncomingDataFromOtherModule();
		}

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
			this.continueWithoutSaving.set(true);
			this.navigate(['/app/correctiveaction/caidentification'], {});
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_SAVE", () => {
			this.saveData();
		});

		this.subscribeToEventQueueService(this.caTypeDomain, "SAVE_CONFIGURATION", () => {
			this.saveConfiguration();
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CREATE", () => {
			this.caRecord.set({});
			this.loadedPartNumber = "";
			this.domain.setIsCaCreating(true);
			this.caData.set(this.domain.getCaData());
			this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caData().caPwadmin;
			this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
			this.initUISortingOptions();
			this.loadCAIdentificationData();
		});

		this.subscribeToEventQueueService(this.caTypeDomain, "CUSTOM_DATE_TIME_MODIFIED", () => {
			this.dataModified();
		});

		this.subscribeToEventQueueService(this.caTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
			this.setLanguageFromUiConfiguration();
		});

		if (this.stateParams && this.stateParams.amIdentificationParams) {
            this.domain.setAmIdentificationParams(this.stateParams.amIdentificationParams);
        }

		this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.continueWithoutSaving.set(true);
			this.navigateWithReload('/app/correctiveaction/caidentification', {});
        });

	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.caTypeListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.caTypeUpdateListGrid().getGridInstance());
		this.associatedPartNumbersGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.associatedPartNumbersListContainer, this.associatedPartNumbersListConfigGenericName, this.associatedPartListGrid().getGridInstance());
		if (!this.tipSharedService.stateInfoService.getCurrentState().includes('catypeuiconfig')) {
			this.caLinkedDocumentGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.caLinkedDocumentGridContainer, this.caLinkedDocumentGridGenericName, this.caLinkedDocumentGrid().getGridInstance());
		}
		this.associatedNcLetterListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.associatedNcLetterListGridContainer, this.associatedNcLetterListConfigGenericName, this.associatedNcLetterListGrid().getGridInstance());
		this.activate();
		if (this.isFromCaUIConfig() && this.userData.isWebAdmin) {
			let displayAdminPane = false;
			this.adminUiDrawer().handleAdminUIPaneOpenClose("CAIdentificationParentId", displayAdminPane);
		}
	}

	activate(): void {
		super.activate();
		this.userData = this.angularDataService.getUser().getUserData();
		this.loadDataBasedOnPreviousState();
		this.lookUp = {};
		this.caRecord.set({});
		this.loadedPartNumber = "";
		if (this.casn) {
			let params = {
				"casn": this.casn,
				"businessUnit": this.userData.businessUnit,
				"loginId": this.userData.loginId,
				"isCaViewOnly": true};
			this.caIdentificationService.getCaData(params)
				.subscribe(data => {
					if (data.message && data.message == 'ACCESS_TO_THIS_RECORD_IS_NOT_ALLOWED_AT_THIS_TIME') {
						this.warningMessage = this.lang()[data.message];
						this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						this.navigate(['/app/correctiveaction/calist'], {});
					} else if (data.message && data.messageType === 'ERROR') {
						this.navigate(['error'], { "data": data.message });
					} else {
						if (data) {
							// this.domain.setDomainData( data );
							super.updateDomainData(data);
							this.caData = data;
							this.caRecord.set(this.caData().caResults ? this.caData().caResults : this.caRecord());
							this.loadedPartNumber = this.caRecord().caPn;
							// super.setHeaderInfo( this.caRecord, this.parentScope );

							this.domain.setCaRecord(this.caRecord());
							if (this.goToApprovals) {
								this.navigate(['/app/correctiveaction/caapprovals'], {});
							} else {
								this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caData().caPwadmin;
								this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
								this.initUISortingOptions();
								this.loadCAIdentificationData();
							}
						}
					}
				});
		} else {
			this.caData.set(this.domain.getCaData());
			this.caRecord.set(this.caData().caResults ? this.caData().caResults : this.caRecord());
			this.loadedPartNumber = this.caRecord().caPn;
			this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caData().caPwadmin;
			this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();

			if (this.stateParams.isCreateFromOtherMod) {
				this.assignDatafromOtherModToCa();
			}

			this.domain.setHeaderInfo(this.caRecord());

			if (this.caData && this.caData().caResults && this.caData().caResults.canumber.includes("NEW")) {
				this.caData().message = null;
			}
			this.initUISortingOptions();
			this.loadCAIdentificationData();
		}
	}

	assignDatafromOtherModToCa(): void {
		this.caRecord.set(lodash.cloneDeep(this.stateParams.caDataInfo.caRecordParams.correct));
		this.loadedPartNumber = this.caRecord().caPn;
		this.caRecord.update(current => ({
			...current,
			modLinkNum: this.stateParams.caDataInfo.caRecordParams.modLinkNum,
			modLinkSn: this.stateParams.caDataInfo.caRecordParams.moduleSn,
			canumber: current ? current.caType + '-NEW' : 'CA-NEW'
		}));
		this.caData().caResults = this.caRecord();
		this.loadCustomDataFromOtherModule = true;
		this.saveCustomDataFromOtherModule = true;
	}

	loadDataBasedOnPreviousState(): void {
		if (this.tipSharedService.stateInfoService.getPreviousState() == "/app/auditprocess/auditresult" && !this.stateParams.casn) {    //Do not go inside if we have casn already
			console.log("Generated Ca Info:", this.stateParams);
			super.updateDomainData(this.stateParams.caParams);
			this.insertAssociateDocRec("AM", this.stateParams.caParams.caResults.modLinkSn);
			this.domain.isCAFromAM = true;
		} else if (this.tipSharedService.stateInfoService.getPreviousState().includes('/app/statisticalprocesscontrol') && this.stateParams.caParams) {
			this.domain.setCaReturnState(this.stateParams.caReturnState);
			super.updateDomainData(this.stateParams.caParams);
		} else if (this.tipSharedService.stateInfoService.getPreviousState().includes('/app/nonconformance') && this.stateParams.caParams) {
			this.domain.setCaReturnState(this.stateParams.caReturnState);
			super.updateDomainData(this.stateParams.caParams);
		}
	}

	openCaTypeChangeModal(confirm?: boolean): void {
		if (confirm) {
			this.caTypeListGridConfig = this.getCaTypeListGrid(this.caTypeListGridContainer, this.caTypeUpdateListGrid(), this.caTypeListGridHelper);
			this.caTypeListGridConfig.onRowClick = (e) => {
				if (gridDoubleClick(e)) {
					this.changeDocumentType();
				}
			};

			this.correctiveActionService.getCaTypeList()
				.subscribe(data => {
					$log.info('Received: ', data);
					if (data.message) {
						this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
					} else {
						this.caTypeListGridData.set(data.caTypes);
						showModal('#CaChangeSelect');
					}
				});
		} else {
			let warningMessage = this.lang().CA_TYPE_CHANGE_WARNING;
			this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
				.then(response => {
					if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
						this.openCaTypeChangeModal(true);
					}
				});
		}
	}

	changeDocumentType(confirm?: boolean): void {
		hideModal('#CaChangeSelect');
		let dataGrid = this.caTypeUpdateListGrid().getGridInstance();
		let selectedRows = dataGrid.getSelectedRowsData();
		if (selectedRows.length > 0) {
			let caType = selectedRows[0];
			this.domain.setCaType(caType);
			this.caRecord.update(current => ({
				...current,
				canumber: current.canumber.replace(current.caType, caType.type),
				caType: caType.type,
				typeRev: caType.typeRev,
				caRev: "B",
				caWhoResp: this.userData.loginId
			}));
			this.caType = this.domain.getCaType();
			let dataGrid = this.caTypeUpdateListGrid().getGridInstance();
			this.dataModified();
			this.loadUILayoutIdentification();
		}
	}

	/** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
	initUISortingOptions(): void {
		let self = this;
		this.sortableOptionsAdminDrawer = {
			"receive": () => {
				this.receiving = true;
			},
			"stop": () => {
				self.updateCaType();
			},
			"update": () => {
				uiLayoutUtils.checkValidationType(this.adminDrawerView(), this.receiving, this.updateCaType.bind(this));
			}

		};
		this.sortableOptionsCriticalView = this.getSortableOptionsProperties(this.criticalView(), this.updateCaType.bind(this));
		this.sortableOptionsQuantityView = this.getSortableOptionsProperties(this.quantityView(), this.updateCaType.bind(this));
		this.sortableOptionsStandardView = this.getSortableOptionsProperties(this.standardView(), this.updateCaType.bind(this));
		this.sortableOptionsPartView = this.getSortableOptionsProperties(this.partView(), this.updateCaType.bind(this));
		this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView(), this.updateCaType.bind(this));

		if (!this.userData.isWebAdmin || !this.isFromCaUIConfig() || this.userData.menuAccessMap.CAfrmCaType416.accessType != "E") {
			this.sortableOptionsAdminDrawer = {
				"disabled": true};
			this.sortableOptionsCriticalView = {
				"disabled": true};
			this.sortableOptionsQuantityView = {
				"disabled": true};
			this.sortableOptionsStandardView = {
				"disabled": true};
			this.sortableOptionsPartView = {
				"disabled": true};
			this.sortableOptionsPopupView = {
				"disabled": true
			};
		}
	}

	setIsStatusViewOnly(disabled: boolean) {
		if (!disabled && this.domain.lockedByOther()) { disabled = true; }
		this.isStatusViewOnly = disabled || !this.domain.relatedCaTypeAllowsEdit;
	}

	setLanguageFromUiConfiguration() {
		const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
		if (lang) {
			this.lang.set(lang);
		}
	}

	// Handle creating NC from other mods
	handleIncomingDataFromOtherModule() {
		this.domain.setIsCaCreating(true);
		// this.domain.caTypeModified = false;
		// if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn) {
		//     this.unlockNc(this.domain.getNcData().ncRecord.ncsn);
		// }
		this.domain.setCaType(this.stateParams.caType);
	}

	loadCAIdentificationData() {
		this.bindDataToScreen();
		// if (this.caRecord && this.caRecord.casn > 0) {
		//     super.lockCa(this.caRecord.casn);
		// }
	}

	/** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
	bindDataToScreen() {
		this.caRecord.set(this.caData().caResults ? this.caData().caResults : this.caRecord());
		this.loadedPartNumber = this.caRecord().caPn;
		let customerNamePromise: Promise<string> = Promise.resolve("");
		this.populateCodes();
		if (this.domain.getIsCaCreating()) {
			this.caRecord.update(current => ({ ...current, caDateCreat: dateToFrmtDate(new Date()) }));
			if (this.userData.restrictCustomer || !isNullOrEmptyString(this.caRecord().customerNumber)) {
				if(!isNullOrUndefined(this.userData.restrictCustomer)) {
					this.caRecord.update(current => ({ ...current, customerNumber: this.userData.restrictCustomer }));
				}
				customerNamePromise = getCustomerName(this.caRecord().customerNumber, this.userData.businessUnit, this.angularDataService);
			}
		}
		customerNamePromise.then(customerName => {
			if(isNullOrEmptyString(this.caRecord().customerName)) {
				this.caRecord.update(current => ({ ...current, customerName: customerName }));
			}
			this.loadUILayoutAndGetDefaultContacts();
		})
		.catch(error => {
			this.loadUILayoutAndGetDefaultContacts();
		});
	}

	loadUILayoutAndGetDefaultContacts(): void {
		this.loadUILayoutIdentification();
		if (this.userData.restrictSupplier) {
			this.caRecord.update(current => ({ ...current, businessUnit: this.userData.businessUnit }));
			this.getDefaultContacts();
		}
	}

	/** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
	loadUILayoutIdentification(): void {
		this.defaultUiFields();
		let loadCustomElementPromise = this.loadCustomElements(this.getIsStatusViewOnly() || this.isFromCaUIConfig());
		Promise.all([loadCustomElementPromise]).then(() => {
			let caType = (this.caRecord() && this.caRecord().caType) ? this.caRecord().caType : (this.domain.getCaType() ? this.domain.getCaType().type : null);
			let caTypeRev = (this.caRecord() && this.caRecord().typeRev) ? this.caRecord().typeRev : (this.domain.getCaType() ? this.domain.getCaType().typeRev : null);
			let caTypeBusinessUnit = this.domain.getCaType() ? this.domain.getCaType().businessUnit : null;
			let params = {
				"loginId": this.userData.loginId,
				"screenName": 'caIdentification',
				"typeCode": caType,
				"typeRev": caTypeRev,
				"businessUnit": caTypeBusinessUnit
			};
			super.loadUILayout(params).then(result => {
				if (result && lodash.isString(result.layoutObject)) {
					let uiLayoutObj = JSON.parse(result.layoutObject);
					if (uiLayoutObj) {
						$log.info("Loading custom layout from server");
						let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.standardView, uiLayoutObj.partView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView]);
						let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.adminDrawerView(), this.popupView()]);
						if (uiLayoutObj.criticalView) {
							this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.quantityView) {
							this.quantityView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.standardView) {
							this.standardView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.partView) {
							this.partView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.partView, this.partView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.adminDrawerView) {
							this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.popupView) {
							this.popupView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView(), allSavedElements, allDefaultElements));
						}
					}
				} else {
					$log.info("using default UI Layout for screen:" + params.screenName + " type:" + caType);
					if (result && result.message) {
						$log.warn("Error from server on uiLoad: ", result.message);
					}
				}

				this.applyMenuItemAccess();
				this.assignViewDataSources();
				let combinedArrayOfAllSection = [this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.adminDrawerView(), this.popupView()];
				this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection));
				this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
				if (this.isFromCaUIConfig()) {
					// this.setScreenViewOnly();
					this.setIsStatusViewOnly(true);
					this.uiConfigSetup(); //Only for CaType maintenance
					this.refreshDataSource.update(v => v + 1);
				} else if (this.caRecord()) {
					if (this.caRecord().caStatus && !this.caRecord().caStatus.match(/^(NEW|NA)$/)) {
						this.setScreenViewOnly();
					}
					// rjw: following NC pattern as we will be layering in other things like edit without reversing soon
					let userCanEdit = (this.domain.userHasEditAccess && this.caRecord() && this.caRecord().caStatus && (this.domain.getIsCaCreating() || !this.caData().recordAlreadyLocked) && this.domain.relatedCaTypeAllowsEdit);
					let canEditWithoutReverse = this.caRecord().caStatus != 'VD' && ((this.caRecord().caStatus != 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRev == 'T') ||
						(this.caRecord().caStatus == 'CLS' && this.domain.getCaPwadmin().alwEditWoRevCls == 'T'));
					this.canEditWithoutReverse.set(canEditWithoutReverse);
					this.canEditThisStatus.set(userCanEdit && (this.caRecord().caStatus == "NEW" || this.caRecord().caStatus == "NA" || canEditWithoutReverse));
					this.setIsStatusViewOnly(!this.canEditThisStatus());
					if (!userCanEdit || !this.canEditThisStatus()) {
						this.setScreenViewOnly();
					} else if (this.userData.restrictSupplier) {
						this.isValidUserForSupplierSite(this.caRecord().caSupplier, this.caRecord().siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode, this.caRecord().caWhoResp,
							this.userData.businessUnit, this.enums.MODULE_NAME.CA, this.userData.loginId).then(data => {
								if (!data) {
									this.setScreenViewOnly();
								}
							});
					}

					if (!this.canEditThisRecord(this.caRecord())) {
						this.setScreenViewOnly();
					}
				}
				this.enableDisableFields();
				this.applyDataSegmentEditLogic();
				if (!this.isFromCaUIConfig()) {
					this.lookUpUIElementById().get('owner').isReadOnly = this.isFieldReadOnly('editOwnerWoReverse');
				}
				if (this.isViewOnlyUIConfig()) {
					this.disableUiConfigValidationIcons();
				}

				if (this.caRecord() && this.caRecord().casn > 0) {
					//Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
					this.checkRecordLockStatus(this.caRecord().casn).then(data => {
						if (!this.objectIsEmpty(data)) {
							if (data.message) {
								this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
							} else if (data.isLocked && this.domain.lockedByOther) {
								this.setScreenViewOnly();
								if (data.lockedBy != this.userData.loginId) {
									this.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
									this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
								}
							} else {
								if (this.notificationService) {
									this.manageSubscription("CA" + this.caRecord().casn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
								}
							}
						}
					});
				}
				// this.drawAsterisks();
				this.updateViews();
				if (this.loadCustomDataFromOtherModule) {
					if (this.stateParams.caDataInfo && this.stateParams.caDataInfo.caRecordParams && this.stateParams.caDataInfo.caRecordParams.customElementsData && this.stateParams.caDataInfo.caRecordParams.customElementsData.length > 0) {
						let moduleNameforMemoText = this.stateParams.caDataInfo.caRecordParams.fromModuleName ? this.stateParams.caDataInfo.caRecordParams.fromModuleName : "CA";
						this.assignCustomDataToElement(this.stateParams.caDataInfo.caRecordParams.customElementsData, false, null, "NC", this.loadCustomDataFromOtherModule);
					}
					this.loadCustomDataFromOtherModule = false;
				}
				if (!this.caRecord) {
					this.setScreenViewOnly();
				}
				this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());

				if (this.stateParams.flowOverItemMasterDataSegments) {
					this.lookupPartNumber(true);
				}
			});
			this.setSupplierAndSiteCodeReadOnly(true);
		});
	}

	disableUiConfigValidationIcons() {
		uiLayoutUtils.disableValidationIcons(this.adminDrawerView());
		uiLayoutUtils.disableValidationIcons(this.criticalView());
		uiLayoutUtils.disableValidationIcons(this.quantityView());
		uiLayoutUtils.disableValidationIcons(this.partView());
		uiLayoutUtils.disableValidationIcons(this.standardView());
		uiLayoutUtils.disableValidationIcons(this.popupView());
	}

	updateViews() {
		$log.info('updateViews');
		this.showCaLinkedDocuments();
		super.formatDatesUX(this.caRecord);
		this.populateCodes(this.lookUpUIElementById() != null && Object.keys(this.lookUpUIElementById()).length > 0);
		if (this.caRecord()) {
			this.caRecordOrig = lodash.cloneDeep(this.caRecord);
		}
		this.loadCustomElementsData();
		this.updateIdentificationUiView();
	}

	enableDisableFields() {
		if (this.caType) {
			let lotQtyReadonly = ((this.caType.lockCaLotQty == 'T') ? 'T' : 'F');
			let caRevsStat = this.caRecord() && this.caRecord().caStatus ? this.caRecord().caStatus.match(/^(WA|WCL|CLS)$/) : false;
			this.setElementState("caBuyer", this.caType.lockBuyerFld, this.caType.buyerValidate, "F");
			this.setElementState("caContract", this.caType.lockContractFld, this.caType.contractValidate, "F", this.caType.editProjContWoReverse);
			this.setElementState("caDateCreat", this.caType.lockDateCreated, "O", "F");
			this.setElementState("caDrawNum", "F", this.caType.drawingNumValidate, "F");
			this.setElementState("caDrawRev", "F", this.caType.drawingRevValidate, "F");
			this.setElementState("caEndItemSn", "F", this.caType.enditemSnValidate, "F");
			this.setElementState("caFactoryCode", "F", this.caType.factryCdValidate, "F", this.caType.editFactoryWoReverse);
			this.setElementState("caLocation", this.caType.lockLocationFld, this.caType.locationValidate, "F", this.caType.editLocationCodeWoReverse);
			this.setElementState("caPartCriticality", "F", this.caType.partCriticalityValidate, "F");
			this.setElementState("caPn", this.caType.lockPnFld, this.caType.pnValidate, "F", this.caType.editPartWoReverse);
			this.setElementState("caPriority", this.caType.lockPriorityFld, this.caType.priorityValidate, (this.caType.priorityRatingValidate == "P") ? "T" : "F", this.caType.editCaPriorityWoReverse);
			this.setElementState("caSummary", "F", "O", this.caType.forceCaSummary, this.caType.editSummaryWoReverse);
			// setTimeout(() =>{
			//     $('#caSummary').attr('contenteditable', !this.lookUpUIElementById["caSummary"].isReadOnly);
			// });
			this.setElementState("caSupPn", "F", this.caType.supplierPartValidate, "F", this.caType.editAssocPartsWoReverse);
			this.setElementState("customerCanumber", "F", this.caType.custCaNumberValidate, (this.caType.requireCanumber == "P") ? "T" : "F");
			this.setElementState("customerDueDate", "F", this.caType.custDueDateValidate == "P" ? "V" : this.caType.custDueDateValidate, "F", this.caType.editCustDueDateWoReverse);
			this.setElementState("customerNumber", !this.userData.restrictCustomer ? this.caType.lockCustomerNumber : "T", this.caType.customerNumberValidate, "F");
			this.setElementState("customerName", !this.userData.restrictCustomer ? this.caType.lockCustomerName : "T", this.caType.customerNameValidate, "F");
			this.setElementState("dateSubmitToCust", "F", this.caType.dateSubmitToCustValidate == "P" ? "V" : this.caType.dateSubmitToCustValidate, 'F', this.caType.editDateSubCustWoReverse);
			this.setElementState("fracasIdentifier", "F'", this.domain.caPwadmin()?.allowFracasReporting == 'T' ? this.caType.validateFracasIdentifier : "D", "F", this.caType.editFracasWoReverse);
			this.setElementState("lotNumber", "F", this.caType.lotNumValidate, "F");
			this.setElementState("mfgPartNumber", "F", this.caType.manPartNumValidate, "F");
			this.setElementState("mslLevel", "T", this.caType.mslLevelIdentifier, "F");
			this.setElementState("planner", this.caType.lockPlannerFld, this.caType.plannerValidate, "F");
			this.setElementState("productGroup", "F", this.caType.productGroupValidate, "F");
			this.setElementState("productSubgroup", "F", this.caType.productSubGroupValidate, "F");
			this.setElementState("caProgramcode", this.caType.lockProgramFld, this.caType.programValidate, "F");
			this.setElementState("caProject", this.caType.lockProjectFld, this.caType.projectValidate, "F", this.caType.editProjContWoReverse);
			this.setElementState("salesOrderLineNumber", "F", this.caType.salesOrdLineNumValidate, "F");
			this.setElementState("salesOrderNumber", "F", this.caType.salesOrdNumValidate, "F");
			this.setElementState("workCenter", this.caType.lockWorkCntrFld, this.caType.wcValidate, "F", this.caType.editWorkCenterWoReverse);
			this.setElementState("workOrder", "F", this.caType.woValidate, "F", this.caType.editWorkOrderWoReverse);
			this.setElementState("workSupervisor", this.caType.lockWorkSupervisorFld, this.caType.workSupervisorValidate, "F");
			this.setElementState("dateResponseReceived", "F", "F", "F", this.caType.editDateRespRecWoReverse);
			this.setElementState("caDateReq", this.caPwadmin?.allowDateResponseEdit == 'T' ? 'F' : 'T', "F", this.caType.forceCaDateReq, this.caType.editDateRespDueWoReverse);
			this.setElementState("caExtension", this.domain.getCaPwadmin()?.allowDateExtendedEdit == 'T' ? 'F' : 'T', "F", "F", this.caType.editDateExtendedWoReverse);
			this.setElementState("dateIdentified", "F", "F", this.caType.forceCaDateIdentified);
			let canViewCost = this.userData.showPartCost == "T" ? this.caType.costValidate : "D";
			this.setElementState("partStdCost", "F", canViewCost, "F");
			this.setElementState("workOrderCost", "F", canViewCost, "F");

			// Quantity related fields use the same Validate rule
			this.setElementState("caLotQty", lotQtyReadonly, this.caType.quantityValidate, this.caType.forceLotQty);
			this.setElementState("caQtyInsp", this.caType.lockCaQtyInsp, this.caType.quantityValidate, this.caType.forceInspectQty);
			this.setElementState("caQtyNc", this.caType.lockCaQtyNc, this.caType.quantityValidate, this.caType.forceNcQty);

			// PO related fields use the same Validate rule
			this.setElementState("caPo", this.caType.lockPoFld, this.caType.poNumberValidate, "F");
			this.setElementState("caLn", this.caType.lockPoLineFld, this.caType.poNumberValidate, "F");
			this.setElementState("releaseNum", this.caType.lockPoFld, this.caType.poNumberValidate, "F");

			//Owner validate
			this.setElementState("owner", this.caType.caTypeExt.ownerValidate, this.caType.caTypeExt.ownerValidate, "F");

			//  Per discussion w/Jim on clarifying the requirements for Site Code:
			//  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
			//  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
			//  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
			//  siteCode validate is "O" (because it's not D)
			this.setElementState("caSupplier", this.caType.lockSupplierFld, this.caType.snValidate, "F", this.caType.editSupplierWoReverse);
			let siteValidate = (this.caType.siteCodeValidate == 'D' || this.userData.businessUnitObj.activateSupplierBySiteCode == 'F') ? this.caType.siteCodeValidate : this.caType.snValidate;
			this.setElementState("siteCode", this.caType.lockSiteCode, siteValidate, "F", this.caType.editSupplierWoReverse);

			if (!caRevsStat) {
				this.setElementState("caContract", this.caType.lockContractFld, this.caType.contractValidate, "F", "F");
				this.setElementState("caSupPn", "F", this.caType.supplierPartValidate, "F", "F");
				this.setElementState("caPriority", this.caType.lockPriorityFld, this.caType.priorityValidate, (this.caType.priorityRatingValidate == "P") ? "T" : "F", "F");
				this.setElementState("customerDueDate", "F", this.caType.custDueDateValidate == "P" ? "V" : this.caType.custDueDateValidate, "F", "F");
				this.setElementState("dateSubmitToCust", "F", this.caType.dateSubmitToCustValidate == "P" ? "V" : this.caType.dateSubmitToCustValidate, "F", "F");
				this.setElementState("caProject", this.caType.lockProjectFld, this.caType.projectValidate, "F", "F");
			}
			//enable disable custom data elements based on isLocked param
			if (this.lookUpUIElementById()) {
				for (var value of this.lookUpUIElementById().values()) {
					if (value && value.isCustomElement) {
						if (value.isLocked == true) {
							value.isReadOnly = true;
							if (value.attachmentSettings) {
								value.attachmentSettings.isViewOnly = true;
							}
						}
					}
				}
			}
		}
	}

	/**
	 * Applies the "Edit without Reversing" logic to data segments based on:
	 * - CA status
	 * - Element's canEditWithoutReversing toggle
	 * - Module-level permissions
	 */
	applyDataSegmentEditLogic(): void {
		if (this.isFromCaUIConfig()) {
			return;
		}
		if (this.domain.getIsCaCreating() && (!this.caRecord()?.casn || this.caRecord().casn === 0)) {
			return;
		}
		if (!this.canEditWithoutReverse() && !this.canEditThisStatus()) {
			return;
		}
		const allowedStatuses = ['NEW', 'NA'];
		const allViews = [
			this.criticalView(),
			this.quantityView(),
			this.standardView(),
			this.partView(),
			this.adminDrawerView(),
			this.popupView()
		];
		allViews.forEach(view => {
			if (Array.isArray(view)) {
				view.forEach(element => {
					if (element.isCustomElement) {
						element.isReadOnly = this.isSegmentReadOnly(element, allowedStatuses);
						if (element.attachmentSettings) {
							element.attachmentSettings = { ...element.attachmentSettings, isViewOnly: element.isReadOnly };
						}
					}
				});
			}
		});
	}

	showCaLinkedDocuments(): void {
		if (!this.isFromCaUIConfig() && this.caRecord) {
			if (!this.caLinkedDocumentGridConfig) {
				this.caLinkedDocumentGridConfig = this.getCaLinkedDocumentGridConfig();
			}
			this.caLinkedDocumentModified.set(false);
			//Dont need to query when no casn.
			if (this.caRecord().casn) {
				let params = {
					"casn": this.caRecord().casn,
					"businessUnit": this.userData.businessUnit
				};
				this.caIdentificationService.getCaLinkedDocumentList(params).subscribe(data => {
					if (data.message) {
						let warningMessage = this.getVariMessage(data.message);
						this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						this.caLinkedDocumentGrid().getGridInstance().refresh();
					} else {
						this.caLinkedDocumentGridData.set(data.linkedDocumentList);
						this.caLinkedDocumentGridDataOrig.set(lodash.cloneDeep(data.linkedDocumentList));
						this.caLinkedDocumentLocallySavedGridData.set(lodash.cloneDeep(data.linkedDocumentList));
						this.caLinkedDocumentGridDataDeleteData.set([]);
						this.initializeCaLinkedDoc();
					}
				});
			} else {
				this.caLinkedDocumentGridData.set([]);
				this.caLinkedDocumentGridDataOrig.set([]);
				this.caLinkedDocumentLocallySavedGridData.set([]);
				this.caLinkedDocumentGridDataDeleteData.set([]);
				this.initializeCaLinkedDoc();
			}
		}
	}

	initializeCaLinkedDoc(): void {
		if (this.isCaCreatingFromNc()) {
			this.initializeCaLinkedDocModForModule("NC");
		} else if (this.isCaCreatingFromFme()) {
			this.initializeCaLinkedDocModForModule("FME");
		} else if (this.isCaCreatingFromRsk()) {
			this.initializeCaLinkedDocModForModule("RSK");
		} else if (this.isCaCreatingFromCM()) {
			this.initializeCaLinkedDocModForModule("CM");
		}

		let dataGrid = this.caLinkedDocumentGrid().getGridInstance();
		if (dataGrid) {
			dataGrid.refresh();
			dataGrid.repaint();
		}
	}

	initializeCaLinkedDocModForModule(module?: string): void {
		let modLinkSn = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.correct.modLinkSn');
		let modLinkNum = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.modLinkNum');
		let businessUnit = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.correct.businessUnit');
		this.insertAssociateDocRec(module, modLinkSn, modLinkNum, businessUnit);
		this.caLinkedDocumentGridDataOrig.set(lodash.cloneDeep(this.caLinkedDocumentGridData()));
		this.caLinkedDocumentLocallySavedGridData.set(lodash.cloneDeep(this.caLinkedDocumentGridData()));
	}

	isCaCreatingFromNc(): boolean {
		return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'NC');
	}

	isCaCreatingFromFme(): boolean {
		return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'FME');
	}

	isCaCreatingFromRsk(): boolean {
		return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'RSK');
	}

	isCaCreatingFromCM(): boolean {
		return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'CM');
	}

	readOnlyBasedOnSupplier(element: TipQaUiElementId): boolean {
		if (!this.domain.supplierRestrictionObj.supplierRestricted) {
			return false;
		}
		let supplierFieldId = ["caSupplier"];
		let disableWhenSupRestricted = ["siteCode", "caContract", "caProject", "customerNumber", "customerName"];
		if ((supplierFieldId.includes(element as string) && !this.domain.supplierRestrictionObj.hasMultipleSupplier)
			|| disableWhenSupRestricted.includes(element as string)) {
			return true;
		}
		return false;
	}

	isFieldReadOnly(field: string): boolean {
		if (this.caRecord() && this.caType && this.caPwadmin) {
			let flag = this.caType[field] ? this.caType[field] : (this.caType.caTypeExt[field] ? this.caType.caTypeExt[field] : 'F');
			let pwadminFlag = this.caRecord().caStatus == 'CLS' ? this.caPwadmin.alwEditWoRevCls : this.caPwadmin.alwEditWoRev;
			return (!this.domain.userHasEditAccess) || (this.domain.getIsCaCreating() ? false : !(pwadminFlag == 'T' && flag == 'T')) || !this.domain.relatedCaTypeAllowsEdit || this.caRecord().caStatus == 'VD';
		} else {
			return true;
		}
	}

	getIsStatusViewOnly(): boolean {
		return this.isStatusViewOnly || super.objectIsEmpty(this.caRecord);
	}

	/** Disable and enable field based on CA type */
	setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
		if (!this.lookUpUIElementById().get(element)) {
			return;
		}

		if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
			this.lookUpUIElementById().get(element).isReadOnly = true;
		} else {
			this.lookUpUIElementById().get(element).isReadOnly = this.readOnlyBasedOnSupplier(element) ||
				!((this.canEditThisStatus() && this.caRecord().caStatus.match(/^(NEW|NA)$/)) ||
					(editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()));
		}
		this.lookUpUIElementById().get(element).validationType = validateValue;
		this.lookUpUIElementById().get(element).isLocked = readOnlyValue == 'T' ? true : false;
		this.lookUpUIElementById().get(element).forceRequired = forceRequired == 'T' ? true : false;
		this.lookUpUIElementById().get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
		this.lookUpUIElementById().get(element).isVisible = validateValue == 'D' ? false : true;
		this.lookUpUIElementById().get(element).isViewOnlyUser = this.domain.userHasViewAccessCaType;

		//If field is disabled then move that field to side drawer instead of hiding it completely
		if (validateValue == 'D' && !(element == "fracasIdentifier" && this.domain.getCaPwadmin()?.allowFracasReporting != 'T')) {
			let alreadyHidden = false;
			const drawerView = this.adminDrawerView();
			for (let i = 0; i < drawerView.length; i++) {
				let hiddenElement = drawerView[i];
				if (hiddenElement.id === element) {
					//Field is already in side drawer, then don't do anything
					alreadyHidden = true;
					this.lookUpUIElementById().get(element).isVisible = true;
				}
			}
			if (!alreadyHidden) {
				//Field is on screen, then move field to side drawer
				//let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById().get(element));
				let elmentToMove = uiLayoutUtils.getClonedElementWithoutComponents(this.lookUpUIElementById().get(element));
				this.lookUpUIElementById().delete(element)
				elmentToMove.isVisible = true;
				this.criticalView.set(this.criticalView().filter((el) => {
					return el.id != element;
				}));
				this.quantityView.set(this.quantityView().filter((el) => {
					return el.id != element;
				}));
				this.standardView.set(this.standardView().filter((el) => {
					return el.id != element;
				}));
				this.partView.set(this.partView().filter((el) => {
					return el.id != element;
				}));
				this.popupView.set(this.popupView().filter((el) => {
					return el.id != element;
				}));
				this.adminDrawerView.update(view => [...view, elmentToMove]);
				this.lookUpUIElementById().set(elmentToMove.id, elmentToMove);
			}
		}
	}

	/**Set screen in view only mode */
	setScreenViewOnly(): void {
		this.setIsStatusViewOnly(true);
		let combinedArrayOfAllSection = [this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.adminDrawerView(), this.popupView()];
		uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
		if (this.caData().message) {
			this.tipSharedService.messageDialogBoxService.show(this.caData().message, this.enums.MESSAGE_DIALOG_BOX.OK);
		}
	}

	assignViewDataSources(): void {
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView());
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.quantityView());
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.partView());
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView());
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.popupView());
	}

	insertAssociateDocRec(module?: string, moduleLinkSn?: any, modLinkNum?: any, businessUnit?: string): void {
		let caLinkedDocument = {
			"casn": 0,
			"modLinkFrom": module,
			"modLinkSn": moduleLinkSn,
			"modLinkNum": modLinkNum,
			"ismaster": 'T',
			"businessUnit": businessUnit
		};
		this.caLinkedDocumentGridData.update(data => [...data, caLinkedDocument]);
	}

	applyMenuItemAccess(): void {
		this.domain.userHasEditAccess.set(false);
		if (this.isFromCaUIConfig() == false) {
			if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsDiscrepancy336) || this.caRecord().caStatus != "NEW") {
				if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAtsDiscrepancy336)) {
					this.setIsStatusViewOnly(false);
					this.domain.userHasEditAccess.set(true);
				} else {
					this.setScreenViewOnly();
				}
			} else {
				this.setScreenViewOnly();
				// this.warningMessage = this.lang().NOT_AUTHORIZED_CA_NEW;
				// this.router.navigate(['error'], { queryParams: { "data": this.warningMessage } });
			}
		} else {
			this.setIsStatusViewOnly(true);
			this.domain.userHasEditAccess.set(!this.caTypeDomain.isScreenReadOnly);
		}
	}

	/**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
	uiConfigSetup() {
		this.activateTypeCodeSetup();
		this.assignTypeCodeChangeEvent();
	}

	/**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
	activateTypeCodeSetup(): void {
		let combinedArrayOfAllSection = [this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.adminDrawerView(), this.popupView()];
		uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
	}

	/**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
	assignTypeCodeChangeEvent(): void {
		let combinedArrayOfAllSection = [this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.adminDrawerView(), this.popupView()];
		uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType.bind(this));
	}

	populateCodes(lookUpArrayIsReady?: boolean) {
		if (this.caRecord()) {
			if (this.userData.suppliers) {
				const sortedSuppliers = [...this.userData.suppliers].sort();
				this.caRecord.update(current => ({
					...current,
					supplierList: sortedSuppliers,
					siteCodeList: []
				}));

				if (lookUpArrayIsReady && (!this.caRecord().caSupplier || this.domain.getIsCaCreating())) {
					//Auto select the supplier if there is only one to select and then lock the field
					if (this.caRecord().supplierList.length == 1) {
						this.caRecord.update(current => ({ ...current, caSupplier: current.supplierList[0] }));
						this.lookUpUIElementById().get("caSupplier").isReadOnly = true;
					} else if (this.caRecord().supplierList.indexOf(this.userData.restrictSupplier) > -1) {
						//Auto select default supplier if there is multiple available in list when no supplier is present or creating new CA record
						this.caRecord.update(current => ({ ...current, caSupplier: this.userData.restrictSupplier }));
					}
				}
			} else {
				this.caRecord.update(current => ({
					...current,
					supplierList: [],
					siteCodeList: []
				}));
			}

			this.updateFactoryList();
			this.updateSiteCode(lookUpArrayIsReady);
			this.updateLocationCode();
			this.updatefracasIdentifierList();
			this.updatePartCriticalityList();
		}
	}

	/**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
	updateCaType(): void {
		if (this.userData.isWebAdmin && this.caTypeDomain && !this.caTypeDomain.isScreenReadOnly) {
			// Rebuild lookup map so updateCaType reads the latest element state from view signals,
			// not stale references caused by the effect spreading new objects on caRecord changes.
			const combinedArrayOfAllSection = [this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.adminDrawerView(), this.popupView()];
			this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection));
			this.updateCustomElementsValidations();
			this.caType.contractValidate = this.lookUpUIElementById().get("caContract")?.validationType;
			this.caType.customerNumberValidate = this.lookUpUIElementById().get("customerNumber")?.validationType;
			this.caType.factryCdValidate = this.lookUpUIElementById().get("caFactoryCode")?.validationType;
			this.caType.locationValidate = this.lookUpUIElementById().get("caLocation")?.validationType;
			this.caType.lockBuyerFld = this.lookUpUIElementById().get("caBuyer")?.isLocked ? "T" : "F";
			this.caType.lockContractFld = this.lookUpUIElementById().get("caContract")?.isLocked ? "T" : "F";
			this.caType.lockCustomerNumber = this.lookUpUIElementById().get("customerNumber")?.isLocked ? "T" : "F";
			this.caType.lockLocationFld = this.lookUpUIElementById().get("caLocation")?.isLocked ? "T" : "F";
			this.caType.lockPlannerFld = this.lookUpUIElementById().get("planner")?.isLocked ? "T" : "F";
			this.caType.lockPnFld = this.lookUpUIElementById().get("caPn")?.isLocked ? "T" : "F";
			this.caType.lockPoFld = this.lookUpUIElementById().get("caPo")?.isLocked ? "T" : "F";
			this.caType.lockPoLineFld = this.lookUpUIElementById().get("caLn")?.isLocked ? "T" : "F";
			this.caType.lockProgramFld = this.lookUpUIElementById().get("caProgramcode")?.isLocked ? "T" : "F";
			this.caType.lockProjectFld = this.lookUpUIElementById().get("caProject")?.isLocked ? "T" : "F";
			this.caType.lockSiteCode = this.lookUpUIElementById().get("siteCode")?.isLocked ? "T" : "F";
			this.caType.lockSupplierFld = this.lookUpUIElementById().get("caSupplier")?.isLocked ? "T" : "F";
			this.caType.lockWorkCntrFld = this.lookUpUIElementById().get("workCenter")?.isLocked ? "T" : "F";
			this.caType.lockWorkSupervisorFld = this.lookUpUIElementById().get("workSupervisor")?.isLocked ? "T" : "F";
			this.caType.lockPriorityFld = this.lookUpUIElementById().get("caPriority")?.isLocked ? "T" : "F";
			this.caType.forceCaSummary = this.lookUpUIElementById().get("caSummary")?.forceRequired ? "T" : "F";
			this.caType.pnValidate = this.lookUpUIElementById().get("caPn")?.validationType;
			this.caType.programValidate = this.lookUpUIElementById().get("caProgramcode")?.validationType;
			this.caType.projectValidate = this.lookUpUIElementById().get("caProject")?.validationType;
			this.caType.snValidate = this.lookUpUIElementById().get("caSupplier")?.validationType;
			this.caType.validateFracasIdentifier = this.lookUpUIElementById().get("fracasIdentifier")?.validationType;
			this.caType.wcValidate = this.lookUpUIElementById().get("workCenter")?.validationType;
			this.caType.workSupervisorValidate = this.lookUpUIElementById().get("workSupervisor")?.validationType;
			this.caType.dateSubmitToCustValidate = this.lookUpUIElementById().get("dateSubmitToCust")?.validationType;
			this.caType.forceCaDateIdentified = this.lookUpUIElementById().get("dateIdentified")?.forceRequired ? "T" : "F";
			this.caType.forceCaDateReq = this.lookUpUIElementById().get("caDateReq")?.forceRequired ? "T" : "F";
			this.caType.forceLotQty = this.lookUpUIElementById().get("caLotQty")?.forceRequired ? "T" : "F";
			this.caType.forceInspectQty = this.lookUpUIElementById().get("caQtyInsp")?.forceRequired ? "T" : "F";
			this.caType.forceNcQty = this.lookUpUIElementById().get("caQtyNc")?.forceRequired ? "T" : "F";
			this.caType.poNumberValidate = this.lookUpUIElementById().get("caPo")?.validationType;
			this.caType.ownerValidate = this.lookUpUIElementById().get("owner")?.validationType;
			this.caTypeDomain.recordEdited = true;
			this.caTypeDomain.saveDataDisable = false;
			if (this.caType.poNumberValidate === 'V') {
				const caPoEl = this.lookUpUIElementById().get("caPo");
				const caLnEl = this.lookUpUIElementById().get("caLn");
				const releaseEl = this.lookUpUIElementById().get("releaseNum");
				if (caPoEl) caPoEl.isRequired = true;
				if (caLnEl) caLnEl.isRequired = true;
				if (releaseEl) releaseEl.isRequired = true;
			} else {
				const caPoEl = this.lookUpUIElementById().get("caPo");
				const caLnEl = this.lookUpUIElementById().get("caLn");
				const releaseEl = this.lookUpUIElementById().get("releaseNum");
				if (caPoEl) caPoEl.isRequired = false;
				if (caLnEl) caLnEl.isRequired = false;
				if (releaseEl) releaseEl.isRequired = false;
			}
			this.caType.customerNameValidate = this.lookUpUIElementById().get("customerName")?.validationType;
			this.caType.lockCustomerName = this.lookUpUIElementById().get("customerName")?.isLocked ? "T" : "F";
		}
	}

	isLinkedDocGridEdited(): boolean {
		if (this.caLinkedDocumentGridData().length !== this.caLinkedDocumentGridDataOrig().length) {
			return true;
		}

		let edited = false;

		for (let i = 0; i < this.caLinkedDocumentGridData().length; i++) {
			const curData = this.caLinkedDocumentGridData()[i];
			const originalData = this.caLinkedDocumentGridDataOrig().find(orig => orig.caLinkedDocumentsPk === curData.caLinkedDocumentsPk);

			if (originalData && !lodash.isEqual(originalData, curData)) {
				edited = true;
				break;
			}
		}

		return edited;
	}

	saveData(cleanup?: any) {
		// if (this.validateRequiredFields()) {
		this.validateRequiredFields().then(success => {
			if (success && this.isPoValid()) {
				TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
					this.caRecord.update(current => ({
						...current,
						businessUnit: this.caRecord().businessUnit ? this.caRecord().businessUnit : this.userData.businessUnit,
						caType: this.caRecord().caType ? this.caRecord().caType : this.caData().caTypes.type,
						typeRev: this.caRecord().typeRev ? this.caRecord().typeRev : this.caData().caTypes.typeRev
					}));
					let coRecordParams: CaCreateOrUpdateRequestDTO = {};
					coRecordParams.correct = lodash.clone(this.caRecord());

					var siteCodeList = lodash.clone(this.caRecord().siteCodeList);
					var locationCodeList = this.caRecord().locationCodeList;
					super.formatDatesDB(coRecordParams);
					super.formatDatesDB(coRecordParams.correct);

					coRecordParams.loginId = this.userData.loginId;
					coRecordParams.isCaCreating = (coRecordParams.correct && coRecordParams.correct.casn) ? false : true;
					coRecordParams.isCaUpdating = coRecordParams.isCaCreating ? false : true;
					coRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings();
					coRecordParams.businessUnit = this.userData.businessUnit;
					coRecordParams.dateExtendedComments = this.dateExtendedComments ? this.dateExtendedComments : "";
					coRecordParams.modLinkNum = this.caRecord().modLinkNum;
					coRecordParams.initialLinkedDocuments = this.getLinkedDocumentsToBeSaved();
					coRecordParams.caLinkedDocumentModified = this.isLinkedDocGridEdited();

					let prevPn = coRecordParams.isCaUpdating ? this.caRecordOrig.caPn : null;

					if (cleanup) {
						if (!coRecordParams.isCaCreating) {
							super.saveAndCleanup(coRecordParams, cleanup);
						}
					} else {
						this.caIdentificationService.saveCaIdentification(coRecordParams)
							.subscribe(data => {
								$log.info('Received: ', data);
								let message = data.message;
								let attachmentInvalidMessage = data.attachedDocumentInvalidMessage;
								if (attachmentInvalidMessage) {
									this.tipSharedService.messageDialogBoxService.show(attachmentInvalidMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
									$('#cancelEditedAssociatedDocumentBtn').trigger('focus');
								} else if (message) {
									this.handleValidationErrors(message);
								} else {
									// if (this.state.previousState.name == "app.auditprocess.auditresult" || this.domain.isCAFromAM) {
									//     this.domain.isCAFromAM = false;
									//     this.domain.setIsCaCreating(false);
									//     this.domain.setIsCaUpdating(false);
									//     this.$state.go('app.auditprocess.auditresult', this.stateParams);
									// }

									if (this.domain.getIsCaCreating()) {
										this.domain.isGridUninitializedAfterRecordCreation = true;
									}
									this.domain.setIsCaCreating(false);
									this.domain.setIsCaUpdating(false);
									if (this.caRecord().casn && (this.tipSharedService.stateInfoService.getPreviousState() != "/app/auditprocess/auditresult" && !this.domain.isCAFromAM)) {
										this.caRecord.set(lodash.clone(data.caRecord));
										this.caData().caResults = this.caRecord();
										this.loadedPartNumber = this.caRecord().caPn;
										this.domain.setHeaderInfo(this.caRecord());
										this.caRecord.update(current => ({
											...current,
											siteCodeList: lodash.clone(siteCodeList),
											locationCodeList: locationCodeList
										}));
										this.caData().caProcessCodes = data.caProcessCodes;
										this.caData().caDefectLocation = data.caDefectLocation;
										this.caData().caCode = data.caCode;
										this.caData().caCauseCodes = data.caCauseCodes;
										this.caData().riskAssessmentLevels = data.riskAssessmentLevels;
										this.caData().subtierSuppliers = data.subtierSuppliers;
										this.caData().caCategories = data.caCategories;
										this.domain.setCaRecord(this.caRecord());
										this.domain.caData().caResults = this.caRecord();
										// this.eraseRedBorders();
										// this.saveCustomElementsData();
										// let dataSegmentSaved = this.saveCustomElementsData();
										this.saveCustomElementsData().then(() => {
											// Update the data copy after ALL data updates complete
											this.caDataWasSaved();
											this.updateViews();
										});
										this.saveCustomDataFromOtherModule = false;
										// dataSegmentSaved.then(() => {
										// 	this.updateViews();
										// });
									} else {
										this.caRecord.set(lodash.clone(data.caRecord));
										this.caData().caResults = this.caRecord();
										this.loadedPartNumber = this.caRecord().caPn;
										this.domain.setHeaderInfo(this.caRecord());
										this.caRecord.update(current => ({
											...current,
											siteCodeList: siteCodeList,
											locationCodeList: locationCodeList
										}));
										this.caData().caProcessCodes = data.caProcessCodes;
										this.caData().caDefectLocation = data.caDefectLocation;
										this.caData().caCode = data.caCode;
										this.caData().caCauseCodes = data.caCauseCodes;
										this.caData().riskAssessmentLevels = data.riskAssessmentLevels;
										this.caData().subtierSuppliers = data.subtierSuppliers;
										this.caData().caCategories = data.caCategories;
										this.caData().gcategories = data.gcategories;
										// this.eraseRedBorders();
										// this.saveCustomElementsData();
										// let dataSegmentSaved = this.saveCustomElementsData();

										this.domain.setCaRecord(this.caRecord());
										this.saveCustomElementsData().then(() => {
											// Update the data copy after ALL data updates complete
											this.caDataWasSaved();
											this.updateViews();
											this.setIsStatusViewOnly(false);

											// this.caLinkedDocumentGridData = data.caLinkedDocuments;
										});
										this.saveCustomDataFromOtherModule = false;
									}
									this.domain.setCaData(this.caData());
									// setCaData restores stale isCaCreating/isCaUpdating from component caData; re-clear them
									this.domain.setIsCaCreating(false);
									this.domain.setIsCaUpdating(false);
									if(prevPn != this.caRecord().caPn) {
										this.applyDmWhereUsedChanges(this.userData.businessUnit, "CA", this.caRecord().casn,
                                        this.caRecord().casn, this.caRecord().caPn);
									}
									if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && !this.domain.lockedByOther) {
										this.unlockCa(this.domain.getCaRecord().casn);
									}
									if (coRecordParams.isCaCreating || this.tipSharedService.stateInfoService.getPreviousState() == "/app/auditprocess/auditresult" || this.domain.isCAFromAM || this.goingToStateWithoutSaving == "/app/correctiveaction/cadiscrepancy") {
										this.domain.isCAFromAM = false;
										if (this.stateParams.isCreateFromOtherMod) {
											this.handleCreatedCaRecordFromNC(this.caRecord());
										} else {
											if (this.getMenuAccessMatch('CAtsDiscrepancy336') == 'N') {
												this.navigateWithReload('/app/correctiveaction/caidentification', {});
											} else {
												this.domain.firstLetterAdded = true;
												this.navigate(['/app/correctiveaction/cadiscrepancy'], {});
											}
										}
									}

									// if (this.caRecord() && this.caRecord().casn) {
									//     this.unlockCa(this.caRecord().casn);
									// }
									// this.drawRedBorders();
									this.showCaLinkedDocuments();

									this.currentDateExtended = this.caRecord().caExtension;
								}
							});
					}
				});
			} else if (!this.isPoValid() && this.caType.poNumberValidate != 'L') {
				this.warningMessage = this.lang().PART_NOT_FOUND;
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

			}
		});
		// }
		//  else {
		//     this.drawRedBorders();
		// }
	}

	getLinkedDocumentsToBeSaved(): ExtendedCaLinkedDocuments[] {
		return this.caLinkedDocumentGridData().concat(this.caLinkedDocumentGridDataDeleteData()).map(linkedDoc => {
			if(linkedDoc.caLinkedDocumentsPk < 0) {
				linkedDoc.caLinkedDocumentsPk = 0;
			}

			return linkedDoc;
		})
	}

    validateRequiredFields(): Promise<boolean> {
        this.validData.set(true);
        this.focusId.set("");
        this.warningMessage = '';
        this.savedDataWarningMsgs.set([]);

		return new Promise((resolve) => {
			this.criticalView().forEach((element) => {
				this.isElementValid(element);
			});

			this.quantityView().forEach((element) => {
				this.isElementValid(element);
			});

			this.partView().forEach((element) => {
				this.isElementValid(element);
			});

			this.standardView().forEach((element) => {
				this.isElementValid(element);
			});

			this.popupView().forEach((element) => {
				this.isElementValid(element);
			});

			if(!this.validateMaster()) {
				this.tipSharedService.messageDialogBoxService.show(this.lang().MORE_THAN_ONE_UNIQUE_MASTER_WARN, this.enums.MESSAGE_DIALOG_BOX.OK);
				resolve(false);
			}

			if (!this.validData()) {
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                resolve(false);
			}

			if (Number(this.caRecord().caQtyNc) > Number(this.caRecord().caLotQty)) {
                this.warningMessage = this.lang().QUANTITY_NONCONFORMING_MUST_BE_LESS_THAN_OR_EQUAL_TO_LOT_QUANTITY;
                this.focusId.set('caQtyNc');
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
					this.doFocus();
				});
                resolve(false);
            }

            if (Number(this.caRecord().caQtyInsp) > Number(this.caRecord().caLotQty)) {
                this.warningMessage = this.lang().QUANTITY_INSPECTED_MUST_BE_LESS_THAN_OR_EQUAL_TO_LOT_QUANTITY;
                this.focusId.set('caQtyInsp');
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
					this.doFocus();
				});
                resolve(false);
            }

			if (this.caRecord().caExtension && this.caRecord().caDateReq ) {
				let caExtensionDate =  new Date(this.caRecord().caExtension).getTime();
				let caDateReq =  new Date(this.caRecord().caDateReq).getTime();
				if (caExtensionDate < caDateReq) {
					this.warningMessage = this.lang().DATE_RESPONSE_DUE_MUST_BE_LESS_THAN_OR_EQUAL_TO_DATE_EXTENDED;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
					this.focusId.set("caExtension");
					this.validData.set(false);
					resolve(false);
				}
			}

			if (this.caRecord().caDateCreat && this.caRecord().caDateReq ) {
				let caCreationDate =  new Date(this.caRecord().caDateCreat).getTime();
				let caDateReq =  new Date(this.caRecord().caDateReq).getTime();
				if (caDateReq < caCreationDate) {
					this.warningMessage = this.lang().DATE_RESPONSE_DUE_MUST_BE_GREATER_THAN_OR_EQUAL_TO_DATE_CREATED;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
					this.focusId.set("caDateReq");
					this.validData.set(false);
					resolve(false);
				}
			}

			// 40756 - If supplier validation type set to "N" and supplier is not null then a site code is required.
			if (this.userData && (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') && this.caType && ('N' == this.caType.snValidate)) {
				if (this.caRecord().caSupplier != "" && this.caRecord().caSupplier != undefined && (this.caRecord().siteCode == null || this.caRecord().siteCode == "")) {
					this.warningMessage = this.lang().PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
					this.validData.set(false);
					resolve(false);
				}
			}

			if (this.caRecord().caSummary && this.caRecord().caSummary.length > 255) {
				this.warningMessage = this.lang().CA_SUMMARY_IS_TOO_LONG;
				this.focusId.set('caSummary');
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				this.validData.set(false);
				resolve(false);
			}

			// now create warning message list for "M" (warning message) types that can be skipped by user
			if (!this.userAcceptedClientWarnings()) {
				if (this.caType.priorityValidate == "O" && this.caType.priorityRatingValidate == "M" && isNullOrEmpty(this.caRecord().caPriority)) {
					this.savedDataWarningMsgs.update(msgs => [...msgs, "caPriority"]);
				}
			}

			if (this.savedDataWarningMsgs().length > 0) {
				this.showNextWarningMessage();
				resolve(false);
			} else {
				this.userAcceptedClientWarnings.set(true);
			}
			resolve(true);

        });
    }

    handleValidationErrors(message: string): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
			this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.warningMessage = '';
            this.focusId.set("");
            this.validData.set(true);
            this.savedDataWarningMsgs.set([]);
            this.userAcceptedAllWarnings.set(false);

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";
            let self = this;

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    self.validData.set(false);
                    self.lookUpUIElementById().get(key).drawRedBorder = true;
                    if (key == 'customerDueDate') {
                        errorMsg += this.getVariMessage("CUSTOMER_DUE_DATE_IS_REQUIRED") + '\n';
                    } else if (key == 'dateSubmitToCust') {
                        errorMsg += this.getVariMessage("DATE_SUBMITTED_TO_CUSTOMER_IS_REQUIRED") + '\n';
                    } else {
                        str = self.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", self.lang()[self.lookUpUIElementById().get(key).displayLabelID]) + '\n';
                    }
                    if (self.focusId() == "") {
                        self.focusId.set(key);
                    }
                } else {
                    self.savedDataWarningMsgs.update(msgs => [...msgs, key]);
                }
            });

            if (!this.validData()) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs.set([]);
                this.warningMessage = errorMsg;
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
				if (!listNullOrEmpty(this.savedDataWarningMsgs())) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    isElementValid(element: TipQaUiElement): void {
        $log.info("isElementValid");
        if (element.isRequired &&
            ((element.isCustomElement && isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F') ||
                // Fix: caRecord is a signal — must call caRecord() to get current value, not caRecord directly.
                (!element.isCustomElement && element.elementType !== 'number' && isNullOrEmpty(this.caRecord()[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.caRecord()[element.bindValue] <= 0 || isNullOrEmpty(this.caRecord()[element.bindValue]))) ||
                        (typeof element.minimum === 'number' && this.caRecord()[element.bindValue] < element.minimum)
                    )))) {
            this.lookUpUIElementById().get(element.id).drawRedBorder = true;
            this.validData.set(false);
            if (this.focusId() == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    if (element.id == 'customerDueDate') {
                        this.warningMessage = this.getVariMessage("CUSTOMER_DUE_DATE_IS_REQUIRED");
                    } else if (element.id == 'dateSubmitToCust') {
                        this.warningMessage = this.getVariMessage("DATE_SUBMITTED_TO_CUSTOMER_IS_REQUIRED");
                    } else {
                        this.warningMessage = this.warningMessage.replace("%1%", this.lang()[element.displayLabelID]);
                    }
                }
                this.focusId.set(element.id as string);
            }
        } else {
			this.lookUpUIElementById().get(element.id).drawRedBorder = false;
        }
    }

    showNextWarningMessage(): boolean {
        if (this.savedDataWarningMsgs().length) {
            let key = this.savedDataWarningMsgs()[0];
            this.focusId.set(key);
			let notFoundFieldLabels: string[] = [];
            this.savedDataWarningMsgs().forEach(key => {
                notFoundFieldLabels.push(this.lang()[this.lookUpUIElementById().get(key).displayLabelID]);
            });
            this.warningMessage = prepareSingularMessage(notFoundFieldLabels, this.lang());
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else {
                    this.clickWarningNo();
                }
            });
            return false;
        } else {
            if (!this.userAcceptedClientWarnings()) {
                this.userAcceptedClientWarnings.set(true);
            } else {
                this.userAcceptedAllWarnings.set(true);
            }
            this.saveData();
            return true;
        }
    }

	clickWarningYes() {
        this.savedDataWarningMsgs.set([]);
        this.showNextWarningMessage();
    }

    clickWarningNo() {
        this.doFocus();
    }

	processToWCA() {
        let params : any = {
            "nextState":    'WCA',
            "currentState": this.caRecord().caStatus,
            "casn":         this.caRecord().casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.correctiveActionService.processCa(params).subscribe(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.lang()[message];
                }
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caData().caResults = data.caRecord;
                this.caData().calineCaCo = data.calineCaCo;
				let isautoDisplayPopup82 = this.caType ? (this.caType.frcDsplyCaPop == 'T' && this.caType.typeCaPopup == 82) : false;
				params.autoDisplayPopup82 = isautoDisplayPopup82;
                this.navigate(['/app/correctiveaction/causecorrectiveaction'], params);
            }
        });
    }

	canEditCaLinkedDocumentGrid () {
		if (!this.isStatusViewOnly && this.caRecord &&
			this.caPwadmin && this.caPwadmin.allowEditCaAssocDocs === 'T' &&
			(isValueInList(this.caRecord().caStatus, ['NEW', 'NA']) || (this.canEditWithoutReverse() && this.caType.editAssocDocsWoReverse))) {
			return true;
		} else {
			return false;
		}
	}

	// If the caRecord.modLinkFrom is truthy, then that means this ca record was created from other modules.
	// As this value is populated only when caRecord is created from other modules.
	isLinkedDocRowEditDisabled(row: CaLinkedDocuments): boolean {
		return this.caRecord() && this.caRecord().modLinkFrom
			&& this.caRecord().modLinkFrom === row.modLinkFrom && this.caRecord().modLinkSn === row.modLinkSn;
	}

	getCaLinkedDocumentGridConfig(): TipGridConfig<CaLinkedDocuments> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caLinkedDocumentGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.caIdentificationService.getCaLinkedDocumentGridColumns( this);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.groupPanel = {
            "visible": false
        };

		gridConfig.editing = {
            "mode": 'cell',
			"allowUpdating": this.canEditCaLinkedDocumentGrid()};
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };

        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.caLinkedDocumentModified.set(true);
            });
        };

        gridConfig.onEditorPreparing = (e: EditorPreparingEvent<CaLinkedDocuments, CaLinkedDocuments>) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
				if (e.dataField == 'modLinkFrom' && !['FME', 'RSK'].includes(e.row.data.modLinkFrom)) {
					e.editorOptions.dataSource = this.supportedModules.filter(
						item => item.modLinkFrom != 'FME' && item.modLinkFrom != 'RSK'
					);
				}
                if (this.conditionalModules.includes(e.row.data.modLinkFrom) && e.row.data.ismaster == 'T') {
                    e.editorOptions.disabled = true;
                } else {
                    if (e.dataField === 'modLinkNum') {
                        if (e.row.data.modLinkFrom) {
							e.editorElement.classList.add("uppercase");
                            this.columnValueChanged(e, 'modLinkNum');
                            e.editorOptions.disabled = this.isLinkedDocRowEditDisabled(e.row.data);
                        } else {
                            e.editorOptions.disabled = true;
                        }
                    } else if (e.dataField === 'modLinkFrom') {
						e.editorElement.classList.add("uppercase");
                        e.editorOptions.maxLength = 30;
                        this.columnValueChanged(e, 'modLinkFrom');
                        e.editorOptions.disabled = this.isLinkedDocRowEditDisabled(e.row.data);
                    } else {
                        e.editorOptions.disabled = false;
                    }

                    if ( e.dataField == 'ismaster' ) {
						if(this.caRecord().modLinkFrom) {
							e.editorOptions.disabled = true;
						} else {
							e.editorOptions.disabled = false;
							e.editorOptions.onValueChanged = (args) => {
								e.setValue(args.value);
								e.component.selectRows([e.row.data], false);
								this.caLinkedDocumentModified.set(true);
								this.dataModified();
							};
						}
                    }
                }
            }
        };

        gridConfig.onEditingStart = (e: EditingStartEvent<CaLinkedDocuments, CaLinkedDocuments>) => {
            $log.info('onEditingStart', e);
            if (e.data && this.conditionalModules.includes(e.data.modLinkFrom) && e.data.ismaster == "T") {
                e.cancel = true;
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) =>{
            $log.info('onCellClick ', e);
			if ( (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                e.component.columnOption("modLinkFrom", "allowEditing", false);
				e.component.columnOption("modLinkSn", "allowEditing", false);
            } else {
                e.component.columnOption("modLinkFrom", "allowEditing", true);
				e.component.columnOption("modLinkSn", "allowEditing", true);
            }
            e.component.selectRows(e.key, false);
        };

        gridConfig.stateStoring = this.caLinkedDocumentGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.caLinkedDocumentGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

	defaultUiFields() {
        this.adminDrawerView.set([
            {
                "id":                      "caProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caProjectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
            {
                "id":                      "customerName",
                "elementType":             "mixedcasesearchableinputnouserentry",
                "displayLabelID":          "CUSTOMER_NAME",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "customerName",
                "ngClickEvent":        	   this.openCustomerFindForm.bind(this),
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               80,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER_NAME"
            }
    ]);
        this.popupView.set([]);
        this.criticalView.set([
            {
                "id":                      "caSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "CA_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caSummary",
                "ngChangeEvent":		   this.dataModified.bind(this),
                "zoomMemoEvent":       	   this.openZoomMemoFormIdent.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "SUMMARY"
            },
            {
                "id":                      "caPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caPo",
                "ngBlurEvent":        	   this.lookUpPO.bind(this),
				"ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngChangeEvent":           this.updateReleaseNum.bind(this),
                "ngClickEvent":        	   this.insertPoNumber.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "caLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caLn",
                "ngBlurEvent":         	   this.lookUpPO.bind(this),
				"ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "releaseNum",
                "ngBlurEvent":         	   this.lookUpPO.bind(this),
				"ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "minimum":                 0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "mfgPartNumber",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "ngClickEvent":            this.openMfgPartFindForm.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MFG_PART_NUMBER"
            },
            {
                "id":                      "caDateCreat",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caDateCreat",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "caSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caSupPn",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "ngClickEvent":        	   this.openSupPartFindForm.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "caSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName": "caRecord",
                "bindValue":               "caSupplier",
                "dropdownselection":       "supplierList",
                "ngChangeEvent":           this.onSupplierChange.bind(this),
                "ngClickEvent":            this.openCaSupplierFindForm.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEvent": 	   this.supplierDrillDownOpen.bind(this),
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "caLocation",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caLocation",
                "dropdownselection":       "locationCodeList",
                "ngClickEvent":        	   this.openLocationFindForm.bind(this),
                "ngChangeEvent":      	   this.dataModified.bind(this),
				"ngBlurEvent":             this.locationFactoryWorkCenterChanged.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "workSupervisor",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "workSupervisor",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "ngClickEvent":        	   this.openLoginIdFindForm.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent": 	   this.drilldownSupervisor.bind(this),
                "maxlength":               8,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "WORK_SUPERVISOR"
            },
            {
                "id":                      "workCenter",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_CENTER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "workCenter",
                "ngChangeEvent":           this.changeWorkCenter.bind(this),
                "ngClickEvent":        	   this.openWorkCenterFindForm.bind(this),
				"ngBlurEvent":             this.locationFactoryWorkCenterChanged.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "WORK_CENTER"
            },
            {
                "id":                "workCenterDesc",
                "elementType":       "input",
                "displayLabelID":    "WORK_CENTER_DESCRIPTION",
                "isVisible":         true,
                "drawRedBorder":     false,
                "isReadOnly":        true,
                "dataSource": this.caRecord(),
				"dataSourceName":    "caRecord",
                "bindValue":         "workCenterDesc",
                "ngChangeEvent":	   this.dataModified.bind(this),
                "helpdoc_key":       "WORK_CENTER"
            },
            {
                "id":                      "workOrder",
                "elementType":             "searchableinputwithaddbutton",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "workOrder",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "ngClickEvent":       	   this.openWorkOrderFindForm.bind(this),
                "ngBlurEvent":         	   this.getWorkOrder.bind(this),
                "maxlength":               50,
                "isAddButtonEnable":       false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "WORK_ORDER"
            }
    ]);
        this.quantityView.set([
            {
                "id":                      "caLotQty",
                "elementType":             "number",
                "displayLabelID":          "LOT_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caLotQty",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_QUANTITY"
            },
            {
                "id":                      "caQtyInsp",
                "elementType":             "number",
                "displayLabelID":          "INSPECTED_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caQtyInsp",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_QUANTITY"
            },
            {
                "id":                      "caQtyNc",
                "elementType":             "number",
                "displayLabelID":          "NONCONFORMING_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caQtyNc",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_NONCONFORMING"
            }
        ]);
        this.partView.set([ {
            "id":                      "caPn",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "caPn",
            "ngClickEvent":            this.openPartNumberFindForm.bind(this),
            "ngChangeEvent":      	   this.dataModified.bind(this),
            "ngBlurEvent":         	   this.partNumberEdited.bind(this),
            "maxlength":               50,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "isDrilldown":             true,
            "drilldownClickEvent": 	   this.partNumberDrillDownOpen.bind(this),
            "helpdoc_key":             "PART_NUMBER"
        },
        {
            "id":                      "partDescription",
            "elementType":             "input",
            "displayLabelID":          "PART_DESCRIPTION",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "partDescription",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_DESCRIPTION"
        },
        {
            "id":                      "caPnRev",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "caPnRev",
            "maxlength":               20,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_REVISION"
        },
        {
            "id":                      "caCommodity",
            "elementType":             "input",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "caCommodity",
            "maxlength":               81,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "COMMODITY_CODE"
        },
        {
            "id":                      "caModelNumber",
            "elementType":             "input",
            "displayLabelID":          "CA_MODEL_NUMBER",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "caModelNumber",
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MODEL_NUMBER"
        },
        {
            "id":                      "caPartCriticality",
            "elementType":             "dropdown",
            "displayLabelID":          "PART_CRITICALITY",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "dropdownselection":       "partCriticalityList",
            "bindValue":               "caPartCriticality",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_CRITICALITY"
        },
        {
            "id":                      "mslLevel",
            "elementType":             "input",
            "displayLabelID":          "MOISTURE_SENSITIVITY",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "mslLevel",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MOISTURE_SENSITIVITY_LVL"
        },
        {
            "id":                      "productGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "productGroup",
            "ngChangeEvent":      	   this.dataModified.bind(this),
            "ngClickEvent":        	   this.openProductGroupFindForm.bind(this),
            "maxlength":               16,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRODUCT_GROUP"
        },
        {
            "id":                      "productSubgroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_SUB_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "productSubgroup",
            "ngChangeEvent":      	   this.dataModified.bind(this),
            "ngClickEvent":        	   this.openProductSubGroupFindForm.bind(this),
            "maxlength":               10,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRODUCT_SUB_GROUP"
        },
        {
            "id":                      "caEndItemSn",
            "elementType":             "input",
            "displayLabelID":          "END_ITEM_SN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "caEndItemSn",
            "ngChangeEvent":      	   this.dataModified.bind(this),
            "maxlength":               40,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ENDING_SERIAL_NUMBER"
        },
        {
            "id":                      "partStdCost",
            "elementType":             "number",
            "displayLabelID":          "PART_STANDARD_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "partStdCost",
            "ngChangeEvent":      	   this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_STANDARD_COST"
        },
        {
            "id":                      "workOrderCost",
            "elementType":             "number",
            "displayLabelID":          "WORK_ORDER_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource": this.caRecord(),
			"dataSourceName":          "caRecord",
            "bindValue":               "workOrderCost",
            "ngChangeEvent":      	   this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        }
    ]);
        this.standardView.set([
            {
                "id":                      "caDateReq",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_RESPONSE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caDateReq",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_RESPONSE"
            },
            {
                "id":                      "caContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caContract",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "ngClickEvent":        	   this.openContractFindForm.bind(this),
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "caDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caDrawNum",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "planner",
                "elementType":             "input",
                "displayLabelID":          "PLANNER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "planner",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent": 	   this.drilldownPlanner.bind(this),
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLANNER"
            },
            {
                "id":                      "caBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caBuyer",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent": 	   this.drilldownBuyer.bind(this),
                "maxlength":               13,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "dateResponseReceived",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_RESPONSE_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "dateResponseReceived",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_RESPONSE_RECEIVED"
            },
            {
                "id":                      "caInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caInspector",
                "isDrilldown":             true,
                "drilldownClickEvent": 	   this.drilldownCaInspector.bind(this),
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "AUTHOR"
            },
            {
                "id":                      "caDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caDrawRev",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_REVISION"
            },
            {
                "id":                      "caExtension",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caExtension",
                "ngBlurEvent":         	   this.extensionDateModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXTENSION"
            },
            {
                "id":                      "dateIdentified",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_IDENTIFIED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "dateIdentified",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_IDENTIFIED"
            },
            {
                "id":                      "modLinkFrom",
                "elementType":             "input",
                "displayLabelID":          "MOD_LINK_FROM",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "modLinkFrom",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LINKED_MODULE"
            },
            {
                "id":                      "modLinkSn",
                "elementType":             "number",
                "displayLabelID":          "MOD_LINK_SN",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "modLinkSn",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownWhoModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "caFactoryCode",
                "elementType":             (this.caData().caTypes && this.caData().caTypes.useCaTypeToFactory == "T") ? "dropdown" : "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caFactoryCode",
                "ngChangeEvent":      	   this.dataModified.bind(this),
				"ngBlurEvent":             this.locationFactoryWorkCenterChanged.bind(this),
                "dropdownselection":       "factoryList",
                "ngClickEvent":        		(this.caData().caTypes && this.caData().caTypes.useCaTypeToFactory == "T") ? null : this.openFactoryFindForm.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "caProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caProgramcode",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "ngClickEvent":        	   this.openProgramFindForm.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "caProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caProject",
                "ngClickEvent":            this.openProjectFindForm.bind(this),
                "ngBlurEvent":             this.lookUpProject.bind(this),
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "customerCanumber",
                "elementType":             "input",
                "displayLabelID":          "CUSTOMER_CA_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "customerCanumber",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER_CA_NUMBER"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "customerNumber",
                "ngClickEvent":        	   this.openCustomerFindForm.bind(this),
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "ngBlurEvent":             () => populateCustomerName(this.caRecord, this.angularDataService),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "customerDueDate",
                "elementType":             "tipDate",
                "displayLabelID":          "CUSTOMER_DUE_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "customerDueDate",
                "max":                     "9999-12-31",
                "min":                     "1900-01-01",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER_DUE_DATE"
            },
            {
                "id":                      "dateSubmitToCust",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_SUBMITTED_TO_CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "dateSubmitToCust",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_SUBMITTED_TO_THE_CUSTOMER"
            },
            {
                "id":                      "fracasIdentifier",
                "elementType":             "dropdown",
                "displayLabelID":          "FRACAS_IDENTIFIER",
                "isVisible":               this.caPwadmin?.allowFracasReporting == 'T',
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "fracasIdentifier",
                "dropdownselection":       "fracasIdentifierList",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FRACAS_IDENTIFIER"
            },
            {
                "id":                      "lotNumber",
                "elementType":             "input",
                "displayLabelID":          "LOT_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "lotNumber",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_CODE"
            },

            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUM",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "salesOrderNumber",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_NUMBER"
            },
            {
                "id":                      "salesOrderLineNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                      "caPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caPriority",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "owner",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldReadOnly("editOwnerWoReverse"),
                "dataSource": this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "owner",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "ngClickEvent":        	   this.openOwnerFindForm.bind(this),
                "isDrilldown":             true,
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "drilldownClickEvent": 	   this.drillDownOwner.bind(this),
                "helpdoc_key":             "OWNER"
            }
        ]);

        if (this.isFromCaUIConfig() && this.caTypeDomain) {
            [ ...this.criticalView(),
                ...this.quantityView(),
                ...this.partView(),
                ...this.standardView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.caTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.caTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

	lookUpPO() {
		this.isPoValid.set(true);
		if (!this.caData().caTypes || !this.caRecord) {
			this.updateSupplierAndSiteCodeField(false, this.caRecord());
			return this.isPoValid();
		}
		console.log('ngblur');
		let params = {
			// supplierNum: this.caRecord().caSupplier,
			"businessUnit": this.userData.businessUnit,
			"poNumber": this.caRecord().caPo,
			"poLine": this.caRecord().caLn ?? 0,
			"releaseNum": this.caRecord().releaseNum ?? 0
		};
		if (params.poNumber && (params.poLine || params.poLine == 0) && (params.releaseNum || params.releaseNum == 0)) {
			this.caIdentificationService.validatePO(params)
				.subscribe(data => {
					let message = data.message;
					if (message) {
						if (message.indexOf("exception") >= 0) {
							this.warningMessage = message;
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
							this.poValidationFailure();
						} else {
							if (this.caType.poNumberValidate === 'L') {
								this.warningMessage = this.lang()[message] + " " + this.lang().WOULD_YOU_LIKE_TO_CONTINUE;
								this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
									.then(response => {
										if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
											this.poValidationSuccess(data);
										} else {
											this.poValidationFailure();
											this.isPoValid.set(true);
										}
									});
							} else if(this.caType.poNumberValidate === "O" || this.caType.poNumberValidate === "D") {
								this.caRecord.update(current => ({
									...current,
									caSupplier: data.supplier,
									siteCode: data.siteCode
								}));
								this.updateSiteCode();
								this.updateSupplierAndSiteCodeField();
							} else {
								this.warningMessage = this.lang()[message];
								this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
								this.poValidationFailure();
							}
						}
					} else {
						this.poValidationSuccess(data);
					}
					return data;
				});
		} else {
			this.updateSupplierAndSiteCodeField(false, this.caRecord());
		}
	}

	poValidationFailure(): void {
		this.updateSupplierAndSiteCodeField();
		this.isPoValid.set(false);
	}

	poValidationSuccess(data: PartNumberResponseDTO): void {
		this.caRecord.update(current => ({
			...current,
			caPn: data.partNumber,
			mfgPartNumber: data.mfgPartNumber,
			caCommodity: data.commRefNum,
			caPnRev: data.partRevision,
			partDescription: data.partDesc,
			mslLevel: data.mslLevel,
			caBuyer: data.partBuyer,
			caModelNumber: data.modelNumber,
			caPartCriticality: data.partCriticalityCode
		}));
		this.loadedPartNumber = this.caRecord().caPn;
		this.updateSupplierAndSiteCodeField(false, data);
		this.updateSiteCode();
		this.isPoValid.set(true);
	}

	updateReleaseNum(): void {
		if (this.caRecord() && this.caRecord().caPo) {
			this.caRecord.update(current => ({ ...current, releaseNum: 0 }));
		} else if (this.caRecord()) {
			this.caRecord.update(current => ({ ...current, releaseNum: null }));
		}
		this.dataModified();
	}

	insertPoNumber(): void {
		this.poNumberFindForm.loadComponent().then(element => {
			element.showFindForm(this, false);
		});
	}

	dataModified() {
		this.userAcceptedAllWarnings.set(false);
		this.userAcceptedClientWarnings.set(false);
		this.domain.setIsCaUpdating(true);
		this.lockCaRecord(this.caRecord().casn);
	}

	poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent): void {
		if (this.caRecord()) {
			this.caRecord.update(current => ({
				...current,
				caPo: selectedRow[0].poNumber,
				caLn: selectedRow[0].poLine,
				releaseNum: selectedRow[0].releaseNum,
				caCommodity: selectedRow[0].commodity,
				productGroup: selectedRow[0].partGroup,
				caPn: selectedRow[0].partNumber,
				caSupplier: selectedRow[0].supplier,
				siteCode: selectedRow[0].siteCode
			}));
			this.loadedPartNumber = this.caRecord().caPn;
			this.loadPartNumberDetails(this.caRecord().caPn);
			this.updateSupplierAndSiteCodeField(false, selectedRow[0]);
			this.updateSiteCode();
			this.dataModified();
			// this.focusId.set("caPo");
			// this.doFocus();
		}
	}

	loadPartNumberDetails(partNumber: string): void {
		if (partNumber) {
			let params = {
				"partNumber": partNumber,
				"businessUnit": this.userData.businessUnit,
				"fetchFlowableCustomElements": true
			};
			this.caIdentificationService.getItemMaster(params).subscribe(data => {
				if (data.itemMaster) {
					this.partInfoFromItemMaster(data.itemMaster, data.flowableCustomElements);
				}
			});
		}
	}

	partInfoFromItemMaster(rec: ItemMasterDTO, flowableCustomElements?: CaCustomData[], updateOnlyCustomElements: boolean = false): void {
		if (!updateOnlyCustomElements && this.caRecord) {
			this.caRecord.update(current => ({
				...current,
				caBuyer: rec.partBuyer,
				planner: rec.partPlanner,
				caPn: rec.partNumber,
				partDescription: rec.partDesc,
				caPnRev: rec.partRevision,
				caCommodity: rec.commRefNum,
				caModelNumber: rec.modelNumber,
				caPartCriticality: rec.partCriticalityCode,
				// partFamily: rec.partFamily,
				mslLevel: rec.mslLevel,
				// unitOfMeasure: rec.unitOfMeasure,
				productGroup: rec.prodGroup,
				productSubgroup: rec.productSubgroup,
				caEndItemSn: rec.endingSerialNumber,
				caDrawNum: rec.drawingNumber,
				caPnCost: rec.partStdCost
			}));
		}

		if(this.caRecord().caPn !== this.loadedPartNumber) {
			if (flowableCustomElements && flowableCustomElements.length > 0) {
				flowableCustomElements = flowableCustomElements.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
				this.assignCustomDataToElement(flowableCustomElements, false, null, "G", true);
			} else {
				this.clearCustomDataElementValues(this.customElementData);
			}
		}
		this.loadedPartNumber = this.caRecord().caPn;
	}

	openSupPartFindForm(): void {
		this.focusId.set('caSupPn');
		this.alternateFindForm.loadComponent().then(element => {
			element.showFindForm(false, this.caRecord().caPn);
		});
	}

	openMfgPartFindForm(): void {
		this.focusId.set('mfgPartNumber');
		this.alternateFindForm.loadComponent().then(element => {
			element.showFindForm(false, this.caRecord().caPn);
		});
	}

	alternatePartGridClickOK(selectedRow: AlternatePartFindFormEvent): void {
		if (this.focusId() == 'caSupPn') {
			this.caRecord.update(current => ({ ...current, caSupPn: selectedRow[0].supplierPartNumber }));
			this.dataModified();
		} else if (this.focusId() == 'mfgPartNumber') {
			this.caRecord.update(current => ({ ...current, mfgPartNumber: selectedRow[0].mfgPartNumber }));
			this.dataModified();
		}
	}

	onSupplierChange(): void {
		this.updateSiteCode();
		this.dataModified();
	}

	openCaSupplierFindForm(): void {
		this.supplierFindForm.loadComponent().then(element => {
			element.showFindForm();
		});
	}

	supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent): void {
		if (this.caRecord()) {
			//To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
			const siteCode = (supplierRowData[0] && supplierRowData[0].siteCode) ? supplierRowData[0].siteCode : "";

			this.caRecord.update(current => ({
				...current,
				caSupplier: supplierRowData[0].supplierNumber,
				siteCode: siteCode
			}));

			// Mark for check to ensure UI updates with OnPush change detection
			this.cdr.markForCheck();
			this.dataModified();
			this.onSupplierChange();
		}
	}

	openLocationFindForm(): void {
		this.locationFindForm.loadComponent().then(element => {
			let findFormParams = {
				"moduleType": "CA"};
			element.showFindForm(findFormParams);
		});
	}

	locationFindFormGridClickOK(selectedRow: LocationFindFormEvent): void {
		if (this.caRecord() && selectedRow[0]) {
			this.caRecord.update(current => ({ ...current, caLocation: selectedRow[0].locateCode }));
			this.cdr.markForCheck();
			this.dataModified();
			this.locationFactoryWorkCenterChanged();
			// this.focusId.set("caLocation");
			// this.doFocus();
		}
	}

	openLoginIdFindForm(): void {
		this.loginIdFormType = "workSuperVisor";
		this.loginIdFindForm.loadComponent().then(element => {
			element.showFindForm();
		});
	}

	loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
		if (this.loginIdFormType == "workSuperVisor") {
			this.caRecord.update(current => ({ ...current, workSupervisor: rows[0].loginId }));
		} else if (this.loginIdFormType == "owner") {
			this.caRecord.update(current => ({ ...current, owner: rows[0].loginId }));
			this.isOwnerValid.set(true);
		}
		this.cdr.markForCheck();
		this.dataModified();
	}

	openWorkCenterFindForm(): void {
		this.workCenterFindForm.loadComponent().then(element => {
			element.showFindForm(false, this.caType.useLocationWorkCenterRel == 'T' ? this.caRecord().caLocation : null);
		});
	}

	workCenterFindFormGridClickOK(selectedRow: WorkCenterFindFormEvent): void {
		if (this.caRecord() && selectedRow[0]) {
			this.caRecord.update(current => ({
				...current,
				workCenter: selectedRow[0].workCenter,
				workCenterDesc: selectedRow[0].wcDesc
			}));
			this.cdr.markForCheck();
			this.dataModified();
			// this.focusId.set("workCenter");
			// this.doFocus();
		}
	}

	openWorkOrderFindForm(): void {
		this.workOrderFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	selectWorkOrderFind(selectedRow: WorkOrderFindFormEvent): void {
		if (this.caRecord() && selectedRow) {
			this.caRecord.update(current => ({
				...current,
				workOrder: selectedRow.workOrder,
				caPn: selectedRow.partNumber
			}));
			this.loadedPartNumber = this.caRecord().caPn;
			this.caRecord.update(current => ({
				...current,
				caProject: selectedRow.project,
				caContract: selectedRow.contract,
				customerNumber: selectedRow.customerId
			}));
			this.cdr.markForCheck();
			// this.caRecord().caQtyNc = selectedRow.orderQty; // DDD: 38097 - Greg does not want qty populated from WO
			this.lookupPartNumber();
			// this.focusId.set("workOrder");
			// this.doFocus();
		}
	}

	openPartNumberFindForm(rowIndex?: number): void {
		if (this.addingAssociatedPN && rowIndex != null && this.associatedPNRowIndex != rowIndex) {
			return;
		}
		this.partNumberFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
		if (this.addingAssociatedPN) {
			let flag = false;
			this.associatedPartNumbersList().forEach(item => {
				if (this.selectedAssociatedPN.caAssociatedParts.caAssociatedPartsPk != item.caAssociatedParts.caAssociatedPartsPk
					&& item.caAssociatedParts.partNumber == selectedRow[0].partNumber) {
					flag = true;
				}
			});
			if (flag || this.caRecord().caPn == selectedRow[0].partNumber) {
				let warningMessage = this.getVariMessage("PART_NUMBER_ALREADY_ASSOCIATED_WITH_CA")
				this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			} else {
				this.selectedAssociatedPN.partDescription = selectedRow[0].partDesc;
				this.selectedAssociatedPN.partRevision = selectedRow[0].partRevision;
				this.selectedAssociatedPN.caAssociatedParts.partNumber = selectedRow[0].partNumber;
				this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
				this.addingAssociatedPN = true;
			}
		} else {
			if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
				this.loadPartNumberDetails(selectedRow[0].partNumber);
			}
			this.dataModified(); ``
			// this.focusId.set("caPn");
			// this.doFocus();
		}
	}

	getWorkOrder() {
		if (this.caRecord().workOrder) {
			let params = {
				"workOrder": this.caRecord().workOrder,
				"businessUnit": this.userData.businessUnit
			};
			this.caIdentificationService.getWorkOrder(params).subscribe(data => {
				if (data.workOrder) {
					this.caRecord.update(current => ({ ...current, caPn: data.workOrder.partNumber }));
					this.loadedPartNumber = this.caRecord().caPn;
					this.caRecord.update(current => ({
						...current,
						caProject: data.workOrder.project,
						caContract: data.workOrder.contract,
						customerNumber: data.workOrder.customerId
					}));
					// this.caRecord().caQtyNc = data.workOrder.orderQty; // DDD: 38097 - Greg does not want qty populated from WO
					this.lookupPartNumber();
				}
			});
		}
	}

	lookupPartNumber(updateOnlyCustomElements: boolean = false) {
		if (this.caRecord() && this.caRecord().caPn) {
			let params = {
				"partNumber": this.caRecord().caPn,
				"businessUnit": this.userData.businessUnit,
				"fetchFlowableCustomElements": true
			};
			this.caIdentificationService.getItemMaster(params).subscribe(data => {
				if (data.itemMaster) {
					this.partInfoFromItemMaster(data.itemMaster, data.flowableCustomElements, updateOnlyCustomElements);
				} else {
					this.loadedPartNumber = this.caRecord().caPn;
				}
				this.dataModified();
			});
		} else {
			this.partInfoFromItemMaster({}, [], updateOnlyCustomElements);
			this.loadedPartNumber = "";
		}
	}

	openProductGroupFindForm(): void {
		this.productGroupFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent): void {
		if (this.caRecord()) {
			this.caRecord.update(current => ({ ...current, productGroup: selectedRow[0].productGroup }));
			this.cdr.markForCheck();
			this.dataModified();
			// this.focusId.set("productGroup");
			// this.doFocus();
		}
	}

	openProductSubGroupFindForm(): void {
		this.productSubGroupFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	productSubGroupFindFormGridClickOK(selectedRow: ProductSubGroupFindFormEvent): void {
		if (this.caRecord()) {
			this.caRecord.update(current => ({ ...current, productSubgroup: selectedRow[0].productSubgroup }));
			this.cdr.markForCheck();
			this.dataModified();
			// this.focusId.set("productSubgroup");
			// this.doFocus();
		}
	}

	openContractFindForm(): void {
		this.contractFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	contractFindFormGridClickOK(selectedRow: ContractFindFormEvent): void {
		if (this.caRecord()) {
			this.caRecord.update(current => ({ ...current, caContract: selectedRow[0].contract }));
			if (selectedRow[0].project) {
				this.caRecord.update(current => ({ ...current, caProject: selectedRow[0].project }));
			}
			this.cdr.markForCheck();
			this.dataModified();
			// this.focusId.set("caContract");
			// this.doFocus();
		}
	}

	openFactoryFindForm(): void {
		this.factoryFindForm.loadComponent().then(element => {
			element.showFindForm("CA", false, this.caType.useLocationFactoryRel == 'T' ? this.caRecord().caLocation : null);
		});
	}

	factoryFindFormGridClickOK(selectedRow: FactoryFindFormEvent): void {
		if (this.caRecord()) {
			this.caRecord.update(current => ({ ...current, caFactoryCode: selectedRow[0].factoryCode }));
			this.cdr.markForCheck();
			this.dataModified();
			this.locationFactoryWorkCenterChanged();
			// this.focusId.set("caFactoryCode");
			// this.doFocus();
		}
	}

	openProgramFindForm(): void {
		this.programFindForm.loadComponent().then(element => {
			let findFormParams: any = {};
			findFormParams.moduleType = "CA";
			findFormParams.useContractToProgram = "F";
			findFormParams.contract = "";
			findFormParams.useProjectToProgram = this.caType.useProjectToProgram;
			findFormParams.project = this.caRecord().caProject ? this.caRecord().caProject : '';
			element.showFindForm(findFormParams);
		});
	}

	programFindFormGridClickOK(selectedRow: ProgramFindFormEvent): void {
		if (this.caRecord()) {
			this.caRecord.update(current => ({ ...current, caProgramcode: selectedRow[0].programCode }));
			this.cdr.markForCheck();
			this.dataModified();
			// this.focusId.set("caProgramcode");
			// this.doFocus();
		}
	}

	openProjectFindForm(): void {
		this.projectFindFormComponent.loadComponent().then(element => {
			element.showFindForm();
		});
	}

	projectFindFormGridClickOK(selectedRow: ProjectFindFormEvent): void {
		if (this.caRecord()) {
			this.populateProjectRelatedFields(selectedRow[0]);
			// this.focusId.set("caProject");
			// this.doFocus();
		}
	}

	openCustomerFindForm(): void {
		this.customerFindForm.loadComponent().then(element => {
			element.showFindForm(null, false);
		});
	}

	customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
		if (this.caRecord()) {
			this.caRecord.update(current => ({
				...current,
				customerNumber: selectedRow[0].customer,
				customerName: selectedRow[0].customerName
			}));
			this.cdr.markForCheck();
			this.dataModified();
			// this.focusId.set("customerNumber");
			// this.doFocus();
		}
	}

	openOwnerFindForm(): void {
		this.loginIdFormType = "owner";
		this.loginIdFindForm.loadComponent().then(element => {
			element.showFindForm();
		});
	}

	lookUpProject(): void {
		let project = lodash.get(this, "caRecord.caProject", null);
		if (!isNullOrEmpty(project)) {
			let params: FindFormProjectListRequestDTO = {
				"project": project,
				"businessUnit": this.userData.businessUnit
			};
			this.tipSharedService.angularDataService.getProjectList(params).subscribe(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

	validatePartNumber(partNumber, options) {
        this.addingAssociatedPN = true;
        partNumber = partNumber?.value.toUpperCase();

        let dataGrid = this.associatedPartListGrid().getGridInstance();
        let idx = dataGrid.getRowIndexByKey(options.key);

        let itemMaster = this.associatedPartNumbersList().find(item => {
            if (this.selectedAssociatedPN?.caAssociatedParts?.caAssociatedPartsPk != item.caAssociatedParts.caAssociatedPartsPk && item.caAssociatedParts.partNumber == partNumber) {
                return item;
            }
        });

        if (itemMaster || this.caRecord().caPn == partNumber) {
            dataGrid.cellValue(idx, "caAssociatedParts.partNumber", "");
            dataGrid.cellValue(idx, "partDescription", "");
            dataGrid.cellValue(idx, "partRevision", "");
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PART_NUMBER_ALREADY_ASSOCIATED_WITH_CA"), this.enums.MESSAGE_DIALOG_BOX.OK);
			return;
        }

		if (partNumber && (options.value != partNumber)) {
			options.setValue(partNumber);
			let params: ItemMasterRequestDTO = {
                "partNumber":   partNumber,
			    "businessUnit": this.userData.businessUnit
		    };

		    this.caIdentificationService.getItemMaster( params ).subscribe( data =>{
			    if ( data.message ) {
				    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
				    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			    } else {
				    if (data.itemMaster) {
					    dataGrid.cellValue(idx, "partDescription", data.itemMaster.partDesc);
                        dataGrid.cellValue(idx, "partRevision", data.itemMaster.partRevision);
						this.selectedAssociatedPN = this.associatedPartNumbersListResult()[this.associatedPNRowIndex];
					} else {
					    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("INVALID_PART_NUM"), this.enums.MESSAGE_DIALOG_BOX.OK);
				        dataGrid.cellValue(idx, "caAssociatedParts.partNumber", "");
                        dataGrid.cellValue(idx, "partDescription", "");
                        dataGrid.cellValue(idx, "partRevision", "");
				    }
			    }
		    } );
		}
    }

	populateProjectRelatedFields(projectRecord: GProject): void {
		if (this.caRecord()) {
			this.caRecord.update(current => ({
				...current,
				caProject: projectRecord.project,
				caPriority: projectRecord.priorityRating,
				caProjectDesc: projectRecord.projectDesc
			}));
			if (projectRecord.contract) {
				this.caRecord.update(current => ({ ...current, caContract: projectRecord.contract }));
			}
			this.dataModified();
		}
	}

	openLinkedDocumentFindForm (rowIndex: number): void {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
		if (!row.modLinkFrom) {
			this.tipSharedService.messageDialogBoxService.show(this.lang().CA_LINKED_DOC_MODULE_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
			return;
		}
        if ((row.modLinkFrom != this.caRecord().modLinkFrom || row.modLinkSn != this.caRecord().modLinkSn) &&
           (this.caPwadmin && this.caPwadmin.allowEditCaAssocDocs === 'T' &&
            (this.caRecord().caStatus == 'NEW' || (this.canEditWithoutReverse() && this.caType.editAssocDocsWoReverse))) &&
           row.modLinkFrom) {
            this.findFormRowIndex = rowIndex;
            if (row.modLinkFrom == 'CA') {
				this.correctiveActionFindForm.loadComponent().then(element => {
					element.showFindForm();
				});
            } else if (row.modLinkFrom == 'NC') {
				this.nonconformanceFindForm.loadComponent().then(element => {
					element.showFindForm();
				});
            } else if (row.modLinkFrom == 'CH') {
				this.complaintFindForm.loadComponent().then(element => {
					element.showFindForm();
				});
            } else if (row.modLinkFrom == 'AM') {
				this.auditFindForm.loadComponent().then(element => {
					element.showFindForm();
				});
            } else if (row.modLinkFrom == 'CM') {
				this.changeManagementFindForm.loadComponent().then(element => {
					element.showFindForm();
				});

            }
        }
    }

	correctiveActionFindFormclickOK(rows: CorrectiveActionFindFormEvent): void {
		if (rows) {
            this.updateModLinkNumForFindForm(rows[0].canumber, rows[0].casn);
        }
	}

	nonconformanceFindFormGridClickOK(row: NonconformanceFindFormEvent): void {
        if (row) {
            this.updateModLinkNumForFindForm(row[0].ncnumber, row[0].ncsn);
        }
    }

	complaintFindFormGridClickOK(row): void {
        if (row) {
            this.updateModLinkNumForFindForm(row[0].chnumber, row[0].chsn);
        }
    }

	auditFindFormGridClickOK(rows): void {
		if (rows && rows.length > 0) {
			this.updateModLinkNumForFindForm(rows[0].amsn.toString(), rows[0].amsn);
		}
	}

	changeManagementFindFormGridClickOK(row): void {
		if (row) {
			this.updateModLinkNumForFindForm(row[0].cmnumber, row[0].cmsn);
		}
	}

	extensionDateModified() {
		this.dataModified();
		this.dateExtendedComments = "";
		if (this.showAddCommentModalOnDateExtended()) {
			showModal('#addCommentsCaIdent');
		}
	}

	showAddCommentModalOnDateExtended(): boolean {
		return (this.caType.promptDateExtendedComment == "T" && !this.domain.getIsCaCreating() && !this.areEqualDateExtensions(this.currentDateExtended, this.caRecord().caExtension));
	}

	areEqualDateExtensions(value1: string, value2: string): boolean {
		return ((isNullOrUndefined(value1) && isNullOrUndefined(value2)) || ((!isNullOrUndefined(value1) && !isNullOrUndefined(value2)) && lodash.isEqual(dateToFrmtDateDetailed(value1), dateToFrmtDateDetailed(value2))));
	}

	updateModLinkNumForFindForm(modLinkNum, modLinkSn): void {
		let dataGrid = this.caLinkedDocumentGrid().getGridInstance();
		dataGrid.byKey(dataGrid.getKeyByRowIndex(this.findFormRowIndex)).then(data => {
			this.caLinkedDocumentModified.set(true);
			data.modLinkNum = modLinkNum;
			data.modLinkSn = modLinkSn;
		});
		this.dataModified();
	}

	changeWorkCenter(): void {
		this.dataModified();
		if (this.caRecord().workCenter && this.caRecord().workCenter != "" && this.caRecord().workCenter != null) {
			let params: WorkCenterListRequestDTO = {
				"workCenter": this.caRecord().workCenter,
				"businessUnit": this.userData.businessUnit
			};
			this.caIdentificationService.findWorkCenterList(params).subscribe(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					if (data.workCenterList && data.workCenterList.length > 0) {
						this.caRecord.update(current => ({ ...current, workCenterDesc: data.workCenterList[0].wcDesc }));
					} else {
						this.caRecord.update(current => ({ ...current, workCenterDesc: "" }));
					}
				}
			});
		} else {
			this.caRecord.update(current => ({ ...current, workCenterDesc: "" }));
		}
	}

	supplierDrillDownOpen(): void {
		if (this.caRecord()) {
			this.showInfoDrilldownFrom(this.caRecord().caSupplier, this.lang().SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.caRecord().siteCode);
		}
	}

	partNumberDrillDownOpen(): void {
		if (this.caRecord()) {
			this.showInfoDrilldownFrom(this.caRecord().caPn, this.lang().PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
		}
	}

	ownerDrillDownOpen(): void {
		if (this.caRecord()) {
			this.showInfoDrilldownFrom(this.caRecord().owner, this.lang().OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
		}
	}

	showInfoDrilldownFrom(fieldData: string, caption: string, type: InfoDrillDownType, fieldData2?: string): void {
		if (!isNullOrEmpty(fieldData) && type != null) {
			let params: InfoDrilldownRequestDTO = {
				"drilldownValue": fieldData,
				"drilldownValue2": fieldData2,
				"businessUnit": this.userData.businessUnit,
				"drilldownType": type
			};
			this.showInfoDrillDown(caption, params);
		}
	}

	drilldownSupervisor(): void {
		if (this.caRecord()) {
			this.showInfoDrillDown(this.lang().WORK_SUPERVISOR, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caRecord().workSupervisor,
				businessUnit: this.caRecord().businessUnit
			});
		}
	}

	drilldownBuyer(): void {
		if (this.caRecord()) {
			this.showInfoDrillDown(this.lang().PART_BUYER, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.BUYER,
				drilldownValue: this.caRecord().caBuyer,
				businessUnit: this.caRecord().businessUnit
			});
		}
	}

	drilldownPlanner(): void {
		if (this.caRecord()) {
			this.showInfoDrillDown(this.lang().PART_PLANNER, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.PLANNER,
				drilldownValue: this.caRecord().planner,
				businessUnit: this.caRecord().businessUnit
			});
		}
	}

	drilldownCaInspector(): void {
		if (this.caRecord()) {
			this.showInfoDrillDown(this.lang().AUTHOR, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caRecord().caInspector,
				businessUnit: this.caRecord().businessUnit
			});
		}
	}

	drilldownWhoModified(): void {
		if (this.caRecord()) {
			this.showInfoDrillDown(this.lang().REVISED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caRecord().whoModified,
				businessUnit: this.caRecord().businessUnit
			});
		}
	}

	drillDownOwner(): void {
		this.showInfoDrilldownFrom(this.caRecord().owner, this.lang().OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
	}

	getAllAttachmentBarSettings() {
		let attachmentSettingsArray = [];
		this.criticalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.quantityView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.standardView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.partView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.popupView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		return attachmentSettingsArray.filter(settings => settings);
	}

	changeSelectedRowAssociatedPartNumbersList(index?: any) {
		if (index >= 0) {
			let dataGrid = this.associatedPartListGrid().getGridInstance();
			dataGrid.selectRowsByIndexes([index]);
		}
	}

	openAssociatedPartNumbersModal() {
		this.addingAssociatedPN = false;
		this.associatedPartNumbersListContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSOCIATED_PART_NUMBERS_LIST_GRID_CONTAINER;
		this.associatedPartNumbersListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ASSOCIATED_PART_NUMBERS_LIST_GRID_GENERIC_NAME;
		this.associatedPartNumbersGridConfig = this.getAssociatedPartNumbersGridConfig();
		let params = {
			"casn": this.caRecord().casn,
			"businessUnit": this.caRecord().businessUnit
		};
		if (params.casn && params.businessUnit) {
			this.caIdentificationService.getCaAssociatedPartNumbersList(params).subscribe(data => {
				if (data.message) {
					let warningMessage = this.getVariMessage(data.message);
					this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.associatedPartNumbersList.set(data.caAssociatedPartsList ? data.caAssociatedPartsList : []);
					this.associatedPartNumbersListBeforeInsert.set(lodash.cloneDeep(this.associatedPartNumbersList()));
					showModal('#associatedPartNumbersModal');
				}
			});
		}
	}

	getAssociatedPartNumbersGridConfig(): TipGridConfig<CaAssociatedPartsDTO> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.associatedPartNumbersListContainer);
		gridConfig.columns = this.caIdentificationService.getAssociatedPartNumbersColumns(this.lang(), this);
		gridConfig.editing = {
			"mode": 'cell',
			"allowUpdating": this.domain.userHasEditAccess && this.domain.relatedCaTypeAllowsEdit
		};
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			superOnContentReady(e);
			this.associatedPartNumbersListResult.set(e.component.getVisibleRows().map(row => row.data));
			if (this.associatedPartNumbersListResult() && this.associatedPartNumbersListResult().length > 0) {
				let dataGrid = e.component;
				if (dataGrid) {
					let keys = dataGrid.getSelectedRowKeys();
					if (keys.length == 0) {
						dataGrid.selectRowsByIndexes([0]);
						if (!this.addingAssociatedPN) {
							this.associatedPNRowIndex = 0;
						}
					}
				}
				// this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
			}
		};
		gridConfig.onSelectionChanged = (e) => {
			if (!this.addingAssociatedPN) {
				this.selectedAssociatedPN = e.selectedRowsData[0];
				this.origSelectedAssocPn = lodash.cloneDeep(this.selectedAssociatedPN);
				this.associatedPNRowIndex = this.associatedPartNumbersListResult().indexOf(e.selectedRowsData[0]);
			} else {
				this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
			}
		};
		gridConfig.onCellClick = (e) => {
			if (this.addingAssociatedPN) {
				return;
			} else {
				this.associatedPNRowIndex = this.associatedPartNumbersListResult().indexOf(e.data);
				this.selectedAssociatedPN = this.associatedPartNumbersListResult()[this.associatedPNRowIndex];
				this.origSelectedAssocPn = lodash.cloneDeep(this.selectedAssociatedPN);
				this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
			}
			if (!(this.caRecord() && this.caRecord().caStatus == 'NEW' && this.domain.userHasEditAccess  && this.domain.relatedCaTypeAllowsEdit) && (e.data && e.data.businessUnit != this.userData.businessUnit)) {
				e.component.columnOption("caAssociatedParts.partNumber", "allowEditing", false);
			} else {
				e.component.columnOption("caAssociatedParts.partNumber", "allowEditing", true);
			}
		};
		gridConfig.onEditingStart = (e) => {
			let index = this.associatedPartNumbersListResult().indexOf(e.data);
			if (!this.caRecord || (this.caRecord().caStatus !== 'NEW' && !((this.caRecord().caStatus == 'WA' || this.caRecord().caStatus == 'WCL' || this.caRecord().caStatus == 'CLS')
				&& this.caType && this.caType.editAssocPartsWoReverse == 'T')) || !this.domain.userHasEditAccess || !this.domain.relatedCaTypeAllowsEdit) {
				e.cancel = true;
			} else if (this.addingAssociatedPN && this.associatedPNRowIndex != index) {
				e.cancel = true;
			}
		};
		gridConfig.stateStoring = this.associatedPartNumbersGridHelper.initGridStateStoring();
		gridConfig.toolbar = this.associatedPartNumbersGridHelper.getToolBarConfig(gridConfig.columns);
		return gridConfig;
	}

	// CA Associated Part Numbers
	goFirstAssociatedPN() {
		this.associatedPNRowIndex = 0;
		this.selectedAssociatedPN = this.associatedPartNumbersListResult()[0];
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	goLastAssociatedPN() {
		this.associatedPNRowIndex = this.associatedPartNumbersListResult().length - 1;
		this.selectedAssociatedPN = this.associatedPartNumbersListResult()[this.associatedPNRowIndex];
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	goBackAssociatedPN() {
		this.associatedPNRowIndex--;
		this.selectedAssociatedPN = this.associatedPartNumbersListResult()[this.associatedPNRowIndex];
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	goNextAssociatedPN() {
		this.associatedPNRowIndex++;
		this.selectedAssociatedPN = this.associatedPartNumbersListResult()[this.associatedPNRowIndex];
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	disablePrevAssociatedPN() {
		return (this.associatedPartNumbersListResult() && (this.associatedPartNumbersListResult().length < 2 || this.associatedPNRowIndex == 0)) || this.addingAssociatedPN;
	}

	disableNextAssociatedPN() {
		return (this.associatedPartNumbersListResult()
			&& (this.associatedPartNumbersListResult().length < 2
				|| this.associatedPNRowIndex == this.associatedPartNumbersListResult().length - 1))
			|| this.addingAssociatedPN;
	}

	disableDeleteAssociatedPN() {
		return (this.associatedPartNumbersListResult() && this.associatedPartNumbersListResult().length == 0) || this.addingAssociatedPN || !this.selectedAssociatedPN;
	}

	closeAssociatedPNModal() {
		if (this.addingAssociatedPN) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("UNSAVED_QUERIES"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
				.then(response => {
					if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
						this.openCaTypeChangeModal(true);
						hideModal('#associatedPartNumbersModal');
					}
				});
		} else {
			hideModal('#associatedPartNumbersModal');
		}
	}

	cancelAssociatedPN() {
		this.addingAssociatedPN = false;
		this.associatedPartNumbersList.set(lodash.clone(this.associatedPartNumbersListBeforeInsert()));
		this.associatedPNRowIndex = 0;
		if (this.associatedPartNumbersListResult().length > 0) {
			this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
		}
	}

	addNewAssociatedPN() {
		this.selectedAssociatedPN = {
			"partDescription": "",
			"partRevision": "",
			"caAssociatedParts": {
				"casn": this.caRecord().casn,
				"businessUnit": this.userData.businessUnit,
				"partNumber": ""
			}
		};
		this.addingAssociatedPN = true;
		this.associatedPartNumbersList.update(list => [...list, this.selectedAssociatedPN]);
		this.associatedPNRowIndex = this.associatedPartNumbersList().length - 1;
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	saveAssociatedPN() {
		setTimeout(() => {
			if (isNullOrEmpty(this.selectedAssociatedPN.caAssociatedParts.partNumber)) {
				return;
			}
			let params = {
				"caAssociatedPartsDTO": this.selectedAssociatedPN,
				"businessUnit": this.userData.businessUnit
			};
			this.caIdentificationService.saveCaAssociatedPartNumber(params).subscribe(data => {
				if (data.message) {
					let warningMessage = this.getVariMessage(data.message);
					this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.addingAssociatedPN = false;
					this.selectedAssociatedPN = data.caAssociatedPartsDTO;
					this.associatedPartNumbersListResult.update(list => {
						const newList = [...list];
						newList[this.associatedPNRowIndex] = data.caAssociatedPartsDTO;
						return newList;
					});
					this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
					let idx = this.associatedPartNumbersList().findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
					if (idx != -1) {
						this.associatedPartNumbersList.update(list => {
							const newList = [...list];
							newList[idx] = data.caAssociatedPartsDTO;
							return newList;
						});
					}
					this.associatedPartNumbersListBeforeInsert.set(lodash.clone(this.associatedPartNumbersList()));
				}
			});
		}, 0);
	}

	deleteAssociatedPN() {
		let params = {
			"caAssociatedPartsDTO": this.selectedAssociatedPN,
			"businessUnit": this.caRecord().businessUnit
		};
		this.caIdentificationService.deleteCaAssociatedPartNumber(params).subscribe(data => {
			if (data.message) {
				let warningMessage = this.getVariMessage(data.message);
				this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			} else {
				let idx = this.associatedPartNumbersList().findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
				if (idx != -1) {
					this.associatedPartNumbersList.update(list => {
						const newList = [...list];
						newList.splice(idx, 1);
						return newList;
					});
				}
				idx = this.associatedPartNumbersListResult().findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
				if (idx != -1) {
					this.associatedPartNumbersListResult.update(list => {
						const newList = [...list];
						newList.splice(idx, 1);
						return newList;
					});
				}

				this.associatedPNRowIndex = 0;
				if (this.associatedPartNumbersListResult().length > 0) {
					this.selectedAssociatedPN = this.associatedPartNumbersListResult()[0];
					this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
				}
				this.associatedPartNumbersListBeforeInsert.set(lodash.clone(this.associatedPartNumbersList()));
			}
		});
	}

	openZoomMemoFormIdent: TipQaUiEvent = (e, element) => {
		this.zoomElement = element;
		this.zoomMemoForm().openZoomMemoForm(element)
	}

	updateFactoryList() {
		this.caRecord.update(current => ({ ...current, factoryList: [] }));
		this.domain.factoryListCache = this.domain.factoryListCache ? this.domain.factoryListCache : {};
		if (this.caType) {
			let params = {
				"caType": this.caType.type,
				"caTypeRev": this.caType.typeRev,
				"loginId": this.userData.loginId,
				"businessUnit": this.userData.businessUnit};
			let key = JSON.stringify(params);
			if (this.domain.factoryListCache[key]) {
				this.caRecord.update(current => ({ ...current, factoryList: this.domain.factoryListCache[key] }));
			} else {
				this.caIdentificationService.getCaFactoryCodes(params)
					.subscribe(data => {
						let message = data.message;
						if (message) {
							if (message.indexOf("exception") >= 0) {
								this.warningMessage = message;
							} else {
								this.warningMessage = this.lang()[message];
							}
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						} else {
							this.caRecord.update(current => ({ ...current, factoryList: data.factoryCodes }));
							this.domain.factoryListCache[key] = data.factoryCodes;
						}
					});
			}
		}
	}

	updateLocationCode(): void {
		if (!this.domain.locationCodeList) {
			let params = {
				"appliesToCa": "T",
				"businessUnit": this.userData.businessUnit
			};
			this.caIdentificationService.getLocationCodes(params).subscribe(data => {
				if (data.message) {
					//
				} else {
					const sortedLocationCodes = [...data.locationCodesStringList].sort();
					this.caRecord.update(current => ({ ...current, locationCodeList: sortedLocationCodes }));
					this.domain.locationCodeList = sortedLocationCodes;
				}
			});
		} else {
			const sortedLocationCodes = [...this.domain.locationCodeList].sort();
			this.caRecord.update(current => ({ ...current, locationCodeList: sortedLocationCodes }));
		}
	}

	updateSiteCode(lookUpArrayIsReady: boolean = false): void {
		if (this.caRecord()) {
			if (this.userData.restrictSupplier) {
				let caSupplier = this.caRecord().caSupplier;
				const siteCodeArray = ["", ...Object.values(this.userData.supplierSiteCodeMap[caSupplier] || {})].sort();
				this.caRecord.update(current => ({ ...current, siteCodeList: siteCodeArray }));
				if (lookUpArrayIsReady) {
					//Auto select the supplier if there is only one to select and then lock the field
					if (this.caRecord().supplierList.length == 1 && this.caRecord().siteCodeList.length == 1) {
						this.caRecord.update(current => ({ ...current, siteCode: this.caRecord().siteCodeList[0] }));
						this.lookUpUIElementById().get("siteCode").isReadOnly = true;
					} else {
						//Auto select default site code if there is multiple available in list when no Site Code is present or creating new CA record
						if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T'
							&& this.caRecord().siteCodeList.indexOf(this.userData.restrictSupplierSite) > -1
							&& (!this.caRecord().siteCode || this.domain.getIsCaCreating())) {
							this.caRecord.update(current => ({ ...current, siteCode: this.userData.restrictSupplierSite }));
						}
					}
				}
				//Clear the sitecode on supplier number change
				if (this.caRecord().siteCodeList && this.caRecord().siteCode && this.caRecord().siteCodeList.indexOf(this.caRecord().siteCode) < 0) {
					this.caRecord.update(current => ({ ...current, siteCode: "" }));
				}
				if (isNullOrUndefined(this.caRecord().siteCode)) {
					this.caRecord.update(current => ({ ...current, siteCode: "" }));
				}
			} else {
				this.validateSupplierAndGetSiteCodes();
			}
		}
	}

	validateSupplierAndGetSiteCodes(): void {
		if (this.caRecord() && this.caRecord().caSupplier) {
			let params = {
				"businessUnit": this.userData.businessUnit,
				"supplier": this.caRecord().caSupplier
			};
			this.caIdentificationService.validateSupplier(params).subscribe(data => {
				if (data.siteCodeList) {
					this.caRecord.update(current => ({ ...current, siteCodeList: data.siteCodeList }));
				} else if (this.caRecord().siteCode) {
					this.caRecord.update(current => ({ ...current, siteCodeList: [this.caRecord().siteCode] }));
				} else {
					this.caRecord.update(current => ({ ...current, siteCodeList: [] }));
				}
				if (this.caRecord().siteCodeList && this.caRecord().siteCode && this.caRecord().siteCodeList.indexOf(this.caRecord().siteCode) < 0) {
					this.caRecord.update(current => ({ ...current, siteCode: "" }));
				}
			});
		}
	}

	updatefracasIdentifierList(): void {
		let self = this;
		const initialList = (this.caType && this.caType.validateFracasIdentifier != 'V') ? [""] : [];

		if (!super.objectIsEmpty(this.caData) && this.caData().gfracasIdentifierList) {
			const fracasIdentifiers = this.caData().gfracasIdentifierList.map(code => code.fracasIdentifier).sort();
			this.caRecord.update(current => ({ ...current, fracasIdentifierList: [...initialList, ...fracasIdentifiers] }));
		} else {
			this.caRecord.update(current => ({ ...current, fracasIdentifierList: initialList }));
			let params = {
				"rStatus": "A",
				"businessUnit": this.userData.businessUnit
			};
			this.caIdentificationService.getFracasIdentifierList(params).subscribe(data => {
				if (data.message) {
					this.warningMessage = data.message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					const fracasIdentifiers = data.fracasIdentifierStringList || [];
					self.caRecord.update(current => ({ ...current, fracasIdentifierList: [...initialList, ...fracasIdentifiers] }));
				}
			});
		}
	}

	updatePartCriticalityList(): void {
		let self = this;

		if (!super.objectIsEmpty(this.caData) && this.caData().gpartCriticalityList) {
			const partCriticalityCodes = ["", ...this.caData().gpartCriticalityList.map(code => code.partCriticalityCode)].sort();
			this.caRecord.update(current => ({ ...current, partCriticalityList: partCriticalityCodes }));
		} else {
			this.caRecord.update(current => ({ ...current, partCriticalityList: [""] }));
			let params = {
				"businessUnit": this.userData.businessUnit,
				"rStatus": "A"
			};
			this.caIdentificationService.listPartCriticalities(params).subscribe(data => {
				if (data.partCriticalityList) {
					this.caData().gpartCriticalityList = data.partCriticalityList;
					const partCriticalityCodes = ["", ...data.partCriticalityList.map(code => code.partCriticalityCode)].sort();
					self.caRecord.update(current => ({ ...current, partCriticalityList: partCriticalityCodes }));
				}
			});
		}
	}

	extendedCommentsOk() {
        return ((this.caType && this.caType.requireDateExtendedComment == "F" ) || this.dateExtendedComments != "");
    }

    extendedCommentsOkClick() {
		hideModal('#addCommentsCaIdent');
        this.dateExtendedComments = this.lang().DATE_EXTENDED_CHANGED + dateToFrmtDate( this.caRecord().caExtension ) + '\r\n' + this.dateExtendedComments;
    }

	columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            // TODO: Fix hlog usage - $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            this.caLinkedDocumentModified.set(true);
            this.dataModified();
        };
    }

	onLinkedDocumentNumberChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
		let errorMessage: string = null;
		const value = e.value;
		if (value == null || value === '') {
			return;
		}

		if (isNaN(e.value)) {
			errorMessage = this.lang().INVALID_NUMERIC_FORMAT;
		}
		else if (e.value < 0) {
			errorMessage = this.lang().DOCUMENT_NUMBER_CANNOT_BE_NEGATIVE;
		}
		if (errorMessage) {
			this.tipSharedService.messageDialogBoxService.show(errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			return;
		}
		let sequenceNumber: number = parseInt(e.value);
        let rowIndex: number = options.rowIndex;
        this.setLinkedDocumentSequenceNumber(sequenceNumber, rowIndex);
	}

	setLinkedDocumentSequenceNumber(sequence: number, rowIndex: number): void {
		let dataGrid = this.caLinkedDocumentGrid().getGridInstance();
        let key = dataGrid.getKeyByRowIndex(rowIndex);
        let index: number = this.caLinkedDocumentGridData().findIndex(row => row.caLinkedDocumentsPk === key.caLinkedDocumentsPk);

		if (index > -1) {
            this.caLinkedDocumentGrid().results[index].modLinkSn = sequence;
            this.caLinkedDocumentGrid().results[index].modLinkNum = sequence ? sequence.toString() : null;
			this.updateLinkedDocumentModificationDetails(this.caLinkedDocumentGrid().results[index]);
        }
	}

	updateLinkedDocumentModificationDetails(modifiedRow: ExtendedCaLinkedDocuments) {
		this.caLinkedDocumentModified.set(true);
		this.dataModified();
	}

	isAssociatedPartFindFormEnable() {
		return (this.caRecord().caStatus == 'NEW' || ((this.caRecord().caStatus == 'WA' || this.caRecord().caStatus == 'WCL' || this.caRecord().caStatus == 'CLS')
			&& this.caType && this.caType.editAssocPartsWoReverse == 'T')) && this.domain.userHasEditAccess && this.domain.relatedCaTypeAllowsEdit;
	}

	/** Save UI layout configuration into the database */
	saveConfiguration() {
		// this.saveCaType().then(success => {
		//     if (success) {
		this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
		this.caType = this.domain.getCaType();
		this.updateRecordsToElementsRelation();
		let caType = this.caType.type;
		let typeRev = this.caType.typeRev;
		let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
		let quantityView = uiLayoutUtils.getViewWithoutDataSources(this.quantityView(), true);
		let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
		let partView = uiLayoutUtils.getViewWithoutDataSources(this.partView(), true);
		let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
		let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView(), true);

		let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "standardView": standardView, "partView": partView, "adminDrawerView": adminDrawerView, "popupView": popupView };
		let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $ properties.

		let params = {
			"loginId": this.userData.loginId,
			"screenName": this.name,
			"typeCode": caType,
			"typeRev": typeRev,
			"businessUnit": this.caType.businessUnit,
			"layoutObject": uiLayoutString
		};
		$log.info("UI Layout save obj:", params);
		super.saveUILayout(params).then(result => {
			if (result.message) {
				this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			}
		});
		//     }
		// });
	}

	handleCreatedCaRecordFromNC(caRecord: Correct): void {
        let letterFieldName = this.stateParams.caDataInfo.letterFieldName;
        // let selectLinesNotSerialNumbers = this.stateParams.caDataInfo.selectLinesNotSerialNumbers;
        let selectedLetters = this.stateParams.caDataInfo.selectedLetters;
        let parentLines = this.stateParams.caDataInfo.parentLines;
        let caType = this.domain.getCaType();
        let caLineDList: CalineD[] = [];
        for (let j = 0; j < parentLines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (parentLines[j][letterFieldName] == selectedLetters[i][letterFieldName]) {
                    // parentLines[j].canumber = data.caResults.canumber;
                    let calineD = this.getCaLineItem(caRecord.casn, i, this.userData.businessUnit, parentLines[j].processCode, parentLines[j].defectLocation, caType);
                    if ( this.checkNcLine(parentLines[j])) {
                        this.populateCaLineDescriptionDetails(calineD, parentLines[j].nclineMtsn, parentLines[j].businessUnit,
                            this.stateParams.fromModule, parentLines[j].defaultAttachmentGrp);
                    } else if (this.checkDescriptionFromOtherModules(parentLines[j]) || parentLines[j].loadDefaultDiscrepancyDesc) {
                        this.populateCaLineDescriptionDetails(calineD, parentLines[j].discrepSourceMtsn, parentLines[j].discrepSourceBU,
                            parentLines[j].discrepSourceModule, parentLines[j].defaultAttachmentGrp);
                    }
                    caLineDList.push(calineD);
                }
            }
        }
        this.updateDataBasedOnCaType(caType, caLineDList).then(() => {
            let param_B = {
                "caLineDList":  caLineDList,
                "casn":         caRecord.casn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return this.caIdentificationService.saveCaDiscrepancy(param_B)
                .subscribe(data1 => {
                    $log.info('Received: ', data1);
                    let message = data1.message;
                    if (message) {
                        this.warningMessage = this.getVariMessage(message);
						this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
						this.updateDmWhereUsedList(caLineDList);
                        this.handleCreatedCaRecordFromOtherMods(caRecord, selectedLetters);
                    }
                });
        });
    }

	updateDataBasedOnCaType(caType: CaType, caLineDList: CalineD[]) {
        let defer = $.Deferred();
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(data => {
            if (data.currentDate) {
                if (caType.defaultContainDays) {
                    let params: any = {
                        "businessUnit": this.userData.businessUnit,
                        "indexDate":    data.currentDate,
                        "offset":       caType.defaultContainDays
                    };
                    this.tipSharedService.angularDataService.getNextDateInRange( params ).pipe(map(response => response.body))
                        .subscribe( data => {
                            this.updateContainementDate(data.nextDateInRange, caLineDList);
                            defer.resolve();
                        } );
                } else {
                    this.updateContainementDate(data.currentDate, caLineDList);
                    defer.resolve();
                }
            } else {
                defer.resolve();
            }
        });
        return defer.promise();
    }

	updateContainementDate(dateContainmentDue, caLineDList) {
        for (let i = 0; i < caLineDList.length; i++) {
            caLineDList[i].dateContainmentDue = dateContainmentDue;
        }
    }

	populateCaLineDescriptionDetails(calineD: CalineD, discrepSourceMtsn: number, discrepSourceBU: string, discrepSourceModule: string, attachmentGrp: number) {
		calineD.discrepSourceMtsn = discrepSourceMtsn;
		calineD.discrepSourceBU = discrepSourceBU;
		calineD.discrepSourceModule = discrepSourceModule;
		calineD.attachmentGrp = attachmentGrp;
	}

	checkNcLine(lineData) {
        return lodash.get(lineData, "nclineMtsn", 0) > 0;
    }

    checkDescriptionFromOtherModules(lineData) {
        return lodash.get(lineData, "discrepSourceMtsn", 0) > 0;
    }

	getCaLineItem(casn: number, currentNumber: number, businessUnit: string, processCode: string, defectLocation: string, caType: CaType) {
        let caLineItem =
        {
            "casn":                       casn,
            "caLetter":                   this.getLetterFromNumber(currentNumber),
            "discrepMtsn":                0,
            "revisedBy":                  null,
            "revisedDate":                null,
            "popupComplete":              'F',
            "attachmentGrp":              0,
            "caCategory":                 '',
            "businessUnit":               businessUnit,
            "revision":                   1,
            "isTextRevised":              'F',
            "processCode":                processCode ? processCode : '',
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
            "defectLocation":             defectLocation ? defectLocation : '',
            "riskCompleted":              'F',
            "riskCompletedBy":            '',
            "dateRiskCompleted":          null,
            "riskMtsn":                   0,
            "riskAttachmentGrp":          0,
            "isRiskTextRevised":          'F',
            "isRiskAttachmentRevised":    'F',
            "riskAssessmentLevel":        ''
        };
        return caLineItem;
    }

    getLetterFromNumber(currentNumber: number): string {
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

	navigateToLinkedDocument (rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        if (row.caLinkedDocumentsPk &&
           row.modLinkSn &&
           row.modLinkFrom) {
            if (row.modLinkFrom == 'CA') {
                let casn = row.modLinkSn;
				this.navigate(['/app/correctiveaction/caidentification'], { "casn": casn, "caReturnState": this.router.url, "caReturnStateCasn": this.caRecord().casn });
            } else if (row.modLinkFrom == 'NC') {
                let ncsn = row.modLinkSn;
                this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn, "stateToReturn": this.router.url });
            } else if (row.modLinkFrom == 'CH') {
                let chsn = row.modLinkSn;
                this.navigate(['/app/complainthandling/chidentification'], { "chsn": chsn, "stateToReturn": this.router.url });
            } else if (row.modLinkFrom == 'AM') {
                let amsn = row.modLinkSn;
                this.navigate(['/app/auditprocess/auditidentification'], { "amsn": amsn, "stateToReturn": this.router.url });
            } else if (row.modLinkFrom == 'CM') {
                let cmsn = row.modLinkSn;
                this.navigate(['/app/changemanagement/cmidentification'], { "cmsn": cmsn, "stateToReturn": this.router.url });
            } else if (row.modLinkFrom == 'RSK') {
                let rsksn = row.modLinkSn;
                this.navigate(['/app/riskmanagement/rskidentification'], { "rsksn": rsksn, "stateToReturn": this.router.url });
            }
        }
    }

	handleCreatedCaRecordFromOtherMods(caRecord: Correct, selectedLetters: any): void {
        switch (this.stateParams.fromModule) {
            case "NC":
                this.createLinkedCaFromNCCallback(caRecord, selectedLetters);
                break;
            case "CH":
                this.createLinkedCaFromCHCallback(caRecord, selectedLetters);
                break;
            case "FME":
                this.createLinkedCaFromFMECallback(caRecord, selectedLetters);
                break;
            case "RSK":
                this.createLinkedCaFromRSKCallback(caRecord, selectedLetters);
                break;
            case "CM":
                this.createLinkedCaFromCMCallback(caRecord);
                break;
            default:
                break;
        }
    }

	createLinkedCaFromNCCallback(caRecord, selectedLetters) {
        let parentLines = this.stateParams.caDataInfo.parentLines;
        for (let j = 0; j < parentLines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (parentLines[j].ncLetter == selectedLetters[i].ncLetter) {
                    parentLines[j].isTextRevised = "F";
                    parentLines[j].isInvestTextRevised = "F";
                    parentLines[j].canumber = caRecord.canumber;
                }
            }
        }
        let params_C = {
            "ncLineList":   parentLines,
            "ncsn":         caRecord.modLinkSn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return this.caIdentificationService.saveNcDiscrepancy( params_C )
            .subscribe( data2 => {
                if (data2?.message) {
                    let warningMessage = this.lang()[data2.message] ? this.lang()[data2.message] : data2.message;
					this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.nonconformancedomain) {
                        this.ncData = this.nonconformancedomain.getNcData();
                        this.ncData.nclines = data2.ncLineList;
                    }
                    this.getCaRecordInfoAfterDescrpCreation().then(() => {
                        if (this.getMenuAccessMatch('CAtsDiscrepancy336') != 'N') {
                            this.navigate(['/app/correctiveaction/cadiscrepancy'], {});
                        }
                    });
                }
            });
    }

	createLinkedCaFromCHCallback(caRecord, selectedLetters) {
        if (this.complainthandlingdomain) {
            this.chData = this.complainthandlingdomain.getChData();
            let chProductComplaint = this.chData.chProductComplaint;
            for (let j = 0; j < chProductComplaint.length; j++) {
                for (let i = 0; i < selectedLetters.length; i++) {
                    if (chProductComplaint[j].product.chLetter == selectedLetters[i].chLetter) {
                        chProductComplaint[j].product.casn = caRecord.casn;
                    }
                }
            }
            let params_C = {
                "chProductComplaint": chProductComplaint,
                "chsn":               caRecord.modLinkSn,
                "businessUnit":       this.userData.businessUnit,
                "loginId":            this.userData.loginId
            };
            return this.caIdentificationService.saveChProductComplaint( params_C )
                .subscribe( data2 => {
                    if (data2.message) {
                        let warningMessage = this.lang()[data2.message] ? this.lang()[data2.message] : data2.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.chData.chProductComplaint = data2.chProductComplaint;
                        this.getCaRecordInfoAfterDescrpCreation().then(() => {
                            if (this.getMenuAccessMatch('CAtsDiscrepancy336') != 'N') {
                                this.navigate(['/app/correctiveaction/cadiscrepancy'], {});
                            }
                        });
                    }
                });
        }
    }

	createLinkedCaFromFMECallback(caRecord, selectedLetters) {
        this.stateParams.caDataInfo.parentRecord.fmeTaskPlanRecordsForCaList.forEach(item => {
            let foundItem = this.stateParams.caDataInfo.parentRecord.fmeTaskPlanGridData.find(item1 => item1.fmeTaskPlanPk == item.fmeTaskPlanPk);
            if (foundItem) {
                foundItem.canumber = caRecord.canumber;
            }
        });

        // Clean the grid data before sending - remove AG Grid internal properties and format dates properly
        const cleanedFmeTaskPlans = this.stateParams.caDataInfo.parentRecord.fmeTaskPlanGridData.map(taskPlan => {
            // Create a clean copy without AG Grid internal properties
            const cleaned: any = {};
            const dateFields = ['dateActionDue', 'dateCompleted', 'dateExtended', 'nextEscDate', 'dateModified'];
            // Copy all properties except AG Grid internals
            for (const key in taskPlan) {
                if (taskPlan.hasOwnProperty(key) && !key.startsWith('__') && !key.startsWith('ag-')) {
                    const value = taskPlan[key];
                    // Convert Date objects to formatted strings using the same format as saveTaskPlans
                    if (dateFields.includes(key) && value instanceof Date) {
                        cleaned[key] = dateToFrmtDateDetailed (value);
                    } else {
                        cleaned[key] = value;
                    }
                }
            }

            return cleaned;
        });

        let request = {
            "fmesn":              this.stateParams.caDataInfo.parentRecord.fmesn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.stateParams.caDataInfo.parentRecord.businessUnit,
            "fmeTaskPlans":       cleanedFmeTaskPlans,
        };
        return this.caIdentificationService.saveFmeTaskPlans(request).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.getCaRecordInfoAfterDescrpCreation().then(() => {
                    if (this.getMenuAccessMatch('CAtsDiscrepancy336') != 'N') {
                        this.navigate(['/app/correctiveaction/cadiscrepancy'], {});
                    }
                });
            }
        });
    }

    createLinkedCaFromRSKCallback(caRecord, selectedLetters) {
        this.stateParams.caDataInfo.parentRecord.rskTaskPlanForCaList.forEach(item => {
            let foundItem = this.stateParams.caDataInfo.parentRecord.rskTaskPlanGridData.find(item1 => item1.rskTaskPlanPk == item.rskTaskPlanPk);
            if (foundItem) {
                foundItem.caNumber = caRecord.canumber;
            }
        });
        let request = {
            "rsksn":              this.stateParams.caDataInfo.parentRecord.rsksn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.stateParams.caDataInfo.parentRecord.businessUnit,
            "rskTaskPlans":       this.stateParams.caDataInfo.parentRecord.rskTaskPlanGridData};
        return firstValueFrom(this.caIdentificationService.saveRskTaskPlans(request)).then(data => {
            if (data?.message) {
				this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.getCaRecordInfoAfterDescrpCreation().then(() => {
                    if (this.getMenuAccessMatch('CAtsDiscrepancy336') != 'N') {
                        this.navigate(['/app/correctiveaction/cadiscrepancy'], {});
                    }
                });
            }
        });
    }

    createLinkedCaFromCMCallback(caRecord) {
        let cmRecord = this.stateParams.caDataInfo.parentRecord;
        cmRecord.caNum = caRecord.canumber;
        let request = {
            "cmRecord":     cmRecord,
            "isCreating":   false,
            "isUpdating":   true,
            "isDeleting":   false,
            "businessUnit": this.stateParams.caDataInfo.parentRecord.businessUnit
        };
        this.formatDatesToString(request.cmRecord, this.getAllDateFieldsOfCmRecord());

        this.caIdentificationService.saveOrUpdateCmRecord(request).subscribe(data => {
            $log.info('Received: ', data);
            let message = data?.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.changeManagementDomain) {
                    let cmRecord = this.changeManagementDomain.getCmRecord();
                    cmRecord.caNum = data?.cmData?.cmRecord?.caNum;
                }
                this.getCaRecordInfoAfterDescrpCreation().then(() => {
                    if (this.getMenuAccessMatch('CAtsDiscrepancy336') != 'N') {
						this.navigate(['/app/correctiveaction/cadiscrepancy'], {});
                    }
                });
            }
        });
    }

	getCaRecordInfoAfterDescrpCreation(): Promise<any> {
        let params = {
            "casn":         this.caRecord().casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "isCaViewOnly": true};
        return firstValueFrom(this.caIdentificationService.getCaData(params))
            .then(data => {
                if (data?.message) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data) {
                        // this.domain.setDomainData( data );
                        super.updateDomainData(data);
                        this.caData = data;
                        this.caRecord.set(this.caData().caResults);
						this.loadedPartNumber = this.caRecord().caPn;
                        this.domain.setCaRecord(this.caRecord());
                    }
                }
            });
    }

	canCreateCaLinkedDocument(): boolean {
        if (this.isFromCaUIConfig() || !this.caRecord) {
            return false;
        } else {
            return !this.caLinkedDocumentModified() &&
                    this.caRecord &&
                    this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowEditCaAssocDocs === "T" &&
                    (this.caRecord()?.caStatus == 'NEW' || this.caRecord()?.caStatus == 'NA' || (this.canEditWithoutReverse() && this.caType?.editAssocDocsWoReverse === "T")) &&
                    !this.isStatusViewOnly;
        }
    }

    canDeleteCaLinkedDocument(): boolean {
        if (!this.isFromCaUIConfig() &&
            !this.caLinkedDocumentModified() &&
            this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowEditCaAssocDocs === "T" &&
            this.caRecord &&
            (this.caRecord()?.caStatus == 'NEW' || this.caRecord()?.caStatus == 'NA' || (this.canEditWithoutReverse() && this.caType?.editAssocDocsWoReverse === "T")) &&
            !this.isStatusViewOnly) {
            let row = this.getCurrentCaLinkedDocument();
            if (row && !(this.conditionalModules.includes(row.modLinkFrom) && row.ismaster == 'T')) {
                return row.modLinkFrom != this.caRecord().modLinkFrom || row.modLinkSn != this.caRecord().modLinkSn;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

	deleteCaLinkedDocument () {
        if (this.canDeleteCaLinkedDocument()) {
            this.dataModified();
			let dataGrid = this.caLinkedDocumentGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredCaLinkedDocumentData();
                let row = rows[rowIndex];
                row.rStatus = "I";
                this.caLinkedDocumentGridDataDeleteData.update(data => [...data, row]);
                const gridData = this.caLinkedDocumentGridData();
                for (let i = 0; i < gridData.length; i++) {
                    if (gridData[i].casn == row.casn &&
                                   gridData[i].modLinkFrom == row.modLinkFrom &&
                                   gridData[i].modLinkSn == row.modLinkSn &&
                                   gridData[i].businessUnit == row.businessUnit) {
                        this.caLinkedDocumentGridData.update(data => data.filter((_, index) => index !== i));
						this.caLinkedDocumentLocallySavedGridData.set(lodash.clone(this.caLinkedDocumentGridData()));
                        return;
                    }
                }
            }
        }
    }

	getCurrentCaLinkedDocument() {
        let dataGrid = this.caLinkedDocumentGrid().getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredCaLinkedDocumentData();
                return rows[rowIndex];
            } else {
                return null;
            }
        } else {
            return null;
        }
    }

	getFilteredCaLinkedDocumentData () {
        let dataGrid = this.caLinkedDocumentGrid().getGridInstance();
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.caLinkedDocumentGridData());
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    canSaveCaLinkedDocument (): boolean {
        if (this.isFromCaUIConfig() || !this.caRecord) {
            return false;
        } else {
            return (this.caRecord() && (this.caRecord().caStatus == 'NEW' || this.caRecord().caStatus == 'NA' || (this.canEditWithoutReverse() && this.caType?.editAssocDocsWoReverse === "T")) &&
                this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowEditCaAssocDocs === "T" &&
                this.caLinkedDocumentModified() &&
                !this.isStatusViewOnly &&
				this.caLinkedDocumentGridData().every((data) => data.modLinkSn && data.modLinkFrom));
        }
    }

    canCancelCaLinkedDocument (): boolean {
        if (this.isFromCaUIConfig() || !this.caRecord) {
            return false;
        } else {
            return this.caLinkedDocumentModified();
        }
    }

    createCaLinkedDocument () {
        if (this.canCreateCaLinkedDocument()) {
            let dataGrid = this.caLinkedDocumentGrid().getGridInstance();
            let caLinkedDocument= {
				"caLinkedDocumentsPk": 	this.getTempLinkedDocPk(),
                "casn":         		this.caRecord().casn,
                "modLinkFrom":  		null,
                "modLinkSn":    		0,
                "modLinkNum":   		null,
                "ismaster":     		'F',
                "businessUnit": 		this.userData.businessUnit
            };
            this.caLinkedDocumentGridData.update(data => [...data, caLinkedDocument]);
            this.caLinkedDocumentModified.set(true);
            this.dataModified();
            dataGrid.refresh();
            setTimeout(() => {
                dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredCaLinkedDocumentData().length - 1), false);
            }, 0);
        }
    }

	saveCaLinkedDocument() {
        if (this.canSaveCaLinkedDocument()) {
            if (this.validateMaster()) {
				const allRowsValid = this.caLinkedDocumentGridData().every((data) => data.modLinkSn != null);
				if (!allRowsValid) {
					this.tipSharedService.messageDialogBoxService.show(this.lang().ENTER_VALID_DOCUMENT_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK);
					return;
				}

				const dataGrid = this.caLinkedDocumentGrid().getGridInstance();
				if (dataGrid) {
					dataGrid.refresh();
					dataGrid.repaint();
				}

				this.caLinkedDocumentGridData().forEach(linkedDoc => {
					const storedData = this.caLinkedDocumentLocallySavedGridData().find((savedDoc) => savedDoc.caLinkedDocumentsPk == linkedDoc.caLinkedDocumentsPk);
					if ((!storedData || storedData.modLinkSn !== linkedDoc.modLinkSn || storedData.modLinkNum !== linkedDoc.modLinkNum
						|| storedData.modLinkFrom !== linkedDoc.modLinkFrom) && linkedDoc.modLinkFrom === 'NC') {
						this.getNcLettersAndPromptUser(linkedDoc);
					}
				});

				this.updateLinkedDocumentGridDataInMemory();
            } else {
				this.tipSharedService.messageDialogBoxService.show(this.lang().MORE_THAN_ONE_UNIQUE_MASTER_WARN, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

	updateLinkedDocumentGridDataInMemory() {
		this.caLinkedDocumentModified.set(false);
		this.caLinkedDocumentLocallySavedGridData.set(lodash.cloneDeep(this.caLinkedDocumentGridData()));
	}

	getNcLettersAndPromptUser(linkedDoc: ExtendedCaLinkedDocuments) {
        let params = {
            "ncnumber":     linkedDoc.modLinkNum,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.caIdentificationService.getNcRecord(params).subscribe(data =>{
            let ncLines = this.getUnAssociatedNcLines(data.ncline || []);
			this.linkedDocPkForLinkNcLetter = linkedDoc.caLinkedDocumentsPk;

            if (ncLines && ncLines.length > 1) {
                this.associatedNcLetterListGridData.set(ncLines);
                this.openAssociatedNcLetterSelectModal(false);
            } else {
                this.saveLinkedNcLetterInformation(ncLines);
            }
        });
    }

	clickNcLetterResultOkFunction () {
        let dataGrid = this.associatedNcLetterListGrid().getGridInstance();
		let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows.length > 0 ) {
			hideModal('#associatedNcLetterSelect');
            this.saveLinkedNcLetterInformation(selectedRows);
        } else {
            this.openAssociatedNcLetterSelectModal(false);
        }
    }

    saveLinkedNcLetterInformation(ncLines) {
        let ncLetters = [];
        ncLines.forEach((ncLine) => {
            ncLetters.push(ncLine.ncLetter);
        });

        this.caLinkedDocumentGridData().forEach((caLinkedDocument)=> {
            if (caLinkedDocument.caLinkedDocumentsPk === this.linkedDocPkForLinkNcLetter) {
                caLinkedDocument.ncLetters = ncLetters;
            }
        });

		this.updateLinkedDocumentGridDataInMemory();
    }

	getUnAssociatedNcLines(ncLines) {
		let filteredNcLines = [];
		ncLines.forEach((ncLine) => {
			if (ncLine.canumber == "") {
				filteredNcLines.push(ncLine);
			}
		});
		return filteredNcLines;
	}

	validateMaster(): boolean {
        let masterCount = 0;
        const gridData = this.caLinkedDocumentGridData();
        for (let i = 0; i < gridData.length; i++) {
            if (gridData[i].ismaster == 'T') {
                masterCount++;
            }
        }
        if (masterCount > 1) {
            return false;
        } else {
            return true;
        }
    }

	parseSerialNumber(number) {
		for (let i = 0; i < number.length; i++) {
			switch (number.substring(i, i + 1)) {
				case '0':
				case '1':
				case '2':
				case '3':
				case '4':
				case '5':
				case '6':
				case '7':
				case '8':
				case '9':
					return parseInt(number.substring(i, number.length));
				default:
					break;
			}
		}
		return null;
	}

	openAssociatedNcLetterSelectModal( confirm) {
        if ( confirm ) {
            if (!this.associatedNcLetterListGridConfig) {
                this.associatedNcLetterListGridConfig = this.geNcLetterListGrid();
            }
			showModal('#associatedNcLetterSelect' );
        } else {
            let warningMessage = this.lang().MORE_THAN_ONE_NC_LETTER_EXIST_CHOOSE;
			this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    this.openAssociatedNcLetterSelectModal(true);
                });
        }
    }

	geNcLetterListGrid() {
		let gridConfig = GridComponent.getGridDefaultConfig(this.associatedNcLetterListConfigGenericName);
		gridConfig.columns = this.getNcLetterListGridColumns(this.lang());
		gridConfig.selection = {
			"mode": 'multiple'
		};
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			$log.info('onContentReady');
			superOnContentReady(e);
		};

		gridConfig.stateStoring = this.associatedNcLetterListGridHelper.initGridStateStoring();
		gridConfig.toolbar = this.associatedNcLetterListGridHelper.getToolBarConfig(gridConfig.columns);

		return gridConfig;
	}

    getNcLetterListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
			{
				"alignment": 'center',
				"dataField": 'ncLetter',
				"caption": 	lang["LETTER"]},
			{
				"alignment": 'center',
				"dataField": 'defectCode',
				"caption": lang["DEFECT_CODE"]}
		];
		return columns;
	}

	cancelCaLinkedDocumentChanges (): void {
        if (this.canCancelCaLinkedDocument()) {
            if (this.caLinkedDocumentModified()) {
                const gridData = this.caLinkedDocumentGridData();
                const savedData = this.caLinkedDocumentLocallySavedGridData();
                const updatedGridData = [];

                for (let i = 0; i < gridData.length; i++) {
					const rowPk = gridData[i].caLinkedDocumentsPk;
                    let foundMatch = false;
                    for (let a = 0; a < savedData.length; a++) {
						if (savedData[a].caLinkedDocumentsPk === rowPk) {
							updatedGridData.push(lodash.clone(savedData[a]));
                            foundMatch = true;
                            break;
						}
					}

					const rowExists = savedData.some((localData) => localData.caLinkedDocumentsPk === rowPk);
					if (!rowExists && !foundMatch) {
						// Row doesn't exist in saved data, skip it (effectively removing it)
					} else if (!foundMatch) {
                        updatedGridData.push(gridData[i]);
                    }
                }

                // Update the signal with the restored data
                this.caLinkedDocumentGridData.set(updatedGridData);
            }

            this.caLinkedDocumentModified.set(false);
        }
    }

    getAllDateFieldsOfCmRecord() {
        return [ 'cmDateCreat', 'dateModified', 'dueDate', 'cmExtension',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

	/** formate Date field to save the record */
	formatDatesToString(record, dateFields) {
		if (record) {
			dateFields.forEach(dateField => {
				record[dateField] = record[dateField] ? dateToFrmtDateDetailedWithoutAmPm(record[dateField]) : null;
			});
		}
	}

	getDefaultContacts(): void {
		if (this.caRecord() && this.caRecord().caSupplier) {
			let params = {
				"supplier": this.caRecord().caSupplier,
				"siteCode": isNullOrEmpty(this.caRecord().siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord().siteCode,
				"businessUnit": this.caRecord().businessUnit
			};

			this.caIdentificationService.getSupplierDefaultContacts(params).subscribe(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					if (!listNullOrEmpty(data.contactList)) {
						this.defaultContacts[0] = data.contactList[0];
						if (data.contactList[1]) {
							this.defaultContacts[1] = data.contactList[1];
						}
					}
				}
			});
		}
	}

	changeState() {
        this.continueWithoutSaving.set(true);
        if (this.goingToStateWithoutSaving) {
			TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.navigate([this.goingToStateWithoutSaving]);
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord()) {
                    this.caRecord.set(this.caData().caResults = lodash.clone( this.caRecordOrig )); this.caData().caResults = this.caRecord();
					this.loadedPartNumber = this.caRecord().caPn;
                }
            });
        }
    }

	doFocus() {
        if (this.focusId()) { //set focus for validation.
            super.doFocus(this.focusId());
            this.focusId.set("");
        }
    }

	updateCaDataFromMaster () {
        if (!this.newMaster.modLinkNum) {
            return;
        }
        switch (this.newMaster.modLinkFrom) {
            case "NC":
                this.getNcDataForCa(this.newMaster.modLinkNum);
                break;
            case "CA":
                this.getCaDataForCa(this.newMaster.modLinkNum);
                break;
            case "CH":
                this.getChDataForCa(this.newMaster.modLinkNum);
                break;
            case "AM":
                this.getAmDataForCa(this.newMaster.modLinkNum);
                break;
        }
    }

    getNcDataForCa(ncNumber) {
        let params = {
            "ncNumber":     ncNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.findNonconformanceListFindForm(params).subscribe(data =>{
            if (data?.nonconformanceList && data?.nonconformanceList?.length == 1 && data?.nonconformanceList[0]) {
                this.caRecord.update(current => ({
                	...current,
                	caPn: data.nonconformanceList[0].ncPn,
                	caPnRev: data.nonconformanceList[0].ncPnRev,
                	caSupplier: data.nonconformanceList[0].ncSupplier,
                	siteCode: data.nonconformanceList[0].siteCode,
                	workOrder: data.nonconformanceList[0].workOrder,
                	caCommodity: data.nonconformanceList[0].ncCommodity,
                	caContract: data.nonconformanceList[0].ncContract,
                	caModelNumber: data.nonconformanceList[0].ncModelNumber,
                	caProject: data.nonconformanceList[0].ncProject,
                	caPo: data.nonconformanceList[0].ncPo,
                	caQtyNc: data.nonconformanceList[0].ncQtyNc,
                	caLotQty: data.nonconformanceList[0].ncLotQty,
                	caQtyInsp: data.nonconformanceList[0].ncQtyInsp,
                	caLn: data.nonconformanceList[0].ncLn,
                	releaseNum: data.nonconformanceList[0].releaseNum,
                	mslLevel: data.nonconformanceList[0].mslLevel,
                	caPartCriticality: data.nonconformanceList[0].ncPartCriticality,
                	caPriority: data.nonconformanceList[0].ncPriority,
                	modLinkSn: data.nonconformanceList[0].ncsn,
                	caLocation: data.nonconformanceList[0].ncLocation,
                	caFactoryCode: data.nonconformanceList[0].ncFactoryCode,
                	fracasIdentifier: data.nonconformanceList[0].fracasIdentifier,
                	caProgramCode: data.nonconformanceList[0].ncProgramcode,
                	caSummary: data.nonconformanceList[0].ncSummary,
                	caBuyer: data.nonconformanceList[0].ncBuyer,
                	caSupPn: data.nonconformanceList[0].ncSupPn,
                	mfgPartNumber: data.nonconformanceList[0].mfgPartNumber,
                	caDrawNum: data.nonconformanceList[0].ncDrawNum,
                	caDrawRev: data.nonconformanceList[0].ncDrawRev,
                	workCenter: data.nonconformanceList[0].workCenter,
                	planner: data.nonconformanceList[0].planner,
                	lotNumber: data.nonconformanceList[0].lotNumber,
                	productGroup: data.nonconformanceList[0].productGroup,
                	productSubgroup: data.nonconformanceList[0].productSubgroup,
                	customerNumber: data.nonconformanceList[0].customerNumber,
                	salesOrderNumber: data.nonconformanceList[0].salesOrderNumber,
                	salesOrderLineNumber: data.nonconformanceList[0].salesOrderLineNumber,
                	workSupervisor: data.nonconformanceList[0].workSupervisor
                }));
				this.loadedPartNumber = this.caRecord().caPn;
				getCustomerName(this.caRecord().customerNumber, this.userData.businessUnit, this.angularDataService).then(customerName => {
                    this.caRecord.update(current => ({ ...current, customerName: customerName }));
					this.lookupPartNumber();
					this.onSupplierChange();
                })
                .catch(error => {
					this.lookupPartNumber();
					this.onSupplierChange();
                });
            }
        });
    }

    getCaDataForCa (caNumber) {
        let params = {
            "caNumber":     caNumber,
            "businessUnit": this.userData.businessUnit
        };

        this.tipSharedService.angularDataService.findCorrectiveAction(params).subscribe(data =>{
            if (data?.correctiveActionList && data?.correctiveActionList?.length == 1 && data?.correctiveActionList[0]) {
                this.caRecord.update(current => ({
                	...current,
                	caPn: data.correctiveActionList[0].caPn,
                	caPnRev: data.correctiveActionList[0].caPnRev,
                	caSupplier: data.correctiveActionList[0].caSupplier,
                	siteCode: data.correctiveActionList[0].siteCode,
                	workOrder: data.correctiveActionList[0].workOrder,
                	caCommodity: data.correctiveActionList[0].caCommodity,
                	caContract: data.correctiveActionList[0].caContract,
                	caModelNumber: data.correctiveActionList[0].caModelNumber,
                	caProject: data.correctiveActionList[0].caProject,
                	caPo: data.correctiveActionList[0].caPo,
                	caQtyNc: data.correctiveActionList[0].caQtyNc,
                	caLotQty: data.correctiveActionList[0].caLotQty,
                	caQtyInsp: data.correctiveActionList[0].caQtyInsp,
                	caLn: data.correctiveActionList[0].caLn,
                	releaseNum: data.correctiveActionList[0].releaseNum,
                	mslLevel: data.correctiveActionList[0].mslLevel,
                	caPartCriticality: data.correctiveActionList[0].caPartCriticality,
                	caPriority: data.correctiveActionList[0].caPriority,
                	caLocation: data.correctiveActionList[0].caLocation,
                	caFactoryCode: data.correctiveActionList[0].caFactoryCode,
                	fracasIdentifier: data.correctiveActionList[0].fracasIdentifier,
                	caProgramCode: data.correctiveActionList[0].caProgramCode,
                	caSummary: data.correctiveActionList[0].caSummary,
                	caBuyer: data.correctiveActionList[0].caBuyer,
                	caSupPn: data.correctiveActionList[0].caSupPn,
                	mfgPartNumber: data.correctiveActionList[0].mfgPartNumber,
                	caDrawNum: data.correctiveActionList[0].caDrawNum,
                	caDrawRev: data.correctiveActionList[0].caDrawRev,
                	workCenter: data.correctiveActionList[0].workCenter,
                	planner: data.correctiveActionList[0].planner,
                	lotNumber: data.correctiveActionList[0].lotNumber,
                	productGroup: data.correctiveActionList[0].productGroup,
                	productSubgroup: data.correctiveActionList[0].productSubgroup,
                	customerNumber: data.correctiveActionList[0].customerNumber,
                	salesOrderNumber: data.correctiveActionList[0].salesOrderNumber,
                	salesOrderLineNumber: data.correctiveActionList[0].salesOrderLineNumber,
                	workSupervisor: data.correctiveActionList[0].workSupervisor
                }));
				this.loadedPartNumber = this.caRecord().caPn;
                getCustomerName(this.caRecord().customerNumber, this.userData.businessUnit, this.angularDataService).then(customerName => {
                    this.caRecord.update(current => ({ ...current, customerName: customerName }));
					this.lookupPartNumber();
					this.onSupplierChange();
                })
                .catch(error => {
					this.lookupPartNumber();
					this.onSupplierChange();
                });
            }
        });
    }

    getChDataForCa(chnumber) {
        let params = {
            "chnumber":     chnumber,
            "businessUnit": this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.findFormGetComplaintList(params).subscribe(data =>{
            if (data?.complaintList && data?.complaintList.length == 1 && data?.complaintList[0]) {
                this.caRecord.update(current => ({ ...current, customerNumber: data.complaintList[0].customerNumber }));
				getCustomerName(this.caRecord().customerNumber, this.userData.businessUnit, this.angularDataService).then(customerName => {
                    this.caRecord.update(current => ({ ...current, customerName: customerName }));
                })
                .catch(error => {
					this.caRecord.update(current => ({ ...current, customername: "" }));
                });
            }
        });
    }

    getAmDataForCa(sequenceNumber) {
        let params = {
            "amsn":         sequenceNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.getAuditListFindForm(params).subscribe(data => {
            if (data?.auditList && data?.auditList.length == 1 && data?.auditList[0]) {
                this.caRecord.update(current => ({
                	...current,
                	caSupplier: data.auditList[0].supplier,
                	siteCode: data.auditList[0].siteCode,
                	caLocation: data.auditList[0].location,
                	caFactoryCode: data.auditList[0].factoryCode,
                	fracasIdentifier: data.auditList[0].fracasIdentifier,
                	caProject: data.auditList[0].project,
                	caProgramcode: data.auditList[0].programCode
                }));
                this.onSupplierChange();
            }
        });
    }

	getPwadmin () {
        if ( this.domain.getCaPwadmin() && !this.objectIsEmpty(this.domain.getCaPwadmin()) ) {
            return new Promise((resolve, reject) => {
                resolve([]);
            });
        } else {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return new Promise((resolve, reject) => {
                this.correctiveActionService.getCaPwAdmin(params)
                    .subscribe(data => {
                        $log.info('get pwadmin: ', data);
                        if (data?.message) {
                            this.navigate(['error'], { "data": data.message });
                        } else {
                            this.domain.setCaPwadmin(data?.caPwadmin);
                            resolve([]);
                        }
                    });
            });
        }
    }

    locationFactoryWorkCenterChanged(): void {
        if (this.caType.useLocationFactoryRel == "T" && !isNullOrEmptyString(this.caRecord().caFactoryCode) && !isNullOrEmptyString(this.caRecord().caLocation)) {
            let params: LocationCodeListRequestDTO = {
                locateCode:     this.caRecord().caLocation,
                businessUnit:   this.userData.businessUnit
            }
            this.caIdentificationService.getLocationFactoryRelList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let relations: LocationFactoryRelDTO[] = data.locationFactoryRelList ? data.locationFactoryRelList : [];
                    let exist: boolean = relations.some(rel => rel.factoryCode == this.caRecord().caFactoryCode);
                    if (!exist) {
                        this.caRecord.update(current => ({ ...current, caFactoryCode: "" }));
                        this.showMessageBox("FACTORY_INVALID_AGAINST_LOCATION", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
        if (this.caType.useLocationWorkCenterRel == "T" && !isNullOrEmptyString(this.caRecord().workCenter) && !isNullOrEmptyString(this.caRecord().caLocation)) {
            let params: LocationCodeListRequestDTO = {
                locateCode:     this.caRecord().caLocation,
                businessUnit:   this.userData.businessUnit
            }
            this.caIdentificationService.getLocationWorkCenterRelList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let relations: LocationWorkCenterRelDTO[] = data.locationWorkCenterRelList ? data.locationWorkCenterRelList : [];
                    let exist: boolean = relations.some(rel => rel.workCenter == this.caRecord().workCenter);
                    if (!exist) {
                        this.caRecord.update(current => ({
                        	...current,
                        	workCenter: "",
                        	workCenterDesc: ""
                        }));
                        this.showMessageBox("WORK_CENTER_INVAILD_AGAINST_LOCATION", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
    }

    updateDmWhereUsedList(caLineDList: CalineD[]): void {
		let dmWhereUsedDTOList: DmWhereUsedDTO[] = caLineDList.map(caLineD => {
			return {
				attachmentGrp:  caLineD.attachmentGrp ?? 0,
				prevAttachGrp:  0,
				moduleType:     "CA",
				businessUnit:   this.userData.businessUnit,
				partAssetNum:   this.domain.getCaRecord().caPn,
				critTaskSerial: null,
				paramTypeCode:  null,
				attachBarName: "Discrepancy Description",
				seqSuppNum :    this.domain.getCaRecord().casn.toString()}
		}).filter(att => att.attachmentGrp);
		if (lodash.size(dmWhereUsedDTOList)) {
			let req: DmWhereUsedRequestDTO = {
			dmWhereUsedDTOList: dmWhereUsedDTOList
			}
			this.caIdentificationService.updateDmWhereUsedList(req).subscribe(data => {
				if (data.message) {
					this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				}
			});
		}
    }

	cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
		$log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a CA
                    if ((!this.isFromCaUIConfig() && (this.domain.getIsCaCreating() || this.domain.getIsCaUpdating()) && !this.continueWithoutSaving()) ||
                        (this.isFromCaUIConfig() && this.caTypeDomain.recordEdited && !this.continueWithoutSaving())) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
						this.tipSharedService.messageDialogBoxService.show(this.lang().WARN_ON_NAVIGATION || 'WARN_ON_NAVIGATION', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
							if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
								this.changeState();
							}
						});
						return false;
						break;
                    } else if (this.isFromCaUIConfig() && this.caTypeDomain.recordEdited && this.continueWithoutSaving()) {
                        this.caTypeDomain.currentSelectedRecord = lodash.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeDomain.currentSelectedRecordOriginalData);
                        this.caTypeDomain.clearFlags();
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                // this.saveData();
                if ((!transitionInfo.goingToState.includes("/app/correctiveaction") || transitionInfo.goingToState.includes("/app/correctiveaction/calist")) && this.caRecord && this.caRecord().casn > 0) {
                    this.domain.previousLock = this.domain.lockedByOther();
					super.unlockCa(this.caRecord().casn);
                }

                if ( !transitionInfo.goingToState.includes( "/app/correctiveaction" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }

                //this.domain.lockedByOther = false;
                if (this.caRecord()) {
                    this.notificationService.unsubscribe("CA" + this.caRecord().casn + this.userData.businessUnit, this);
                }
                break;
            case "tip:download":
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                if (this.caRecord() && this.caRecord().casn > 0) {
                    this.saveData(true);
                    super.unlockCa(this.caRecord().casn);
                    if (this.caRecord()) {
                        this.notificationService.unsubscribe("CA" + this.caRecord().casn + this.userData.businessUnit, this);
                    }
                }
                break;
        }
        return true;
    }

	updateIdentificationUiView() {
        setTimeout(() => {
			this.assignViewDataSources();
			let combinedArrayOfAllSection = [this.criticalView(), this.quantityView(), this.standardView(), this.partView(), this.adminDrawerView(), this.popupView()];
            uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
			this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
		}, 500);
    }

	partNumberEdited(): void {
		this.lookupPartNumber(false);
	}

	getTempLinkedDocPk(): number {
		return this.linkedDocTempPk--;
	}

	setSupplierAndSiteCodeReadOnly(isFirstCall: boolean = false, isInvalidPoForSupplierRestricted: boolean = false) {
		this.isSupplierAndSiteCodeReadOnly(isFirstCall, isInvalidPoForSupplierRestricted).then(isFieldReadOnly => {
			if (this.lookUpUIElementById()?.has("caSupplier")) {
				this.lookUpUIElementById().get("caSupplier").isReadOnly = (isFieldReadOnly || this.caType.lockSupplierFld == 'T');
			}
			if (this.lookUpUIElementById()?.has("siteCode")) {
				this.lookUpUIElementById().get("siteCode").isReadOnly = (isFieldReadOnly || this.caType.lockSiteCode == 'T') ;
			}
		});

    }

	validatePoValues(): boolean {
        return (this.caRecord() ?.caPo && this.caRecord().caLn != null && this.caRecord().releaseNum != null);
    }

	isPoValuesUpdated(): boolean {
        return (this.caRecord() ?.caPo != this.originalPONumber || this.caRecord().caLn != this.originalPOLineNumber || this.caRecord().releaseNum != this.originalReleaseNumber);
    }

	lookUpPODetailsBeforeUpdate() {
        this.originalPONumber = this.caRecord().caPo;
        this.originalPOLineNumber = this.caRecord().caLn;
        this.originalReleaseNumber = this.caRecord().releaseNum;
    }

    isValidSupplierAndPoNumberCombination(isInvalidPoForSupplierRestricted: boolean = false): boolean {
        if(this.domain.supplierRestrictionObj.supplierRestricted) {
            return !isInvalidPoForSupplierRestricted;
        }
        return !isNullOrEmptyZeroAsNotNull(this.caRecord().caSupplier);
    }

    isSupplierAndSiteCodeReadOnly(needValidationCheck: boolean = false, isInvalidPoForSupplierRestricted: boolean =false): Promise<boolean> {
		if(!needValidationCheck) {
			return Promise.resolve((this.validatePoValues() && this.isValidSupplierAndPoNumberCombination(isInvalidPoForSupplierRestricted)) ||
			this.readOnlyBasedOnSupplier("caSupplier") || this.getIsStatusViewOnly());
		} else {
			return this.isValidPo().then(isValidPoNumber => {
				if((this.validatePoValues() && isValidPoNumber) ||
				this.readOnlyBasedOnSupplier("caSupplier") || this.getIsStatusViewOnly() ) {
					return true;
				} else {
					return false;
				}
			})
		}
	}

    isValidPo(): Promise<boolean> {
		let params = {
			"businessUnit": this.userData.businessUnit,
			"poNumber":     (this.caRecord().caPo)?.toUpperCase(),
			"poLine":       this.caRecord().caLn ?? 0,
			"releaseNum":   this.caRecord().releaseNum ?? 0
		};
		let isValidPoNumber = true;
		return firstValueFrom(this.caIdentificationService.validatePO(params))
			.then(data => {
				if(isNullOrEmptyZeroAsNotNull(data.supplier)) {
					isValidPoNumber = false;
				}
				return isValidPoNumber;
			})

	}

	updateSupplierAndSiteCodeField(isFirstCall: boolean = false, data?: any) {
		let isInvalidPoForSupplierRestricted: boolean = false;
		let caSupplier = "";
        if(!isNullOrEmptyZeroAsNotNull(data?.caSupplier)) {
            caSupplier = data?.caSupplier;
        } else if(!isNullOrEmptyZeroAsNotNull(data?.supplier)) {
            caSupplier = data?.supplier;
        }
        if((!isNullOrEmptyZeroAsNotNull(caSupplier) && this.domain.supplierRestrictionObj.supplierRestricted) || !this.domain.supplierRestrictionObj.supplierRestricted) {
            this.caRecord.update(current => ({
            	...current,
            	caSupplier: caSupplier,
            	siteCode: !isNullOrEmptyZeroAsNotNull(data?.siteCode) ? data?.siteCode : ""
            }));
        } else {
            this.caRecord.update(current => ({
            	...current,
            	caSupplier: this.userData.restrictSupplier,
            	siteCode: this.userData.restrictSupplierSite
            }));
            isInvalidPoForSupplierRestricted = true;
        }
		this.setSupplierAndSiteCodeReadOnly(isFirstCall, isInvalidPoForSupplierRestricted);
	}
}
