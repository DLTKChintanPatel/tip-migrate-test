import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { StateParams } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import $log from 'hlog';
import lodash from "lodash";
import { CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CaData, CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { CorrectiveActionService } from "../correctiveAction.svc";
import { CaIdentificationService } from "./caIdentification.service";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { CaLinkedDocuments } from "src/sm_client/app/common/dataservice/domain/caLinkedDocuments.model";
import { NonconformanceDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model";
import { CaAssociatedPartsDTO } from "src/sm_client/app/common/dataservice/dto/caAssociatedPartsDTO.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { CaPwadmin } from "src/sm_client/app/common/dataservice/domain/caPwadmin.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { isNullOrEmpty, isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { CaCustomData } from "src/sm_client/app/common/dataservice/domain/caCustomData.model";
import { AlternatePartFindFormComponent, AlternatePartFindFormEvent } from "../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { LocationFindFormComponent, LocationFindFormEvent } from "../../common/findFormAngular/locationFindForm/locationFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { WorkCenterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/workCenterListRequestDTO.model";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "../../common/findFormAngular/contractFindForm/contractFindForm.component";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { FactoryFindFormComponent, FactoryFindFormEvent } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "../../common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "../../common/findFormAngular/projectFindForm/projectFindForm.component";
import { GProject } from "src/sm_client/app/common/dataservice/domain/gProject.model";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "../../common/findFormAngular/customerFindForm/customerFindForm.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { gridDoubleClick } from "../../grid/grid.controller";
import { CaType } from "../../../common/dataservice/domain/caType.model";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";

@Component({
	selector: 'ca-identification',
	templateUrl: './caIdentification.html',
})
export class CaIdentificationComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {

	criticalView: TipQaUiElement[] = [];
	partView: TipQaUiElement[] = [];
	standardView: TipQaUiElement[] = [];
	quantityView: TipQaUiElement[] = [];
	sortableOptionsCriticalView: TipUiSortableOptions;
	sortableOptionsQuantityView: TipUiSortableOptions;
	sortableOptionsPartView: TipUiSortableOptions;
	sortableOptionsStandardView: TipUiSortableOptions;
	sortableOptionsPopupView: TipUiSortableOptions;
	associatedNcLetterListGridContainer: string = "associatedNcLetterListGridContainer";
	associatedPartNumbersListConfigGenericName: string = "associatedPartList";
	associatedNcLetterListConfigGenericName: string = 'ncletterlist';
	caTypeListGridContainer: string = "caTypeListGridContainer";
	caTypeListConfigGenericName: string = 'catypelist';
	associatedPartNumbersListContainer: string = this.enums.ASSOCIATED_PART_NUMBERS_LIST_GRID_CONTAINER;
	associatedPartNumbersListGenericName: string = this.enums.ASSOCIATED_PART_NUMBERS_LIST_GRID_GENERIC_NAME;
	caLinkedDocumentGridContainer = this.enums.CA_LINKED_DOCUMENT_GRID_CONTAINER;
	caLinkedDocumentGridGenericName = this.enums.CA_LINKED_DOCUMENT_GRID_GENERIC_NAME;
	associatedPartNumbersList: CaAssociatedPartsDTO[] = [];
	associatedPartNumbersListBeforeInsert: CaAssociatedPartsDTO[] = [];
	associatedPartNumbersListResult: CaAssociatedPartsDTO[];
	associatedPartNumbersGridConfig: TipGridConfig<CaAssociatedPartsDTO>;
	associatedNcLetterListGridData: NonconformanceDTO[] = [];
	caLinkedDocumentGridConfig: TipGridConfig<CaLinkedDocuments>;
	caTypeListGridConfig: TipGridConfig<CaType>;
	caTypeListGridData: CaType[] = [];
	caLinkedDocumentGridData: CaLinkedDocuments[] = [];
	caLinkedDocumentGridDataOrig: CaLinkedDocuments[];
	caLinkedDocumentGridDataDeleteData: CaLinkedDocuments[] = [];
	casn: number;
	stateParams: StateParams;
	goToApprovals: boolean;
	supportedModules: { modLinkFrom: string; }[];
	caData: CaData;
	caRecord: ExtendedCaRecord;
	conditionalModules: string[];
	continueWithoutSaving: boolean = false;
	isPoValid: boolean = true;
	isOwnerValid: boolean = true;
	canEditThisStatus: boolean = false;
	savedDataWarningMsgs: string[] = [];
	userAcceptedAllWarnings: boolean = false;
	userAcceptedClientWarnings: boolean = false;
	canEditWithoutReverse: boolean = false;
	caLinkedDocumentModified: boolean = false;
	caLinkedDocumentModifiedRow: any;
	caLinkedDocumentSavedRow: any;
	defaultContacts: SupplierContactDTO[] = [];
	lookUp: {};
	caPwadmin: CaPwadmin;
	loadCustomDataFromOtherModule: boolean;
	caRecordOrig: ExtendedCaRecord;
	loginIdFormType: string;
	addingAssociatedPN: boolean;
	selectedAssociatedPN: CaAssociatedPartsDTO;
	origSelectedAssocPn: CaAssociatedPartsDTO;
	associatedPNRowIndex: number;
	selectedRelationIndex: number;
	dateExtendedComments: string;

	poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();

    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(element);
    }
	alternateFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    @ViewChild(AlternatePartFindFormComponent) set alternateFindFormInit(element: AlternatePartFindFormComponent) {
        this.alternateFindForm.componentSetter(element);
    }
	supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
	locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }
	loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
	workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }
	workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }
	partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild("partNumberFindFormIdent") set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
	productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    @ViewChild(ProductGroupFindFormComponent) set productGroupFindFormInit(element: ProductGroupFindFormComponent) {
        this.productGroupFindForm.componentSetter(element);
    }
	productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    @ViewChild(ProductSubGroupFindFormComponent) set productSubGroupFindFormInit(element: ProductSubGroupFindFormComponent) {
        this.productSubGroupFindForm.componentSetter(element);
    }
	contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }
	factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element);
    }
	programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindForm.componentSetter(element);
    }
	projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindFormComponent.componentSetter(element);
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }
    @ViewChild('caLinkedDocumentGrid') caLinkedDocumentGrid: GridComponent;
	@ViewChild('associatedPartListGrid') associatedPartListGrid: GridComponent;
	@ViewChild('caTypeUpdateListGrid') caTypeUpdateListGrid: GridComponent;
	@ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
	caTypeListGridHelper: GridHelper;
	associatedPartNumbersGridHelper: GridHelper;

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService, public caTypeDomain: CaTypeDomain,
		public correctiveActionService: CorrectiveActionService,
		private caIdentificationService: CaIdentificationService) {
		super('caIdentification', domain, tipSharedService, notificationService, correctiveActionService);

		this.isFromCaUIConfig = false;
		this.caTypeDomain = caTypeDomain;
		// this.complainthandlingdomain = complainthandlingdomain;
		// this.nonconformancedomain = nonconformancedomain;
		// this.changeManagementDomain = changeManagementDomain;
	}

	ngOnInit(): void {
		super.onInit();

		this.stateParams = this.tipSharedService.uiRouter.globals.params;
		this.domain.sName = this.uiRouter.globals.current.name;
		this.domain.caReturnState = this.domain.caReturnState ? this.domain.caReturnState : this.stateParams.caReturnState;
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
		{ "modLinkFrom": 'CM' },
		];
		this.conditionalModules = ['FME', 'RSK', 'CM'];
		this.setIsStatusViewOnly(false);
		this.domain.setProcessEnabled(false); // cannot process from the Identifcation tab, discrepancy validations don't run if we do

		if (this.tipSharedService.stateInfoService.getCurrentState().includes('catypeuiconfig')) {
			this.isFromCaUIConfig = true;
			this.domain.clear();
			this.casn = null;
			this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
			this.caType = this.domain.getCaType();
			// this.caTypeOrig = angular.copy(this.caType);

			this.subscribeToEventQueueService(this.domain, "CANCEL_CA_TYPE_CHANGES", () => {
				$log.info("CANCEL_CA_TYPE_CHANGES");
				this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, { "reload": this.tipSharedService.stateInfoService.getCurrentState() });
			});

			this.subscribeToEventQueueService(this.domain, "CA_TYPE_RECORD_CHANGED", () => {
				$log.info("CA_TYPE_RECORD_CHANGED");
				// this.caTypeOrig = angular.copy(this.caTypeDomain.currentSelectedRecord);
			});

			this.subscribeToEventQueueService(this.domain, "CA_TYPE_RECORD_CHANGED_CHILD", () => {
				$log.info("CA_TYPE_RECORD_CHANGED_CHILD");
				this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, { "reload": this.tipSharedService.stateInfoService.getCurrentState() });
			});
			this.setLanguageFromUiConfiguration();
		}

		if (this.stateParams.isCreateFromOtherMod) {
			this.handleIncomingDataFromOtherModule();
		}

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
			this.continueWithoutSaving = true;
			this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, { "reload": this.tipSharedService.stateInfoService.getCurrentState() });
		});

		// this.subscribeToEventQueueService(this.domain, "CA_RECORD_SAVE", () => {
		// 	this.saveData();
		// });

		// this.subscribeToEventQueueService(this.caTypeDomain, "SAVE_CONFIGURATION", () => {
		// 	this.saveConfiguration();
		// });

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CREATE", () => {
			this.caRecord = {};
			this.domain.setIsCaCreating(true);
			this.caData = this.domain.getCaData();
			this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caData.caPwadmin;
			this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
			this.initUISortingOptions();
			this.loadCAIdentificationData();
			this.showCaLinkedDocuments();
		});

		this.subscribeToEventQueueService(this.caTypeDomain, "CUSTOM_DATE_TIME_MODIFIED", () => {
			this.dataModified();
		});

		this.subscribeToEventQueueService(this.caTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
			this.setLanguageFromUiConfiguration();
		});

	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.caTypeListGridHelper = new GridHelper(this.tipSharedService.dataService, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.caTypeUpdateListGrid.getGridInstance());
		this.associatedPartNumbersGridHelper = new GridHelper(this.tipSharedService.dataService, this.associatedPartNumbersListContainer, this.associatedPartNumbersListConfigGenericName, this.associatedPartListGrid.getGridInstance());
		this.activate();
		if (this.isFromCaUIConfig && this.userData.isWebAdmin) {
			let displayAdminPane = false;
			this.adminUiDrawer.handleAdminUIPaneOpenClose("CAIdentificationParentId", displayAdminPane);
		}
	}

	activate(): void {
		super.activate();
		this.userData = this.dataService.getUser().getUserData();
		this.loadDataBasedOnPreviousState();
		this.lookUp = {};
		this.caRecord = {};
		if (this.casn) {
			let params = {
				"casn": this.casn,
				"businessUnit": this.userData.businessUnit,
				"loginId": this.userData.loginId,
				"isCaViewOnly": true,

			};
			this.caIdentificationService.getCaData(params)
				.subscribe(data => {
					if (data.message && data.message == 'ACCESS_TO_THIS_RECORD_IS_NOT_ALLOWED_AT_THIS_TIME') {
						this.warningMessage = this.vari[0][data.message];
						this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						this.tipSharedService.uiRouter.stateService.go("app.correctiveaction.calist", {});
					} else if (data.message && data.messageType === 'ERROR') {
						this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
					} else {
						if (data) {
							// this.domain.setDomainData( data );
							super.updateDomainData(data);
							this.caData = data;
							this.caRecord = this.caData.caResults ? this.caData.caResults : this.caRecord;
							// super.setHeaderInfo( this.caRecord, this.parentScope );

							// this.domain.setCaGridList( [] );
							this.domain.currentCaRecordIndex = 0;
							this.domain.setCaRecord(this.caRecord);
							// this.domain.currentGridResults = [];
							if (this.goToApprovals) {
								this.tipSharedService.uiRouter.stateService.go("app.correctiveaction.caapprovals", {});
							} else {
								this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caData.caPwadmin;
								this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
								this.initUISortingOptions();
								this.loadCAIdentificationData();
								this.showCaLinkedDocuments();
							}
						}
					}
				});
		} else {
			this.caData = this.domain.getCaData();
			this.caRecord = this.caData.caResults ? this.caData.caResults : this.caRecord;
			this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caData.caPwadmin;
			this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
			if (this.stateParams.isCreateFromOtherMod) {
				this.assignDatafromOtherModToCa();
			}
			this.domain.setHeaderInfo(this.caRecord);
			this.initUISortingOptions();
			this.loadCAIdentificationData();
			this.showCaLinkedDocuments();
		}
	}

	assignDatafromOtherModToCa(): void {
		this.caRecord = this.stateParams.caDataInfo.caRecordParams.correct;
		this.caRecord.modLinkNum = this.stateParams.caDataInfo.caRecordParams.modLinkNum;
		this.caData.caResults = this.caRecord;
		this.caRecord.canumber = this.caRecord ? this.caRecord.caType + '-NEW' : 'CA-NEW';
		this.loadCustomDataFromOtherModule = true;
		this.saveCustomDataFromOtherModule = true;
	}

	loadDataBasedOnPreviousState(): void {
		if (this.tipSharedService.stateInfoService.getPreviousState().name == "app.auditprocess.auditresult" && !this.stateParams.casn) {    //Do not go inside if we have casn already
			console.log("Generated Ca Info:", this.stateParams);
			super.updateDomainData(this.stateParams.caParams);
			this.insertAssociateDocRec("AM", this.stateParams.caParams.caResults.modLinkSn);
			this.domain.isCAFromAM = true;
		} else if (this.tipSharedService.stateInfoService.getPreviousState().includes('app.statisticalprocesscontrol') && this.stateParams.caParams) {
			this.domain.setCaReturnState(this.stateParams.caReturnState);
			super.updateDomainData(this.stateParams.caParams);
		} else if (this.tipSharedService.stateInfoService.getPreviousState().includes('app.nonconformance') && this.stateParams.caParams) {
			this.domain.setCaReturnState(this.stateParams.caReturnState);
			super.updateDomainData(this.stateParams.caParams);
		}
	}

	openCaTypeChangeModal(confirm?: boolean): void {
		if (confirm) {
			this.caTypeListGridConfig = this.getCaTypeListGrid();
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
						this.caTypeListGridData = data.caTypes;
						showModal('#CaChangeSelect');
					}
				});
		} else {
			let warningMessage = this.vari[0].CA_TYPE_CHANGE_WARNING;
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
		let dataGrid = this.caTypeUpdateListGrid.getGridInstance();
		let selectedRows = dataGrid.getSelectedRowsData();
		if (selectedRows.length > 0) {
			let caType = selectedRows[0];
			this.domain.setCaType(caType);
			this.caRecord.canumber = this.caRecord.canumber.replace(this.caRecord.caType, caType.type);
			this.caRecord.caType = caType.type;
			this.caRecord.typeRev = caType.typeRev;
			this.caRecord.caRev = "B";
			this.caRecord.caWhoResp = this.userData.loginId;
			this.caType = this.domain.getCaType();
			this.domain.setHeaderInfo(this.caRecord);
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
				uiLayoutUtils.checkValidationType(this.adminDrawerView, this.receiving, this.updateCaType.bind(this));
			}

		};
		this.sortableOptionsCriticalView = this.getSortableOptionsProperties(this.criticalView, this.updateCaType.bind(this));
		this.sortableOptionsQuantityView = this.getSortableOptionsProperties(this.quantityView, this.updateCaType.bind(this));
		this.sortableOptionsStandardView = this.getSortableOptionsProperties(this.standardView, this.updateCaType.bind(this));
		this.sortableOptionsPartView = this.getSortableOptionsProperties(this.partView, this.updateCaType.bind(this));
		this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView, this.updateCaType.bind(this));

		if (!this.userData.isWebAdmin || !this.isFromCaUIConfig || this.userData.menuAccessMap.CAfrmCaType416.accessType != "E") {
			this.sortableOptionsAdminDrawer = {
				"disabled": true,
			};
			this.sortableOptionsCriticalView = {
				"disabled": true,
			};
			this.sortableOptionsQuantityView = {
				"disabled": true,
			};
			this.sortableOptionsStandardView = {
				"disabled": true,
			};
			this.sortableOptionsPartView = {
				"disabled": true,
			};
			this.sortableOptionsPopupView = {
				"disabled": true
			};
		}
	}

	setIsStatusViewOnly(disabled: boolean) {
		this.isStatusViewOnly = disabled || !this.domain.relatedCaTypeAllowsEdit;
	}

	setLanguageFromUiConfiguration() {
		const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
		if (lang) {
			this.vari = [lang];
		}
	}

	// Handle creating NC from other mods
	handleIncomingDataFromOtherModule() {
		this.domain.setIsCaCreating(true);
		// this.domain.caTypeModified = false;
		// if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn) {
		//     this.unlockNc(this.domain.getNcData().ncRecord.ncsn);
		// }
		this.domain.setSelectedListRow(null);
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
		this.caRecord = this.caData.caResults ? this.caData.caResults : this.caRecord;

		this.populateCodes();
		if (this.domain.getIsCaCreating()) {
			this.caRecord.caDateCreat = dateToFrmtDate(new Date());
			if (this.userData.restrictCustomer) {
				this.caRecord.customerNumber = this.userData.restrictCustomer;
			}
		}
		this.loadUILayoutIdentification();
		if (this.userData.restrictSupplier) {
			this.caRecord.businessUnit = this.userData.businessUnit;
			this.getDefaultContacts();
		}
	}

	/** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
	loadUILayoutIdentification(): void {
		this.defaultUiFields();
		let loadCustomElementPromise = this.loadCustomElements();
		Promise.all([loadCustomElementPromise]).then(() => {
			let caType = (this.caRecord && this.caRecord.caType) ? this.caRecord.caType : (this.domain.getCaType() ? this.domain.getCaType().type : null);
			let caTypeRev = (this.caRecord && this.caRecord.typeRev) ? this.caRecord.typeRev : (this.domain.getCaType() ? this.domain.getCaType().typeRev : null);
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
						let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView]);
						if (uiLayoutObj.criticalView) {
							this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
						}
						if (uiLayoutObj.quantityView) {
							this.quantityView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
						}
						if (uiLayoutObj.standardView) {
							this.standardView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
						}
						if (uiLayoutObj.partView) {
							this.partView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.partView, this.partView, allSavedElements, allDefaultElements);
						}
						if (uiLayoutObj.adminDrawerView) {
							this.adminDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
						}
						if (uiLayoutObj.popupView) {
							this.popupView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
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
				let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView];
				this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
				if (this.isFromCaUIConfig) {
					// this.setScreenViewOnly();
					this.setIsStatusViewOnly(true);
					this.uiConfigSetup(); //Only for CaType maintenance
				} else if (this.caRecord) {
					if (this.caRecord.caStatus && !this.caRecord.caStatus.match(/^(NEW|NA)$/)) {
						this.setScreenViewOnly();
					}
					// rjw: following NC pattern as we will be layering in other things like edit without reversing soon
					let userCanEdit = (this.domain.userHasEditAccess && this.caRecord && this.caRecord.caStatus && (this.domain.getIsCaCreating() || !this.caData.recordAlreadyLocked) && this.domain.relatedCaTypeAllowsEdit);
					let canEditWithoutReverse = this.caRecord.caStatus != 'VD' && ((this.caRecord.caStatus != 'CLS' && this.domain.getCaPwadmin().alwEditWoRev == 'T') ||
						(this.caRecord.caStatus == 'CLS' && this.domain.getCaPwadmin().alwEditWoRevCls == 'T'));
					this.canEditWithoutReverse = canEditWithoutReverse;
					this.canEditThisStatus = userCanEdit && (this.caRecord.caStatus == "NEW" || this.caRecord.caStatus == "NA" || canEditWithoutReverse);
					this.setIsStatusViewOnly(!this.canEditThisStatus);
					if (!userCanEdit || !this.canEditThisStatus) {
						this.setScreenViewOnly();
					} else if (this.userData.restrictSupplier) {
						this.isValidUserForSupplierSite(this.caRecord.caSupplier, this.caRecord.siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode, this.caRecord.caWhoResp,
							this.userData.businessUnit, this.enums.MODULE_NAME.CA, this.userData.loginId).then(data => {
								if (!data) {
									this.setScreenViewOnly();
								}
							});
					}

					if (!this.canEditThisRecord(this.caRecord)) {
						this.setScreenViewOnly();
					}
				}
				this.enableDisableFields();
				if (!this.isFromCaUIConfig) {
					this.lookUpUIElementById.get('owner').isReadOnly = this.isFieldReadOnly('editOwnerWoReverse');
				}
				if (this.isViewOnlyUIConfig()) {
					uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
					uiLayoutUtils.disableValidationIcons(this.criticalView);
					uiLayoutUtils.disableValidationIcons(this.quantityView);
					uiLayoutUtils.disableValidationIcons(this.partView);
					uiLayoutUtils.disableValidationIcons(this.standardView);
					uiLayoutUtils.disableValidationIcons(this.popupView);
				}

				if (this.caRecord && this.caRecord.casn > 0) {
					//Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
					this.checkRecordLockStatus(this.caRecord.casn).then(data => {
						if (!this.objectIsEmpty(data)) {
							if (data.message) {
								this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
							} else if (data.isLocked && this.domain.lockedByOther) {
								this.setScreenViewOnly();
								if (data.lockedBy != this.userData.loginId) {
									this.warningMessage = generateRecordLockInfoMessage(this.vari, data);
									this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
								}
							} else {
								if (this.notificationService) {
									this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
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
						this.assignCustomDataToElement(this.stateParams.caDataInfo.caRecordParams.customElementsData, false, null, moduleNameforMemoText, this.loadCustomDataFromOtherModule);
					}
					this.loadCustomDataFromOtherModule = false;
				}
				if (!this.caRecord) {
					this.setScreenViewOnly();
				}
			});
		});
	}

	updateViews() {
		$log.info('updateViews');
		super.formatDatesUX(this.caRecord);
		this.populateCodes(this.lookUpUIElementById != null && Object.keys(this.lookUpUIElementById).length > 0);
		if (this.caRecord) {
			this.caRecordOrig = lodash.cloneDeep(this.caRecord);
		}
		this.loadCustomElementsData();
		setTimeout(() => {
			this.assignViewDataSources();
			this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
		}, 500);
	}

	enableDisableFields() {
		if (this.caType) {
			let caRevsStat = this.caRecord && this.caRecord.caStatus ? this.caRecord.caStatus.match(/^(WA|WCL|CLS)$/) : false;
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
			this.setElementState("dateSubmitToCust", "F", this.caType.dateSubmitToCustValidate == "P" ? "V" : this.caType.dateSubmitToCustValidate, 'F', this.caType.editDateSubCustWoReverse);
			this.setElementState("fracasIdentifier", "F'", this.caPwadmin.allowFracasReporting == 'T' ? this.caType.validateFracasIdentifier : "D", "F", this.caType.editFracasWoReverse);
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
			this.setElementState("caDateReq", this.domain.getCaPwadmin().allowDateResponseEdit == 'T' ? 'F' : 'T', "F", "F", this.caType.editDateRespDueWoReverse);
			this.setElementState("caExtension", this.domain.getCaPwadmin().allowDateExtendedEdit == 'T' ? 'F' : 'T', "F", "F", this.caType.editDateExtendedWoReverse);
			this.setElementState("dateIdentified", "F", "F", this.caType.forceCaDateIdentified);
			let canViewCost = this.userData.showPartCost == "T" ? this.caType.costValidate : "D";
			this.setElementState("partStdCost", "F", canViewCost, "F");
			this.setElementState("workOrderCost", "F", canViewCost, "F");

			// Quantity related fields use the same Validate rule
			this.setElementState("caLotQty", this.caType.lockCaLotQty, this.caType.quantityValidate, this.caType.forceLotQty);
			this.setElementState("caQtyInsp", this.caType.lockCaQtyInsp, this.caType.quantityValidate, this.caType.forceInspectQty);
			this.setElementState("caQtyNc", this.caType.lockCaQtyNc, this.caType.quantityValidate, this.caType.forceNcQty);

			// PO related fields use the same Validate rule
			this.setElementState("caPo", this.caType.lockPoFld, this.caType.poNumberValidate, "F");
			this.setElementState("caLn", this.caType.lockPoLineFld, this.caType.poNumberValidate, "F");
			this.setElementState("releaseNum", this.caType.lockPoFld, this.caType.poNumberValidate, "F");

			//Owner validate
			this.setElementState("owner", this.caType.ownerValidate, this.caType.ownerValidate, "F");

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
			if (this.lookUpUIElementById) {
				for (var key in this.lookUpUIElementById) {
					if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
						if (this.lookUpUIElementById[key].isLocked == true) {
							this.lookUpUIElementById[key].isReadOnly = true;
							if (this.lookUpUIElementById[key].attachmentSettings) {
								this.lookUpUIElementById[key].attachmentSettings.isViewOnly = true;
							}
						}
					}
				}
			}
		}
	}

	showCaLinkedDocuments(): void {
		if (!this.isFromCaUIConfig && this.caRecord) {
			if (!this.caLinkedDocumentGridConfig) {
				// this.caLinkedDocumentGridConfig = this.getCaLinkedDocumentGridConfig();
			}
			this.caLinkedDocumentModified = false;
			this.caLinkedDocumentModifiedRow = null;
			this.caLinkedDocumentSavedRow = null;
			//Dont need to query when no casn.
			if (this.caRecord.casn) {
				let params = {
					"casn": this.caRecord.casn,
					"businessUnit": this.userData.businessUnit
				};
				this.caIdentificationService.getCaLinkedDocumentList(params).subscribe(data => {
					if (data.message) {
						let warningMessage = this.getVariMessage(data.message);
						this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						this.caLinkedDocumentGrid.getGridInstance().refresh();
					} else {
						this.caLinkedDocumentGridData = data.linkedDocumentList;
						this.caLinkedDocumentGridDataOrig = lodash.cloneDeep(data.linkedDocumentList);
						this.caLinkedDocumentGridDataDeleteData = [];
						this.initializeCaLinkedDoc();
					}
				});
			} else {
				this.caLinkedDocumentGridData = [];
				this.caLinkedDocumentGridDataOrig = [];
				this.caLinkedDocumentGridDataDeleteData = [];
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

		let dataGrid = this.caLinkedDocumentGrid.getGridInstance();
		if (dataGrid) {
			dataGrid.refresh();
		}
	}

	initializeCaLinkedDocModForModule(module?: string): void {
		let modLinkSn = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.correct.modLinkSn');
		let modLinkNum = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.modLinkNum');
		let businessUnit = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.correct.businessUnit');
		this.insertAssociateDocRec(module, modLinkSn, modLinkNum, businessUnit);
		this.caLinkedDocumentGridDataOrig = lodash.cloneDeep(this.caLinkedDocumentGridData);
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
		let disableWhenSupRestricted = ["siteCode", "caContract", "caProject", "customerNumber"];
		if ((supplierFieldId.includes(element as string) && !this.domain.supplierRestrictionObj.hasMultipleSupplier)
			|| disableWhenSupRestricted.includes(element as string)) {
			return true;
		}
		return false;
	}

	isFieldReadOnly(field: string): boolean {
		if (this.caRecord && this.caType && this.caPwadmin) {
			let flag = this.caType[field] ? this.caType[field] : (this.caType.caTypeExt[field] ? this.caType.caTypeExt[field] : 'F');
			let pwadminFlag = this.caRecord.caStatus == 'CLS' ? this.caPwadmin.alwEditWoRevCls : this.caPwadmin.alwEditWoRev;
			return (!this.domain.userHasEditAccess) || (this.domain.getIsCaCreating() ? false : !(pwadminFlag == 'T' && flag == 'T')) || !this.domain.relatedCaTypeAllowsEdit || this.caRecord.caStatus == 'VD';
		} else {
			return true;
		}
	}

	getIsStatusViewOnly(): boolean {
		return this.isStatusViewOnly || super.objectIsEmpty(this.caRecord);
	}

	/** Disable and enable field based on CA type */
	setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
		if (!this.lookUpUIElementById.get(element)) {
			return;
		}

		if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
			this.lookUpUIElementById.get(element).isReadOnly = true;
		} else {
			this.lookUpUIElementById.get(element).isReadOnly = this.readOnlyBasedOnSupplier(element) ||
				!((this.canEditThisStatus && this.caRecord.caStatus.match(/^(NEW|NA)$/)) ||
					(editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
		}
		this.lookUpUIElementById.get(element).validationType = validateValue;
		this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
		this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
		this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
		this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
		this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessCaType;

		//If field is disabled then move that field to side drawer instead of hiding it completely
		if (validateValue == 'D' && !(element == "fracasIdentifier" && this.caPwadmin.allowFracasReporting != 'T')) {
			let alreadyHidden = false;
			for (let i = 0; i < this.adminDrawerView.length; i++) {
				let hiddenElement = this.adminDrawerView[i];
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
				this.criticalView = this.criticalView.filter(function (el) {
					return el.id != element;
				});
				this.quantityView = this.quantityView.filter(function (el) {
					return el.id != element;
				});
				this.standardView = this.standardView.filter(function (el) {
					return el.id != element;
				});
				this.partView = this.partView.filter(function (el) {
					return el.id != element;
				});
				this.popupView = this.popupView.filter(function (el) {
					return el.id != element;
				});
				this.adminDrawerView.push(elmentToMove);
				this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
			}
		}
	}

	/**Set screen in view only mode */
	setScreenViewOnly(): void {
		this.setIsStatusViewOnly(true);
		let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView];
		uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
		if (this.caData.message) {
			this.tipSharedService.messageDialogBoxService.show(this.caData.message, this.enums.MESSAGE_DIALOG_BOX.OK);
		}
	}

	assignViewDataSources(): void {
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.quantityView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.partView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.popupView);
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
		this.caLinkedDocumentGridData.push(caLinkedDocument);
	}

	applyMenuItemAccess(): void {
		this.domain.userHasEditAccess = false;
		if (this.isFromCaUIConfig == false) {
			if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsDiscrepancy336) || this.caRecord.caStatus != "NEW") {
				if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAtsDiscrepancy336)) {
					this.setIsStatusViewOnly(false);
					this.domain.userHasEditAccess = true;
				} else {
					this.setScreenViewOnly();
				}
			} else {
				this.setScreenViewOnly();
				// this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
				// this.$state.go('error', { "data": this.warningMessage });
			}
		} else {
			this.domain.userHasEditAccess = !this.caTypeDomain.isScreenReadOnly;
		}
	}

	/**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
	uiConfigSetup() {
		this.activateTypeCodeSetup();
		this.assignTypeCodeChangeEvent();
	}

	/**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
	activateTypeCodeSetup(): void {
		let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView];
		uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
	}

	/**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
	assignTypeCodeChangeEvent(): void {
		let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView];
		uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType.bind(this));
	}

	populateCodes(lookUpArrayIsReady?: boolean) {
		if (this.caRecord) {
			this.caRecord.supplierList = [];
			this.caRecord.siteCodeList = [];
			if (this.userData.suppliers) {
				for (var i = 0; i < this.userData.suppliers.length; i++) {
					this.caRecord.supplierList.push(this.userData.suppliers[i]);
				}

				if (lookUpArrayIsReady && (!this.caRecord.caSupplier || this.domain.getIsCaCreating())) {
					//Auto select the supplier if there is only one to select and then lock the field
					if (this.caRecord.supplierList.length == 1) {
						this.caRecord.caSupplier = this.caRecord.supplierList[0];
						this.lookUpUIElementById.get("caSupplier").isReadOnly = true;
					} else if (this.caRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1) {
						//Auto select default supplier if there is multiple available in list when no supplier is present or creating new CA record
						this.caRecord.caSupplier = this.userData.restrictSupplier;
					}
				}
			}
			this.caRecord.supplierList.sort();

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
			this.updateCustomElementsValidations();
			this.caType.contractValidate = this.lookUpUIElementById.get("caContract").validationType;
			this.caType.customerNumberValidate = this.lookUpUIElementById.get("customerNumber").validationType;
			this.caType.factryCdValidate = this.lookUpUIElementById.get("caFactoryCode").validationType;
			this.caType.locationValidate = this.lookUpUIElementById.get("caLocation").validationType;
			this.caType.lockBuyerFld = this.lookUpUIElementById.get("caBuyer").isLocked ? "T" : "F";
			this.caType.lockContractFld = this.lookUpUIElementById.get("caContract").isLocked ? "T" : "F";
			this.caType.lockCustomerNumber = this.lookUpUIElementById.get("customerNumber").isLocked ? "T" : "F";
			this.caType.lockLocationFld = this.lookUpUIElementById.get("caLocation").isLocked ? "T" : "F";
			this.caType.lockPlannerFld = this.lookUpUIElementById.get("planner").isLocked ? "T" : "F";
			this.caType.lockPnFld = this.lookUpUIElementById.get("caPn").isLocked ? "T" : "F";
			this.caType.lockPoFld = this.lookUpUIElementById.get("caPo").isLocked ? "T" : "F";
			this.caType.lockPoLineFld = this.lookUpUIElementById.get("caLn").isLocked ? "T" : "F";
			this.caType.lockProgramFld = this.lookUpUIElementById.get("caProgramcode").isLocked ? "T" : "F";
			this.caType.lockProjectFld = this.lookUpUIElementById.get("caProject").isLocked ? "T" : "F";
			this.caType.lockSiteCode = this.lookUpUIElementById.get("siteCode").isLocked ? "T" : "F";
			this.caType.lockSupplierFld = this.lookUpUIElementById.get("caSupplier").isLocked ? "T" : "F";
			this.caType.lockWorkCntrFld = this.lookUpUIElementById.get("workCenter").isLocked ? "T" : "F";
			this.caType.lockWorkSupervisorFld = this.lookUpUIElementById.get("workSupervisor").isLocked ? "T" : "F";
			this.caType.lockPriorityFld = this.lookUpUIElementById.get("caPriority").isLocked ? "T" : "F";
			this.caType.forceCaSummary = this.lookUpUIElementById.get("caSummary").forceRequired ? "T" : "F";
			this.caType.pnValidate = this.lookUpUIElementById.get("caPn").validationType;
			this.caType.programValidate = this.lookUpUIElementById.get("caProgramcode").validationType;
			this.caType.projectValidate = this.lookUpUIElementById.get("caProject").validationType;
			this.caType.snValidate = this.lookUpUIElementById.get("caSupplier").validationType;
			this.caType.validateFracasIdentifier = this.lookUpUIElementById.get("fracasIdentifier").validationType;
			this.caType.wcValidate = this.lookUpUIElementById.get("workCenter").validationType;
			this.caType.workSupervisorValidate = this.lookUpUIElementById.get("workSupervisor").validationType;
			this.caType.dateSubmitToCustValidate = this.lookUpUIElementById.get("dateSubmitToCust").validationType;
			this.caType.forceCaDateIdentified = this.lookUpUIElementById.get("dateIdentified").forceRequired ? "T" : "F";
			this.caType.forceLotQty = this.lookUpUIElementById.get("caLotQty").forceRequired ? "T" : "F";
			this.caType.forceInspectQty = this.lookUpUIElementById.get("caQtyInsp").forceRequired ? "T" : "F";
			this.caType.forceNcQty = this.lookUpUIElementById.get("caQtyNc").forceRequired ? "T" : "F";
			this.caType.poNumberValidate = this.lookUpUIElementById.get("caPo").validationType;
			this.caType.ownerValidate = this.lookUpUIElementById.get("owner").validationType;
			this.caTypeDomain.recordEdited = true;
			this.caTypeDomain.saveDataDisable = false;
			if (this.caType.poNumberValidate === 'V') {
				this.lookUpUIElementById.get("caPo").isRequired = true;
				this.lookUpUIElementById.get("caLn").isRequired = true;
				this.lookUpUIElementById.get("releaseNum").isRequired = true;
			} else {
				this.lookUpUIElementById.get("caPo").isRequired = false;
				this.lookUpUIElementById.get("caLn").isRequired = false;
				this.lookUpUIElementById.get("releaseNum").isRequired = false;
			}
		}
	}

	// getCaLinkedDocumentGridConfig(): TipGridConfig<CaLinkedDocuments> {
    //     let gridConfig = GridComponent.getGridDefaultConfig(this.caLinkedDocumentGridContainer); //Load default config from Grid Component
    //     let self = this;
    //     gridConfig.columns = this.caIdentificationService.getCaLinkedDocumentGridColumns( this.vari[0] );
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.height = '350';
    //     gridConfig.editing = {
    //         "mode": 'cell'
    //     };
    //     gridConfig.bindingOptions = {
    //         "dataSource":            'vm.results',
    //         "editing.allowUpdating": 'vm.gridcanedit'
    //     };
    //     gridConfig.groupPanel = {
    //         "emptyPanelText": ''
    //     };

    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = ( e ) => {
    //         $log.info( 'onContentReady', e );
    //         superOnContentReady( e );
    //     };

    //     gridConfig.onRowUpdating = (e) => {
    //         if (!this.caLinkedDocumentModified && !this.caLinkedDocumentSavedRow) {
    //             this.caLinkedDocumentSavedRow = e.oldData;
    //         }
    //     };

    //     gridConfig.onRowUpdated = (e) => {
    //         e.component.byKey(e.key).then(data => {
    //             this.caLinkedDocumentModified = true;
    //             this.caLinkedDocumentModifiedRow = data;
    //         });
    //     };

    //     gridConfig.onEditorPreparing = (e) => {
    //         $log.info('onEditorPreparing', e);
    //         if (e.parentType === 'dataRow') {
    //             if (this.conditionalModules.includes(e.row.data.modLinkFrom) && e.row.data.ismaster == 'T') {
    //                 e.editorOptions.disabled = true;
    //             } else if ((this.caLinkedDocumentModified &&
    //                 (e.row.data.caLinkedDocumentsPk != this.caLinkedDocumentModifiedRow.caLinkedDocumentsPk)) ||
    //                 (e.row.data.modLinkFrom == this.caRecord.modLinkFrom && e.row.data.modLinkSn == this.caRecord.modLinkSn)) {
    //                 e.editorOptions.disabled = true;
    //             } else {
    //                 e.component.selectRows(e.row.key, false);
    //                 if (e.dataField === 'modLinkNum') {
    //                     if (e.row.data.modLinkFrom) {
    //                         e.editorElement.addClass('uppercase');
    //                         this.columnValueChanged(e, 'modLinkNum');
    //                         e.editorOptions.disabled = false;
    //                     } else {
    //                         e.editorOptions.disabled = true;
    //                     }
    //                 } else if (e.dataField === 'modLinkFrom') {
    //                     e.editorElement.addClass('uppercase');
    //                     e.editorOptions.maxLength = 30;
    //                     this.columnValueChanged(e, 'modLinkFrom');
    //                     e.editorOptions.disabled = false;
    //                 } else {
    //                     e.editorOptions.disabled = false;
    //                 }
    //                 if ( e.dataField == 'ismaster' ) {
    //                     e.editorOptions.onValueChanged = function ( args ) {
    //                         e.setValue(args.value);
    //                         self.caLinkedDocumentModified = true;
    //                         self.caLinkedDocumentModifiedRow = e.row.data;
    //                         self.dataModified();
    //                     };
    //                 }
    //             }
    //         }
    //     };

    //     gridConfig.onEditingStart = (e) => {
    //         $log.info('onEditingStart', e);
    //         if (e.data && this.conditionalModules.includes(e.data.modLinkFrom) && e.data.ismaster == "T") {
    //             e.cancel = true;
    //         }
    //     };

    //     let superCustomizeColumns = gridConfig.customizeColumns;
    //     gridConfig.customizeColumns = (columns, index) => {
    //         superCustomizeColumns(columns, index);
    //         $.each(columns, (index_, col) => {
    //             if (col.dataField === 'modLinkNum') {
    //                 if (!this.isStatusViewOnly) {
    //                     col.cellTemplate = (container, options) => {
    //                         if (options.data.modLinkNum) {
    //                             container.append(`${options.data.modLinkNum} `);
    //                         } else {
    //                             container.append(`${""} `);
    //                         }
    //                         if (!options.data.modLinkNum || self.caLinkedDocumentModified) {
    //                             container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLinkedDocumentFindForm(${options.rowIndex})"></i>`)(this.identScope));
    //                         } else {
    //                             container.append(this.$compile(`<i class="fa fa-external-link pull-right cell-external-link" ng-click="vm.navigateToLinkedDocument(${options.rowIndex})"></i>`)(this.identScope));
    //                         }
    //                     };
    //                     col.editCellTemplate = (cellElement, cellInfo) => {
    //                         $("<div class='cell-findform-editbox'>")
    //                             .dxTextBox({
    //                                 "value":     cellInfo.data.modLinkNum,
    //                                 "inputAttr": {
    //                                     'style': "text-transform: uppercase"
    //                                 },
    //                                 "onValueChanged": function(e) {
    //                                     cellInfo.setValue(e.value.toUpperCase());
    //                                     if (!self.caLinkedDocumentModified && !self.caLinkedDocumentSavedRow) {
    //                                         self.caLinkedDocumentSavedRow = angular.copy(cellInfo.row.oldData);
    //                                     }
    //                                     self.caLinkedDocumentModified = true;
    //                                     self.caLinkedDocumentModifiedRow = cellInfo.row.data;
    //                                     self.dataModified();
    //                                 },
    //                             })
    //                             .appendTo(cellElement);
    //                         cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-click="vm.openLinkedDocumentFindForm(${cellInfo.rowIndex})"></i>`)(self.identScope));
    //                     };
    //                 }
    //             } else if (col.dataField === 'modLinkFrom') {
    //                 col.lookup = {
    //                     "dataSource": options => {
    //                         let dataSourceConfiguration = {
    //                             "store": this.supportedModules
    //                         };
    //                         return dataSourceConfiguration;
    //                     },
    //                     "valueExpr":   'modLinkFrom',
    //                     "displayExpr": 'modLinkFrom'
    //                 };
    //             } else if (col.dataField === 'ismaster') {
    //                 col.calculateCellValue = function (data) {
    //                     return data.ismaster == 'T' ? true : false;
    //                 };
    //                 col.setCellValue = function (rowData, value) {
    //                     var newValue = value == true ? 'T' : 'F';
    //                     this.defaultSetCellValue(rowData, newValue);
    //                 };
    //             }
    //         });
    //     };

    //     gridConfig.onSelectionChanged = ( e ) => {
    //         $log.info( 'onSelectionChanged', e );
    //     };

    //     gridConfig.onRowClick = (e) => {
    //         $log.info('onRowClick', e);
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             e.component.selectRows(e.key, false);
    //         }
    //     };

    //     gridConfig.onCellClick = (e) =>{
    //         $log.info('onCellClick ', e);
    //         e.component.selectRows(e.key, false);
    //     };

    //     gridConfig.stateStoring = initGridStateStoring( this, this.caLinkedDocumentGridContainer, this.caLinkedDocumentGridGenericName );
    //     gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.caLinkedDocumentGridContainer, this.caLinkedDocumentGridGenericName, this.gridConfigList, this.vari[0] );
    //     return gridConfig;
    // }

	defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "caProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
                "bindValue":               "caProjectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
        ];
        this.popupView = [];
        this.criticalView = [
            {
                "id":                      "caSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "CA_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSource":              this.caRecord,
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
                "dataSource":          	   this.caRecord,
                "bindValue":               "caPo",
                "ngBlurEvent":        	   this.lookUpPO.bind(this),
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
                "dataSource":              this.caRecord,
                "bindValue":               "caLn",
                "ngBlurEvent":         	   this.lookUpPO.bind(this),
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
                "dataSource":              this.caRecord,
                "bindValue":               "releaseNum",
                "ngBlurEvent":         	   this.lookUpPO.bind(this),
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
                "dataSource":              this.caRecord,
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
                "elementType":             "date",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
                "bindValue":               "caLocation",
                "dropdownselection":       "locationCodeList",
                "ngClickEvent":        	   this.openLocationFindForm.bind(this),
                "ngChangeEvent":      	   this.dataModified.bind(this),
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
                "bindValue":               "workCenter",
                "ngChangeEvent":           this.changeWorkCenter.bind(this),
                "ngClickEvent":        	   this.openWorkCenterFindForm.bind(this),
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
                "dataSource":        this.caRecord,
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
                "dataSource":              this.caRecord,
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
            },
        ];
        this.quantityView = [
            {
                "id":                      "caLotQty",
                "elementType":             "number",
                "displayLabelID":          "LOT_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
                "bindValue":               "caQtyNc",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_NONCONFORMING"
            }
        ];
        this.partView = [ {
            "id":                      "caPn",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSource":              this.caRecord,
            "bindValue":               "caPn",
            "ngClickEvent":            this.openPartNumberFindForm.bind(this),
            "ngChangeEvent":      	   this.dataModified.bind(this),
            "ngBlurEvent":         	   this.lookupPartNumber.bind(this),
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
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
            "dataSource":              this.caRecord,
            "bindValue":               "workOrderCost",
            "ngChangeEvent":      	   this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.standardView = [
            {
                "id":                      "caDateReq",
                "elementType":             "date",
                "displayLabelID":          "DATE_RESPONSE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
                "bindValue":               "caDateReq",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "elementType":             "date",
                "displayLabelID":          "DATE_RESPONSE_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "elementType":             "date",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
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
                "elementType":             "date",
                "displayLabelID":          "DATE_IDENTIFIED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "elementType":             "date",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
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
                "elementType":             (this.caData.caTypes && this.caData.caTypes.useCaTypeToFactory == "T") ? "dropdown" : "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
                "bindValue":               "caFactoryCode",
                "ngChangeEvent":      	   this.dataModified.bind(this),
                "dropdownselection":       "factoryList",
                "ngClickEvent":        		(this.caData.caTypes && this.caData.caTypes.useCaTypeToFactory == "T") ? null : this.openFactoryFindForm.bind(this),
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
                "bindValue":               "customerNumber",
                "ngClickEvent":        	   this.openCustomerFindForm.bind(this),
                "ngChangeEvent":      	   this.dataModified.bind(this),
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
                "dataSource":              this.caRecord,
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
                "elementType":             "date",
                "displayLabelID":          "DATE_SUBMITTED_TO_CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.caRecord,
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
                "isVisible":               this.caPwadmin.allowFracasReporting == 'T',
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
                "dataSource":              this.caRecord,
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
        ];

        if (this.isFromCaUIConfig && this.caTypeDomain) {
            [ ...this.criticalView,
                ...this.quantityView,
                ...this.partView,
                ...this.standardView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = "caTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

	lookUpPO() {
		this.isPoValid = true;
		if (!this.caData.caTypes || !this.caRecord || this.caType.poNumberValidate === "O" || this.caType.poNumberValidate === "D") {
			return this.isPoValid;
		}
		console.log('ngblur');
		let params = {
			// supplierNum: this.caRecord.caSupplier,
			"businessUnit": this.userData.businessUnit,
			"poNumber": this.caRecord.caPo,
			"poLine": this.caRecord.caLn,
			"releaseNum": this.caRecord.releaseNum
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
								this.warningMessage = this.vari[0][message] + " " + this.vari[0].WOULD_YOU_LIKE_TO_CONTINUE;
								this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
									.then(response => {
										if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
											this.poValidationSuccess(data);
										} else {
											this.poValidationFailure();
											this.isPoValid = true;
										}
									});
							} else {
								this.warningMessage = this.vari[0][message];
								this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
								this.poValidationFailure();
							}
						}
					} else {
						this.poValidationSuccess(data);
					}
					return data;
				});
		}
	}

	poValidationFailure(): void {
		if (!this.userData.restrictSupplier) {
			this.caRecord.caSupplier = "";
			this.caRecord.siteCode = "";
			this.lookUpUIElementById.get("caSupplier").isReadOnly = false;
			this.lookUpUIElementById.get("siteCode").isReadOnly = false;
		}
		this.isPoValid = false;
	}

	poValidationSuccess(data: PartNumberResponseDTO): void {
		this.caRecord.caPn = data.partNumber;
		this.caRecord.mfgPartNumber = data.mfgPartNumber;
		this.caRecord.caCommodity = data.commRefNum;
		this.caRecord.caPnRev = data.partRevision;
		this.caRecord.partDescription = data.partDesc;
		this.caRecord.mslLevel = data.mslLevel;
		this.caRecord.caBuyer = data.partBuyer;
		this.caRecord.caModelNumber = data.modelNumber;
		this.caRecord.caPartCriticality = data.partCriticalityCode;
		this.caRecord.caSupplier = data.supplier;
		this.caRecord.siteCode = data.siteCode;
		this.updateSiteCode();
		// data.siteCode? this.caRecord.siteCodeList = [data.siteCode] : [];
		this.lookUpUIElementById.get("caSupplier").isReadOnly = true;
		this.lookUpUIElementById.get("siteCode").isReadOnly = true;
		this.isPoValid = true;
	}

	updateReleaseNum(): void {
		if (this.caRecord && this.caRecord.caPo) {
			this.caRecord.releaseNum = 0;
		} else if (this.caRecord) {
			this.caRecord.releaseNum = null;
		}
		this.dataModified();
	}

	insertPoNumber(): void {
		this.poNumberFindForm.loadComponent().then(element => {
			element.showFindForm(this, true);
		});
	}

	dataModified() {
		this.userAcceptedAllWarnings = false;
		this.userAcceptedClientWarnings = false;
		this.domain.setIsCaUpdating(true);
		//Lock the record
		if (this.domain.lockedSn != this.caRecord.casn) {
			super.lockCa(this.caRecord.casn);
		}
	}

	poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent): void {
		if (this.caRecord) {
			this.caRecord.caPo = selectedRow[0].poNumber;
			this.caRecord.caLn = selectedRow[0].poLine;
			this.caRecord.releaseNum = selectedRow[0].releaseNum;
			this.caRecord.caCommodity = selectedRow[0].commodity;
			this.caRecord.productGroup = selectedRow[0].partGroup;
			this.caRecord.caPn = selectedRow[0].partNumber;
			this.caRecord.caSupplier = selectedRow[0].supplier;
			this.caRecord.siteCode = selectedRow[0].siteCode;
			this.loadPartNumberDetails(this.caRecord.caPn);
			this.updateSiteCode();
			this.dataModified();
			// this.focusId = "caPo";
			// this.doFocus();
		}
	}

	loadPartNumberDetails(partNumber: string): void {
		if (partNumber) {
			let params = {
				"partNumber": partNumber,
				"businessUnit": this.userData.businessUnit
			};
			this.caIdentificationService.getItemMaster(params).subscribe(data => {
				if (data.itemMaster) {
					this.partInfoFromItemMaster(data.itemMaster);
				}
			});
		}
	}

	partInfoFromItemMaster(rec: ItemMasterDTO, flowableCustomElements?: CaCustomData[]): void {
		if (this.caRecord) {
			this.caRecord.caBuyer = rec.partBuyer;
			this.caRecord.planner = rec.partPlanner;
			this.caRecord.caPn = rec.partNumber;
			this.caRecord.partDescription = rec.partDesc;
			this.caRecord.caPnRev = rec.partRevision;
			this.caRecord.caCommodity = rec.commRefNum;
			this.caRecord.caModelNumber = rec.modelNumber;
			this.caRecord.caPartCriticality = rec.partCriticalityCode;
			// this.caRecord.partFamily = rec.partFamily;
			this.caRecord.mslLevel = rec.mslLevel;
			// this.caRecord.unitOfMeasure = rec.unitOfMeasure;
			this.caRecord.productGroup = rec.partGroup;
			this.caRecord.productSubgroup = rec.productSubgroup;
			this.caRecord.caEndItemSn = rec.endingSerialNumber;
			this.caRecord.caDrawNum = rec.drawingNumber;
			this.caRecord.caPnCost = rec.partStdCost;
		}
		if (flowableCustomElements && flowableCustomElements.length > 0) {
			flowableCustomElements = flowableCustomElements.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
			this.assignCustomDataToElement(flowableCustomElements, false, null, "G", true);
		}
	}

	openSupPartFindForm(): void {
		this.focusId = 'caSupPn';
		this.alternateFindForm.loadComponent().then(element => {
			element.showFindForm(false, this.caRecord.caPn);
		});
	}

	openMfgPartFindForm(): void {
		this.focusId = 'mfgPartNumber';
		this.alternateFindForm.loadComponent().then(element => {
			element.showFindForm(false, this.caRecord.caPn);
		});
	}

	alternatePartGridClickOK(selectedRow: AlternatePartFindFormEvent): void {
		if (this.focusId == 'caSupPn') {
			this.caRecord.caSupPn = selectedRow[0].supplierPartNumber;
			this.dataModified();
		} else if (this.focusId == 'mfgPartNumber') {
			this.caRecord.mfgPartNumber = selectedRow[0].mfgPartNumber;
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
		if (this.caRecord) {
			//To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
			this.caRecord.caSupplier = supplierRowData[0].supplierNumber;
			// this.focusId = "caSupplier";
			// this.doFocus();
			if (supplierRowData[0] && supplierRowData[0].siteCode) {
				this.caRecord.siteCode = supplierRowData[0].siteCode;
			} else {
				this.caRecord.siteCode = "";
			}
			this.dataModified();
		}
	}

	openLocationFindForm(): void {
		this.locationFindForm.loadComponent().then(element => {
			let findFormParams = {
				"moduleType": "CA",
			};
			element.showFindForm(findFormParams);
		});
	}

	locationFindFormGridClickOK(selectedRow: LocationFindFormEvent): void {
		if (this.caRecord && selectedRow[0]) {
			this.caRecord.caLocation = selectedRow[0].locateCode;
			this.dataModified();
			// this.focusId = "caLocation";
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
			this.caRecord.workSupervisor = rows[0].loginId;
		} else if (this.loginIdFormType == "owner") {
			this.caRecord.owner = rows[0].loginId;
			this.isOwnerValid = true;
		}
		this.dataModified();
	}

	openWorkCenterFindForm(): void {
		this.workCenterFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	workCenterFindFormGridClickOK(selectedRow: WorkCenterFindFormEvent): void {
		if (this.caRecord && selectedRow[0]) {
			this.caRecord.workCenter = selectedRow[0].workCenter;
			this.caRecord.workCenterDesc = selectedRow[0].wcDesc;
			this.dataModified();
			// this.focusId = "workCenter";
			// this.doFocus();
		}
	}

	openWorkOrderFindForm(): void {
		this.workOrderFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	selectWorkOrderFind(selectedRow: WorkOrderFindFormEvent): void {
		if (this.caRecord && selectedRow[0]) {
			this.caRecord.workOrder = selectedRow[0].workOrder;
			this.caRecord.caPn = selectedRow[0].partNumber;
			this.caRecord.caProject = selectedRow[0].project;
			// this.caRecord.caQtyNc = selectedRow.orderQty; // DDD: 38097 - Greg does not want qty populated from WO
			this.lookupPartNumber();
			// this.focusId = "workOrder";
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
			this.associatedPartNumbersList.forEach(item => {
				if (this.selectedAssociatedPN.caAssociatedParts.caAssociatedPartsPk != item.caAssociatedParts.caAssociatedPartsPk
					&& item.caAssociatedParts.partNumber == selectedRow[0].partNumber) {
					flag = true;
				}
			});
			if (flag || this.caRecord.caPn == selectedRow[0].partNumber) {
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
				this.partInfoFromItemMaster(selectedRow[0] as ItemMasterDTO);
			}
			this.dataModified(); ``
			// this.focusId = "caPn";
			// this.doFocus();
		}
	}

	getWorkOrder() {
		if (this.caRecord.workOrder) {
			let params = {
				"workOrder": this.caRecord.workOrder,
				"businessUnit": this.userData.businessUnit
			};
			this.caIdentificationService.getWorkOrder(params).subscribe(data => {
				if (data.workOrder) {
					this.caRecord.caPn = data.workOrder.partNumber;
					this.caRecord.caProject = data.workOrder.project;
					// this.caRecord.caQtyNc = data.workOrder.orderQty; // DDD: 38097 - Greg does not want qty populated from WO
					this.lookupPartNumber();
				}
			});
		}
	}

	lookupPartNumber() {
		if (this.caRecord && this.caRecord.caPn) {
			let params = {
				"partNumber": this.caRecord.caPn,
				"businessUnit": this.userData.businessUnit,
				"fetchFlowableCustomElements": true
			};
			this.caIdentificationService.getItemMaster(params).subscribe(data => {
				if (data.itemMaster) {
					this.partInfoFromItemMaster(data.itemMaster, data.flowableCustomElements);
				}
				this.dataModified();
			});
		} else {
			this.partInfoFromItemMaster({});
		}
	}

	openProductGroupFindForm(): void {
		this.productGroupFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent): void {
		if (this.caRecord) {
			this.caRecord.productGroup = selectedRow[0].productGroup;
			this.dataModified();
			// this.focusId = "productGroup";
			// this.doFocus();
		}
	}

	openProductSubGroupFindForm(): void {
		this.productSubGroupFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	productSubGroupFindFormGridClickOK(selectedRow: ProductSubGroupFindFormEvent): void {
		if (this.caRecord) {
			this.caRecord.productSubgroup = selectedRow[0].productSubgroup;
			this.dataModified();
			// this.focusId = "productSubgroup";
			// this.doFocus();
		}
	}

	openContractFindForm(): void {
		this.contractFindForm.loadComponent().then(element => {
			element.showFindForm(false);
		});
	}

	contractFindFormGridClickOK(selectedRow: ContractFindFormEvent): void {
		if (this.caRecord) {
			this.caRecord.caContract = selectedRow[0].contract;
			if (selectedRow[0].project) {
				this.caRecord.caProject = selectedRow[0].project;
			}
			this.dataModified();
			// this.focusId = "caContract";
			// this.doFocus();
		}
	}

	openFactoryFindForm(): void {
		this.factoryFindForm.loadComponent().then(element => {
			element.showFindForm("CA", false);
		});
	}

	factoryFindFormGridClickOK(selectedRow: FactoryFindFormEvent): void {
		if (this.caRecord) {
			this.caRecord.caFactoryCode = selectedRow[0].factoryCode;
			this.dataModified();
			// this.focusId = "caFactoryCode";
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
			findFormParams.project = this.caRecord.caProject ? this.caRecord.caProject : '';
			element.showFindForm(findFormParams);
		});
	}

	programFindFormGridClickOK(selectedRow: ProgramFindFormEvent): void {
		if (this.caRecord) {
			this.caRecord.caProgramcode = selectedRow[0].programCode;
			this.dataModified();
			// this.focusId = "caProgramcode";
			// this.doFocus();
		}
	}

	openProjectFindForm(): void {
		this.projectFindFormComponent.loadComponent().then(element => {
			element.showFindForm();
		});
	}

	projectFindFormGridClickOK(selectedRow: ProjectFindFormEvent): void {
		if (this.caRecord) {
			this.populateProjectRelatedFields(selectedRow[0]);
			// this.focusId = "caProject";
			// this.doFocus();
		}
	}

	openCustomerFindForm(): void {
		this.customerFindForm.loadComponent().then(element => {
			element.showFindForm(null, false);
		});
	}

	customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
		if (this.caRecord) {
			this.caRecord.customerNumber = selectedRow[0].customer;
			this.dataModified();
			// this.focusId = "customerNumber";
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

	populateProjectRelatedFields(projectRecord: GProject): void {
		if (this.caRecord) {
			this.caRecord.caProject = projectRecord.project;
			this.caRecord.caPriority = projectRecord.priorityRating;
			this.caRecord.caProjectDesc = projectRecord.projectDesc;
			if (projectRecord.contract) {
				this.caRecord.caContract = projectRecord.contract;
			}
			this.dataModified();
		}
	}

	extensionDateModified() {
		this.dataModified();
		this.dateExtendedComments = "";
		if (this.caType.promptDateExtendedComment == "T" && !isNullOrUndefined(this.caRecord.caExtension)) {
			showModal('#addCommentsCaIdent');
		}
	}

	changeWorkCenter(): void {
		this.dataModified();
		if (this.caRecord.workCenter && this.caRecord.workCenter != "" && this.caRecord.workCenter != null) {
			let params: WorkCenterListRequestDTO = {
				"workCenter": this.caRecord.workCenter,
				"businessUnit": this.userData.businessUnit
			};
			this.caIdentificationService.findWorkCenterList(params).subscribe(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					if (data.workCenterList && data.workCenterList.length > 0) {
						this.caRecord.workCenterDesc = data.workCenterList[0].wcDesc;
					} else {
						this.caRecord.workCenterDesc = "";
					}
				}
			});
		} else {
			this.caRecord.workCenterDesc = "";
		}
	}

	supplierDrillDownOpen(): void {
		if (this.caRecord) {
			this.showInfoDrilldownFrom(this.caRecord.caSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.caRecord.siteCode);
		}
	}

	partNumberDrillDownOpen(): void {
		if (this.caRecord) {
			this.showInfoDrilldownFrom(this.caRecord.caPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
		}
	}

	ownerDrillDownOpen(): void {
		if (this.caRecord) {
			this.showInfoDrilldownFrom(this.caRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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
		if (this.caRecord) {
			this.showInfoDrillDown(this.vari[0].WORK_SUPERVISOR, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caRecord.workSupervisor,
				businessUnit: this.caRecord.businessUnit
			});
		}
	}

	drilldownBuyer(): void {
		if (this.caRecord) {
			this.showInfoDrillDown(this.vari[0].PART_BUYER, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.BUYER,
				drilldownValue: this.caRecord.ncBuyer,
				businessUnit: this.caRecord.businessUnit
			});
		}
	}

	drilldownPlanner(): void {
		if (this.caRecord) {
			this.showInfoDrillDown(this.vari[0].PART_PLANNER, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.PLANNER,
				drilldownValue: this.caRecord.planner,
				businessUnit: this.caRecord.businessUnit
			});
		}
	}

	drilldownCaInspector(): void {
		if (this.caRecord) {
			this.showInfoDrillDown(this.vari[0].AUTHOR, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caRecord.caInspector,
				businessUnit: this.caRecord.businessUnit
			});
		}
	}

	drilldownWhoModified(): void {
		if (this.caRecord) {
			this.showInfoDrillDown(this.vari[0].REVISED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caRecord.whoModified,
				businessUnit: this.caRecord.businessUnit
			});
		}
	}

	drillDownOwner(): void {
		this.showInfoDrilldownFrom(this.caRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
	}

	getAllAttachmentBarSettings() {
		let attachmentSettingsArray = [];
		this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.quantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.partView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		return attachmentSettingsArray.filter(settings => settings);
	}

	changeSelectedRowAssociatedPartNumbersList(index?: any) {
		if (index >= 0) {
			let dataGrid = this.associatedPartListGrid.getGridInstance();
			dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
		}
	}

	openAssociatedPartNumbersModal() {
		this.addingAssociatedPN = false;
		this.associatedPartNumbersListContainer = this.enums.ASSOCIATED_PART_NUMBERS_LIST_GRID_CONTAINER;
		this.associatedPartNumbersListGenericName = this.enums.ASSOCIATED_PART_NUMBERS_LIST_GRID_GENERIC_NAME;
		this.associatedPartNumbersGridConfig = this.getAssociatedPartNumbersGridConfig();
		let params = {
			"casn": this.caRecord.casn,
			"businessUnit": this.caRecord.businessUnit
		};
		if (params.casn && params.businessUnit) {
			this.caIdentificationService.getCaAssociatedPartNumbersList(params).subscribe(data => {
				if (data.message) {
					let warningMessage = this.getVariMessage(data.message);
					this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.associatedPartNumbersList = data.caAssociatedPartsList ? data.caAssociatedPartsList : [];
					this.associatedPartNumbersListBeforeInsert = lodash.cloneDeep(this.associatedPartNumbersList);
					showModal('#associatedPartNumbersModal');
				}
			});
		}
	}

	getAssociatedPartNumbersGridConfig(): TipGridConfig<CaAssociatedPartsDTO> {
		let self = this;
		let gridConfig = GridComponent.getGridDefaultConfig(this.associatedPartNumbersListContainer);
		gridConfig.columns = this.caIdentificationService.getAssociatedPartNumbersColumns(this.vari[0], this);
		gridConfig.editing = {
			"mode": 'cell',
			"allowUpdating": this.domain.userHasEditAccess && this.domain.relatedCaTypeAllowsEdit
		};
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			superOnContentReady(e);
			this.associatedPartNumbersListResult = e.component.getVisibleRows().map(row => row.data);
			if (this.associatedPartNumbersListResult && this.associatedPartNumbersListResult.length > 0) {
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
			}
		};
		gridConfig.onSelectionChanged = (e) => {
			if (!this.addingAssociatedPN) {
				this.selectedAssociatedPN = e.selectedRowsData[0];
				this.origSelectedAssocPn = lodash.cloneDeep(this.selectedAssociatedPN);
				this.associatedPNRowIndex = this.associatedPartNumbersListResult.indexOf(e.selectedRowsData[0]);
			} else {
				this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
			}
		};
		gridConfig.onCellClick = (e) => {
			if (this.addingAssociatedPN) {
				return;
			} else {
				this.associatedPNRowIndex = this.associatedPartNumbersListResult.indexOf(e.data);
				this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
			}
		};
		gridConfig.onEditingStart = (e) => {
			let index = this.associatedPartNumbersListResult.indexOf(e.data);
			if (!this.caRecord || (this.caRecord.caStatus !== 'NEW' && !((this.caRecord.caStatus == 'WA' || this.caRecord.caStatus == 'WCL' || this.caRecord.caStatus == 'CLS')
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
		this.selectedAssociatedPN = this.associatedPartNumbersListResult[0];
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	goLastAssociatedPN() {
		this.associatedPNRowIndex = this.associatedPartNumbersListResult.length - 1;
		this.selectedAssociatedPN = this.associatedPartNumbersListResult[this.associatedPNRowIndex];
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	goBackAssociatedPN() {
		this.associatedPNRowIndex--;
		this.selectedAssociatedPN = this.associatedPartNumbersListResult[this.associatedPNRowIndex];
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	goNextAssociatedPN() {
		this.associatedPNRowIndex++;
		this.selectedAssociatedPN = this.associatedPartNumbersListResult[this.associatedPNRowIndex];
		this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
	}

	disablePrevAssociatedPN() {
		return (this.associatedPartNumbersListResult && (this.associatedPartNumbersListResult.length < 2 || this.associatedPNRowIndex == 0)) || this.addingAssociatedPN;
	}

	disableNextAssociatedPN() {
		return (this.associatedPartNumbersListResult
			&& (this.associatedPartNumbersListResult.length < 2
				|| this.associatedPNRowIndex == this.associatedPartNumbersListResult.length - 1))
			|| this.addingAssociatedPN;
	}

	disableDeleteAssociatedPN() {
		return (this.associatedPartNumbersListResult && this.associatedPartNumbersListResult.length == 0) || this.addingAssociatedPN;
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
		this.associatedPartNumbersList = lodash.clone(this.associatedPartNumbersListBeforeInsert);
		this.associatedPNRowIndex = 0;
		if (this.associatedPartNumbersListResult.length > 0) {
			this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
		}
	}

	addNewAssociatedPN() {
		this.selectedAssociatedPN = {
			"partDescription": "",
			"partRevision": "",
			"caAssociatedParts": {
				"casn": this.caRecord.casn,
				"businessUnit": this.userData.businessUnit,
				"partNumber": ""
			}
		};
		this.addingAssociatedPN = true;
		this.associatedPartNumbersList.push(this.selectedAssociatedPN);
		this.associatedPNRowIndex = this.associatedPartNumbersList.length - 1;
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
					this.associatedPartNumbersListResult[this.associatedPNRowIndex] = data.caAssociatedPartsDTO;
					this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
					let idx = this.associatedPartNumbersList.findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
					if (idx != -1) {
						this.associatedPartNumbersList[idx] = data.caAssociatedPartsDTO;
					}
					this.associatedPartNumbersListBeforeInsert = lodash.clone(this.associatedPartNumbersList);
				}
			});
		}, 0);
	}

	deleteAssociatedPN() {
		let params = {
			"caAssociatedPartsDTO": this.selectedAssociatedPN,
			"businessUnit": this.caRecord.businessUnit
		};
		this.caIdentificationService.deleteCaAssociatedPartNumber(params).subscribe(data => {
			if (data.message) {
				let warningMessage = this.getVariMessage(data.message);
				this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			} else {
				let idx = this.associatedPartNumbersList.findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
				if (idx != -1) {
					this.associatedPartNumbersList.splice(idx, 1);
				}
				idx = this.associatedPartNumbersListResult.findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
				if (idx != -1) {
					this.associatedPartNumbersListResult.splice(idx, 1);
				}

				this.associatedPNRowIndex = 0;
				if (this.associatedPartNumbersListResult.length > 0) {
					this.selectedAssociatedPN = this.associatedPartNumbersListResult[0];
					this.changeSelectedRowAssociatedPartNumbersList(this.associatedPNRowIndex);
				}
				this.associatedPartNumbersListBeforeInsert = lodash.clone(this.associatedPartNumbersList);
			}
		});
	}

	openZoomMemoFormIdent: TipQaUiEvent = (e, element) => {
		this.zoomElement = element;
		this.zoomMemoForm.openZoomMemoForm(element)
	}

	updateFactoryList() {
		this.caRecord.factoryList = [];
		this.domain.factoryListCache = this.domain.factoryListCache ? this.domain.factoryListCache : {};
		if (this.caType) {
			let params = {
				"caType": this.caType.type,
				"caTypeRev": this.caType.typeRev,
				"loginId": this.userData.loginId,
				"businessUnit": this.userData.businessUnit,
			};
			let key = JSON.stringify(params);
			if (this.domain.factoryListCache[key]) {
				this.caRecord.factoryList = this.domain.factoryListCache[key];
			} else {
				this.caIdentificationService.getCaFactoryCodes(params)
					.subscribe(data => {
						let message = data.message;
						if (message) {
							if (message.indexOf("exception") >= 0) {
								this.warningMessage = message;
							} else {
								this.warningMessage = this.vari[0][message];
							}
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						} else {
							this.caRecord.factoryList = data.factoryCodes;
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
					this.caRecord.locationCodeList = data.locationCodesStringList;
					this.domain.locationCodeList = data.locationCodesStringList;
					this.caRecord.locationCodeList.sort();
				}
			});
		} else {
			this.caRecord.locationCodeList = this.domain.locationCodeList;
			this.caRecord.locationCodeList.sort();
		}
	}

	updateSiteCode(lookUpArrayIsReady: boolean = false): void {
		if (this.caRecord) {
			if (this.userData.restrictSupplier) {
				this.caRecord.siteCodeList = [""];
				let caSupplier = this.caRecord.caSupplier;
				for (var i in this.userData.supplierSiteCodeMap[caSupplier]) {
					this.caRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[caSupplier][i]);
				}
				this.caRecord.siteCodeList.sort();
				if (lookUpArrayIsReady) {
					//Auto select the supplier if there is only one to select and then lock the field
					if (this.caRecord.supplierList.length == 1 && this.caRecord.siteCodeList.length == 1) {
						this.caRecord.siteCode = this.caRecord.siteCodeList[0];
						this.lookUpUIElementById.get("siteCode").isReadOnly = true;
					} else {
						//Auto select default site code if there is multiple available in list when no Site Code is present or creating new CA record
						if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T'
							&& this.caRecord.siteCodeList.indexOf(this.userData.restrictSupplierSite) > -1
							&& (!this.caRecord.siteCode || this.domain.getIsCaCreating())) {
							this.caRecord.siteCode = this.userData.restrictSupplierSite;
						}
					}
				}
				//Clear the sitecode on supplier number change
				if (this.caRecord.siteCodeList && this.caRecord.siteCode && this.caRecord.siteCodeList.indexOf(this.caRecord.siteCode) < 0) {
					this.caRecord.siteCode = "";
				}
				if (isNullOrUndefined(this.caRecord.siteCode)) {
					this.caRecord.siteCode = "";
				}
			} else {
				this.validateSupplierAndGetSiteCodes();
			}
		}
	}

	validateSupplierAndGetSiteCodes(): void {
		if (this.caRecord && this.caRecord.caSupplier) {
			let params = {
				"businessUnit": this.userData.businessUnit,
				"supplier": this.caRecord.caSupplier
			};
			this.caIdentificationService.validateSupplier(params).subscribe(data => {
				this.caRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
				if (this.caRecord.siteCodeList && this.caRecord.siteCode && this.caRecord.siteCodeList.indexOf(this.caRecord.siteCode) < 0) {
					this.caRecord.siteCode = "";
				}
				if (isNullOrUndefined(this.caRecord.siteCode)) {
					this.caRecord.siteCode = "";
				}
			});
		}
	}

	updatefracasIdentifierList(): void {
		let self = this;
		if (this.caType && this.caType.validateFracasIdentifier != 'V') {
			this.caRecord.fracasIdentifierList = [""];
		} else {
			this.caRecord.fracasIdentifierList = [];
		}

		if (!super.objectIsEmpty(this.caData) && this.caData.gfracasIdentifierList) {
			this.caData.gfracasIdentifierList.forEach(function (code) {
				self.caRecord.fracasIdentifierList.push(code.fracasIdentifier);
			});
			self.caRecord.fracasIdentifierList.sort();
		} else {
			let params = {
				"rStatus": "A",
				"businessUnit": this.userData.businessUnit
			};
			this.dataService.getFracasIdentifierList(params).then(data => {
				if (data.data.message) {
					this.warningMessage = data.data.message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					data.data.fracasIdentifierStringList.forEach(function (code) {
						self.caRecord.fracasIdentifierList.push(code);
					});
				}
			});
		}
	}

	updatePartCriticalityList(): void {
		let self = this;
		this.caRecord.partCriticalityList = [""];

		if (!super.objectIsEmpty(this.caData) && this.caData.gpartCriticalityList) {
			this.caData.gpartCriticalityList.forEach(function (code) {
				self.caRecord.partCriticalityList.push(code.partCriticalityCode);
			});
		} else {
			let params = {
				"businessUnit": this.userData.businessUnit,
				"rStatus": "A"
			};
			this.dataService.listPartCriticalities(params).then(result => result.data).then(data => {
				if (data.partCriticalityList) {
					this.caData.gpartCriticalityList = data.partCriticalityList;
					data.partCriticalityList.forEach(code => {
						self.caRecord.partCriticalityList.push(code.partCriticalityCode);
					});
				}
			});
		}
		self.caRecord.partCriticalityList.sort();
	}

	isAssociatedPartFindFormEnable() {
		return (this.caRecord.caStatus == 'NEW' || ((this.caRecord.caStatus == 'WA' || this.caRecord.caStatus == 'WCL' || this.caRecord.caStatus == 'CLS')
			&& this.caType && this.caType.editAssocPartsWoReverse == 'T')) && this.domain.userHasEditAccess && this.domain.relatedCaTypeAllowsEdit;
	}

	getDefaultContacts(): void {
		if (this.caRecord && this.caRecord.caSupplier) {
			let params = {
				"supplier": this.caRecord.caSupplier,
				"siteCode": isNullOrEmpty(this.caRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord.siteCode,
				"businessUnit": this.caRecord.businessUnit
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
}