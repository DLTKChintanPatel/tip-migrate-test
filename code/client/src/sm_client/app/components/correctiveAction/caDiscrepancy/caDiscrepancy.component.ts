import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, effect, signal, untracked, viewChild, viewChildren } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import * as lodash from 'lodash';
import { CaLineItem, CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CaData, CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaPwadmin } from "src/sm_client/app/common/dataservice/domain/caPwadmin.model";
import { CaDiscrepancyService } from "./caDiscrepancy.service";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { stripTagsAndWhitespaceFromHTML } from "src/sm_client/app/utils/stringUtils";
import { AcIds } from "src/sm_client/app/common/dataservice/domain/acIds.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent,gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GStandardText } from "src/sm_client/app/common/dataservice/domain/gStandardText.model";
import { DxHtmlEditorComponent, DxTextBoxModule } from "devextreme-angular";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { CaProcessRequestDTO } from "src/sm_client/app/common/dataservice/dto/caProcessRequestDTO.model";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { Ca6mPopUpComponent } from "../ca6mPopUp/ca6mPopUp.component";
import { SupplierRecoveryDocTypeResponseDTO } from "src/sm_client/app/common/dataservice/dto/supplierRecoveryDocTypeResponseDTO.model";
import { CaSupplierRecoveryPopUpComponent, CaSupRecPopUpInitParamType } from "../caSupplierRecoveryPopUp/caSupplierRecoveryPopUp.component";
import { CaTypeHist } from "src/sm_client/app/common/dataservice/domain/caTypeHist.model";
import { getAdditionalDmWhereUsedData, prepareSingularMessage } from "src/sm_client/app/utils/tipUtils";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { StandardTextListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model";
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { TipQaUiSignalComponent } from "../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";

@Component({
	selector: 'ca-discrepancy',
	templateUrl: './caDiscrepancy.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAdminUiDrawerComponent,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        TipZoomMemoFormComponent,
        DataSegmentFindFormComponent,
        ReassigneeFindFormComponent,
        Ca6mPopUpComponent,
        CaSupplierRecoveryPopUpComponent,
        TipValidationTypeInfoComponent,
		TipQaUiSignalComponent,
		TipUiSortableComponent,
		TipValidationTypeInfoComponent,
		TipAttachmentBarComponent,
		DataSegmentFindFormComponent,
		DxTextBoxModule
    ]
})
export class CaDiscrepancyComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	// Removed duplicates: caData, caRecord, caPwadmin, caTypeListGridContainer, caTypeListConfigGenericName - already in base class
	currentLetterScope = signal<{ currentNumber?: number; letterHighest?: string; }>({ "currentNumber": -1, "letterHighest": "" });
	canEditWithoutReverse = signal<boolean>(false);
	canEditThisStatus = signal<boolean>(false);
	defaultContacts: SupplierContactDTO[] = [];
	userAcceptedAllWarnings = signal<boolean>(false);
	disStdTextElement: any;
	discrepancyAttachSettings: TipAttachmentSettings;
	eraAttachSettings: TipAttachmentSettings;
	containmentAttachSettings: TipAttachmentSettings;
	riskAssessmentAttachSettings: TipAttachmentSettings;
	standardTextAttachSettings: TipAttachmentSettings;
	closureAttachmentSettings: TipAttachmentSettings;
	generalView = signal<TipQaUiElement[]>([]);
	responseActionView = signal<TipQaUiElement[]>([]);
	containmentActionView = signal<TipQaUiElement[]>([]);
	riskAssessmentView = signal<TipQaUiElement[]>([]);
	popupView = signal<TipQaUiElement[]>([]);
	sortableOptionsGeneralView: TipUiSortableOptions;
	sortableOptionsResponseActionView: TipUiSortableOptions;
	sortableOptionsContainmentActionView: TipUiSortableOptions;
	sortableOptionsRiskAssessmentView: TipUiSortableOptions;
	sortableOptionsPopupView: TipUiSortableOptions;
	standardTextGridContainer: string = 'standardTextGridContainer';
	standardTextGridConfig: TipGridConfig<GStandardText>;
	standardTextGridData = signal<GStandardText[]>([]);
	caDiscrepancyData: CaData;
	acceptedDescFailLetterList: any;
	caLineItemOrig: CaLineItem;
	lookUpFieldsForWarning: string[] = [];
	standardTextModalValue: string;
	standardTextAttachTemplate: number;
	warningYesNoMessage: string;
	descValidFailedLetter: string;
	loginIdContainer: string;
    loginIdGridConfig: TipGridConfig<AcIds>;
	continueWithoutSaving = signal<boolean>(false);
	closureCommentsModel: string;
    prevClsAttachGrp: number;
	reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
	ca6mPopUpFindForm = new LazyLoadedChildHelper<Ca6mPopUpComponent>();

    elementComponentList = viewChildren<TipQaUiComponent>(TipQaUiComponent);
	forceLoginIdListGrid = viewChild<GridComponent>('forceLoginIdListGrid');
	caTypeUpdateListGrid = viewChild<GridComponent>('caTypeUpdateListGrid');
	adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
	private _zoomMemoFormSignal = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
	private zoomMemoFormSignal = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
	caSupplierRecoveryPopupCodes: SupplierRecoveryDocTypeResponseDTO[];
	caSupplierRecoveryPopUpLoaded: boolean;
	dataSegmentFindFormInit = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
	reassignFindFormInit = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);
	standardTextAttachment = viewChild<TipAttachmentBarComponent>("standardTextAttachment");
	closureAttachment = viewChild<TipAttachmentBarComponent>("closureAttachment");
    standardTextComments = viewChild<DxHtmlEditorComponent>("standardTextComments");
	closureComments = viewChild<DxHtmlEditorComponent>("closureComments");
    ca6mPopUpFindFormInit = viewChild<Ca6mPopUpComponent>(Ca6mPopUpComponent);
	caSupplierRecoveryPopUpComponent = viewChild<CaSupplierRecoveryPopUpComponent>(CaSupplierRecoveryPopUpComponent);

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public caTypeDomain: CaTypeDomain, public correctiveActionService: CorrectiveActionService, private caDiscrepancyService: CaDiscrepancyService, router: Router, private cdr: ChangeDetectorRef) {
        super('caDiscrepancy', domain, tipSharedService, notificationService, correctiveActionService, router);

		this.caData.set(this.domain.getCaData());
        this.caDataCopy.set(lodash.cloneDeep(this.domain.getCaData()));
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecord.set(this.caData().caResults);
		this.caTypeDomain = caTypeDomain;
		this.angularDataService = tipSharedService.angularDataService;
		this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.caLineItem.set({});
		// currentLetterScope is already initialized with default values in the property declaration
		this.domain.updateCaType = this.updatecaType.bind(this);

		effect(() => {
			const record = this.caLineItem();

			// Update dataSource with reference equality check to prevent unnecessary object recreation
			this.generalView.update(elements =>
				elements.map(el => {
					if (el.isCustomElement) return el;
					if (el.id === 'letterHighest') return el;
					// Only create new object if dataSource actually changed
					if (el.dataSource === record) return el;
					return {...el, dataSource: record};
				})
			);

			this.riskAssessmentView.update(elements =>
				elements.map(el => {
					if (el.isCustomElement) return el;
					// Only create new object if dataSource actually changed
					if (el.dataSource === record) return el;
					return {...el, dataSource: record};
				})
			);

			this.containmentActionView.update(elements =>
				elements.map(el => {
					if (el.isCustomElement) return el;
					// Only create new object if dataSource actually changed
					if (el.dataSource === record) return el;
					return {...el, dataSource: record};
				})
			);

			this.responseActionView.update(elements =>
				elements.map(el => {
					if (el.isCustomElement) return el;
					// Only create new object if dataSource actually changed
					if (el.dataSource === record) return el;
					return {...el, dataSource: record};
				})
			);

			this.adminDrawerView.update(elements =>
				elements.map(el => {
					if (el.isCustomElement) return el;
					// Only create new object if dataSource actually changed
					if (el.dataSource === record) return el;
					return {...el, dataSource: record};
				})
			);

			this.popupView.update(elements =>
				elements.map(el => {
					if (el.isCustomElement) return el;
					// Only create new object if dataSource actually changed
					if (el.dataSource === record) return el;
					return {...el, dataSource: record};
				})
			);

			// Sync caLineItem changes back to caDiscrepancyData.calineD array
			// Use untracked() to prevent infinite loop (though caDiscrepancyData is not a signal)
			if (record && record.caLetter && this.caDiscrepancyData?.calineD) {
				untracked(() => {
					const index = this.caDiscrepancyData.calineD.findIndex(item => item.caLetter === record.caLetter);
					if (index !== -1) {
						// Replace directly - record should contain complete state from caLineItem signal
						this.caDiscrepancyData.calineD[index] = record;
					}
				});
			}
		}, { allowSignalWrites: true });

		effect(() => {
			const record = this.currentLetterScope();
			this.generalView.update(elements =>
				elements.map(el => el.isCustomElement  ? el : el.id == 'letterHighest' ? {...el, dataSource: record} : el)
			);
		});

		// Effects for setter-based ViewChild properties
		effect(() => {
			const element = this.dataSegmentFindFormInit();
			if (element) {
				this.dataSegmentFindForm.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.reassignFindFormInit();
			if (element) {
				this.reassignFindForm.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.ca6mPopUpFindFormInit();
			if (element) {
				this.ca6mPopUpFindForm.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.zoomMemoFormSignal();
			if (element) {
				this.zoomMemoForm.set(element);
			}
		});
	}

	ngOnInit(): void {
		super.onInit();
		// Initialize base class properties specific to this component
		this.caTypeListGridContainer = "caTypeListGridContainer";
		this.caTypeListConfigGenericName = 'catypelist';
		this.isFromCaUIConfig.set(false);
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
		this.setIsStatusViewOnly(false);
		this.domain.addedNewLine = false;
		this.canEditThisStatus.set(false);
		this.domain.defaultContacts = [];
		if (this.userData.restrictSupplier) {
			this.getDefaultContacts();
		}
		this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();

		if (this.tipSharedService.stateInfoService.getCurrentState().includes('catypeuiconfig')) {
			this.isFromCaUIConfig.set(true);
			this.domain.clearDomainData();

			this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
			this.caType = this.domain.getCaType();
			// this.caTypeOrig = angular.copy(this.caType);

			this.subscribeToEventQueueService(this.caTypeDomain, "CANCEL_CA_TYPE_CHANGES", () => {
				// this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeOrig);
				this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
			});

			this.subscribeToEventQueueService(this.caTypeDomain, "CA_TYPE_RECORD_CHANGED", () => {
				// this.caTypeOrig = angular.copy(this.caTypeDomain.currentSelectedRecord);
			});

			this.subscribeToEventQueueService(this.caTypeDomain, "CA_TYPE_RECORD_CHANGED_CHILD", () => {
				this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
			});
		}

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
			this.domain.clearMemoText();
			this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_SAVE", () => {
			this.saveData(null, null, true);
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_PROCESS", (assignTo) => {
			if (assignTo?.payload?.assignTo && typeof assignTo.payload.assignTo === 'string') {
				this.process(assignTo.payload.assignTo);
			} else {
				this.process();
			}
		});

		this.subscribeToEventQueueService(this.caTypeDomain, "SAVE_CONFIGURATION", () => {
			this.saveConfiguration();
		});

		this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
			this.setLanguageFromUiConfiguration();
		});

        this.subscribeToEventQueueService(this.domain, "TIP_POPUP_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

		this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.domain.clearMemoText();
			this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.caTypeListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.caTypeUpdateListGrid()?.getGridInstance());
		if (this.tipSharedService.stateInfoService.getCurrentState().includes('catypeuiconfig')) {
			this.setLanguageFromUiConfiguration();
		}

		this.disStdTextElement = {
			"id": "tadisstdtext",
			"isReadOnly": true,
			"dataSource": this,
			"bindValue": "standardTextModalValue"
		};
		if (this.isFromCaUIConfig() && this.userData.isWebAdmin) {
			this.adminUiDrawer()?.handleAdminUIPaneOpenClose("CADiscrepancyParentId", false);
		}

		this.userAcceptedAllWarnings.set(false);
		this.setEditorConfigStandardText();
        this.setEditorConfigClosureComments()
		this.activate();
	}

	activate(): void {
		super.activate();
		this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.initAttachmentBars();
		this.initUISortingOptions();
		this.loadCADiscrepancyData();
	}

	/** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
	initUISortingOptions(): void {
		this.sortableOptionsAdminDrawer = {
			"stop": () => {
				this.updatecaType;
			},
			"receive": () => {
				this.receiving = true;
			},
			"update": () => {
				uiLayoutUtils.checkValidationType(this.adminDrawerView(), this.receiving, this.updatecaType.bind(this));
			}
		};
		this.sortableOptionsGeneralView = this.getSortableOptionsProperties(this.generalView(), this.updatecaType.bind(this));
		this.sortableOptionsResponseActionView = this.getSortableOptionsProperties(this.responseActionView(), this.updatecaType.bind(this));
		this.sortableOptionsContainmentActionView = this.getSortableOptionsProperties(this.containmentActionView(), this.updatecaType.bind(this));
		this.sortableOptionsRiskAssessmentView = this.getSortableOptionsProperties(this.riskAssessmentView(), this.updatecaType.bind(this));
		this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView(), this.updatecaType.bind(this));

		this.sortableOptionsResponseActionView = {
			"disabled": true
		};
		this.sortableOptionsContainmentActionView = {
			"disabled": true
		};
		this.sortableOptionsRiskAssessmentView = {
			"disabled": true
		};
		//Disable drag and drop when accessType is 'N' or 'V'
		if (!this.userData.isWebAdmin || !this.isFromCaUIConfig() || this.isViewOnlyUIConfig()) {
			this.sortableOptionsAdminDrawer = {
				"disabled": true
			};
			this.sortableOptionsGeneralView = {
				"disabled": true
			};
			this.sortableOptionsPopupView = {
				"disabled": true
			};
		}
	}

	initAttachmentBars(): void {
		let isViewOnly = this.isFromCaUIConfig() || this.isViewOnlyUIConfig();
		this.discrepancyAttachSettings = {
			"isViewOnly": isViewOnly,
			"moduleType": "CA",
			"canInsertAttachment": !isViewOnly,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};
		this.eraAttachSettings = {
			"isViewOnly": isViewOnly,
			"moduleType": "CA",
			"canInsertAttachment": !isViewOnly,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};
		this.containmentAttachSettings = {
			"isViewOnly": isViewOnly,
			"moduleType": "CA",
			"canInsertAttachment": !isViewOnly,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};
		this.riskAssessmentAttachSettings = {
			"isViewOnly": isViewOnly,
			"moduleType": "CA",
			"canInsertAttachment": !isViewOnly,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};
		this.standardTextAttachSettings = {
			"isViewOnly": true,
			"moduleType": "G",
			"canInsertAttachment": false,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};
		this.closureAttachmentSettings = {
			"isViewOnly": isViewOnly,
			"moduleType": "CA",
			"canInsertAttachment": !isViewOnly,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};

		this.setupAttachBars(this.discrepancyAttachSettings);
		this.setupAttachBars(this.eraAttachSettings);
		this.setupAttachBars(this.containmentAttachSettings);
		this.setupAttachBars(this.riskAssessmentAttachSettings);
		this.setupAttachBars(this.standardTextAttachSettings);
		this.setupAttachBars(this.closureAttachmentSettings);
	}

	/**When user click on validation icons for CaType setup, it doesn't update the actual value in CaType object. So we have to manualy update the CaType in domain object */
	updatecaType(): void {
		if (this.caTypeDomain && !this.caTypeDomain.isScreenReadOnly) {
			this.updateCustomElementsValidations();
			const currentCaType = this.caType;
			currentCaType.categoryValidate = this.lookUpUIElementById().get("caCategory")?.validationType;
			currentCaType.defLocValidate = this.lookUpUIElementById().get("defectLocation")?.validationType;
			currentCaType.lockCategoryFld = this.lookUpUIElementById().get("caCategory")?.isLocked ? "T" : "F";
			currentCaType.lockDefLocFld = this.lookUpUIElementById().get("defectLocation")?.isLocked ? "T" : "F";
			currentCaType.lockProcessFld = this.lookUpUIElementById().get("processCode")?.isLocked ? "T" : "F";
			currentCaType.processValidate = this.lookUpUIElementById().get("processCode")?.validationType;
			this.caType = currentCaType;
			this.caTypeDomain.recordEdited = true;
			this.caTypeDomain.saveDataDisable = false;
		}
	}

	setIsStatusViewOnly(disabled, allowProcess: boolean = false): void {
		if (!disabled && this.domain.lockedByOther()) { disabled = true; }
		disabled = disabled || !this.domain.relatedCaTypeAllowsEdit();
		this.isStatusViewOnly = disabled;
		disabled = !allowProcess && disabled;
		if (this.caRecord() && this.caRecord().caStatus != "NEW" || this.domain.getCaPwadmin()?.allowProcNew !== "T") {
			disabled = true;
		}
		this.domain.setProcessEnabled(!disabled);
	}

	setLanguageFromUiConfiguration() {
		const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
		if (lang) {
			this.lang.set(lang);
		}
	}

	loadCADiscrepancyData(): void {
		this.bindDataToScreen();
		if (this.caRecord() && this.caRecord().casn > 0) {
			// super.lockCa( this.caRecord().casn );
			this.domain.setHeaderInfo(this.caRecord());
		}
	}

	/** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
	bindDataToScreen() {
		this.caDiscrepancyData = this.domain.getCaData();
        this.caDataCopy.set(lodash.cloneDeep(this.domain.getCaData()));
		this.loadContainmentTexts();
		// this.caLineItem.set(this.caDiscrepancyData.calineD[0]);
		this.caLineItem.set(this.getCALine('A'));
		// this.formatDate();
		if (!this.objectIsEmpty(this.caLineItem())) {
			this.currentLetterScope.set({
				currentNumber: 0,
				letterHighest: this.getHighestCALine().caLetter
			});
			this.caLineItemOrig = jQuery.extend(true, {}, this.caLineItem());
		} else {
			//Create one if no letter exist
			this.currentLetterScope.update(scope => ({
				...scope,
				currentNumber: -1
			}));
			this.caDiscrepancyData.calineD = [];
			if (this.caRecord()) {
				this.clickAdd();
			}
		}
		// this.formatDate();
		this.loadUILayoutDiscrepancy();
	}

	/** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
	loadUILayoutDiscrepancy() {
		let caTypeObj = this.domain.getCaType();
		this.defaultUiFields(caTypeObj);
		let loadCustomElementPromise = this.loadCustomElements();
		Promise.all([loadCustomElementPromise]).then(() => {
			let caType = this.caRecord() ? this.caRecord().caType : (this.domain.getCaType() ? this.domain.getCaType().type : null);
			let caTypeRev = this.caRecord() ? this.caRecord().typeRev : (this.domain.getCaType() ? this.domain.getCaType().typeRev : null);
			let caTypeBusinessUnit = this.domain.getCaType() ? this.domain.getCaType().businessUnit : null;
			let params: LoadLayoutRequestDTO = {
				"loginId": this.userData.loginId,
				"screenName": this.name,
				"typeCode": caType,
				"typeRev": caTypeRev,
				"businessUnit": caTypeBusinessUnit
			};
			super.loadUILayout(params).then(result => {
				if (result && lodash.isString(result.layoutObject)) {
					let uiLayoutObj = JSON.parse(result.layoutObject);
					if (uiLayoutObj) {
						// TODO: Fix hlog usage - $log.info("Loading custom layout from server");
						let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([uiLayoutObj.generalView, uiLayoutObj.responseActionView, uiLayoutObj.containmentActionView, uiLayoutObj.riskAssessmentView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView]);
						let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView()]);
						if (uiLayoutObj.generalView) {
							this.generalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.responseActionView) {
							this.responseActionView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.responseActionView, this.responseActionView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.containmentActionView) {
							this.containmentActionView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.containmentActionView, this.containmentActionView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.riskAssessmentView) {
							this.riskAssessmentView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.riskAssessmentView, this.riskAssessmentView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.adminDrawerView) {
							this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.popupView) {
							this.popupView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView(), allSavedElements, allDefaultElements));
						}
					}
				} else {
					// TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caType);
					if (result && result.message) {
						// TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
					}
				}

				this.applyMenuItemAccess();
				this.assingViewDataSources(this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView());
				// this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView());
				let combinedArrayOfAllSection = [this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView()];
				this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection));
				if (this.isFromCaUIConfig()) {
					// this.setScreenViewOnly();
					this.setIsStatusViewOnly(true);
					this.uiConfigSetup(); //Only for CaType maintenance
				} else if (this.caRecord()) {
					let isScreenViewOnly = false;
					if (!this.caRecord().caStatus.match(/^(NEW|NA)$/)) {
						this.setScreenViewOnly();
						isScreenViewOnly = true;
					}
					// rjw: following NC pattern as we will be layering in other things like edit without reversing soon
					let userCanEdit = (this.domain.userHasEditAccess && this.caRecord && this.caRecord().caStatus && (this.domain.getIsCaCreating() || !this.caData().recordAlreadyLocked) && this.domain.relatedCaTypeAllowsEdit);
					let canEditWithoutReverse = this.caRecord().caStatus != 'VD' && ((this.caRecord().caStatus != 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRev == 'T') ||
						(this.caRecord().caStatus == 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRevCls == 'T'));
					this.canEditThisStatus.set(userCanEdit && (this.caRecord().caStatus == "NEW" || this.caRecord().caStatus == "NA" || canEditWithoutReverse));
					this.setIsStatusViewOnly(!this.canEditThisStatus() || this.hasEditAccessForContainmentOnly(), this.canEditThisStatus());
					this.canEditWithoutReverse.set(canEditWithoutReverse);
					if (!userCanEdit || !this.canEditThisStatus()) {
						this.setScreenViewOnly();
						isScreenViewOnly = true;
					} else if (this.userData.restrictSupplier) {
						this.isValidUserForSupplierSite(this.caRecord().caSupplier, this.caRecord().siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode, this.caRecord().caWhoResp,
							this.userData.businessUnit, this.enums.MODULE_NAME.CA, this.userData.loginId).then(data => {
								if (!data) {
									this.setScreenViewOnly();
									isScreenViewOnly = true;
								}
							});
					}

					if (!this.canEditThisRecord(this.caRecord())) {
						this.setScreenViewOnly();
						isScreenViewOnly = true;
					}

					if (this.stateParams.autoDisplayPopup82) {
                        this.openPopup82(isScreenViewOnly, this.caRecord(), (this.caType.frcCmpltDisPop === 'T') ? true : false, this.caLineItem().caLetter);
                    }
				}
				this.enableDisableFields();
				this.applyDataSegmentEditLogic();
				if (this.isViewOnlyUIConfig()) {
					uiLayoutUtils.disableValidationIcons(this.adminDrawerView());
					uiLayoutUtils.disableValidationIcons(this.generalView());
					uiLayoutUtils.disableValidationIcons(this.responseActionView());
					uiLayoutUtils.disableValidationIcons(this.containmentActionView());
					uiLayoutUtils.disableValidationIcons(this.riskAssessmentView());
					uiLayoutUtils.disableValidationIcons(this.popupView());
				}
				this.refreshDataSource.update(v => v + 1);
				if (this.caRecord() && this.caRecord().casn > 0) {
					//Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
					this.checkRecordLockStatus(this.caRecord().casn).then(data => {
						if (!this.objectIsEmpty(data)) {
							if (data.message) {
								let warningMessage = this.getVariMessage(data.message);
								this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
							} else if (data.isLocked && this.domain.lockedByOther) {
								this.setScreenViewOnly(true);
								if (data.lockedBy != this.userData.loginId) {
									let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
									this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
								}
							} else {
								if (this.notificationService) {
									this.manageSubscription("CA" + this.caRecord().casn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
								}
							}
						}
					});
				}
				this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
				this.updateViews();
			});
		});
	}

	updateViews(): Promise<void> {
		// TODO: Fix hlog usage - $log.info('updateViews');
		this.caLineItemOrig = jQuery.extend(true, {}, this.caLineItem());
		// Bug 2532902 fix: Wait for custom element data to load before proceeding
		// This prevents data from being saved before it's loaded from the database
		const loadDataPromise = this.loadCustomElementsData(this.caLineItem().caLetter) || Promise.resolve();

		return loadDataPromise.then(() => {
			this.forcedProcessCode();
			this.formatDate();
			this.populateCodes();
			this.discrepancyAttachSettings = { ...this.discrepancyAttachSettings, attachmentGrp: this.caLineItem().attachmentGrp };
			this.eraAttachSettings = { ...this.eraAttachSettings, attachmentGrp: this.caLineItem().eraAttachmentGrp };
			this.containmentAttachSettings = { ...this.containmentAttachSettings, attachmentGrp: this.caLineItem().containAttachmentGrp };
			this.riskAssessmentAttachSettings = { ...this.riskAssessmentAttachSettings, attachmentGrp: this.caLineItem().riskAttachmentGrp };
			// BUG FIX [2655310]: The caLineItem effect creates spread copies of element objects in the view
			// signals. lookUpUIElementById still maps to the original elements (built at layout load time).
			// Updating via lookUpUIElementById would update the originals, not the spread copies that
			// tip-qa-ui holds. Search the current view signals instead so the correct element is updated.
			const allCurrentViews = [
				...this.generalView(),
				...this.responseActionView(),
				...this.containmentActionView(),
				...this.riskAssessmentView(),
				...this.adminDrawerView(),
				...this.popupView()
			];
			const descEl = allCurrentViews.find(el => el.id === "descriptionText");
			if (descEl) descEl.attachmentSettings = this.discrepancyAttachSettings;
			const eraEl = allCurrentViews.find(el => el.id === "eraText");
			if (eraEl) eraEl.attachmentSettings = this.eraAttachSettings;
			const containEl = allCurrentViews.find(el => el.id === "containmentText");
			if (containEl) containEl.attachmentSettings = this.containmentAttachSettings;
			const riskEl = allCurrentViews.find(el => el.id === "riskAssessmentText");
			if (riskEl) riskEl.attachmentSettings = this.riskAssessmentAttachSettings;
			// this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView());
			// this.updateUiElementDataSource();
		this.assingViewDataSources(this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView());
			this.refreshDataSource.update(v => v + 1);
			this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
			setTimeout(() => {
			this.loadMemoTextForLetter(this.caLineItem());
			}, 100);
			this.userAcceptedAllWarnings.set(false);
			this.refreshDataSource.update(v => v + 1);
		});
	}

	updateViewsSave(): void {
		// TODO: Fix hlog usage - $log.info('updateViews');
		this.caDataWasSaved();
		this.caLineItemOrig = jQuery.extend(true, {}, this.caLineItem());
		this.forcedProcessCode();
		this.formatDate();
		this.populateCodes();
        this.getAllAttachments();
		this.assingViewDataSources( this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView() );
		// this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView());
		// this.updateUiElementDataSource();
		// this.loadMemoTextForLetter( this.caLineItem() );
	}

	assingViewDataSources(generalView, responseActionView, containmentActionView, riskAssessmentView, adminDrawerView, popupView) {
		this.assignUILayoutDataSources(generalView);
		this.assignUILayoutDataSources(responseActionView);
		this.assignUILayoutDataSources(containmentActionView);
		this.assignUILayoutDataSources(riskAssessmentView);
		this.assignUILayoutDataSources(adminDrawerView);
		this.assignUILayoutDataSources(popupView);
	}

	/**
	 * Override base class method to properly handle signal-based dataSources
	 * The base implementation assigns this[element.dataSourceName] which for signals
	 * would assign the signal function itself rather than the signal's value
	 */
	override assignUILayoutDataBindSource(element: any) {
		if (!element.dataSourceName) {
			return;
		}

		// Check if the dataSourceName references a signal
		if (element.dataSourceName === 'caLineItem') {
			// For caLineItem signal, assign the current value
			element.dataSource = this.caLineItem();
		} else if (element.dataSourceName === 'currentLetterScope') {
			// For currentLetterScope signal, assign the current value
			element.dataSource = this.currentLetterScope();
		} else {
			// For non-signals, use the default behavior
			super.assignUILayoutDataBindSource(element);
		}
	}

	updateUiElementDataSource(): void {
		let combinedArrayOfAllSection = [this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView()];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

	getAllAttachmentBarSettings() {
		let attachmentSettingsArray = [];
		this.generalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.responseActionView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.containmentActionView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.riskAssessmentView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.popupView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		return attachmentSettingsArray.filter(settings => settings);
	}

	defaultUiFields(caTypeObj?: CaTypeHist) {
		const calineC = this.caLineItem();
		this.adminDrawerView.set([]);
		this.popupView.set([]);
		this.generalView.set([
			{
				"id": "caLetter",
				"elementType": "input",
				"displayLabelID": "LETTER",
				"isVisible": true,
				"isReadOnly": true,
				"width": 'col-xs-6 col-sm-3 col-md-2',
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "caLetter",
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "LETTER"
			},
			{
				"id": "letterHighest",
				"elementType": "input",
				"displayLabelID": "HIGHEST_LETTER",
				"isVisible": true,
				"isReadOnly": true,
				"width": 'col-xs-6 col-sm-3 col-md-2',
                "dataSource": this.currentLetterScope(),
				"dataSourceName": "currentLetterScope",
				"bindValue": "letterHighest",
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "HIGHEST_LETTER"
			},
			{
				"id": "revisedBy",
				"elementType": "mixedcaseinput",
				"displayLabelID": "REVISED_BY",
				"isVisible": true,
				"isReadOnly": true,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "revisedBy",
				"isDrilldown": true,
				"drilldownClickEvent": this.drilldownRevisedBy.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "REVISED_BY_OR_REVIEWED_BY"
			},
			{
				"id": "revisedDate",
				"elementType": "input",
				"displayLabelID": "DATE_REVISED",
				"isVisible": true,
				"isReadOnly": true,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "revisedDate",
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "DATE_REVISED_OR_DATE_REVIEWED"
			},
			{
				"id": "caCategory",
				"elementType": "codeWithDescription",
				"displayLabelID": "CATEGORY_CODE",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"dropdownselection": "caCategoryCode",
				"bindValue": "caCategory",
				"codePropertyName": "category",
				"descriptionPropertyName": "categoryDesc",
				"ngChangeEvent": this.dataModified.bind(this),
				"isLockIconVisible": true,
				"isRequiredIconVisible": false, // true,
				"isLookupIconVisible": true,
				"isNullIconVisible": true,
				"isValidationIconVisible": true,
				"drawRedBorder": false,
				"helpdoc_key": "CATEGORY_CODE"
			},
			{
				"id": "processCode",
				"elementType": "codeWithDescription",
				"displayLabelID": "PROCESS_CODE",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"dropdownselection": "caProcessCode",
				"bindValue": "processCode",
				"codePropertyName": "processCode",
				"descriptionPropertyName": "processDesc",
				"drawRedBorder": false,
				"ngChangeEvent": this.dataModified.bind(this),
				"isLockIconVisible": true,
				"isRequiredIconVisible": false, // true,
				"isLookupIconVisible": true,
				"isNullIconVisible": true,
				"isValidationIconVisible": true,
				"helpdoc_key": "PROCESS_CODE"
			},
			{
				"id": "defectLocation",
				"elementType": "codeWithDescription",
				"displayLabelID": "DEFECT_LOCATION",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "defectLocation",
				"dropdownselection": "caLocationCode",
				"codePropertyName": "defectLocation",
				"descriptionPropertyName": "defectLocDesc",
				"ngChangeEvent": this.dataModified.bind(this),
				"isLockIconVisible": true,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": true,
				"isNullIconVisible": true,
				"isValidationIconVisible": true,
				"helpdoc_key": "DEFECT_LOCATION"
			},
			{
				"id": "d2ProblemDefined",
				"elementType": "checkbox",
				"displayLabelID": "DISCREPANCY_DEFINED",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "d2ProblemDefined",
				"ngChangeEvent": this.dataModified.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false
			},
			{
				"id": "descriptionText",
				"elementType": "attachmentbarWithTextarea",
				"displayLabelID": !lodash.isEmpty(caTypeObj) && caTypeObj.typeStyle == "T"? "D2_DISCREPANCY_DESCRIPTION" : "DISCREPANCY_DESCRIPTION",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "descriptionText",
				"width": "col-xs-12 col-sm-12 col-md-12",
				"attachmentSettings": this.discrepancyAttachSettings,
				"attachmentSaveEvent": this.saveDiscrepancyAttachments.bind(this),
				"ngChangeEvent": this.updateDiscrepancyText.bind(this),
				"zoomMemoEvent": this.openZoomMemoForm.bind(this),
				"disableResize": this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "DESCRIPTION"
			}
		]);

		this.responseActionView.set([
			{
				"id": "eraText",
				"elementType": "attachmentbarWithTextarea",
				"displayLabelID": "ERA_COMMENTS",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "eraText",
				"attachmentSettings": this.eraAttachSettings,
				"attachmentSaveEvent": this.saveEraAttachments.bind(this),
				"ngChangeEvent": this.updateEraText.bind(this),
				"zoomMemoEvent": this.openZoomMemoFormCaDiscripancy.bind(this),
				"disableResize": this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false
			},
			{
				"id": "dateEraComplete",
				"elementType": "input",
				"displayLabelID": "DATA_ERA_COMPLETE",
				"isVisible": true,
				"isReadOnly": true,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "dateEraComplete",
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false
			},
			{
				"id": "eraImplemented",
				"elementType": "checkbox",
				"displayLabelID": "ERA_IMPLEMENTED",
				"isVisible": true,
				"isReadOnly": false,
				"isRequired": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "eraImplemented",
				"ngChangeEvent": this.setResetEra.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false
			},
			{
				"id": "eraPerformedBy",
				"elementType": "input",
				"displayLabelID": "ERA_PERFORMED_BY",
				"isVisible": true,
				"isReadOnly": true,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "eraPerformedBy",
				"isDrilldown": true,
				"drilldownClickEvent": this.drilldownERAPerformedBy.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false
			}
    ]);
		this.containmentActionView.set([
			{
				"id": "containmentText",
				"elementType": "attachmentbarWithTextarea",
				"displayLabelID": "CONTAINMENT_COMMENTS",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "containmentText",
				"attachmentSettings": this.containmentAttachSettings,
				"attachmentSaveEvent": this.saveContainmentAttachments.bind(this),
				"ngChangeEvent": this.updateContainmentText.bind(this),
				"zoomMemoEvent": this.openZoomMemoFormCaDiscripancy.bind(this),
				"disableResize": this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "COMMENTS_GLOBAL"
			},
			{
				"id": "dateContainmentDue",
				"elementType": "date",
				"displayLabelID": "DATE_CONTAINMENT_DUE",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "dateContainmentDue",
				"ngChangeEvent": () => this.dataModified(),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "DATE_CONTAINMENT_DUE"
			},
			{
				"id": "containPerformedBy",
				"elementType": "input",
				"displayLabelID": "CONTAINMENT_PERFORMED_BY",
				"isVisible": true,
				"isReadOnly": true,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "containPerformedBy",
				"isDrilldown": true,
				"drilldownClickEvent": this.drilldownContainPerformedBy.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "PERFORMED_BY"
			},
			{
				"id": "dateContainComplete",
				"elementType": "input",
				"displayLabelID": "DATE_CONTAINMENT_COMPLETE",
				"isVisible": true,
				"isReadOnly": true,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "dateContainComplete",
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "DATE_COMPLETED"
			},
			{
				"id": "containImplemented",
				"elementType": "checkbox",
				"displayLabelID": "CONTAINMENT_IMPLEMENTED",
				"isVisible": true,
				"isReadOnly": false,
				"isRequired": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "containImplemented",
				"ngChangeEvent": this.setResetContainment.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "CONTAINMENT_IMPLEMENTED"
			}
    ]);

		this.riskAssessmentView.set([
			{
				"id": "riskAssessmentText",
				"elementType": "attachmentbarWithTextarea",
				"displayLabelID": "RISK_ASSESSMENT_COMMENTS",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "riskAssessmentText",
				"attachmentSettings": this.riskAssessmentAttachSettings,
				"attachmentSaveEvent": this.saveRiskAssessmentAttachments.bind(this),
				"ngChangeEvent": this.updateRiskAssessmentText.bind(this),
				"zoomMemoEvent": this.openZoomMemoFormCaDiscripancy.bind(this),
				"disableResize": this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "COMMENTS_GLOBAL"
			},
			{
				"id": "riskCompletedBy",
				"elementType": "input",
				"displayLabelID": "RISK_ASSESSMENT_COMPLETED_BY",
				"isVisible": true,
				"isReadOnly": true,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "riskCompletedBy",
				"isDrilldown": true,
				"drilldownClickEvent": this.drilldownRiskCompletedBy.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "COMPLETED_BY"
			},
			{
				"id": "riskAssessmentLevel",
				"elementType": "codeWithDescription",
				"displayLabelID": "RISK_ASSESSMENT_LEVEL",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"dropdownselection": "riskAssessmentList",
				"codePropertyName": "id",
				"descriptionPropertyName": "description",
				"bindValue": "riskAssessmentLevel",
				"ngChangeEvent": this.dataModified.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "RISK_ASSESSMENT_LEVEL"
			},
			{
				"id": "dateRiskCompleted",
				"elementType": "input",
				"displayLabelID": "DATA_RISK_ASSESSMENT_COMPLETED",
				"isVisible": true,
				"isReadOnly": true,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "dateRiskCompleted",
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "COMPLETED"
			},
			{
				"id": "riskCompleted",
				"elementType": "checkbox",
				"displayLabelID": "RISK_ASSESSMENT_COMPLETED",
				"isRequired": true,
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": calineC,
				"dataSourceName": "caLineItem",
				"bindValue": "riskCompleted",
				"ngChangeEvent": this.setResetRiskAssessment.bind(this),
				"isLockIconVisible": false,
				"isRequiredIconVisible": false,
				"isLookupIconVisible": false,
				"isNullIconVisible": false,
				"isValidationIconVisible": false,
				"helpdoc_key": "DATE_COMPLETED"
			}
    ]);

		if (this.isFromCaUIConfig() && this.caTypeDomain) {
			[...this.generalView(),
			...this.responseActionView(),
			...this.containmentActionView(),
			...this.riskAssessmentView()
			]
				.forEach(element => {
					if (element) {
						element.localizationService = this.caTypeDomain.localizationService;
						element.labelEditEnabled = this.userData.isWebAdmin && !this.caTypeDomain.isScreenReadOnly;
					}
				});
		}
	}

	loadMemoTextForLetter(caLineItem) {
		let descriptionMemoReqDto = {
			"moduleType": caLineItem.discrepModuleType || "CA",
			"rStatus": "A",
			"mtsn": caLineItem.discrepMtsn,
			"businessUnit": this.userData.businessUnit
		};

		if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
			let deMemoText = this.domain.getMemoText(descriptionMemoReqDto.mtsn);

			if (deMemoText != null) {
				this.caLineItem().descriptionText = deMemoText;
			} else {
				this.caDiscrepancyService.getMemoText(descriptionMemoReqDto)
					.subscribe(data => {
						this.caLineItem().descriptionText = data.text;
						this.domain.setMemoText(descriptionMemoReqDto.mtsn, data.text);
					});
			}
		} else {
			this.caLineItem().descriptionText = "";
			this.domain.setMemoText(0, "");
		}

		let eraMemoReqDto = {
			"moduleType": "CA",
			"rStatus": "A",
			"mtsn": this.caLineItem().eraMtsn,
			"businessUnit": this.userData.businessUnit
		};

		if (eraMemoReqDto.mtsn != null && eraMemoReqDto.mtsn != 0) {
			let erMemoText = this.domain.getMemoText(eraMemoReqDto.mtsn);

			if (erMemoText != null) {
				this.caLineItem().eraText = erMemoText;
			} else {
				this.caDiscrepancyService.getMemoText(eraMemoReqDto)
					.subscribe(data => {
						this.caLineItem().eraText = data.text;
						this.domain.setMemoText(eraMemoReqDto.mtsn, data.text);
					});
			}
		} else {
			this.caLineItem().eraText = '';
		}

		let containmentMemoReqDto = {
			"moduleType": "CA",
			"rStatus": "A",
			"mtsn": this.caLineItem().containMtsn,
			"businessUnit": this.userData.businessUnit
		};

		if (containmentMemoReqDto.mtsn != null && containmentMemoReqDto.mtsn != 0) {
			let coMemoText = this.domain.getMemoText(containmentMemoReqDto.mtsn);

			if (coMemoText != null) {
				this.caLineItem().containmentText = coMemoText;
			} else {
				this.caDiscrepancyService.getMemoText(containmentMemoReqDto)
					.subscribe(data => {
						this.caLineItem().containmentText = data.text;
						this.domain.setMemoText(containmentMemoReqDto.mtsn, data.text);
					});
			}
		} else {
			this.caLineItem().containmentText = '';
		}

		let riskAssessmentMemoReqDto = {
			"moduleType": "CA",
			"rStatus": "A",
			"mtsn": this.caLineItem().riskMtsn,
			"businessUnit": this.userData.businessUnit
		};

		if (riskAssessmentMemoReqDto.mtsn != null && riskAssessmentMemoReqDto.mtsn != 0) {
			let riMemoText = this.domain.getMemoText(riskAssessmentMemoReqDto.mtsn);

			if (riMemoText != null) {
				this.caLineItem().riskAssessmentText = riMemoText;
			} else {
				this.caDiscrepancyService.getMemoText(riskAssessmentMemoReqDto)
					.subscribe(data => {
						this.caLineItem().riskAssessmentText = data.text;
						this.domain.setMemoText(riskAssessmentMemoReqDto.mtsn, data.text);
					});
			}
		} else {
			this.caLineItem().riskAssessmentText = '';
		}
	}

	forcedProcessCode() {
		if (this.caData().caTypes && this.caData().caTypes.forceProcessDis && this.lookUpUIElementById()) {
			this.lookUpUIElementById().get("processCode").isReadOnly = true;
			this.caLineItem().processCode = this.caData().caTypes.forceProcessDis;
		}
	}

	/** Convert all string date into javascript object to display in UI*/
	formatDate() {
		this.caLineItem().dateContainmentDue = this.caLineItem().dateContainmentDue ? frmtDateToDate(this.caLineItem().dateContainmentDue) : null;
	}

	getIsStatusViewOnly() {
		return this.isStatusViewOnly || super.objectIsEmpty(this.caRecord());
	}

	isMemberOfContainmentGroup(element) {
		return element && this.containmentActionView() && this.containmentActionView().find(e => e.id == element.id);
	}

	populateCodes(): void {
		const caCategoryCode = this.caDiscrepancyData.gcategories
			? [...this.caDiscrepancyData.gcategories].sort((a, b) => (a.category > b.category) ? 1 : -1)
			: [];

		const caProcessCode = this.caDiscrepancyData.caProcessCodes
			? [...this.caDiscrepancyData.caProcessCodes].sort((a, b) => (a.processCode > b.processCode) ? 1 : -1)
			: [];

		const caLocationCode = this.caDiscrepancyData.caDefectLocation
			? [...this.caDiscrepancyData.caDefectLocation].sort((a, b) => (a.defectLocation > b.defectLocation) ? 1 : -1)
			: [];

		const riskAssessmentList = this.caDiscrepancyData.riskAssessmentLevels
			? this.caDiscrepancyData.riskAssessmentLevels.map(level => ({
				"id": level.riskAssessmentLevel,
				"description": level.riskAssessmentDescription
			})).sort((a, b) => (a.id > b.id) ? 1 : -1)
			: [];

		this.caLineItem.update(current => ({
			...current,
			caCategoryCode,
			caProcessCode,
			caLocationCode,
			riskAssessmentList
		}));
		this.cdr.markForCheck();
	}

	/** Disable and enable field based on CA type */
	setElementState(element: TipQaUiElementId, readOnlyValue?: string, validateValue?: string, forceRequired?: string, editWoRevValue?: string) {
		const readOnlyNonContainmentField = (!this.isMemberOfContainmentGroup(element)) && this.hasEditAccessForContainmentOnly();
		if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
			this.lookUpUIElementById().get(element).isReadOnly = true;
		} else {
			this.lookUpUIElementById().get(element).isReadOnly = readOnlyNonContainmentField || !((this.canEditThisStatus() && this.caRecord().caStatus.match(/^(NEW|NA)$/)) || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()));
		}
		this.lookUpUIElementById().get(element).validationType = validateValue;
		this.lookUpUIElementById().get(element).isLocked = readOnlyValue == 'T' ? true : false;
		this.lookUpUIElementById().get(element).forceRequired = forceRequired == 'T' ? true : false;
		this.lookUpUIElementById().get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
		this.lookUpUIElementById().get(element).isVisible = validateValue == 'D' ? false : true;
		this.lookUpUIElementById().get(element).isViewOnlyUser = this.domain.userHasViewAccessCaType;

		// update attachment bars to match text area editability
		if(this.lookUpUIElementById().get(element)?.attachmentSettings) {
			this.lookUpUIElementById().get(element).attachmentSettings.isViewOnly = this.lookUpUIElementById().get(element).isReadOnly;
		}

		//If field is disabled then move that field to side drawer instead of hiding it completely
		if (validateValue == 'D') {
			let alreadyHidden = false;
			for (let i = 0; i < this.adminDrawerView().length; i++) {
				let hiddenElement = this.adminDrawerView()[i];
				if (hiddenElement.id === element) {
					//Field is already in side drawer, then don't do anything
					alreadyHidden = true;
					this.lookUpUIElementById().get(element).isVisible = true;
				}
			}
			if (!alreadyHidden) {
				//Field is on screen, then move field to side drawer
				let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById().get(element));
				this.lookUpUIElementById().delete(element)
				elmentToMove.isVisible = true;
				this.generalView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.responseActionView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.containmentActionView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.riskAssessmentView.update(view => view.filter((el) => {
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

	enableDisableFields(): void {
		let caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
		if (caType) {
			this.setElementState("descriptionText", "F", "O", caType.mustEnterDiscrepancyDesc == "P" ? "T" : "F", this.caType.editDiscDescOnDiscrepTab);
			this.setElementState("d2ProblemDefined", "F", this.caType.typeStyle == "T" ? "O" : "D", this.caType.typeStyle == "T" ? "T" : "F");
			this.setElementState("dateContainmentDue", this.caPwadmin?.allowDateContainEdit == "F" ? "T" : "F", "O", "F");
			this.setElementState("caCategory", caType.lockCategoryFld, caType.categoryValidate, caType.fillCatNew, this.caType.editCatOnDiscrepTab);
			this.setElementState("processCode", caType.lockProcessFld, caType.processValidate, caType.fillPcNew, this.caType.editProcessOnDiscrepTab);
			this.setElementState("defectLocation", caType.lockDefLocFld, caType.defLocValidate, "F", this.caType.editDefLocOnDiscrepTab);
			if (caType.containment === 'T' && caType.caTypeExt.tabOptForContainmentAction == 'D') {
				this.setElementState("containmentText", "F", "O", caType.mustEnterContainmentText);
			}
			if (caType.useRiskAssessment === 'T') {
				this.setElementState("riskAssessmentLevel", this.caPwadmin?.allowEditRiskAssessment == "F" ? "T" : "F", "O", "T");
				this.setElementState("riskCompleted", this.caPwadmin?.allowEditRiskAssessment == "F" ? "T" : "F", "O", "T");
			}
			// setTimeout(() => {
			// 	$('#descriptionText').attr('contenteditable', !this.lookUpUIElementById["descriptionText"].isReadOnly);
			// 	$('#containmentText').attr('contenteditable', !this.lookUpUIElementById["containmentText"].isReadOnly);
			// });
		}
		if (this.isFromCaUIConfig()) {
			// if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAfrmCaType416)) {
			//     if (!super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAfrmCaType416)) {
			this.lookUpUIElementById().get("eraImplemented").isReadOnly = true;
			this.lookUpUIElementById().get("containImplemented").isReadOnly = true;
			//     }
			// }
		}
		this.setElementState("eraText", "F", "O", "F");
		this.setElementState("riskAssessmentText", this.caPwadmin?.allowEditRiskAssessment == "F" ? "T" : "F", "O", "F");
		//set containment element state - due to allowFullAccessDiscrep pwadmin param
		if (this.domain.userHasEditAccess && this.hasEditAccessForContainmentOnly() && this.domain.relatedCaTypeAllowsEdit) {
			this.setContainmentFieldsEditable();
		}
		// setTimeout(() => {
		// 	$('#eraText').attr('contenteditable', !this.lookUpUIElementById["eraText"].isReadOnly);
		// 	$('#riskAssessmentText').attr('contenteditable', !this.lookUpUIElementById["riskAssessmentText"].isReadOnly);
		// });

		//TODO - Handle all elements in screen in proper way, not just Date Containment Due
		if (!this.lookUpUIElementById().get("dateContainmentDue").isReadOnly) {
			if (!this.canEditDateContainmentDue()) {
				this.lookUpUIElementById().get("dateContainmentDue").isReadOnly = true;
			}
		}
	}

	/**
	 * Applies the "Edit without Reversing" logic to data segments based on:
	 * - CA status
	 * - Element's canEditWithoutReversing toggle
	 * - Module-level permissions
	 *
	 * Note: Discrepancy tab logic applies per CA Letter (Line)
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
			this.generalView(),
			this.responseActionView(),
			this.containmentActionView(),
			this.riskAssessmentView(),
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

	/**Prepare for CA Type setup. This function will be called only if user is coming from NC Type setup */
	uiConfigSetup() {
		this.activateTypeCodeSetup();
		this.assignTypeCodeChangeEvent();
	}

	/**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
	activateTypeCodeSetup(): void {
		let combinedArrayOfAllSection = [this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView()];
		uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
	}

	/**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
	assignTypeCodeChangeEvent(): void {
		let combinedArrayOfAllSection = [this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView()];
		uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updatecaType.bind(this));
	}

	setEmptyDataSourceIfNullAndDefaultValues(generalView: TipQaUiElement[], responseActionView: TipQaUiElement[], containmentActionView: TipQaUiElement[], riskAssessmentView: TipQaUiElement[], adminDrawerView: TipQaUiElement[], popupView: TipQaUiElement[]): void {
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(generalView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(responseActionView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(containmentActionView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(riskAssessmentView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupView);
	}

	applyMenuItemAccess() {
		this.domain.userHasEditAccess.set(false);
		if (this.isFromCaUIConfig() == false) {
			if (this.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsDiscrepancy336)) {
				if (this.getUserHasEditAccess(this, this.userData.menuAccessMap.CAtsDiscrepancy336)) {
					if (this.hasEditAccessForContainmentOnly()) {
						this.setScreenViewOnly(true);
						this.setContainmentFieldsEditable();
					}
					this.setIsStatusViewOnly(false);
					this.domain.userHasEditAccess.set(true);
				} else {
					this.setScreenViewOnly();
				}
			} else {
				this.setScreenViewOnly();
				this.warningMessage = this.lang().NOT_AUTHORIZED_CA_NEW;
				this.navigate(['error'], { "data": this.warningMessage });
			}
		}
	}

	setScreenViewOnly(allowProcess?: boolean) {
		this.setIsStatusViewOnly(true, allowProcess);
		this.discrepancyAttachSettings.isViewOnly = true;
		this.eraAttachSettings.isViewOnly = true;
		this.containmentAttachSettings.isViewOnly = true;
		this.riskAssessmentAttachSettings.isViewOnly = true;
		this.standardTextAttachSettings.isViewOnly = true;
		// setTimeout(() =>{
		//     $('#descriptionText').attr('contenteditable', false);
		//     $('#eraText').attr('contenteditable', false);
		//     $('#containmentText').attr('contenteditable', false);
		//     $('#riskAssessmentText').attr('contenteditable', false);
		//     if (this.customDataDivArray) {
		//         this.customDataDivArray.map(e =>{
		//             $("#" + e).attr('contenteditable', false);
		//         });
		//     }
		// });
		let combinedArrayOfAllSection = [this.generalView(), this.responseActionView(), this.containmentActionView(), this.riskAssessmentView(), this.adminDrawerView(), this.popupView()];
		uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
	}

	hasEditAccessForContainmentOnly() {
		const caType = this.domain.getCaType();
		return caType && caType.containment == 'T' && this.caPwadmin?.allowFullAccessDiscrep == "F";
	}

	setContainmentFieldsEditable() {
		const combinedArrayOfAllSection = [this.containmentActionView()];
		uiLayoutUtils.restoreScreenViewable(combinedArrayOfAllSection);
	}

	getHighestCALine() {
		if (this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0) {
			let largestCALineIndex = 0;
			for (let i = 0; i < this.caDiscrepancyData.calineD.length; i++) {
				if (this.getNumberFromLetter(this.caDiscrepancyData.calineD[i].caLetter) > this.getNumberFromLetter(this.caDiscrepancyData.calineD[largestCALineIndex].caLetter)) {
					largestCALineIndex = i;
				}
			}
			return this.caDiscrepancyData.calineD[largestCALineIndex];
		}
		return {};
	}

	// Need memos loaded so we can do validation correctly
	preloadAllMemos(): Promise<any[]> {
		var promiseList = [];
		for (let i = 0; i < this.caDiscrepancyData.calineD.length; i++) {
			let promise = this.loadMemosForLine(i);
			promiseList.push(promise);
		}
		return Promise.all(promiseList);
	}

	loadMemosForLine(lineIndex: number): Promise<void> {
		return new Promise((resolve) => {
			if (lineIndex > -1 && this.caDiscrepancyData.calineD.length > lineIndex) {
				let promise1 = this.loadDescMemoTextForLetter(this.caDiscrepancyData.calineD[lineIndex]);
				Promise.all([promise1]).then(function () {
					resolve();
				});
			} else {
				resolve();
			}
		});
	}

	loadDescMemoTextForLetter(caLineItem): Promise<void> {
		return new Promise((resolve) => {
			let descriptionMemoReqDto = {
				"moduleType": "CA",
				"rStatus": "A",
				"mtsn": caLineItem?.discrepMtsn,
				"businessUnit": this.userData.businessUnit
			};

			if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
				let deMemoText = this.domain.getMemoText(descriptionMemoReqDto.mtsn);

				if (deMemoText != null) {
					caLineItem.descriptionText = deMemoText;
					resolve();
				} else {
					this.caDiscrepancyService.getMemoText(descriptionMemoReqDto)
						.subscribe(data => {
							if (data && data.text !== null && data.text !== "") {
								caLineItem.descriptionText = data.text;
								this.domain.setMemoText(descriptionMemoReqDto.mtsn, data.text);
							}
							resolve();
						});
				}
			} else {
				this.caLineItem().descriptionText = "";
				this.domain.setMemoText(0, "");
				resolve();
			}
		});
	}

	getCALine(currentLetter) {
		this.resetMemoTextFlags();
		if (currentLetter != '') {
			if (this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0) {
				for (let i = 0; i < this.caDiscrepancyData.calineD.length; i++) {
					if (this.caDiscrepancyData.calineD[i].caLetter === currentLetter) {
						return this.caDiscrepancyData.calineD[i];
					}
				}
			}
		}
		return {};
	}

	process (reassignTo?: string): Promise<void> {
        this.saveData().then( flag => {
            if (flag) {
                // self.origIdx = self.scope.currentNumber;
                let promise1 = this.preloadAllMemos();
                let promise2 = this.loadCustomElementsDataForValidation(this.caDiscrepancyData.calineD);
				let checkPopupCompletePromise = this.checkPopupDataCompleted(this.caDiscrepancyData.calineD);
				// Added checkPopupCompletePromise before all other promises because this is the promise with least complexity
                Promise.all( [ checkPopupCompletePromise, promise1, promise2 ] ).then( () => {
                    if ( this.validateCaLines() ) {
                        this.acceptedDescFailLetterList = [];
                        this.processToWCA(reassignTo);
                    } else {
                        this.loadMemoTextForLetter( this.caLineItem() );
                    }
                    return Promise.resolve();
                });
            } else
                return Promise.resolve();
        } );
        return Promise.resolve();
    }

	addWarningMessageToList(message: string): void{
        if (message) {
            if (this.warningMessage) {
                this.warningMessage = this.warningMessage + '\n\n' + message;
            } else {
                this.warningMessage = message;
            }
        }
    }

	validateCaLines () {
        this.warningMessage = '';
        this.warningYesNoMessage = '';
        let caType = this.caData().caTypes;
        for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
            if ( this.lookUpUIElementById().get("containmentText").isRequired && (this.isZeroNullOrEmpty( stripTagsAndWhitespaceFromHTML(this.caDiscrepancyData.calineD[i].containmentText) ) && this.isZeroNullOrEmpty(stripTagsAndWhitespaceFromHTML(this.caLineItem().containmentText)))) {
            // if(self.lookUpUIElementById["containmentText"].isRequired && self.isZeroNullOrEmpty(self.caLineItem.containmentText)){
                this.addWarningMessageToList(this.lang().WARN_CONTAINMENT_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            }
			// TWJ-8387 only warn when containment text is filled out
			if ( this.caDiscrepancyData.calineD[i].containImplemented === 'F' && caType.containment === 'T' && caType.caTypeExt.tabOptForContainmentAction == 'D'
				&& !(this.isZeroNullOrEmpty( stripTagsAndWhitespaceFromHTML(this.caDiscrepancyData.calineD[i].containmentText) ) && this.isZeroNullOrEmpty(stripTagsAndWhitespaceFromHTML(this.caLineItem().containmentText)))) {
				this.addWarningMessageToList(this.lang().WARN_CONTAINMENT_IMPLEMENTED_LETTER + ": " + this.caDiscrepancyData.calineD[i].caLetter);
			}
            if ( this.lookUpUIElementById().get("riskAssessmentLevel").isRequired && this.isZeroNullOrEmpty( this.caDiscrepancyData.calineD[i].riskAssessmentLevel ) ) {
                this.addWarningMessageToList(this.lang().WARN_RISK_ASSESSMENT_LEVEL_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( this.caDiscrepancyData.calineD[i].riskCompleted === 'F' && caType.useRiskAssessment === 'T' ) {
                this.addWarningMessageToList(this.lang().WARN_RISK_ASSESSMENT_COMPLETE_LETTER + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            }

			// TWJ-8387 Shall no longer warn is ERA CHECKBOX IS CHECKED OR NOT
            // if ( this.caDiscrepancyData.calineD[i].eraImplemented === 'F' && caType.emergencyResponse === 'T' ) {
            //     this.addWarningMessageToList(this.lang().WARN_ERA_IMPLEMENTED_LETTER  + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            // }
            if ( this.caDiscrepancyData.calineD[i].d2ProblemDefined === 'F' && caType.typeStyle === 'T' ) {
                this.addWarningMessageToList(this.lang().WARN_D2_PROBLEM_DEFINED_LETTER  + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( !this.caDiscrepancyData.calineD[i].caCategory && this.lookUpUIElementById().get("caCategory").isRequired ) {
                this.addWarningMessageToList(this.lang().CATEGORY_CODE_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( !this.caDiscrepancyData.calineD[i].processCode && this.lookUpUIElementById().get("processCode").isRequired ) {
                this.addWarningMessageToList(this.lang().PROCESS_CODE_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( !this.caDiscrepancyData.calineD[i].defectLocation && this.lookUpUIElementById().get("defectLocation").isRequired ) {
                this.addWarningMessageToList(this.lang().DEFECT_LOC_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            }
            if ( !stripTagsAndWhitespaceFromHTML(this.caDiscrepancyData.calineD[i].descriptionText) && caType.mustEnterDiscrepancyDesc == "P" ) {
                this.addWarningMessageToList(this.lang().CA_DESC_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter);
            }
            this.validData.set(true);
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView().forEach(element =>  {
                this.addWarningMessageToList(this.isCustomElementValidReturn(element, this.caDiscrepancyData.calineD[i].caLetter));
            });
            this.responseActionView().forEach(element =>  {
                this.addWarningMessageToList(this.isCustomElementValidReturn(element, this.caDiscrepancyData.calineD[i].caLetter));
            });
            this.containmentActionView().forEach(element =>  {
                this.addWarningMessageToList(this.isCustomElementValidReturn(element, this.caDiscrepancyData.calineD[i].caLetter));
            });
            this.riskAssessmentView().forEach(element =>  {
                this.addWarningMessageToList(this.isCustomElementValidReturn(element, this.caDiscrepancyData.calineD[i].caLetter));
            });
            this.popupView().forEach(element =>  {
                this.addWarningMessageToList(this.isCustomElementValidReturn(element, this.caDiscrepancyData.calineD[i].caLetter));
            });
            if (!this.validData()) {
                //TODO - Navigate to letter where error is occurred
                // self.loadCustomElementsData(self.caLineItem.caLetter);
                // self.checkModifyNcline();
                // self.checkViewUpdate();
            }
            /* Custom Element validation ends */
            // self.caDescTextContinue = false;
        }
        if ( this.warningMessage && this.warningMessage.length > 0) {
            this.warningMessage = this.warningMessage + "";
			this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
            if ( !stripTagsAndWhitespaceFromHTML(this.caDiscrepancyData.calineD[i].descriptionText) && caType.mustEnterDiscrepancyDesc == "M" && (!this.acceptedDescFailLetterList || !(this.acceptedDescFailLetterList.indexOf(this.caDiscrepancyData.calineD[i].caLetter) > -1))) {
                this.warningYesNoMessage = this.lang().CA_DESC_EMPTY_YES_NO;
                this.warningYesNoMessage = this.warningYesNoMessage.replace("%1%", this.caDiscrepancyData.calineD[i].caLetter);
                this.descValidFailedLetter = this.caDiscrepancyData.calineD[i].caLetter;
            }
            if (this.warningYesNoMessage) {
                break;
            }
        }

        if (this.warningYesNoMessage && this.warningYesNoMessage.length > 0) {
            this.warningYesNoMessage = this.warningYesNoMessage + "";
			this.tipSharedService.messageDialogBoxService.show(this.warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
					.then(response => {
						if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
							switch (this.warningYesNoMessage) {
								case this.lang().CA_DESC_EMPTY_YES_NO.replace("%1%", this.descValidFailedLetter):
									if ( !(this.acceptedDescFailLetterList instanceof Array)) {
										this.acceptedDescFailLetterList = [];
									}
									this.acceptedDescFailLetterList.push(this.descValidFailedLetter);
									this.process();
									break;
								default:
									break;
							}
						}
					});
            return false;
        }
        return true;
    }

	processToWCA (reassignTo?: string): void {
        let params: CaProcessRequestDTO = {
			"nextState": 'WCA',
			"currentState": this.caRecord().caStatus,
			"casn": this.caRecord().casn,
			"businessUnit": this.userData.businessUnit,
			"loginId": this.userData.loginId,
			"reassignTo": reassignTo};
        // TODO: Fix hlog usage - $log.info( "processToWCA:params", params );
        this.caDiscrepancyService.processCa( params ).subscribe( data => {
            let message = data.message;
            if ( message ) {
                if (message === "ASSIGN_LOGIN") {
                    this.forceLoginIdOpen(data.loginIdList);
                } else if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //this.warningMessage = this.lang()[message];
                    this.warningMessage = ( ( this.lang()[message] ) ? this.lang()[message] : message );
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.caData().caResults = data.caRecord;
                this.caData().calineCaCo = data.calineCaCo;
                this.domain.setHeaderInfo( this.caData().caResults );
				this.setCurrentRecord( this.caData().caResults, true).then(response => {
					if(response) {
						if (this.getMenuAccessMatch('CAtsCauseCorrect336') == 'N') {
							this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
						} else {
							let isautoDisplayPopup82 = this.caType ? (this.caType.frcDsplyCaPop == 'T' && this.caType.typeCaPopup == 82) : false;
							params.autoDisplayPopup82 = isautoDisplayPopup82;
							this.navigate(['/app/correctiveaction/cacausecorrectiveaction'], params);
						}
					}
				});
            }
        } );
    }

	dataModified(): void {
		this.domain.setIsCaUpdating(true);
		this.lockCaRecord(this.caRecord().casn);

		// CRITICAL: Force signal update to trigger effect and sync to array
		// The UI component modifies the dataSource object directly, but doesn't update the signal
		// We need to create a new object to trigger the signal's change detection
		this.caLineItem.set({ ...this.caLineItem() });
	}

	/** Save UI layout configuration into the database */
	saveConfiguration() {
		// this.savecaType.then(success => {
		//     if (success) {
		this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
		this.caType = this.domain.getCaType();
		this.updateRecordsToElementsRelation();
		let caType = this.caType.type;
		let typeRev = this.caType.typeRev;
		let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView(), true);
		let responseActionView = uiLayoutUtils.getViewWithoutDataSources(this.responseActionView(), true);
		let containmentActionView = uiLayoutUtils.getViewWithoutDataSources(this.containmentActionView(), true);
		let riskAssessmentView = uiLayoutUtils.getViewWithoutDataSources(this.riskAssessmentView(), true);
		let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
		let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView(), true);

		let uiLayout = { "generalView": generalView, "responseActionView": responseActionView, "containmentActionView": containmentActionView, "riskAssessmentView": riskAssessmentView, "adminDrawerView": adminDrawerView, "popupView": popupView };
		let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

		let params = {
			"loginId": this.userData.loginId,
			"screenName": this.name,
			"typeCode": caType,
			"typeRev": typeRev,
			"businessUnit": this.caType.businessUnit,
			"layoutObject": uiLayoutString
		};
		// TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
		super.saveUILayout(params).then(result => {
			if (result.message) {
				this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			}
		});
		//     }
		// });
	}

	resetMemoTextFlags(): void {
		if (this.caDiscrepancyData.calineD) {
			for (let i = 0; i < this.caDiscrepancyData.calineD.length; i++) {
				this.caDiscrepancyData.calineD[i].isTextRevised = 'F';
				this.caDiscrepancyData.calineD[i].isEraTextRevised = 'F';
				this.caDiscrepancyData.calineD[i].isContainTextRevised = 'F';
				this.caDiscrepancyData.calineD[i].isRiskTextRevised = 'F';
				this.caDiscrepancyData.calineD[i].isAttachmentRevised = 'F';
				this.caDiscrepancyData.calineD[i].isEraAttachmentRevised = 'F';
				this.caDiscrepancyData.calineD[i].isContainAttachmentRevised = 'F';
				this.caDiscrepancyData.calineD[i].isRiskAttachmentRevised = 'F';
			}
		}
	}
	saveData(cleanup?: boolean, riskAssesment?: boolean, shouldCheckAutoDisplay?: boolean): Promise<boolean> {
		let resolveFunc;
		let finalPromise = new Promise<void>(resolve => resolveFunc = resolve);
		if (!this.caRecord) {
			return Promise.resolve(false);
		}
		let promise;
		if (this.caLineItem().riskInitiated) {
			if (!riskAssesment) {
				promise = this.checkRiskAssesment();
			} else {
				promise = Promise.resolve(true);
			}
		} else {
			promise = Promise.resolve(true);
		}
		// return Promise.all([promise]).then(flag => {
		return new Promise((resolve, reject) => {
			promise.then(flag => {
				if (flag) {
					this.saveCustomElementsData(this.caLineItem().caLetter);

					let calineDList = lodash.cloneDeep(this.caDiscrepancyData.calineD);
					for (var i = 0; i < calineDList.length; i++) {
						calineDList[i].dateContainmentDue = dateToFrmtDate(calineDList[i].dateContainmentDue);
					}

					this.domain.clearMemoText();

					let params: any = {
						"caLineDList": calineDList,
						"casn": this.caRecord().casn,
						"businessUnit": this.userData.businessUnit,
						"loginId": this.userData.loginId,
						"correct": {
							...lodash.clone(this.caRecord()),
							"nextEscDate": dateToFrmtDate(this.caRecord().nextEscDate)
						},
						"userAcceptedAllWarnings": this.userAcceptedAllWarnings(),
						"currentLetter": this.getLetterFromNumber(this.currentLetterScope().currentNumber)
					};

					params.riskInitiated = this.caLineItem().riskInitiated ? true : false;
					super.formatDatesDB(params.correct);

					if (cleanup) {
						super.saveAndCleanup(params, cleanup);
						resolve(true);
					} else {
						return firstValueFrom(this.caDiscrepancyService.saveCaDiscrepancy(params))
							.then(data => {
								// TODO: Fix hlog usage - $log.info('Received: ', data);
								let message = data.message;
								if (message) {
									if (message.indexOf("exception") >= 0) {
										this.warningMessage = message;
									} else {
										this.warningMessage = this.lang()[message];
									}
									if (this.IsJsonString(message)) {
										this.handleLookUpWarningMessages(message);
									} else {
										this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
									}
									resolve(false);
								} else {
									this.updateDmWhereUsedList();
									if (data.caLineCls) {
										this.caDiscrepancyData.caClosure = data.caLineCls;
									}
									this.caDataCopy.set(lodash.cloneDeep(this.domain.getCaData()));
									if (!this.caLineItem().riskInitiated) {
										this.caDiscrepancyData.calineD = data.caLineDList;
										// Update the domain signal with the saved data
										this.domain.setCaData(this.caDiscrepancyData);
										this.loadContainmentTexts().then(element => {
											this.caLineItem.set(this.getCALine(this.getLetterFromNumber(this.currentLetterScope().currentNumber)));
											this.updateViewsSave();
										});
									} else {
										if (data.correct) {
											this.caRecord.set(this.caData().caResults = lodash.clone(data.correct));
											this.domain.setHeaderInfo(this.caRecord());
											this.domain.setCaRecord(this.caRecord());
											this.caData().caResults = this.caRecord();
											// Update the domain signal with the saved data
											this.domain.setCaData((this.caData()));
											this.navigate(['/app/correctiveaction/caidentification'], {});
											this.caDataWasSaved();
											this.navigate(["/app/correctiveaction/caidentification"], {});
										}
									}
									this.caDataWasSaved();
									let isautoDisplayPopup82 = shouldCheckAutoDisplay && this.caType ? (this.caType.frcDsplyDisPop == 'T' && this.caType.typeDisPopup == 82) : false;
									if ((this.domain.addedNewLine || this.domain.firstLetterAdded) && isautoDisplayPopup82 && !isNullOrEmpty(this.caLineItem().caLetter)) {
										this.domain.firstLetterAdded = false;
										this.domain.addedNewLine = false;
										this.openPopup82(false, this.caRecord(), (this.caType.frcCmpltDisPop === 'T') ? true : false, this.caLineItem().caLetter)
										.then(() => {
											resolve(true);
										});
									} else {
										resolve(true);
									}
									if(shouldCheckAutoDisplay && !isautoDisplayPopup82) {
										this.checkAutoDisplayPopup(this, 'NEW', this.caType.frcDsplyDisPop);
									}
								}
							});
					}
				} else {
					resolve(false);
				}
			});
		});
	}

	checkRiskAssesment(): Promise<boolean> {
		return new Promise((resolve, reject) => {
			if (this.caLineItem().riskInitiated) {
				let warningMessage = this.lang().SELECT_NEW_CA_FROM_RISK;
				this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
					.then(response => {
						if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
							this.openCaTypeChangeModal();
							resolve(false);
						} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
							delete this.caLineItem().riskInitiated;
							resolve(true);
						}
					});
			} else {
				resolve(true);
			}
		});
	}

	handleLookUpWarningMessages(message: string): void {
		let errors = JSON.parse(message);
		let validWarningMessage = "";
		this.lookUpFieldsForWarning = [];
		for (const key in errors) {
			if (errors[key] == 'L') {
				this.lookUpFieldsForWarning.push(key);
			} else {
				let msg = this.getVariMessage("ENTER_VALID_VARIABLE");
				validWarningMessage += msg.replace("%1%", this.getVariMessage(this.lookUpUIElementById().get(key).displayLabelID)) + '\n';
			}
		}
		if (validWarningMessage.length > 0) {
			this.tipSharedService.messageDialogBoxService.show(validWarningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
		} else {
			this.userAcceptedAllWarnings.set(true);
			this.showLookUpWarningMessage();
		}
	}

	showLookUpWarningMessage(): void {
		if (this.lookUpFieldsForWarning.length == 0) {
			this.saveData();
		} else {
			let notFoundFieldLabels: string[] = [];
            this.lookUpFieldsForWarning.forEach(key => {
                notFoundFieldLabels.push(this.lang()[this.lookUpUIElementById().get(key).displayLabelID]);
            });
            let warningMessage = prepareSingularMessage(notFoundFieldLabels, this.lang());
			this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true).then(response => {
				if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
					this.lookUpFieldsForWarning = [];
					this.showLookUpWarningMessage();
				} else {
					this.userAcceptedAllWarnings.set(false);
				}
			});
		}
	}

    contWithoutSave(): void {
        this.continueWithoutSaving.set(true);
        //showModal('#warnOnUnSavedData');
        if (this.goingToStateWithoutSaving) {
			TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.navigate([this.goingToStateWithoutSaving], {});
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord()) {
                    this.caLineItem.set(this.caDiscrepancyData.calineD[this.currentLetterScope().currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig ));
                }
            });
        }
    }

	openCaTypeChangeModal(confirm?: boolean): void {
		if ( confirm ) {
		    this.caTypeListGridConfig = this.getCaTypeListGrid(this.caTypeListGridContainer, this.caTypeUpdateListGrid(), this.caTypeListGridHelper);
		    this.caTypeListGridConfig.onRowClick = ( e ) => {
		        if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick( e )) {
		            this.changeDocumentType();
		        }
		    };

		    this.caDiscrepancyService.getCaTypeCurrentList("T")
		        .subscribe( data => {
		            // TODO: Fix hlog usage - $log.info( 'Received: ', data );
		            if ( data.message ) {
						this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
		            } else {
		                this.caTypeListGridData.set(data.caTypeList);
						showModal('#CaChangeSelect');
		            }
		        } );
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

	changeDocumentType(): void {
		hideModal('#CaChangeSelect');
		let dataGrid = this.caTypeUpdateListGrid()?.getGridInstance();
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
			let dataGrid = this.caTypeUpdateListGrid()?.getGridInstance();
			this.saveData(false, true);
		}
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

	allowPrevious() {
		// Disable navigation if there are unsaved changes
		if (this.domain.getIsCaUpdating()) {
			return false;
		}
		if (this.currentLetterScope().currentNumber > 0) {
			return true;
		}
		return false;
	}

	clickPrevious(): void {
		// TODO: Fix hlog usage - $log.info('clickPrevious');
		if (this.currentLetterScope().currentNumber <= 0) {
			return;
		}
		this.saveData().then((flag) => {
			if (flag) {
				this.currentLetterScope.update(scope => ({
					...scope,
					currentNumber: scope.currentNumber - 1
				}));
				this.caLineItem.set(this.getCALine(this.getLetterFromNumber(this.currentLetterScope().currentNumber)));
				this.updateViews();
			}
		});
	}

	allowNext() {
		const scope = this.currentLetterScope();
		// Disable navigation if there are unsaved changes
		if (this.domain.getIsCaUpdating()) {
			return false;
		}
		if (scope.currentNumber < this.getNumberFromLetter(scope.letterHighest)) {
			return true;
		}
		return false;
	}

	clickNext(): void {
		// TODO: Fix hlog usage - $log.info('clickNext');
		const scope = this.currentLetterScope();
		if (scope.currentNumber < 0 || scope.currentNumber >= 701
			|| scope.currentNumber >= this.getNumberFromLetter(scope.letterHighest)) {
			return;
		}

		this.saveData().then((flag) => {
			if (flag) {
				this.currentLetterScope.update(scope => ({
					...scope,
					currentNumber: scope.currentNumber + 1
				}));
				this.caLineItem.set(this.getCALine(this.getLetterFromNumber(this.currentLetterScope().currentNumber)));
				this.updateViews();
			}
		});
	}

	allowFirst() {
		// Disable navigation if there are unsaved changes
		if (this.domain.getIsCaUpdating()) {
			return false;
		}
		if (this.currentLetterScope().currentNumber > 0) {
			return true;
		}
		return false;
	}

	clickFirst(): void {
		// TODO: Fix hlog usage - $log.info('clickFirst');
		if (this.currentLetterScope().currentNumber <= 0) {
			return;
		}
		this.saveData().then((flag) => {
			if (flag) {
				this.currentLetterScope.update(scope => ({
					...scope,
					currentNumber: 0
				}));
				this.caLineItem.set(this.getCALine(this.getLetterFromNumber(this.currentLetterScope().currentNumber)));
				this.updateViews();
			}
		});
	}

	allowLast() {
		const scope = this.currentLetterScope();
		// Disable navigation if there are unsaved changes
		if (this.domain.getIsCaUpdating()) {
			return false;
		}
		if (scope.currentNumber < this.getNumberFromLetter(scope.letterHighest)) {
			return true;
		}
		return false;
	}

	clickLast(): void {
		// TODO: Fix hlog usage - $log.info('clickLast');
		const scope = this.currentLetterScope();
		if (scope.currentNumber < 0 || scope.currentNumber == 701 || scope.currentNumber == this.getNumberFromLetter(scope.letterHighest)) {
			return;
		}
		const highestNumber = this.getNumberFromLetter(this.currentLetterScope().letterHighest);
		this.currentLetterScope.update(scope => ({
			...scope,
			currentNumber: highestNumber
		}));
		this.caLineItem.set(this.getCALine(this.currentLetterScope().letterHighest));
		this.updateViews();
	}

	clickAdd() {
		// TODO: Fix hlog usage - $log.info('clickAdd');
		if (this.currentLetterScope().letterHighest === 'ZZ') {
			this.warningMessage = 'You have already created the maximum number of CA Lines. Please delete one and try again.';
			this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			return;
		}
		this.getNextDateInRange().then(date => {
			this.domain.addedNewLine = false;
			this.saveData(false, true).then((flag) => {
				if (flag) {
					const scope = this.currentLetterScope();
					const newNumber = scope.currentNumber != -1 ? this.getNumberFromLetter(scope.letterHighest) + 1 : 0;
					this.currentLetterScope.update(s => ({
						...s,
						currentNumber: newNumber
					}));
					this.customElementData = {};
					this.caLineItem.set({
						"casn": this.caRecord().casn,
						"caLetter": this.getLetterFromNumber(this.currentLetterScope().currentNumber),
						"discrepMtsn": 0,
						"revisedBy": null,
						"revisedDate": null,
						"popupComplete": 'F',
						"attachmentGrp": 0,
						"caCategory": '',
						"businessUnit": this.userData.businessUnit,
						"revision": 1,
						"isTextRevised": 'F',
						"processCode": '',
						"caLetterOrd": 0,
						"isPopupRevised": 'F',
						"isAttachmentRevised": 'F',
						"eraImplemented": 'F',
						"eraPerformedBy": '',
						"dateEraComplete": null,
						"eraMtsn": 0,
						"eraAttachmentGrp": 0,
						"isEraTextRevised": 'F',
						"isEraAttachmentRevised": 'F',
						"containImplemented": 'F',
						"containPerformedBy": '',
						"dateContainComplete": null,
						"containMtsn": 0,
						"containAttachmentGrp": 0,
						"isContainTextRevised": 'F',
						"isContainAttachmentRevised": 'F',
						"d2ProblemDefined": 'F',
						"dateContainmentDue": date,
						"isLetterDeleted": 'F',
						"defectLocation": '',
						"riskCompleted": 'F',
						"riskCompletedBy": '',
						"dateRiskCompleted": null,
						"riskMtsn": 0,
						"riskAttachmentGrp": 0,
						"isRiskTextRevised": 'F',
						"isRiskAttachmentRevised": 'F',
						"riskAssessmentLevel": ''
					});

					this.domain.addedNewLine = true;

					this.updateDateContainmentDueInGridList(date);
					if (this.shouldLoadDefaultDiscrepancyText()) {
						this.handleCaDiscrepancyLineLoad();
						this.handleDefaultDiscrepanyDesc(this.caType.caTypeExt.discrepancyDesc).then(() => {
							this.userAcceptedAllWarnings.set(true);
							this.saveData().then(() => {
								this.userAcceptedAllWarnings.set(false);
							});
						});
					} else {
						this.handleCaDiscrepancyLineLoad();
						this.userAcceptedAllWarnings.set(true);
						this.saveData().then(() => {
							this.userAcceptedAllWarnings.set(false);
						});
					}
				}
			});
		});
	}

	clickDelete () {
        // TODO: Fix hlog usage - $log.info( 'clickDelete' );
        const scope = this.currentLetterScope();
        if ( scope.currentNumber !== this.getNumberFromLetter( scope.letterHighest ) ) {
			const message = this.getVariMessage('DELETE_THE_NEXT_LETTER_BEFORE_CURRENT_LETTER_CA');
			this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

		const warningMessage = this.getVariMessage('DELETE_LETTER').replace("%1%", this.currentLetterScope()?.letterHighest);
		this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
			.then((result) => {
				if (result === this.enums.MESSAGE_DIALOG_BOX.YES) {
					// User clicked Yes, proceed with deletion
					const index = this.getCALineIndex(this.getHighestCALine().caLetter);
					this.caDiscrepancyData.calineD.splice(index, 1);
					const highestLetter = this.getHighestCALine().caLetter ? this.getHighestCALine().caLetter : '';
					this.currentLetterScope.update(scope => ({
						...scope,
						currentNumber: scope.currentNumber - 1,
						letterHighest: highestLetter
					}));
					this.caLineItem.set(this.getCALine(this.getLetterFromNumber(this.currentLetterScope().currentNumber)));

					// Bug 2532902 fix: Wait for view update to complete before saving
					// This ensures custom element data is loaded from DB before save
					this.updateViews().then(() => {
						// Now that data is loaded, save it
						this.saveData(false, true).then(() => {
							// Force another view update after save completes
							this.updateViews();
						});
					});
				}
				// If result is false (user clicked No), do nothing
		});

    }

    clickCancel () {
        // TODO: Fix hlog usage - $log.info( 'clickCancel' );
        this.domain.clearMemoText();
        this.caLineItem.set(this.caDiscrepancyData.calineD[this.currentLetterScope().currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig ));
        this.updateViews();
		this.domain.addedNewLine = false;
    }

    getCALineIndex ( currentLetter ) {
        if ( this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0 ) {
            for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                if ( this.caDiscrepancyData.calineD[i].caLetter === currentLetter ) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
    }

	updateDateContainmentDueInGridList(date) {
		const currentData = this.domain.getCaData();
		if (currentData.caResults) {
			currentData.caResults.dateContainmentDue = dateToFrmtDate(date);
			this.domain.setCaData(currentData);
		}
	}

	getNextDateInRange() {
		if (this.caData().caTypes.containment === 'T' && this.caData().caTypes.caTypeExt.tabOptForContainmentAction == 'D') {
			if (this.caData().caTypes.defaultContainDays) {
				let params = {
					"businessUnit": this.userData.businessUnit,
					"indexDate": this.caRecord().caExtension ? this.caRecord().caExtension : dateToFrmtDate(this.caRecord().caDateCreat),
					"offset": this.caData().caTypes.defaultContainDays
				};
				return firstValueFrom(this.caDiscrepancyService.getNextDateInRange(params))
					.then(data => {
						this.caLineItem().dateContainmentDue = data.nextDateInRange;
						this.formatDate();
						return this.caLineItem().dateContainmentDue;
					});
			} else {
				return Promise.resolve(new Date());
			}
		} else {
			return Promise.resolve(null);
		}
	}

	updateMemosTextForLetter(): void {
		if (this.caLineItem().isTextRevised == 'T') {
			this.domain.setMemoText(this.caLineItem().discrepMtsn, this.caLineItem().descriptionText);
		}

		if (this.caLineItem().isEraTextRevised == 'T') {
			this.domain.setMemoText(this.caLineItem().eraMtsn, this.caLineItem().eraText);
		}

		if (this.caLineItem().isContainTextRevised == 'T') {
			this.domain.setMemoText(this.caLineItem().containMtsn, this.caLineItem().containmentText);
		}

		if (this.caLineItem().isRiskTextRevised == 'T') {
			this.domain.setMemoText(this.caLineItem().riskMtsn, this.caLineItem().riskAssessmentText);
		}
	}

	loadContainmentTexts() {
		if (this.caDiscrepancyData.calineD) {
			for (let item of this.caDiscrepancyData.calineD) {
				let containmentMemoReqDto = {
					"moduleType": "CA",
					"rStatus": "A",
					"mtsn": item.containMtsn,
					"businessUnit": this.userData.businessUnit
				};

				if (containmentMemoReqDto.mtsn != null && containmentMemoReqDto.mtsn != 0) {
					let coMemoText = this.domain.getMemoText(containmentMemoReqDto.mtsn);

					if (coMemoText != null) {
						item.containmentText = coMemoText;
					} else {
						return firstValueFrom(this.caDiscrepancyService.getMemoText(containmentMemoReqDto))
						// this.caDiscrepancyService.getMemoText(containmentMemoReqDto)
							.then(data => {
								item.containmentText = data.text;
								this.domain.setMemoText(containmentMemoReqDto.mtsn, data.text);
							});
					}
				} else {
					this.caLineItem().containmentText = '';
				}
			}
			return Promise.resolve();
		} else {
            return Promise.resolve();
        }
	}

	saveDiscrepancyAttachments(attachmentGrp): void {
		this.caLineItem().attachmentGrp = attachmentGrp;
		this.caLineItem().isAttachmentRevised = 'T';
		let lineIndex = this.getCALineIndex(this.caLineItem().caLetter);
		if (lineIndex >= 0) {
			this.caDiscrepancyData.calineD[lineIndex].attachmentGrp = attachmentGrp;
			this.caDiscrepancyData.calineD[lineIndex].isAttachmentRevised = 'T';
		}
		this.discrepancyAttachSettings = {
			...this.discrepancyAttachSettings,
			attachmentGrp: attachmentGrp
		};

		this.dataModified();
	}

	saveEraAttachments(attachmentGrp): void {
		this.caLineItem().eraAttachmentGrp = attachmentGrp;
		this.caLineItem().isEraAttachmentRevised = 'T';
		this.dataModified();
	}

	saveContainmentAttachments(attachmentGrp): void {
		this.caLineItem().containAttachmentGrp = attachmentGrp;
		this.caLineItem().isContainAttachmentRevised = 'T';
		this.dataModified();
	}

	saveRiskAssessmentAttachments(attachmentGrp): void {
		this.caLineItem().riskAttachmentGrp = attachmentGrp;
		this.caLineItem().isRiskAttachmentRevised = 'T';
		this.dataModified();
	}

	setResetEra(): void {
		let today = new Date();
		this.caLineItem().eraImplemented === 'T' ? this.caLineItem().dateEraComplete = dateToFrmtDate(today) : this.caLineItem().dateEraComplete = null;
		this.caLineItem().eraImplemented === 'T' ? this.caLineItem().eraPerformedBy = this.userData.loginId : this.caLineItem().eraPerformedBy = null;
		this.dataModified();
	}

	setResetContainment(): void {
		console.log("setResetContainment");
		let today = new Date();
		this.caLineItem().containImplemented === 'T' ? this.caLineItem().dateContainComplete = dateToFrmtDate(today) : this.caLineItem().dateContainComplete = null;
		this.caLineItem().containImplemented === 'T' ? this.caLineItem().containPerformedBy = this.userData.loginId : this.caLineItem().containPerformedBy = null;
		this.dataModified();
		if (this.canEditDateContainmentDue()) {
			this.lookUpUIElementById().get("dateContainmentDue").isReadOnly = false;
		} else if (this.caRecord()) {
			this.lookUpUIElementById().get("dateContainmentDue").isReadOnly = true;
		}
	}

	setResetRiskAssessment(): void {
		console.log("setResetRiskAssessment");
		this.caLineItem().riskInitiated = false;
		let today = new Date();
		this.caLineItem().riskCompleted === 'T' ? this.caLineItem().dateRiskCompleted = dateToFrmtDate(today) : this.caLineItem().dateRiskCompleted = null;
		this.caLineItem().riskCompleted === 'T' ? this.caLineItem().riskCompletedBy = this.userData.loginId : this.caLineItem().riskCompletedBy = null;
		if (this.caLineItem().riskCompleted === 'T' && this.caRecord().caRev === "A") {
			this.caLineItem().riskInitiated = true;
		}
		this.dataModified();
	}

	updateDiscrepancyText(): void {
		console.log("updateDiscrepancyText");
		this.caLineItem.update(current => ({
			...current,
			isTextRevised: 'T'
		}));
		this.dataModified();
	}

	updateEraText(): void {
		this.caLineItem.update(current => ({
			...current,
			isEraTextRevised: 'T'
		}));
		this.dataModified();
	}

	updateContainmentText(): void {
		this.caLineItem.update(current => ({
			...current,
			isContainTextRevised: 'T'
		}));
		this.dataModified();
	}

	updateRiskAssessmentText(): void {
		this.caLineItem.update(current => ({
			...current,
			isRiskTextRevised: 'T'
		}));
		this.dataModified();
	}

	drilldownRevisedBy(): void {
		if (this.caRecord && this.caLineItem()) {
			this.showInfoDrillDown(this.lang().REVISED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().revisedBy,
				businessUnit: this.caLineItem().businessUnit
			});
		}
	}

	drilldownERAPerformedBy(): void {
		if (this.caRecord && this.caLineItem()) {
			this.showInfoDrillDown(this.lang().ERA_PERFORMED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().eraPerformedBy,
				businessUnit: this.caLineItem().businessUnit
			});
		}
	}

	drilldownContainPerformedBy(): void {
		if (this.caRecord && this.caLineItem()) {
			this.showInfoDrillDown(this.lang().CONTAINMENT_PERFORMED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().containPerformedBy,
				businessUnit: this.caLineItem().businessUnit
			});
		}
	}

	drilldownRiskCompletedBy(): void {
		if (this.caRecord && this.caLineItem()) {
			this.showInfoDrillDown(this.lang().RISK_ASSESSMENT_COMPLETED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().riskCompletedBy,
				businessUnit: this.caLineItem().businessUnit
			});
		}
	}

	handleCaDiscrepancyLineLoad(): void {
		this.caDiscrepancyData.calineD.push(this.caLineItem());
		this.currentLetterScope.update(scope => ({
			...scope,
			letterHighest: this.caLineItem().caLetter
		}));
		this.updateViews();
	}

	shouldLoadDefaultDiscrepancyText() {
		return this.caType.caTypeExt && this.caType.caTypeExt.discrepancyDesc && ((!this.isNullOrEmpty(this.caData().caResults.modLinkSn) && (!this.caData().caResults.discrepMtsn || this.caData().caResults.discrepMtsn == 0)) || this.isNullOrEmpty(this.caData().caResults.modLinkSn));
	}

	getStandardTextMemo(selectedRowData: GStandardText): Promise<void> {
		// TODO: Fix hlog usage - $log.info('getStandardTextMemo()', JSON.stringify(selectedRowData));
		let standardTextMemoReqDto: MemoRequestDTO = {
			"moduleType": 	'G',
			"rStatus": 	  	'A',
			"mtsn": 	  	selectedRowData.standardTextMtsn,
			"businessUnit": selectedRowData.businessUnit
		};
		let memoTextPromise = Promise.resolve();
		if (standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0) {
			memoTextPromise = firstValueFrom(this.caDiscrepancyService.getMemoText(standardTextMemoReqDto))
			.then(data => {
					this.standardTextModalValue = data.text;
				});
		} else {
			this.standardTextModalValue = '';
		}
		this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
		this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardTextAttachTemplate = selectedRowData.attachmentGrpTemplate;
		return memoTextPromise;
	}

	showStandardText() {
		this.standardTextGridConfig = this.geStandardTextGridConfig();
		this.standardTextModalValue = '';
		this.standardTextAttachSettings.attachmentGrp = 0;
		this.standardTextAttachTemplate = 0;

		this.standardTextGridData.set([]);
		let params: StandardTextListRequestDTO = {
			"standardText": {
				"appliesToCaDiscrepancy": 'T',
				"businessUnit": this.userData.businessUnit,
				"RStatus": 'A'
			},
			"businessUnit": this.userData.businessUnit,
			"rStatus": 'A'
		};
		if (this.domain.caData()?.caTypes?.useCaToStdText === 'T') {
			params.module = 'CA';
			params.type = this.domain.caData().caTypes.type;
		}
		this.caDiscrepancyService.getStandardTextList(params).subscribe(data => {
			if (data.message) {
				this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
			} else {
				this.standardTextGridData.set(data.standardTextList);
			}
		});
		showModal('#standardTextSelect');
	}

	geStandardTextGridConfig (): TipGridConfig<GStandardText> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.standardTextGridContainer);//Load default config from Grid Component
        gridConfig.columns = this.caDiscrepancyService.getStandardTextGridColumns( this.lang() );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
			e.component.selectRowsByIndexes([0]);
            let keys = e.component.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                this.getStandardTextMemo( keys[0] );
            }
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if ( typeof e === 'object' && e.selectedRowsData[0] ) {
                this.getStandardTextMemo( e.selectedRowsData[0] );
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

	appendStandardText() {
        let currentText = lodash.clone(this.caLineItem().descriptionText || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardTextModalValue) {
			showModal("#appendReplaceModal");
        } else if (!this.standardTextModalValue) {
            this.actuallyAppendStandardText('C');
        } else {
            this.actuallyAppendStandardText('R');
        }
    }

	actuallyAppendStandardText(appendOrReplace: string): Promise<void> {
		let responsePromise = Promise.resolve();
		if (this.standardTextAttachSettings.attachmentGrp || this.standardTextAttachTemplate) {
			let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
				"copyFromAttachmentDTO": {},
				"copyToAttachmentDTO": {}
			};

			copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
			copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
			copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
			copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;
			copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrpTemplate = this.standardTextAttachTemplate;

			copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
			copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
			copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
			copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;
			responsePromise = firstValueFrom(this.angularDataService.copyAttachments(copyAttachmentsDTO))
				.then(result => {
					this.caLineItem().attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result;
					this.caLineItem().isAttachmentRevised = 'T';
				});
		}

		switch (appendOrReplace) {
			case "A":
				this.caLineItem().descriptionText = (this.caLineItem().descriptionText || '') + '\n' + (this.standardTextModalValue || '');
				break;
			case "R":
				this.caLineItem().descriptionText = (this.standardTextModalValue || '');
				break;
			default:
				break;
		}
		this.updateDiscrepancyText();
		return responsePromise;
	}

	handleDefaultDiscrepanyDesc(discrepancyDesc: string): Promise<void> {
		return this.getDefaultDiscrepanyDescData(discrepancyDesc).then((discrepancyDescData) => {
			this.caLineItem().discrepMtsn = discrepancyDescData?.standardTextMtsn;
			this.caLineItem().discrepModuleType = discrepancyDescData?.moduleType || "CA";
			return this.getStandardTextMemo(discrepancyDescData).then(() => {
				return this.actuallyAppendStandardText('R');
			});
		});
	}

	getDefaultDiscrepanyDescData(discrepancyDesc: string): Promise<GStandardText & {moduleType?: string}> {
		const params: StandardTextListRequestDTO = {
			"standardText": {
				"appliesToCaDiscrepancy": 'T',
				"businessUnit": this.userData.businessUnit,
				"RStatus": 'A',
				"shortDesc": discrepancyDesc
			},
			"businessUnit": this.userData.businessUnit,
			"rStatus": 'A'
		};

		return firstValueFrom(this.caDiscrepancyService.getStandardTextList(params))
			.then(data => {
				if (data.message) {
					this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
					return {};
				} else {
					return { ...data.standardTextList[0], "moduleType": "G" };
				}
			});
	}

	openZoomMemoFormCaDiscripancy: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm()?.openZoomMemoForm(element);
    }

	forceLoginIdOpen(loginList) {
        this.loginIdContainer = 'loginIdContainer';
        this.loginIdGridConfig = this.getLoginIdGridConfig( this.loginIdContainer, this.forceLoginIdListGrid());
        this.loginIdGridData.set(loginList);
        showModal('#forceLoginIdModal');
    }

    forceLoginIdModalClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        hideModal('#forceLoginIdModal');
    }

    forceLoginIdModalClickOk() {
        let dataGrid = this.forceLoginIdListGrid()?.getGridInstance();
        let selectedRows = dataGrid?.getSelectedRowsData();
        this.assignToTemp = selectedRows[0].loginid;
        hideModal('#forceLoginIdModal');
        console.log("parent", this.assignToTemp);
        this.domain.dispatchEvent( 'CA_RECORD_PROCESS', { "assignTo": this.assignToTemp } );
    }

	setEditorConfigStandardText(): void {
		let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = true;
		editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.standardTextComments(), editorConfig);
	}

	setEditorConfigClosureComments(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
		editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.closureComments(), editorConfig);
    }

	openClosureComments() {
        this.closureCommentsModel = "";
        this.closureAttachmentSettings.attachmentGrp = 0;
        this.prevClsAttachGrp = 0;
		showModal('#closureCommentModel');

        let params = {
            "businessUnit": this.caLineItem().businessUnit,
            "casn":         this.caLineItem().casn,
            "caLetter":     this.caLineItem().caLetter
        };
        this.caDiscrepancyService.getCaClsLetter( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
					this.navigate(['error'], { "data": data.message });
                } else {
                    if (data && data.calineCls) {
                        this.closureAttachmentSettings.attachmentGrp = data.calineCls.attachmentGrp;
                        this.prevClsAttachGrp = data.calineCls.attachmentGrp;
                        this.closureAttachmentSettings.businessUnit = data.calineCls.businessUnit;
                        let params1 = {
                            "moduleType":   "CA",
                            "rStatus":      "A",
                            "mtsn":         data.calineCls.closureMtsn,
                            "businessUnit": data.calineCls.businessUnit
                        };
                        if ( params1.mtsn != null && params1.mtsn != 0 ) {
                            this.caDiscrepancyService.getMemoText(params1).subscribe(data1 => {
                                if ( data1.message ) {
									this.navigate(['error'], { "data": data1.message });
                                } else {
                                    this.closureCommentsModel = data1.text;
                                }
                            });
                        }
                    }
                }
            } );
    }

    saveClosureComments() {
		hideModal('#closureCommentModel');
        this.caLineItem().closureComments = this.closureCommentsModel;
        this.caLineItem().closureCommentsEdited = true;
        this.caLineItem().clsAttachmentGrp = this.closureAttachmentSettings.attachmentGrp;
        this.saveData();
    }

    cancelClosureComments() {
        this.caLineItem().closureCommentsEdited = false;
    }

    saveClosureAttachment(attach) {
        this.closureAttachmentSettings.attachmentGrp = attach;
    }

    showDisPopUp() {
        if (this.caData().caTypes.typeDisPopup != null && this.caData().caTypes.typeDisPopup > 0) {
            if (this.caData().caTypes.typeDisPopup == 81) {
				this.openCa6mPopUp();
            } else if (this.caData().caTypes.typeDisPopup == 78) {
                this.openCaSupplierRecoveryPopUp();
            } else if (this.caData().caTypes.typeDisPopup == 82) {
				this.openPopup82(this.isStatusViewOnly, this.caRecord(), (this.caType.frcCmpltDisPop === 'T') ? true : false, this.caLineItem().caLetter);
			} else {
					this.openCaPopup(this.caData().caTypes.typeDisPopup, !this.isPopupEditable("NEW", this.caData().caTypes.editPopupWoReverseDisc), this.caRecord(), this.caData().caTypes.frcCmpltDisPop == 'T', this.caLineItem().caLetter);
			}
        }
    }

    openCa6mPopUp() {
		let params = {
			"isStatusViewOnly": this.isStatusViewOnly,
			"caRecord": this.caRecord(),
			"caLineItem": this.caLineItem()
		};
		this.ca6mPopUpFindForm.loadComponent().then((element) => {
			element.openCa6mPopUp(params);
		});
	}

	openCaSupplierRecoveryPopUp() {
		let params = {
			"casn":         this.caLineItem().casn,
			"caLetter":     this.caLineItem().caLetter,
			"businessUnit": this.caLineItem().businessUnit
		};
		this.tipSharedService.angularDataService.getCaSupplierRecoveryDocumentTypes(params).subscribe(data => {
			if (data.message) {
				this.showWarningMessage(data.message);
			} else {
				this.caSupplierRecoveryPopupCodes = data.documentTypeList;
				this.caSupplierRecoveryPopUpLoaded = true;
				let popUpParam: CaSupRecPopUpInitParamType = {
					caSupplierRecoveryPopupCodes: this.caSupplierRecoveryPopupCodes,
					caLineItem: this.caLineItem(),
					caRecord: this.caRecord(),
					isStatusViewOnly: this.isStatusViewOnly}
				this.caSupplierRecoveryPopUpComponent()?.showCaSupplierRecoveryPopUp(popUpParam);
			}
		});
	}

	getDefaultContacts(): void {
		if (this.caRecord() && this.caRecord().caSupplier) {
			let params = {
				"supplier": this.caRecord().caSupplier,
				"siteCode": isNullOrEmpty(this.caRecord().siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord().siteCode,
				"businessUnit": this.caRecord().businessUnit
			};

			this.caDiscrepancyService.getSupplierDefaultContacts(params).subscribe(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
                    this.domain.defaultContacts = [];
					if (!listNullOrEmpty(data.contactList)) {
						this.domain.defaultContacts[0] = data.contactList[0];
						if (data.contactList[1]) {
							this.domain.defaultContacts[1] = data.contactList[1];
						}
					}
				}
			});
		}
	}

	getAllAttachments() {
		this.discrepancyAttachSettings = {
			...this.discrepancyAttachSettings,
			attachmentGrp: this.caLineItem().attachmentGrp
		};
		let discrepancyElement = this.lookUpUIElementById().get("descriptionText");
		if (discrepancyElement) {
			discrepancyElement.attachmentSettings = this.discrepancyAttachSettings;
		}

		this.eraAttachSettings = {
			...this.eraAttachSettings,
			attachmentGrp: this.caLineItem().eraAttachmentGrp
		};
		let eraElement = this.lookUpUIElementById().get("eraText");
		if (eraElement) {
			eraElement.attachmentSettings = this.eraAttachSettings;
		}

		this.containmentAttachSettings = {
			...this.containmentAttachSettings,
			attachmentGrp: this.caLineItem().containAttachmentGrp
		};
		let containmentElement = this.lookUpUIElementById().get("containmentText");
		if (containmentElement) {
			containmentElement.attachmentSettings = this.containmentAttachSettings;
		}

		this.riskAssessmentAttachSettings = {
			...this.riskAssessmentAttachSettings,
			attachmentGrp: this.caLineItem().riskAttachmentGrp
		};
		let riskElement = this.lookUpUIElementById().get("riskAssessmentText");
		if (riskElement) {
			riskElement.attachmentSettings = this.riskAssessmentAttachSettings;
		}
	}

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
        if (this.caLineItem().closureCommentsEdited) {
            const closureAttachmentComponent = this.closureAttachment();
            if (closureAttachmentComponent) {
                dmAttachmentBarComponents = [closureAttachmentComponent];
            }
            const closureSettings = closureAttachmentComponent?.settings();
            this.closureAttachmentSettings = {
                ...closureSettings,
                prevAttachGrp: this.prevClsAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null,
                    this.domain.getCaRecord().caPn, null, "Closure Comments", this.domain.getCaRecord().casn)
            };
        }
        let discrepancyAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "descriptionText");
        if (discrepancyAttachment) {
            dmAttachmentBarComponents.push(discrepancyAttachment);
            const discSettings = discrepancyAttachment.settings();
            this.discrepancyAttachSettings = {
                ...discSettings,
                prevAttachGrp: discSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn,
                    null, "Discrepancy Description", this.domain.getCaRecord().casn),
                dmWhereUsedDTOList: []
            };
        }
        let eraAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "eraText");
        if (eraAttachment) {
            dmAttachmentBarComponents.push(eraAttachment);
            const eraSettings = eraAttachment.settings();
            this.eraAttachSettings = {
                ...eraSettings,
                prevAttachGrp: eraSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn,
                    null, "ERA Comments", this.domain.getCaRecord().casn),
                dmWhereUsedDTOList: []
            };
        }
        let containmentAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "containmentText");
        if (containmentAttachment) {
            dmAttachmentBarComponents.push(containmentAttachment);
            const containSettings = containmentAttachment.settings();
            this.containmentAttachSettings = {
                ...containSettings,
                prevAttachGrp: containSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn,
                    null, "Containment Comments", this.domain.getCaRecord().casn),
                dmWhereUsedDTOList: []
            };
        }
        let riskAssessmentAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "riskAssessmentText");
        if (riskAssessmentAttachment) {
            dmAttachmentBarComponents.push(riskAssessmentAttachment);
            const riskSettings = riskAssessmentAttachment.settings();
            this.riskAssessmentAttachSettings = {
                ...riskSettings,
                prevAttachGrp: riskSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn,
                    null, "Risk Assessment Comments", this.domain.getCaRecord().casn),
                dmWhereUsedDTOList: []
            };
        }
        for (let savedLine of this.caData().calineD) {
            let prevLine = this.caDataCopy().calineD?.find(row => row.calineDPk == savedLine.calineDPk);
            if (discrepancyAttachment && (!prevLine || savedLine.attachmentGrp != prevLine.attachmentGrp)) {
                this.discrepancyAttachSettings.dmWhereUsedDTOList.push({
					prevAttachGrp: prevLine ? prevLine.attachmentGrp : 0,
					attachmentGrp: savedLine.attachmentGrp ?? 0,
					moduleType:    this.discrepancyAttachSettings.moduleType,
					businessUnit:  this.discrepancyAttachSettings.businessUnit,
					...this.discrepancyAttachSettings.additionalDmWhereUsedData
                });
            }
            if (eraAttachment && (!prevLine || savedLine.eraAttachmentGrp != prevLine.eraAttachmentGrp)) {
                this.eraAttachSettings.dmWhereUsedDTOList.push({
					prevAttachGrp: prevLine ? prevLine.eraAttachmentGrp : 0,
					attachmentGrp: savedLine.eraAttachmentGrp ?? 0,
					moduleType:    this.eraAttachSettings.moduleType,
					businessUnit:  this.eraAttachSettings.businessUnit,
					...this.eraAttachSettings.additionalDmWhereUsedData
                });
            }
            if (containmentAttachment && (!prevLine || savedLine.containAttachmentGrp != prevLine.containAttachmentGrp)) {
                this.containmentAttachSettings.dmWhereUsedDTOList.push({
					prevAttachGrp: prevLine ? prevLine.containAttachmentGrp : 0,
					attachmentGrp: savedLine.containAttachmentGrp ?? 0,
					moduleType:    this.containmentAttachSettings.moduleType,
					businessUnit:  this.containmentAttachSettings.businessUnit,
					...this.containmentAttachSettings.additionalDmWhereUsedData
                });
            }
            if (riskAssessmentAttachment && (!prevLine || savedLine.riskAttachmentGrp != prevLine.riskAttachmentGrp)) {
                this.riskAssessmentAttachSettings.dmWhereUsedDTOList.push({
					prevAttachGrp: prevLine ? prevLine.riskAttachmentGrp : 0,
					attachmentGrp: savedLine.riskAttachmentGrp ?? 0,
					moduleType:    this.riskAssessmentAttachSettings.moduleType,
					businessUnit:  this.riskAssessmentAttachSettings.businessUnit,
					...this.riskAssessmentAttachSettings.additionalDmWhereUsedData
                });
            }
        };

		// Update element references AFTER API call
        // This ensures tip-qa-ui receives complete data when input signal triggers
        // Method now searches across ALL view arrays (handles custom UI layouts)
        if (discrepancyAttachment) {
            this.updateElementAttachmentSettings("descriptionText", this.discrepancyAttachSettings);
        }
        if (eraAttachment) {
            this.updateElementAttachmentSettings("eraText", this.eraAttachSettings);
        }
        if (containmentAttachment) {
            this.updateElementAttachmentSettings("containmentText", this.containmentAttachSettings);
        }
        if (riskAssessmentAttachment) {
            this.updateElementAttachmentSettings("riskAssessmentText", this.riskAssessmentAttachSettings);
        }

        // Build settings array from parent settings (not component settings)
        // This avoids timing issues with Angular change detection
        const settingsArray = [
            discrepancyAttachment ? this.discrepancyAttachSettings : null,
            eraAttachment ? this.eraAttachSettings : null,
            containmentAttachment ? this.containmentAttachSettings : null,
            riskAssessmentAttachment ? this.riskAssessmentAttachSettings : null
        ].filter(s => s !== null) as TipAttachmentSettings[];

        // Call new static method with settings directly
        if (settingsArray.length > 0 && dmAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                settingsArray,
                dmAttachmentBarComponents[0].attachmentService,
                dmAttachmentBarComponents[0].lang()
            );
        }

    }

    /**
     * Helper method to update element's attachmentSettings reference across all view arrays
     * Searches through all views (generalView, responseActionView, containmentActionView,
     * riskAssessmentView, adminDrawerView, popupView) to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.generalView(),
            this.responseActionView(),
            this.containmentActionView(),
            this.riskAssessmentView(),
            this.adminDrawerView(),
            this.popupView()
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

	cleanup(eventType, event) {
		// TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
		switch (eventType) {
			case "stateChange":
				if (event) {
					//Need to show warning when user wants to navigate to different screen without creating a CA
					if ((!this.isFromCaUIConfig() && this.caRecord && this.caRecord().casn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving()) ||
						(this.isFromCaUIConfig() && this.caTypeDomain.recordEdited && !this.continueWithoutSaving())) {
						this.goingToStateWithoutSaving = event.goingToState;
						this.tipSharedService.messageDialogBoxService.show(this.lang().WARN_ON_NAVIGATION || 'WARN_ON_NAVIGATION', this.enums.MESSAGE_DIALOG_BOX.YESNO)
						.then(response => {
							if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
								this.contWithoutSave();
							}
						});
						return false;
					} else if (this.isFromCaUIConfig() && this.caTypeDomain.recordEdited && this.continueWithoutSaving()) {
						this.caTypeDomain.currentSelectedRecord = lodash.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeDomain.currentSelectedRecordOriginalData);
						this.caTypeDomain.clearFlags();
					}
				}
				super.cleanup();
				// TODO: Fix hlog usage - $log.info("goingtostate=", event.goingToState);
				// this.saveData();
				if ((!event.goingToState.includes("/app/correctiveaction") || event.goingToState.includes("/app/correctiveaction/calist")) && this.caRecord()?.casn) {
					super.unlockCa(this.caRecord().casn);
				} else {
					this.updateMemosTextForLetter();
				}
				if (!event.goingToState.includes("/app/correctiveaction")) {
					this.domain.setCaReturnState(null);
					this.domain.clearPreviousStateData();
				}
				//this.domain.lockedByOther = false;
				if (this.caRecord()) {
					this.notificationService.unsubscribe("CA" + this.caRecord().casn + this.userData.businessUnit, this);
				}

				break;
			case "tip:download":
				if (this.discrepancyAttachSettings.viewingDoc || this.eraAttachSettings.viewingDoc || this.containmentAttachSettings.viewingDoc || this.riskAssessmentAttachSettings.viewingDoc || this.standardTextAttachSettings.viewingDoc) {
					this.discrepancyAttachSettings.viewingDoc = false;
					this.eraAttachSettings.viewingDoc = false;
					this.containmentAttachSettings.viewingDoc = false;
					this.riskAssessmentAttachSettings.viewingDoc = false;
					this.standardTextAttachSettings.viewingDoc = false;
				}
				break;
			case "unloadHandler":
				super.cleanup("unloadHandler");
				break;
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

	popupDataOkclicked(): void {
        if (this.isPopupRequired()) {
			this.caDiscrepancyData.calineD.forEach(caLine => {
				if(caLine.caLetter === this.caLineItem().caLetter) {
					caLine.popupComplete = "T";
				}
			});
            this.saveData();
        }
    }

	canEditDateContainmentDue(): boolean {
		return this.caRecord && this.caLineItem().containImplemented == 'F' && this.caRecord().caStatus == 'NEW' && this.caPwadmin?.allowDateContainEdit == "T";
	}

}
