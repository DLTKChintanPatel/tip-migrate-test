import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, QueryList, viewChild, viewChildren, effect, signal, untracked } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import * as lodash from 'lodash';
import { CaLineItem, CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaCauseCorrectiveActionService } from "./caCauseCorrectiveAction.service";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GStandardText } from "src/sm_client/app/common/dataservice/domain/gStandardText.model";
import { DxHtmlEditorComponent, DxTextBoxModule } from "devextreme-angular";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { StandardTextListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model";
import { Ca6mPopUpComponent } from "../ca6mPopUp/ca6mPopUp.component";
import { CaSupplierRecoveryPopUpComponent, CaSupRecPopUpInitParamType } from "../caSupplierRecoveryPopUp/caSupplierRecoveryPopUp.component";
import { SupplierRecoveryDocTypeResponseDTO } from "src/sm_client/app/common/dataservice/dto/supplierRecoveryDocTypeResponseDTO.model";
import { stripTagsAndWhitespaceFromHTML } from "src/sm_client/app/utils/stringUtils";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { TipQaUiSignalComponent } from "../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";

@Component({
	selector: 'ca-cause-corrective-action',
	templateUrl: './caCauseCorrectiveAction.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipZoomMemoFormComponent,
        TipAdminUiDrawerComponent,
        DataSegmentFindFormComponent,
        TipQaUiSignalComponent,
        ReassigneeFindFormComponent,
        Ca6mPopUpComponent,
        CaSupplierRecoveryPopUpComponent,
        TipValidationTypeInfoComponent,
        TipUiSortableComponent,
        DxTextBoxModule
    ]
})
export class CaCauseCorrectiveActionComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	// Removed duplicate: caRecord - already in base class
	currentLetterScope = signal<{ currentNumber?: number; letterHighest?: string; }>({ "currentNumber": 0, "letterHighest": "A" });
	canEditWithoutReverse = signal<boolean>(false);
	canEditThisStatus = signal<boolean>(false);
	defaultContacts: SupplierContactDTO[] = [];
	userAcceptedAllWarnings = signal<boolean>(false);
	deleteTaskplanData: boolean = false;
	isCreateApprovalGroup: boolean = false;
	disStdTextElement: any;
	attachmentRevision: number = 0; 
	causeAttachSettings: TipAttachmentSettings;
	correctiveActionAttachSettings: TipAttachmentSettings;
	preventiveActionAttachSettings: TipAttachmentSettings;
	standardTextAttachSettings: TipAttachmentSettings;
	containmentAttachSettings: TipAttachmentSettings;
	generalView = signal<TipQaUiElement[]>([]);
	subTierSupplierView = signal<TipQaUiElement[]>([]);
	causeDescriptionView = signal<TipQaUiElement[]>([]);
	correctiveActionDescView = signal<TipQaUiElement[]>([]);
	preventiveActionDescView = signal<TipQaUiElement[]>([]);
	containmentActionView = signal<TipQaUiElement[]>([]);
	firstPassYieldView = signal<TipQaUiElement[]>([]);
	rootCauseView = signal<TipQaUiElement[]>([]);
	humanFactorView = signal<TipQaUiElement[]>([]);
	permanentView = signal<TipQaUiElement[]>([]);
    popupView = signal<TipQaUiElement[]>([]);
	//popupView: TipQaUiElement[] = [];
	sortableOptionsGeneralView: TipUiSortableOptions;
	sortableOptionsSubTierSupplierView: TipUiSortableOptions;
	sortableOptionsCauseDescriptionView: TipUiSortableOptions;
	sortableOptionsCorrectiveActionDescView: TipUiSortableOptions;
	sortableOptionsPreventiveActionDescView: TipUiSortableOptions;
	sortableOptionsFirstPassYieldView: TipUiSortableOptions;
	sortableOptionsRootCauseView: TipUiSortableOptions;
	sortableOptionsHumanFactorView: TipUiSortableOptions;
	sortableOptionsPermanentView: TipUiSortableOptions;
	sortableOptionsPopupView: TipUiSortableOptions;
	sortableOptionsContainmentActionView: TipUiSortableOptions;
	standardTextGridContainer: string = 'standardTextGridContainer';
	standardTextGridConfig: TipGridConfig<GStandardText>;
	standardTextGridData = signal<GStandardText[]>([]);
	zoomElement: TipQaUiElement;
	firstPassYieldOptions: { displayKey: string; displayValue: any; }[];
	caLineItemOrig: CaLineItem;
	lockHumanFactorCategory: string;
	savedDataWarningMsgs = signal<any[]>([]);
	continueWithoutSaving = signal<boolean>(false);
	standardTextModalValue: string;
    standardTextAttachTemplate: number;
    thisContext: any;

	reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    ca6mPopUpFindForm = new LazyLoadedChildHelper<Ca6mPopUpComponent>();

	elementComponentList = viewChildren<TipQaUiComponent>(TipQaUiComponent);
	adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
	private zoomMemoFormSignal = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    caSupplierRecoveryPopupCodes: SupplierRecoveryDocTypeResponseDTO[];
    caSupplierRecoveryPopUpLoaded: boolean;
	dataSegmentFindFormSignal = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
	reassignFindFormSignal = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);
    ca6mPopUpFindFormSignal = viewChild<Ca6mPopUpComponent>(Ca6mPopUpComponent);
	standardTextAttachment = viewChild<TipAttachmentBarComponent>('standardTextAttachment');
	standardTextComments = viewChild<DxHtmlEditorComponent>('standardTextComments');
	forceLoginIdListGrid = viewChild<GridComponent>('forceLoginIdListGrid');
    caSupplierRecoveryPopUpComponent = viewChild<CaSupplierRecoveryPopUpComponent>(CaSupplierRecoveryPopUpComponent);

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public caTypeDomain: CaTypeDomain, public correctiveActionService: CorrectiveActionService, private caCauseCorrectiveActionService: CaCauseCorrectiveActionService, router: Router, private cdr: ChangeDetectorRef) {
		super('caCauseCorrectiveAction', domain, tipSharedService, notificationService, correctiveActionService, router);

		this.caData.set(this.domain.getCaData());
        this.caDataCopy.set(lodash.cloneDeep(this.domain.getCaData()));
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecord.set(this.caData().caResults);
		this.caTypeDomain = caTypeDomain;
        this.angularDataService = tipSharedService.angularDataService;
		this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.internalUser = (this.userData.restrictSupplier == null ? true : false);
		this.caLineItem.set({});
        this.thisContext = this;
		this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
        this.domain.updateCaType = this.updateCaType.bind(this);

        effect(() => {
            const record = this.caLineItem();
            console.log('Effect triggered - caLineItem changed:', record);

            // Update dataSource with reference equality check to prevent unnecessary object recreation
            this.subTierSupplierView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.generalView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    if (el.id === 'letterHighest') return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.causeDescriptionView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.correctiveActionDescView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.preventiveActionDescView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.firstPassYieldView.update(elements =>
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

            this.containmentActionView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.rootCauseView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.humanFactorView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.permanentView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            // Sync caLineItem changes back to caData.calineCaCo array
            // Use untracked() to prevent infinite loop
            if (record && record.caLetter) {
                untracked(() => {
                    const calineCaCo = this.caData().calineCaCo;
                    if (calineCaCo) {
                        const index = calineCaCo.findIndex(item => item.caLetter === record.caLetter);
                        if (index !== -1) {
                            this.caData.update(data => ({
                                ...data,
                                calineCaCo: data.calineCaCo.map((item, i) =>
                                    i === index ? { ...item, ...record } : item
                                )
                            }));
                        }
                    }
                });
            }

            // Trigger change detection to ensure UI updates with new dataSource
            this.cdr.markForCheck();
        }, { allowSignalWrites: true });
        effect(() => {
            const record = this.currentLetterScope();
            this.generalView.update(elements =>
                elements.map(el => el.isCustomElement  ? el : el.id == 'letterHighest' ? {...el, dataSource: record} : el)
            );
        });

		// Effects for setter-based viewChild signals
		effect(() => {
			const element = this.dataSegmentFindFormSignal();
			if (element) {
				this.dataSegmentFindForm.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.reassignFindFormSignal();
			if (element) {
				this.reassignFindForm.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.ca6mPopUpFindFormSignal();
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
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		this.isFromCaUIConfig.set(false);
		this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
		if (this.userData.restrictSupplier) {
			this.getDefaultContacts();
		}
		this.setIsStatusViewOnly(false);

		if (this.tipSharedService.stateInfoService.getCurrentState().includes('catypeuiconfig')) {
			this.isFromCaUIConfig.set(true);
			this.domain.clearDomainData();
			this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
			this.caType = this.domain.getCaType();
			// this.caTypeOrig = angular.copy(this.caType);

			this.subscribeToEventQueueService(this.caTypeDomain, "CANCEL_CA_TYPE_CHANGES", () => {
				// this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeOrig);
				this.navigateWithReload('/app/corrective-action/cause-corrective-action', {});
			});

			this.subscribeToEventQueueService(this.caTypeDomain, "CA_TYPE_RECORD_CHANGED", () => {
				// this.caTypeOrig = angular.copy(this.caTypeDomain.currentSelectedRecord);
			});

			this.subscribeToEventQueueService(this.caTypeDomain, "CA_TYPE_RECORD_CHANGED_CHILD", () => {
				this.navigateWithReload('/app/corrective-action/cause-corrective-action', {});
			});

			this.setLanguageFromUiConfiguration();
		}

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
			this.activate();
			this.navigateWithReload('/app/corrective-action/cause-corrective-action', {});
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_SAVE", () => {
			this.saveData(null, null, true);
		});

		this.subscribeToEventQueueService(this.caTypeDomain, "SAVE_CONFIGURATION", () => {
			this.saveConfiguration();
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_PROCESS", (assignTo) => {
			if (assignTo?.payload?.assignTo && typeof assignTo.payload.assignTo === 'string') {
				console.log("child", assignTo.payload);
				this.saveData(null, true).then(() => {
					setTimeout(() => {
						this.process(assignTo.payload.assignTo);
					}, 500);
				});
			} else {
				this.saveData(null, true).then(() => {
					setTimeout(() => {
						this.process();
					}, 500);
				});
			}
		});

		this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
			this.setLanguageFromUiConfiguration();
		});

        this.subscribeToEventQueueService(this.domain, "TIP_POPUP_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

		if (this.stateParams.caTaskPlanSaved) {
			this.saveData();
		}

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.activate();
			this.navigateWithReload('/app/corrective-action/cause-corrective-action', {});
        });
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.activate();
		this.disStdTextElement = {
			"id": "tadisstdtext",
			"isReadOnly": true,
			"dataSource": this,
			"bindValue": "standardTextModalValue"
		};
		if (this.isFromCaUIConfig() && this.userData.isWebAdmin) {
			this.adminUiDrawer()?.handleAdminUIPaneOpenClose("CACauseParentId", false);
		}
		this.setEditorConfigStandardText();
	}

	setLanguageFromUiConfiguration() {
		const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
		if (lang) {
		}
	}

	setIsStatusViewOnly(disabled?: boolean, canEditThisStatus: boolean = false) {
		if (!disabled && this.domain.lockedByOther()) { disabled = true; }
		disabled = disabled || !this.domain.relatedCaTypeAllowsEdit;
		if (!canEditThisStatus) {
			this.isStatusViewOnly = disabled;
		}
		if ((this.caRecord() && this.caRecord().caStatus != "WCA") || this.domain.getCaPwadmin()?.allowProcWca !== "T") {
			disabled = true;
		}
		this.domain.setProcessEnabled(!disabled);
	}

	activate() {
		super.activate();
		this.initAttachmentBars();
		this.initUISortingOptions();
		this.loadCaData();
		this.loadMemoTextForLetter();
	}

	initAttachmentBars(): void {
		let isViewOnly = this.isFromCaUIConfig() || this.isViewOnlyUIConfig();
		this.causeAttachSettings = {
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
		this.correctiveActionAttachSettings = {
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
		this.preventiveActionAttachSettings = {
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

		this.setupAttachBars(this.causeAttachSettings);
		this.setupAttachBars(this.correctiveActionAttachSettings);
		this.setupAttachBars(this.preventiveActionAttachSettings);
		this.setupAttachBars(this.standardTextAttachSettings);
		this.setupAttachBars(this.containmentAttachSettings);
	}

	/** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
	initUISortingOptions() {
		this.sortableOptionsAdminDrawer = {
			"stop": () => {
				this.adminDrawerView().map(function (i) {
					return i.id;
				}).join(', ');
				this.updateCaType();
			},
			"receive": () => {
				this.receiving = true;
			},
			"update": () => {
				// this.checkUiSortable(ui);
				uiLayoutUtils.checkValidationType(this.adminDrawerView(), this.receiving, this.updateCaType.bind(this));
			}
		};

		this.sortableOptionsGeneralView = this.getSortableOptionsProperties(this.generalView(), this.updateCaType.bind(this));
		this.sortableOptionsSubTierSupplierView = this.getSortableOptionsProperties(this.subTierSupplierView(), this.updateCaType.bind(this));
		this.sortableOptionsCauseDescriptionView = this.getSortableOptionsProperties(this.causeDescriptionView(), this.updateCaType.bind(this));
		this.sortableOptionsCorrectiveActionDescView = this.getSortableOptionsProperties(this.correctiveActionDescView(), this.updateCaType.bind(this));
		this.sortableOptionsPreventiveActionDescView = this.getSortableOptionsProperties(this.preventiveActionDescView(), this.updateCaType.bind(this));
		this.sortableOptionsContainmentActionView = this.getSortableOptionsProperties(this.containmentActionView(), this.updateCaType.bind(this));
		this.sortableOptionsRootCauseView = this.getSortableOptionsProperties(this.rootCauseView(), this.updateCaType.bind(this));
		this.sortableOptionsHumanFactorView = this.getSortableOptionsProperties(this.humanFactorView(), this.updateCaType.bind(this));
		this.sortableOptionsFirstPassYieldView = this.getSortableOptionsProperties(this.firstPassYieldView(), this.updateCaType.bind(this));
		this.sortableOptionsPermanentView = this.getSortableOptionsProperties(this.permanentView(), this.updateCaType.bind(this));
		this.sortableOptionsPopupView = this.getSortableOptionsProperties((this.popupView()), this.updateCaType.bind(this));

		/*this.sortableOptionsSubTierSupplierView = {
			"disabled": true
		};
		this.sortableOptionsCauseDescriptionView = {
		};
		this.sortableOptionsCorrectiveActionDescView = {
			"disabled": true
		};
		this.sortableOptionsPreventiveActionDescView = {
			"disabled": true
		};*/

		//Disable drag and drop when accessType is 'N' or 'V'
		if (!this.userData.isWebAdmin || !this.isFromCaUIConfig() || this.isViewOnlyUIConfig()) {
			this.sortableOptionsAdminDrawer = {
				"disabled": true
			};
			this.sortableOptionsGeneralView = {
				"disabled": true
			};
			this.sortableOptionsFirstPassYieldView = {
				"disabled": true
			};
			this.sortableOptionsSubTierSupplierView = {
				"disabled": true
			};
			this.sortableOptionsCauseDescriptionView = {
				"disabled": true
			};
			this.sortableOptionsCorrectiveActionDescView = {
				"disabled": true
			};
			this.sortableOptionsPreventiveActionDescView = {
				"disabled": true
			};
			this.sortableOptionsRootCauseView = {
				"disabled": true
			};
			this.sortableOptionsFirstPassYieldView = {
				"disabled": true
			};
			this.sortableOptionsHumanFactorView = {
				"disabled": true
			};
			this.sortableOptionsPermanentView = {
				"disabled": true
			};
			this.sortableOptionsPopupView = {
				"disabled": true
			};
            this.sortableOptionsContainmentActionView = {
                "disabled": true
            };
		}
	}

	loadCaData(): void {
		this.bindDataToScreen();
		if (this.caRecord() && this.caRecord().casn > 0) {
			// super.lockCa( this.caRecord().casn );
			this.domain.setHeaderInfo(this.caRecord());
		}
	}

	/** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
	bindDataToScreen(): void {
		this.caData.set(this.domain.getCaData());
        this.caDataCopy.set(lodash.cloneDeep(this.domain.getCaData()));
		const lineItem = this.getCALine(this.caData().calineCaCo, 'A');
		console.log('bindDataToScreen - lineItem from array:', lineItem);
		this.caLineItem.set(lineItem);
		console.log('bindDataToScreen - caLineItem signal after set:', this.caLineItem());
		this.firstPassYieldOptions = [{
			"displayKey": 'U',
			"displayValue": this.lang().UNDEFINED
		},
		{
			"displayKey": 'A',
			"displayValue": this.lang().ACCEPTED
		},
		{
			"displayKey": 'R',
			"displayValue": this.lang().REJECTED
		}];
		if (!this.objectIsEmpty(this.caLineItem())) {
			this.currentLetterScope.set({
				currentNumber: 0,
				letterHighest: this.getHighestCALine(this.caData().calineCaCo).caLetter
			});
			this.caLineItemOrig = jQuery.extend(true, {}, this.caLineItem());
		}
		this.loadUILayoutCaCo();
	}

	/** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
	loadUILayoutCaCo() {
		this.defaultUiFields();
		let loadCustomElementPromise = this.loadCustomElements();
		Promise.all([loadCustomElementPromise]).then(() => {
			let caType = this.caRecord() ? this.caRecord().caType : (this.domain.getCaType() ? this.domain.getCaType().type : null);
			let caTypeRev = this.caRecord() ? this.caRecord().typeRev : (this.domain.getCaType() ? this.domain.getCaType().typeRev : null);
			let caTypeBusinessUnit = this.domain.getCaType() ? this.domain.getCaType().businessUnit : null;
			let params = {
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
						let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([uiLayoutObj.generalView, uiLayoutObj.subTierSupplierView, uiLayoutObj.causeDescriptionView, uiLayoutObj.correctiveActionDescView, uiLayoutObj.preventiveActionDescView, uiLayoutObj.containmentActionView, uiLayoutObj.rootCauseView, uiLayoutObj.humanFactorView, uiLayoutObj.firstPassYieldView, uiLayoutObj.permanentView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView]);
						let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.containmentActionView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView()]);
						if (uiLayoutObj.adminDrawerView) {
							this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.generalView) {
							this.generalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.subTierSupplierView) {
							this.subTierSupplierView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.subTierSupplierView, this.subTierSupplierView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.causeDescriptionView) {
							this.causeDescriptionView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.causeDescriptionView, this.causeDescriptionView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.correctiveActionDescView) {
							this.correctiveActionDescView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.correctiveActionDescView, this.correctiveActionDescView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.preventiveActionDescView) {
							this.preventiveActionDescView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.preventiveActionDescView, this.preventiveActionDescView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.rootCauseView) {
							this.rootCauseView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.rootCauseView, this.rootCauseView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.humanFactorView) {
							this.humanFactorView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.humanFactorView, this.humanFactorView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.firstPassYieldView) {
							this.firstPassYieldView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.firstPassYieldView, this.firstPassYieldView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.permanentView) {
							this.permanentView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.permanentView, this.permanentView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.popupView) {
							this.popupView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView(), allSavedElements, allDefaultElements));
						}
                        if (uiLayoutObj.containmentActionView) {
							this.containmentActionView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.containmentActionView, this.containmentActionView(), allSavedElements, allDefaultElements));
						}
					}
				} else {
					// TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caType);
					if (result && result.message) {
						// TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
					}
				}

				this.applyMenuItemAccess();
				// this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView());
                this.assingViewDataSources(this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.containmentActionView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView());
                let combinedArrayOfAllSection = [this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.containmentActionView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView()];
				this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection));
				if (this.isFromCaUIConfig()) {
					// this.setScreenViewOnly();
					this.setIsStatusViewOnly(true);
					this.uiConfigSetup(); //Only for CaType maintenance
					this.refreshDataSource.update(v => v + 1);
				} else if (this.caRecord()) {
                    let screenIsViewOnly = false;
					if (!this.caRecord().caStatus.match(/^(WCA)$/)) {
						this.setScreenViewOnly();
                        screenIsViewOnly = true;
					}
					// rjw: following NC pattern as we will be layering in other things like edit without reversing soon
					let userCanEdit = (this.domain.userHasEditAccess && this.caRecord() && this.caRecord().caStatus && !this.caData().recordAlreadyLocked && this.domain.relatedCaTypeAllowsEdit);
					let canEditWithoutReverse = this.caRecord().caStatus != 'VD' && ((this.caRecord().caStatus != 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRev == 'T') ||
						(this.caRecord().caStatus == 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRevCls == 'T'));
					this.canEditThisStatus.set(userCanEdit && (this.caRecord().caStatus == "WCA" || canEditWithoutReverse));
					this.canEditWithoutReverse.set(canEditWithoutReverse);
					this.setIsStatusViewOnly(!this.canEditThisStatus());
					if (!userCanEdit || !this.canEditThisStatus()) {
						this.setScreenViewOnly();
                        screenIsViewOnly = true;
					} else if (this.userData.restrictSupplier) {
						this.isValidUserForSupplierSite(this.caRecord().caSupplier, this.caRecord().siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode, this.caRecord().caWhoResp,
							this.userData.businessUnit, this.enums.MODULE_NAME.CA, this.userData.loginId).then(data => {
								if (!data) {
									this.setScreenViewOnly();
                                    screenIsViewOnly = true;
								}
							});
					}

					if (!this.canEditThisRecord(this.caRecord())) {
						this.setScreenViewOnly();
                        screenIsViewOnly = true;
					}
                    if (this.stateParams.autoDisplayPopup82) {
                        this.openPopup82(screenIsViewOnly, this.caRecord(), (this.caType.frcCmpltCaPop === 'T') ? true : false, this.caLineItem().caLetter);
                    }
				}
				this.enableDisableFields();
				this.applyDataSegmentEditLogic();
				if (this.isViewOnlyUIConfig()) {
					uiLayoutUtils.disableValidationIcons(this.adminDrawerView());
					uiLayoutUtils.disableValidationIcons(this.generalView());
					uiLayoutUtils.disableValidationIcons(this.subTierSupplierView());
					uiLayoutUtils.disableValidationIcons(this.firstPassYieldView());
					uiLayoutUtils.disableValidationIcons(this.causeDescriptionView());
					uiLayoutUtils.disableValidationIcons(this.correctiveActionDescView());
					uiLayoutUtils.disableValidationIcons(this.preventiveActionDescView());
					uiLayoutUtils.disableValidationIcons(this.rootCauseView());
					uiLayoutUtils.disableValidationIcons(this.humanFactorView());
					uiLayoutUtils.disableValidationIcons(this.permanentView());
					uiLayoutUtils.disableValidationIcons(this.popupView());
					uiLayoutUtils.disableValidationIcons(this.containmentActionView());
				}
				if (this.caRecord() && this.caRecord().casn > 0) {
					//Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
					this.checkRecordLockStatus(this.caRecord().casn).then(data => {
						if (!this.objectIsEmpty(data)) {
							if (data.message) {
								this.warningMessage = this.getVariMessage(data.message);
								this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
				this.updateViews();
			});
		});
	}
	
    updateViews () {
        // TODO: Fix hlog usage - $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem() );
        this.loadCustomElementsData(this.caLineItem().caLetter);
        this.formatDate();
        this.getAllAttachments();
        this.populateCodes();
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        if (this.caLineItem().detailTaskPlanReq == 'T') {
            this.activateTaskPlanning();
        }
		this.updateAttachmentSettingsInViewArrays();
        // this.setEmptyDataSourceIfNullAndDefaultValues( this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView() );
        // this.updateUiElementDataSource();
        this.assingViewDataSources(this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(),
            this.containmentActionView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView());
		this.updateAttachmentSettingsInUIElements();

		this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
		this.refreshAllAttachmentBars();
    }

    assingViewDataSources(generalView, subTierSupplierView, causeDescriptionView, correctiveActionDescView, preventiveActionDescView, containmentActionView, rootCauseView, humanFactorView, firstPassYieldView, permanentView, adminDrawerView, popupView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(subTierSupplierView);
        this.assignUILayoutDataSources(causeDescriptionView);
        this.assignUILayoutDataSources(correctiveActionDescView);
        this.assignUILayoutDataSources(preventiveActionDescView);
        this.assignUILayoutDataSources(rootCauseView);
        this.assignUILayoutDataSources(humanFactorView);
        this.assignUILayoutDataSources(firstPassYieldView);
        this.assignUILayoutDataSources(permanentView);
        this.assignUILayoutDataSources(adminDrawerView);
        this.assignUILayoutDataSources(popupView);
        this.assignUILayoutDataSources(containmentActionView);
    }

	updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView(), this.containmentActionView()];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

	/**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
	uiConfigSetup(): void {
		this.activateTypeCodeSetup();
		this.assignTypeCodeChangeEvent();
	}

	/**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
	activateTypeCodeSetup(): void {
		let combinedArrayOfAllSection = [this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView(), this.containmentActionView()];
		uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
	}

	/**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
	assignTypeCodeChangeEvent(): void {
		let combinedArrayOfAllSection = [this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView(), this.containmentActionView()];
		uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType.bind(this));
	}

	applyMenuItemAccess() {
		this.domain.userHasEditAccess.set(false);
		if (this.isFromCaUIConfig() == false) {
			if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsCauseCorrect336)) {
				if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAtsCauseCorrect336)) {
					this.setIsStatusViewOnly(false);
					this.domain.userHasEditAccess.set(true);
				} else {
					this.setScreenViewOnly();
				}
			} else {
				this.setScreenViewOnly();
				this.warningMessage = this.lang().NOT_AUTHORIZED_CA_WFL;
				this.navigate(['error'], { "data": this.warningMessage });
			}
		}
	}

	enableDisableFields() {
		if (this.caType) {
			const causeEl = this.lookUpUIElementById().get("causeDescription");
			if (causeEl) causeEl.displayLabelID = this.caType.typeStyle === 'T' ? "D4_ROOT_CAUSE_ANALYSIS" : "ROOT_CAUSE_ANALYSIS";
			const correctiveEl = this.lookUpUIElementById().get("correctiveActionDescription");
			if (correctiveEl) correctiveEl.displayLabelID = this.caType.typeStyle === 'T' ? "D5_CORRECTIVE_ACTION_DESCRIPTION" : "CORRECTIVE_ACTION_DESCRIPTION";
			const preventiveEl = this.lookUpUIElementById().get("preventiveActionDescription");
			if (preventiveEl) preventiveEl.displayLabelID = this.caType.typeStyle === 'T' ? "D7_PREVENTIVE_ACTION_DESCRIPTION" : "PREVENTIVE_ACTION_DESCRIPTION";

			this.setElementState("detailTaskPlanReq", (this.caPwadmin?.allowEditTaskPlanReq == 'T' && this.caType?.allowTypeEditTaskPlanReq == 'T') ? 'F' : 'T', this.caType?.disableTaskPlan == "T" ? "D" : "O", "F");
			this.setElementState("causeCode", "F", "O", this.caType.fillCcWca == "T" ? "T" : "F", this.caType.editCauseOnCauseTab);
			this.setElementState("correctCode", this.caLineItem().detailTaskPlanReq, "O", this.caType.fillCaWca == "T" ? "T" : "F", this.caType.editCaOnCauseTab);
			this.setElementState("subtierSupplier", "F", this.caType.subtierSupplierValidate, "F");
			this.setElementState("costOfQuality", "F", "O", this.caType.forceCostOfQuality);
			let lockThis = (this.lockHumanFactorCategory == "T" || this.caLineItem().humanFactorContribution == "F") ? "T" : "F";
			this.setElementState("humanFactorCategory", lockThis, this.caType.validateHumanFactorCategory, "F");
			this.setElementState("causeDescription", "F", "O", this.caType.mustEnterCauseDesc == "P" ? "T" : "F", this.caType.editCauseDescOnCauseTab);
			this.setElementState("correctiveActionDescription", "F", "O", this.caType.mustEnterCaDesc == "P" ? "T" : "F", this.caType.editCaDescOnCauseTab);
			this.setElementState("preventiveActionDescription", "F", "O", this.caType.mustEnterPaDesc == "P" ? "T" : "F", this.caType.editPrevDescOnCauseTab);
			this.setElementState("firstPassYield", this.caPwadmin?.allowFirstPassYield == "F" ? "T" : "F", this.caType?.activateFirstPass == "F" ? "D" : "O", "F");
			this.setElementState("firstPassApprovalDate", this.caPwadmin?.allowFirstPassYield == "F" ? "T" : "F", this.caType?.activateFirstPass == "F" ? "D" : "O", "F");
			this.setElementState("actionDueDate", this.domain.getCaPwadmin()?.allowDateActionEdit == 'T' ? 'F' : 'T', "O", this.caType?.caTypeExt?.forceActionDueDate);
			this.setElementState("dateContainmentDue", this.caPwadmin?.allowDateContainEdit == "F" ? "T" : "F", "O", "F");
            if (this.caType.containment === 'T' && this.caType.caTypeExt.tabOptForContainmentAction == 'C') {
				this.setElementState("containmentText", "F", "O", this.caType.mustEnterContainmentText);
			}
		}
		if (this.isFromCaUIConfig()) {
			this.lookUpUIElementById().get("rcaDefined").isReadOnly = true;
			this.lookUpUIElementById().get("humanFactorContribution").isReadOnly = true;
			this.lookUpUIElementById().get("pcaDefined").isReadOnly = true;
			this.lookUpUIElementById().get("correctiveAction").isReadOnly = true;
			this.lookUpUIElementById().get("preventiveAction").isReadOnly = true;
			this.lookUpUIElementById().get("containImplemented").isReadOnly = true;
            this.lookUpUIElementById().get("dateContainmentDue").isReadOnly = true;
		}
		// setTimeout(() => {
		// 	$('#causeDescription').attr('contenteditable', !this.lookUpUIElementById()["causeDescription"].isReadOnly);
		// 	$('#correctiveActionDescription').attr('contenteditable', !this.lookUpUIElementById()["correctiveActionDescription"].isReadOnly);
		// 	$('#preventiveActionDescription').attr('contenteditable', !this.lookUpUIElementById()["preventiveActionDescription"].isReadOnly);
		// });
	}

	/**
	 * Applies the "Edit without Reversing" logic to data segments based on:
	 * - CA status
	 * - Element's canEditWithoutReversing toggle
	 * - Module-level permissions
	 *
	 * Note: Cause/Corrective Action tab logic applies per CA Letter (Line)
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
		const allowedStatuses = ['WCA'];
		const allViews = [
			this.generalView(),
			this.subTierSupplierView(),
			this.causeDescriptionView(),
			this.correctiveActionDescView(),
			this.preventiveActionDescView(),
			this.rootCauseView(),
			this.humanFactorView(),
			this.firstPassYieldView(),
			this.permanentView(),
			this.containmentActionView(),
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

	/** Disable and enable field based on CA type */
	setElementState(element: TipQaUiElementId, readOnlyValue?: string, validateValue?: string, forceRequired?: string, editWoRevValue?: string) {
		if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
			this.lookUpUIElementById().get(element).isReadOnly = true;
		} else {
			this.lookUpUIElementById().get(element).isReadOnly = !((this.canEditThisStatus() && this.caRecord().caStatus.match(/^(WCA)$/)) || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()));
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
				let elmentToMove = lodash.merge(this.lookUpUIElementById().get(element));
                this.lookUpUIElementById().delete(element);
				elmentToMove.isVisible = true;
				this.generalView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.subTierSupplierView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.causeDescriptionView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.correctiveActionDescView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.preventiveActionDescView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.rootCauseView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.humanFactorView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.firstPassYieldView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.permanentView.update(view => view.filter(function (el) {
					return el.id != element;
				}));
				this.popupView.set(this.popupView().filter(function (el) {
					return el.id != element;
				}));
				this.containmentActionView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.adminDrawerView.update(view => [...view, elmentToMove]);
				this.lookUpUIElementById().set(elmentToMove.id, elmentToMove);
			}
		}
	}

	setEmptyDataSourceIfNullAndDefaultValues(generalView: TipQaUiElement[], subTierSupplierView: TipQaUiElement[], causeDescriptionView: TipQaUiElement[],
		correctiveActionDescView: TipQaUiElement[], preventiveActionDescView: TipQaUiElement[], rootCauseView, humanFactorView: TipQaUiElement[], firstPassYieldView: TipQaUiElement[],
		permanentView: TipQaUiElement[], adminDrawerView: TipQaUiElement[], popupView: TipQaUiElement[], containmentActionView: TipQaUiElement[]) {
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(generalView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subTierSupplierView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(causeDescriptionView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(correctiveActionDescView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(preventiveActionDescView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(rootCauseView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(humanFactorView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(firstPassYieldView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(permanentView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(containmentActionView);
	}

    defaultUiFields(): void {
        this.adminDrawerView.set([

        ]);
        this.popupView.set([]);
        this.generalView.set([
            {
                "id":                      "caLetter",
                "elementType":             "input",
                "displayLabelID":          "LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-2',
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "caLetter",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LETTER"
            },
            {
                "id":                      "letterHighest",
                "elementType":             "input",
                "displayLabelID":          "HIGHEST_LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-2',
				"dataSource": 	  		   this.currentLetterScope(),
                "dataSourceName":          "currentLetterScope",
                "bindValue":               "letterHighest",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "HIGHEST_LETTER"
            },
            {
                "id":                      "revisedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "revisedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "revisedDate",
                "elementType":             "input",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "revisedDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "actionDueDate",
                "elementType":             "date",
                "displayLabelID":          "ACTION_DUE_DATE",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "actionDueDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ACTION_DUE"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "causeCodeList",
                "bindValue":               "causeCode",
                //"inputBindValue":    "causeCodeDescription",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",

                "ngChangeEvent":           this.causeCodeModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "correctCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CA_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "correctCodeList",
                "bindValue":               "correctCode",
                //"inputBindValue":    "correctCodeDescription",
                "codePropertyName":        "correctCode",
                "descriptionPropertyName": "correctLongDesc",
                "ngChangeEvent":           this.correctCodeModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "drawRedBorder":           false,
                "helpdoc_key":             "CORRECTIVE_ACTION_CODE"
            },
            {
                "id":                      "costOfQuality",
                "elementType":             "number",
                "displayLabelID":          "COST_OF_QUALITY",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "costOfQuality",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COST_OF_QUALITY"
            },
            {
                "id":                      "preventiveAction",
                "elementType":             "checkbox",
                "displayLabelID":          "PREVENTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "preventiveAction",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PREVENTATIVE_ACTION"
            },
            {
                "id":                      "correctiveAction",
                "elementType":             "checkbox",
                "displayLabelID":          "CORRECTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "correctiveAction",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CORRECTIVE_ACTION"
            },
            {
                "id":                      "detailTaskPlanReq",
                "elementType":             "checkbox",
                "displayLabelID":          "DETAIL_TASK_PLAN",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "detailTaskPlanReq",
                "ngChangeEvent":           this.activateTaskPlanningWarning.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DETAIL_TASK_PLANNING_REQUIRED_FOR_THIS_LINE_ITEM"
            }
    ]);
        this.subTierSupplierView.set([
            {
                "id":                      "subtierSupplier",
                "elementType":             "dropdown",
                "displayLabelID":          "SUBTIER_SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "subtierSupplierList",
                "bindValue":               "subtierSupplier",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUB_TIER_SUPPLIER"
            }

        ]);

        this.firstPassYieldView.set([
            {
                "id":                      "firstPassYield",
                "elementType":             "radiogroup",
                "displayLabelID":          "FIRST_PASS_YIELD",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "radioGroupOptions":       this.firstPassYieldOptions,
                "bindValue":               "firstPassYield",
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "firstPassApprovalDate",
                "elementType":             "date",
                "displayLabelID":          "FIRST_PASS_YIELD_APPROVAL_DATE",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "firstPassApprovalDate",
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "max":                     dateToFrmtDateYyyyMmDd(new Date()),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            }
        ]);

        this.causeDescriptionView.set([
            {
                "id":                      "causeDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "ROOT_CAUSE_ANALYSIS",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12',
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "causeDescription",
                "attachmentSettings":      this.causeAttachSettings,
                "attachmentSaveEvent":     this.saveCauseAttachments.bind(this),
                "ngChangeEvent":           this.updateCauseDescription.bind(this),
                "zoomMemoEvent":       	   this.openZoomMemoFormCaCo.bind(this),
                "disableResize":           this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ROOT_CAUSE_TEXT_BUTTON"
            }
    ]);

        this.correctiveActionDescView.set([
            {
                "id":                      "correctiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CORRECTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12',
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "correctiveActionDescription",
                "attachmentSettings":      this.correctiveActionAttachSettings,
                "attachmentSaveEvent": 	   this.saveCorrectiveActionAttachments.bind(this),
                "ngChangeEvent":       	   this.updateCorrectiveActionDescription.bind(this),
                "zoomMemoEvent":       	   this.openZoomMemoFormCaCo.bind(this),
                "disableResize":           this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CORRECTIVE_ACTION_DESCRIPTION"
            }
    ]);

        this.preventiveActionDescView.set([
            {
                "id":                      "preventiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "PREVENTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12',
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "preventiveActionDescription",
                "attachmentSettings":      this.preventiveActionAttachSettings,
                "attachmentSaveEvent": 	   this.savePreventiveActionAttachments.bind(this),
                "ngChangeEvent":       	   this.updatePreventiveActionDescription.bind(this),
                "zoomMemoEvent":           this.openZoomMemoFormCaCo.bind(this),
                "disableResize":           this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PREVENTATIVE_ACTION_DESCRIPTION"
            }
    ]);

        this.containmentActionView.set([
			{
				"id": "containmentText",
				"elementType": "attachmentbarWithTextarea",
				"displayLabelID": "CONTAINMENT_COMMENTS",
				"isVisible": true,
				"isReadOnly": false,
				"dataSource": this.caLineItem(),
				"dataSourceName": "caLineItem",
				"bindValue": "containmentText",
				"attachmentSettings": this.containmentAttachSettings,
				"attachmentSaveEvent": this.saveContainmentAttachments.bind(this),
				"ngChangeEvent": this.updateContainmentText.bind(this),
				"zoomMemoEvent": this.openZoomMemoFormCaCo.bind(this),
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
				"dataSource": this.caLineItem(),
				"dataSourceName": "caLineItem",
				"bindValue": "dateContainmentDue",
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
				"dataSource": this.caLineItem(),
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
				"dataSource": this.caLineItem(),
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
				"dataSource": this.caLineItem(),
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

        this.rootCauseView.set([
            {
                "id":                      "rcaDefined",
                "elementType":             "checkbox",
                "displayLabelID":          "RCA_DEFINED",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "rcaDefined",
                "ngChangeEvent":      	   this.setResetRcaDefined.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "rcaPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "RCA_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "rcaPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRcaPerformedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "dateRcaDefined",
                "elementType":             "input",
                "displayLabelID":          "DATE_RCA_DEFINED",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "dateRcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            }
        ]);

        this.humanFactorView.set([
            {
                "id":                      "humanFactorContribution",
                "elementType":             "checkbox",
                "displayLabelID":          "HUMAN_FACTOR_CONTRIBUTION",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "humanFactorContribution",
                "ngChangeEvent":       	   this.humanFactorChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "humanFactorCategory",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "HUMAN_FACTOR_CATEGORY",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "humanFactorCategoryList",
                "bindValue":               "humanFactorCategory",
                "codePropertyName":        "humanFactorCategory",
                "descriptionPropertyName": "humanFactorCategoryDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "immovable":               true
            }
        ]);

        this.permanentView.set([
            {
                "id":                      "pcaDefined",
                "elementType":             "checkbox",
                "displayLabelID":          "PCA_DEFINED",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "pcaDefined",
                "ngChangeEvent":       	   this.setResetPcaDefined.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "pcaPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "PCA_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "pcaPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":	   this.drilldownPcaPerformedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "datePcaDefined",
                "elementType":             "input",
                "displayLabelID":          "DATE_PCA_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "datePcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            }
    ]);

        if (this.isFromCaUIConfig() && this.caTypeDomain) {
            [ ...this.generalView(),
                ...this.subTierSupplierView(),
                ...this.firstPassYieldView(),
                ...this.causeDescriptionView(),
                ...this.correctiveActionDescView(),
                ...this.preventiveActionDescView(),
                ...this.containmentActionView(),
                ...this.rootCauseView(),
                ...this.humanFactorView(),
                ...this.permanentView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.caTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.caTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

	/** Convert all string date into javascript object to display in UI*/
	formatDate() {
		this.caLineItem.update(item => ({
			...item,
			actionDueDate: item.actionDueDate ? frmtDateToDate(item.actionDueDate) : null,
			firstPassApprovalDate: item.firstPassApprovalDate ? frmtDateToDate(item.firstPassApprovalDate) : null,
			dateContainmentDue: item.dateContainmentDue ? frmtDateToDate(item.dateContainmentDue) : null
		}));
	}

	populateCodes(): void {
        let causeCodeList = [];
        if ( this.caData().caCauseCodes ) {
            causeCodeList = this.caData().caCauseCodes;
            causeCodeList.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
        }

        let correctCodeList = [];
        if ( this.caData().caCode ) {
            correctCodeList = this.caData().caCode;
            correctCodeList.sort((a, b) => (a.correctCode > b.correctCode) ? 1 : -1);
        }
        var i = 0;
        let subtierSupplierList = [];
        if ( this.caData().subtierSuppliers ) {
            subtierSupplierList.push( "" );
            for ( i = 0; i < this.caData().subtierSuppliers.length; i++ ) {
                subtierSupplierList.push( this.caData().subtierSuppliers[i] );
            }
            subtierSupplierList.sort();
        }

        let humanFactorCategoryList = [];
        if ( this.caData().caHumanFactorCategoryList ) {
            humanFactorCategoryList = this.caData().caHumanFactorCategoryList;
            humanFactorCategoryList.sort((a, b) => (a.humanFactorCategory > b.humanFactorCategory) ? 1 : -1);
        }

        this.caLineItem.update(item => ({
            ...item,
            causeCodeList,
            correctCodeList,
            subtierSupplierList,
            humanFactorCategoryList
        }));

        // Notify tip-qa-ui components to re-evaluate their dropDownList computed.
        // Previously the caLineItem effect always recreated element objects (because
        // assingViewDataSources set el.dataSource to the signal function instead of the value),
        // which incidentally triggered dropDownList re-evaluation. Now that el.dataSource correctly
        // matches the signal value, the effect skips object recreation, so we must trigger explicitly.
        this.refreshDataSource.update(v => v + 1);
        this.cdr.markForCheck();
    }

	resetMemoTextFlags(): void  {
        console.log( "resetMemoTextFlags" );
        if ( this.caData().calineCaCo ) {
            const updatedCalineCaCo = this.caData().calineCaCo.map(item => ({
                ...item,
                isCauseTextRevised: 'F',
                isCaTextRevised: 'F',
                isPreventTextRevised: 'F',
                isCauseAttachmentRevised: 'F',
                isCaAttachmentRevised: 'F',
                isPaAttachmentRevised: 'F',
                isContainTextRevised: 'F',
                isContainAttachmentRevised: 'F'
            }));
            this.caData.set({ ...this.caData(), calineCaCo: updatedCalineCaCo });

            // CRITICAL: Also update caLineItem to keep it in sync
            const currentLetter = this.caLineItem().caLetter;
            if (currentLetter) {
                const updatedItem = updatedCalineCaCo.find(item => item.caLetter === currentLetter);
                if (updatedItem) {
                    this.caLineItem.update(current => ({
                        ...updatedItem,
                        causeCodeList: current.causeCodeList,
                        correctCodeList: current.correctCodeList,
                        subtierSupplierList: current.subtierSupplierList,
                        humanFactorCategoryList: current.humanFactorCategoryList
                    }));
                }
            }
        }
    }

	loadMemoTextForLetter () {
        let causeMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem().causeMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0 ) {
            let causeMemoText = this.domain.getMemoText( causeMemoReqDto.mtsn );

            if ( causeMemoText != null ) {
                this.caLineItem.set({ ...this.caLineItem(), causeDescription: causeMemoText });
            } else {
                this.caCauseCorrectiveActionService.getMemoText( causeMemoReqDto )
                    .subscribe( data => {
                        if (causeMemoReqDto.mtsn == this.caLineItem().causeMtsn) { //Update only if that was last requested
                            this.caLineItem.set({ ...this.caLineItem(), causeDescription: data.text });
                            this.domain.setMemoText( causeMemoReqDto.mtsn, data.text );
                        }
                    } );
            }
        } else {
            this.caLineItem.set({ ...this.caLineItem(), causeDescription: '' });
        }

        let correctMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem().correctMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0 ) {
            let correctMemoText = this.domain.getMemoText( correctMemoReqDto.mtsn );

            if ( correctMemoText != null ) {
                this.caLineItem.set({ ...this.caLineItem(), correctiveActionDescription: correctMemoText });
            } else {
                this.caCauseCorrectiveActionService.getMemoText( correctMemoReqDto )
                    .subscribe( data => {
                        if (correctMemoReqDto.mtsn == this.caLineItem().correctMtsn) { //Update only if that was last requested
                            this.caLineItem.set({ ...this.caLineItem(), correctiveActionDescription: data.text });
                            this.domain.setMemoText( correctMemoReqDto.mtsn, data.text );
                        }
                    } );
            }
        } else {
            if (this.caLineItem().detailTaskPlanReq === 'T' ) {
                this.caLineItem.set({ ...this.caLineItem(), correctiveActionDescription: this.lang().CA_DESCRIPTION_TASK_PLAN_WARN, isCaTextRevised: 'T' });
            } else {
                this.caLineItem.set({ ...this.caLineItem(), correctiveActionDescription: '' });
            }
        }

        let preventMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem().preventMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( preventMemoReqDto.mtsn != null && preventMemoReqDto.mtsn != 0 ) {
            let preventMemoText = this.domain.getMemoText( preventMemoReqDto.mtsn );

            if ( preventMemoText != null ) {
                this.caLineItem.set({ ...this.caLineItem(), preventiveActionDescription: preventMemoText });
            } else {
                this.caCauseCorrectiveActionService.getMemoText( preventMemoReqDto )
                    .subscribe( data => {
                        if (preventMemoReqDto.mtsn == this.caLineItem().preventMtsn) { //Update only if that was last requested
                            this.caLineItem.set({ ...this.caLineItem(), preventiveActionDescription: data.text });
                            this.domain.setMemoText( preventMemoReqDto.mtsn, data.text );
                        }
                    } );
            }
        } else {
            if (this.caLineItem().detailTaskPlanReq === 'T' ) {
                this.caLineItem.set({ ...this.caLineItem(), preventiveActionDescription: this.lang().CA_DESCRIPTION_TASK_PLAN_WARN, isPreventTextRevised: 'T' });
            } else {
                this.caLineItem.set({ ...this.caLineItem(), preventiveActionDescription: '' });
            }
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
				this.caLineItem.set({ ...this.caLineItem(), containmentText: coMemoText });
			} else {
				this.caCauseCorrectiveActionService.getMemoText(containmentMemoReqDto)
					.subscribe(data => {
						this.caLineItem.set({ ...this.caLineItem(), containmentText: data.text });
						this.domain.setMemoText(containmentMemoReqDto.mtsn, data.text);
					});
			}
		} else {
			this.caLineItem.set({ ...this.caLineItem(), containmentText: '' });
		}
    }

	getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.subTierSupplierView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.causeDescriptionView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.correctiveActionDescView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.preventiveActionDescView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.rootCauseView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.humanFactorView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.firstPassYieldView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.permanentView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.containmentActionView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

	/** Save UI layout configuration into the database */
	saveConfiguration() {
		// this.saveCaType().then(success => {
		//     if (success) {
		this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
		this.caType = this.domain.getCaType();
		this.updateRecordsToElementsRelation();
		let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
		let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView(), true);
		let subTierSupplierView = uiLayoutUtils.getViewWithoutDataSources(this.subTierSupplierView(), true);
		let causeDescriptionView = uiLayoutUtils.getViewWithoutDataSources(this.causeDescriptionView(), true);
		let correctiveActionDescView = uiLayoutUtils.getViewWithoutDataSources(this.correctiveActionDescView(), true);
		let preventiveActionDescView = uiLayoutUtils.getViewWithoutDataSources(this.preventiveActionDescView(), true);
		let rootCauseView = uiLayoutUtils.getViewWithoutDataSources(this.rootCauseView(), true);
		let humanFactorView = uiLayoutUtils.getViewWithoutDataSources(this.humanFactorView(), true);
		let firstPassYieldView = uiLayoutUtils.getViewWithoutDataSources(this.firstPassYieldView(), true);
		let permanentView = uiLayoutUtils.getViewWithoutDataSources(this.permanentView(), true);
		let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView(), true);
		let containmentActionView = uiLayoutUtils.getViewWithoutDataSources(this.containmentActionView(), true);

		let uiLayout = { "adminDrawerView": adminDrawerView, "generalView": generalView, "subTierSupplierView": subTierSupplierView, "causeDescriptionView": causeDescriptionView, "correctiveActionDescView": correctiveActionDescView, "preventiveActionDescView": preventiveActionDescView, "rootCauseView": rootCauseView, "humanFactorView": humanFactorView, "firstPassYieldView": firstPassYieldView, "permanentView": permanentView, "popupView": popupView, "containmentActionView": containmentActionView };
		let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

		let params = {
			"loginId": this.userData.loginId,
			"screenName": this.name,
			"typeCode": this.caType.type,
			"typeRev": this.caType.typeRev,
			"businessUnit": this.caType.businessUnit,
			"layoutObject": uiLayoutString
		};
		// TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
		super.saveUILayout(params).then(result => {
			if (result.message) {
				this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			}
		});
		//     }
		// });
	}

	process (reassignTo?: string): Promise<void> {
        this.saveData().then( () => {
            let promise1 = this.loadCustomElementsDataForValidation(this.caData().calineCaCo);
            let checkPopupCompletePromise = this.checkPopupDataCompleted(this.caData().calineCaCo);
            // Added checkPopupCompletePromise before all other promises because this is the promise with least complexity
            Promise.all( [ checkPopupCompletePromise, promise1 ] ).then( () => {
                if (this.validateRequiredFields()) {
                    this.processToWA(reassignTo);
                }
				return Promise.resolve();
            });
        } );
		return Promise.resolve();
    }

	addWarningMessageToList(message: string): void{
        if (message) {
            if (this.warningMessage) {
                this.warningMessage = this.warningMessage + '\n';
            } else {
                this.warningMessage = message;
            }
        }
    }

	processToWA (reassignTo?: string): void {
        let params = {
            "nextState":                  'WA',
            "currentState":               this.caRecord().caStatus,
            "casn":                       this.caRecord().casn,
            "caType":                     this.caType.type,
            "enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.caRecord().caLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "isCreateApprovalGroup":      false,
            "isInternalUser":             this.internalUser,
            "reassignTo":                 reassignTo,
        };
        this.correctiveActionService.processCa( params ).subscribe( data => {
            let message = data.message;
            if ( message ) {
                if (message === "ASSIGN_LOGIN") {
                    this.forceLoginIdOpen(data.loginIdList);
                } else if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.warningMessage = this.getVariMessage(message);
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                if ( data.isCreateApprovalGroup ) {
                    setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                        this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.caRecord().caSupplier, this.caRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
						this.reassignFindFormSettings = {
                            fromModule: "CA_APPROVALS",
                            approvalOnly: false,
                            selectionModeMultiple: false,
                            supplierRestObj: supplierRestObj
                        }
                        this.reassignFindForm.loadComponent().then(element => {
                            element.showPersonApprovalFindForm(false);
                        });
					}, 0);
                } else {
                    this.caData.update(current => ({ ...current, caResults: data.caRecord }));
                    this.domain.setHeaderInfo( this.caData().caResults );
                    this.setCurrentRecord( this.caData().caResults, true).then(response => {
                        if(response) {
                            if (this.getMenuAccessMatch('CAtsApprovals336') == 'N') {
                                this.navigate([this.tipSharedService.stateInfoService.getCurrentState()], {});
                            } else {
                                this.navigate(['/app/correctiveaction/caapprovals'], params);
                            }
                        }
                    });
                }
            }
        } );
    }

	validateRequiredFields () {
        this.warningMessage = '';
        this.savedDataWarningMsgs.set([]);
        let self = this;
        for ( let i = 0; i < this.caData().calineCaCo.length; i++ ) {
            // if ( !this.caData().calineCaCo[i].causeCode ) {
            //     let message = this.lang().ENTER_CAUSE_CODE_WARN + ' ' + this.caData().calineCaCo[i].caLetter;
            //     this.addWarningMessageToList(message);
            // }
            // if ( this.caData().calineCaCo[i].detailTaskPlanReq === "F" && !this.caData().calineCaCo[i].correctCode ) {
            //     this.warningMessage = this.lang().ENTER_CA_CODE_WARN + ' ' + this.caData().calineCaCo[i].caLetter;
            // }
            if ( this.caData().calineCaCo[i].rcaDefined === 'F' && this.caType.typeStyle === 'T' ) {
                let message = this.lang().CHECK_RCA_VERIFIED_WARN + ' ' + this.caData().calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.caData().calineCaCo[i].pcaDefined === 'F' && this.caType.typeStyle === 'T' ) {
                let message = this.lang().CHECK_CA_VERIFIED_WARN + ' ' + this.caData().calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.caType.fillCcWca == "T" && this.isNullOrEmpty( this.caData().calineCaCo[i].causeCode ) ) {
                let message = this.lang().CAUSE_CODE_REQUIRED + ' ' + this.caData().calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.caData().calineCaCo[i].detailTaskPlanReq === "F" && this.caType.fillCaWca == "T" && this.isNullOrEmpty( this.caData().calineCaCo[i].correctCode ) ) {
                let message = this.lang().CORRECTIVE_ACTION_REQUIRED + ' ' + this.caData().calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById().get("costOfQuality").isRequired && isNullOrEmpty( this.caData().calineCaCo[i].costOfQuality ) ) {
                let message = this.lang().COST_OF_QUALITY_REQUIRED + ' ' + this.caData().calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById().get("actionDueDate").isRequired && isNullOrEmpty( this.caData().calineCaCo[i].actionDueDate ) ) {
                let message = this.lang().ACTION_DUE_DATE_REQUIRED + ' ' + this.caData().calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById().get("subtierSupplier").isRequired && isNullOrEmpty( this.caData().calineCaCo[i].subtierSupplier ) ) {
                let message = this.lang().SUBTIER_SUPPLIER_REQUIRED + ' ' + this.caData().calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }

            if ( this.lookUpUIElementById().get("causeDescription").isRequired && this.isZeroNullOrEmpty( this.caData().calineCaCo[i].causeMtsn ) ) {
                let message = this.lang().ENTER_VALID_VARIABLE;
                message = message.replace( "%1%", this.lang()[this.lookUpUIElementById().get("causeDescription").displayLabelID] );
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById().get("correctiveActionDescription").isRequired && this.isZeroNullOrEmpty( this.caData().calineCaCo[i].correctMtsn ) ) {
                let message = this.lang().ENTER_VALID_VARIABLE;
                message = message.replace( "%1%", this.lang()[this.lookUpUIElementById().get("correctiveActionDescription").displayLabelID] );
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById().get("preventiveActionDescription").isRequired && this.isZeroNullOrEmpty( this.caData().calineCaCo[i].preventMtsn ) ) {
                let message = this.lang().ENTER_VALID_VARIABLE;
                message = message.replace( "%1%", this.lang()[this.lookUpUIElementById().get("preventiveActionDescription").displayLabelID] );
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById().get("containmentText").isRequired && (this.isZeroNullOrEmpty( stripTagsAndWhitespaceFromHTML(this.caData().calineCaCo[i].containmentText) ) && this.isZeroNullOrEmpty(stripTagsAndWhitespaceFromHTML(this.caLineItem().containmentText)))) {
                this.addWarningMessageToList(this.lang().WARN_CONTAINMENT_REQUIRED + ": " + this.caData().calineCaCo[i].caLetter);
            }
            // TWJ-8387 only warn when containment text is filled out
            if ( this.caData().calineCaCo[i].containImplemented === 'F' && this.caType.containment === 'T' && this.caType.caTypeExt.tabOptForContainmentAction == 'C'
                 && !(this.isZeroNullOrEmpty( stripTagsAndWhitespaceFromHTML(this.caData().calineCaCo[i].containmentText) ) && this.isZeroNullOrEmpty(stripTagsAndWhitespaceFromHTML(this.caLineItem().containmentText)))) {
                this.addWarningMessageToList(this.lang().WARN_CONTAINMENT_IMPLEMENTED_LETTER + ": " + this.caData().calineCaCo[i].caLetter);
            }
            this.validData.set(true);
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.subTierSupplierView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.causeDescriptionView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.correctiveActionDescView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.preventiveActionDescView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.rootCauseView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.humanFactorView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.firstPassYieldView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.permanentView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.popupView().forEach((element) => {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            this.containmentActionView().forEach(element =>  {
                self.isCustomElementValid(element, self.caData().calineCaCo[i].caLetter);
            });
            if (!this.validData()) {
                //TODO - Navigate to letter where error is occurred
                // this.loadCustomElementsData(this.caLineItem().caLetter);
                // this.checkModifyNcline();
                // this.checkViewUpdate();
            }
            /* Custom Element validation ends */
        }

        if ( this.warningMessage ) {
            this.displayErrorMessage(this.warningMessage);
			this.warningMessage = this.warningMessage + "";
            return false;
        }

        // now create warning message list for "M" (warning message) types that can be skipped by user
        if ( !this.userAcceptedAllWarnings() ) {
            for ( let i = 0; i < this.caData().calineCaCo.length; i++ ) {
                if ( this.caType.mustEnterCauseDesc == "M" && this.isZeroNullOrEmpty( this.caData().calineCaCo[i].causeMtsn ) ) {
                    this.savedDataWarningMsgs.update(msgs => [...msgs, "causeDescription"]);
                }
                if ( this.caType.mustEnterCaDesc == "M" && this.isZeroNullOrEmpty( this.caData().calineCaCo[i].correctMtsn ) ) {
                    this.savedDataWarningMsgs.update(msgs => [...msgs, "correctiveActionDescription"]);
                }
                if ( this.caType.mustEnterPaDesc == "M" && this.isZeroNullOrEmpty( this.caData().calineCaCo[i].preventMtsn ) ) {
                    this.savedDataWarningMsgs.update(msgs => [...msgs, "preventiveActionDescription"]);
                }
            }
        }

        if ( this.savedDataWarningMsgs().length > 0 ) {
            this.showNextWarningMessage();
            return false;
        }

        return true;
    }

	displayErrorMessage ( message: string ): void {
        this.warningMessage = message;
		this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

	showNextWarningMessage () {
        if ( this.savedDataWarningMsgs().length ) {
            let key = this.savedDataWarningMsgs()[0];
            this.focusId.set(key);
            setTimeout(() => {
                this.warningMessage = this.lang().YES_NO_VARIABLE;
                this.warningMessage = this.warningMessage.replace( "%1%", this.lang()[this.lookUpUIElementById().get(key).displayLabelID] );
                this.cdr.detectChanges();
				showModal('#warningMessYesNoCaCause');
            }, 0);
            return false;
        } else {
            this.userAcceptedAllWarnings.set(true);
            this.saveData().then(() => this.processToWA());
            return true;
        }
    }

	clickWarningYes () {
        let index = this.savedDataWarningMsgs().indexOf( this.focusId() );
        if ( index > -1 ) {
            this.savedDataWarningMsgs.update(msgs => {
                const newMsgs = [...msgs];
                newMsgs.splice(index, 1);
                return newMsgs;
            });
        }

		hideModal('#warningMessYesNoCaCause');
        this.showNextWarningMessage();
    }

    clickWarningNo () {
		hideModal('#warningMessYesNoCaCause');
        this.doFocus();
    }

    doFocus () {
        if ( this.focusId() ) { //set focus for validation.
            $( '#' + this.focusId() ).focus();
            this.focusId.set("");
        }
    }

	dataModified (): void {
        this.userAcceptedAllWarnings.set(false);
        this.domain.setIsCaUpdating( true );
        this.lockCaRecord(this.caRecord().casn);

        // CRITICAL: Force signal update to trigger effect and sync to array
        // The UI component modifies the dataSource object directly, but doesn't update the signal
        // We need to create a new object to trigger the signal's change detection
        this.caLineItem.set({ ...this.caLineItem() });
    }

	causeCodeModified(): void {
        this.dataModified();
        if ( this.caType.caShowCcDesc == 'T' && this.caLineItem().causeCode != '' ) {
            this.apeendToCauseCodeDesc();
        }
    }

    correctCodeModified(): void {
        this.dataModified();
        if ( this.caType.caShowCaDesc == 'T' && this.caLineItem().caShowCaDesc != '' ) {
            this.apeendToCorrectiveActionDesc();
        }
    }

	apeendToCauseCodeDesc(): void {
        for (var i = 0; i < this.caLineItem().causeCodeList.length; i++) {
            if (this.caLineItem().causeCodeList[i].causeCode == this.caLineItem().causeCode) {
                const updatedDesc = ( this.caLineItem().causeDescription || '' ) + '\n' + ( this.caLineItem().causeCodeList[i].causeLongDesc || '' );
                this.caLineItem.set({ ...this.caLineItem(), causeDescription: updatedDesc });
            }
        }
        this.caLineItem.set({ ...this.caLineItem(), isCauseTextRevised: 'T' });
    }

    apeendToCorrectiveActionDesc(): void {
        for (var i = 0; i < this.caLineItem().correctCodeList.length; i++) {
            if (this.caLineItem().correctCodeList[i].correctCode == this.caLineItem().correctCode) {
                const updatedDesc = ( this.caLineItem().correctiveActionDescription || '' ) + '\n' + ( this.caLineItem().correctCodeList[i].correctLongDesc || '' );
                this.caLineItem.set({ ...this.caLineItem(), correctiveActionDescription: updatedDesc });
            }
        }
        this.caLineItem.set({ ...this.caLineItem(), isCaTextRevised: 'T' });
    }

	setScreenViewOnly(canEditThisStatus?: boolean) {
		this.setIsStatusViewOnly(true, canEditThisStatus);
		this.causeAttachSettings.isViewOnly = true;
		this.correctiveActionAttachSettings.isViewOnly = true;
		this.preventiveActionAttachSettings.isViewOnly = true;
		this.containmentAttachSettings.isViewOnly = true;
		// setTimeout(() =>{
		//     $('#causeDescription').attr('contenteditable', false);
		//     $('#correctiveActionDescription').attr('contenteditable', false);
		//     $('#preventiveActionDescription').attr('contenteditable', false);
		//     if (this.customDataDivArray) {
		//         this.customDataDivArray.map(e =>{
		//             $("#" + e).attr('contenteditable', false);
		//         });
		//     }
		// });
		let combinedArrayOfAllSection = [this.generalView(), this.subTierSupplierView(), this.causeDescriptionView(), this.correctiveActionDescView(), this.preventiveActionDescView(), this.rootCauseView(), this.humanFactorView(), this.firstPassYieldView(), this.permanentView(), this.adminDrawerView(), this.popupView(), this.containmentActionView()];
		uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
	}

	getIsStatusViewOnly() {
		return this.isStatusViewOnly || this.objectIsEmpty(this.caRecord);
	}

	/**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
	updateCaType(): void {
		if (this.caTypeDomain && !this.caTypeDomain.isScreenReadOnly) {
			this.updateCustomElementsValidations();
			this.caType.lockHumanFactorCategory = this.lookUpUIElementById().get("humanFactorCategory").isLocked ? "T" : "F";
			this.caType.validateHumanFactorCategory = this.lookUpUIElementById().get("humanFactorCategory").validationType;
			this.caType.forceCostOfQuality = this.lookUpUIElementById().get("costOfQuality").forceRequired ? "T" : "F";
			if (this.caType.caTypeExt) {
				this.caType.caTypeExt.forceActionDueDate = this.lookUpUIElementById().get("actionDueDate").forceRequired ? "T" : "F";
			}
			this.caTypeDomain.recordEdited = true;
			this.caTypeDomain.saveDataDisable = false;
		}
	}

	saveData ( cleanup: boolean = false, stopViewUpdate?: boolean, shouldCheckAutoDisplay?: boolean ): Promise<void> {
		// if (this.validateRequiredFields()) {
		return this.saveCustomElementsData(this.caLineItem().caLetter).then(() => {
			let caLineList = lodash.cloneDeep(this.caData().calineCaCo);
			for (var i = 0; i < caLineList.length; i++) {
				caLineList[i].actionDueDate = dateToFrmtDate(caLineList[i].actionDueDate);
				caLineList[i].firstPassApprovalDate = dateToFrmtDate(caLineList[i].firstPassApprovalDate);
                caLineList[i].dateContainmentDue = dateToFrmtDate(caLineList[i].dateContainmentDue);
                if (caLineList[i].caLetter === this.caLineItem().caLetter) {
                    caLineList[i].isCurrentlyBeingModified = 'T';
                } else {
                    caLineList[i].isCurrentlyBeingModified = 'F';
                }
			}
			let params = {
				"calineCaCoList": caLineList,
				"casn": this.caRecord().casn,
				"businessUnit": this.userData.businessUnit,
				"loginId": this.userData.loginId
			};

			this.domain.clearMemoText();

			if (cleanup) {
				super.saveAndCleanup(params, cleanup);
				return Promise.resolve();
			} else {
				return firstValueFrom(this.caCauseCorrectiveActionService.saveCauseCorrectiveAction(params))
					.then(data => {
						// TODO: Fix hlog usage - $log.info('Received: ', data);
						let message = data.message;
						if (message) {
							if (message.indexOf("exception") >= 0) {
								this.warningMessage = message;
							} else {
								this.warningMessage = this.lang()[message];
							}
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						} else {
                            this.updateDmWhereUsedList();
							this.caDataWasSaved();
							this.caData.set({ ...this.caData(), calineCaCo: data.calineCaCoList });
                            this.domain.setCaData(this.caData());
							this.caLineItem.set(this.getCALine(this.caData().calineCaCo, this.getLetterFromNumber(this.currentLetterScope().currentNumber)));
							if (!stopViewUpdate) {
								this.updateViews();
							}
							if (this.deleteTaskplanData) {
								this.deleteAllTaskPlanData();
								this.deleteTaskplanData = false;
							}
							// this.formatDate();
                            if(shouldCheckAutoDisplay) {
                                this.checkAutoDisplayPopup(this, 'WCA', this.caType.frcDsplyCaPop);
                            }
						}
					});
			}
			// } else {
			//     reject('validation failed');
			// }
		});
    }
  saveDataIfModified(): Promise<void> {
      if (this.isEditingRecord()) {
          // TODO: Fix hlog usage - $log.info('Record is being edited, saving before navigation...');
          return this.saveData(null, true);
      } else {
          // TODO: Fix hlog usage - $log.info('Record is not being edited, skipping save during navigation');
          return Promise.resolve();
      }
  }
	clickPrevious (): void {
        // TODO: Fix hlog usage - $log.info( 'clickPrevious' );
        if ( this.currentLetterScope().currentNumber <= 0 ) {
            return;
        }
        this.saveDataIfModified().then( () => {
            this.currentLetterScope.update(scope => ({
                ...scope,
                currentNumber: scope.currentNumber - 1
            }));
            this.caLineItem.set(this.getCALine( this.caData().calineCaCo, this.getLetterFromNumber( this.currentLetterScope().currentNumber ) ));
            this.updateViews();
        } );
    }

    clickNext (): void {
        // TODO: Fix hlog usage - $log.info( 'clickNext' );
        const scope = this.currentLetterScope();
        if ( scope.currentNumber < 0 || scope.currentNumber >= 701 || scope.currentNumber >= this.getNumberFromLetter( scope.letterHighest ) ) {
            return;
        }
        this.saveDataIfModified().then( () => {
            this.currentLetterScope.update(scope => ({
                ...scope,
                currentNumber: scope.currentNumber + 1
            }));
            this.caLineItem.set(this.getCALine( this.caData().calineCaCo, this.getLetterFromNumber( this.currentLetterScope().currentNumber ) ));
            this.updateViews();
        } );
    }

    clickFirst (): void {
        // TODO: Fix hlog usage - $log.info( 'clickFirst' );
        if ( this.currentLetterScope().currentNumber <= 0 ) {
            return;
        }
        this.saveDataIfModified().then( () => {
            this.currentLetterScope.update(scope => ({
                ...scope,
                currentNumber: 0
            }));
            this.caLineItem.set(this.getCALine( this.caData().calineCaCo, this.getLetterFromNumber( this.currentLetterScope().currentNumber ) ));
            this.updateViews();
        } );
    }

    clickLast (): void {
        // TODO: Fix hlog usage - $log.info( 'clickLast' );
        const scope = this.currentLetterScope();
        if ( scope.currentNumber < 0 || scope.currentNumber == 701 || scope.currentNumber == this.getNumberFromLetter( scope.letterHighest ) ) {
            return;
        }
        this.saveDataIfModified().then( () => {
            const highestNumber = this.getNumberFromLetter( this.currentLetterScope().letterHighest );
            this.currentLetterScope.update(scope => ({
                ...scope,
                currentNumber: highestNumber
            }));
            this.caLineItem.set(this.getCALine( this.caData().calineCaCo, this.currentLetterScope().letterHighest ));
            this.updateViews();
        } );
    }

    clickCancel (): void {
        // TODO: Fix hlog usage - $log.info( 'clickCancel' );
        const clonedOriginal = jQuery.extend( true, {}, this.caLineItemOrig );
        this.caData.update(data => {
            const updatedCalineCaCo = [...data.calineCaCo];
            updatedCalineCaCo[this.currentLetterScope().currentNumber] = clonedOriginal;
            return { ...data, calineCaCo: updatedCalineCaCo };
        });
        this.caLineItem.set(clonedOriginal);
        this.deleteTaskplanData = false;
        this.updateViews();
    }

	deleteAllTaskPlanData() {
        let request = {
            "businessUnit": this.userData.businessUnit,
            "casn":         this.caRecord().casn,
            "loginId":      this.userData.loginId,
            "escNotifyWfl": this.caData().caTypes.escNotifyWfl,
            "caTaskPlans":  [],
            "letters":      ( this.caLineItem().caLetter ? [ this.caLineItem().caLetter ] : null )
        };

        return this.caCauseCorrectiveActionService.saveTaskPlans(request)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    this.warningMessage = message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
    }

	activateTaskPlanningWarning (confirm: boolean): void {
        if ( this.caLineItem().detailTaskPlanReq === 'T') {
            if (confirm) {
                this.dataModified();
                this.activateTaskPlanning(true);
            } else {
                let warningMessage = this.lang().CA_TASK_PLAN_WARNING;
				this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
				.then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.activateTaskPlanningWarning(true);
                        } else {
                            this.caLineItem.update(current => ({ ...current, detailTaskPlanReq: 'F' }));
                        }
                    });
            }
        } else {
            if (this.caLineItem().detailTaskPlanReq == 'F') {
                let warningMessage = this.lang().CA_DETAIL_TASK_PLAN_REQUIRED_WARNING;
				this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
				.then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.dataModified();
                            this.enableDisableFields();
                            this.caLineItem.update(current => ({
                                ...current,
                                correctiveActionDescription: '',
                                preventiveActionDescription: '',
                                isCaTextRevised: 'T',
                                isPreventTextRevised: 'T'
                            }));
                            this.correctiveActionAttachSettings.isViewOnly = false;
                            this.preventiveActionAttachSettings.isViewOnly = false;
                            this.deleteTaskplanData = true;
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.caLineItem.update(current => ({ ...current, detailTaskPlanReq: 'T' }));
                        }
                    });
            }
        }
    }

	activateTaskPlanning (detailTaskPlanReqChanged?: boolean) {
        //Code to enable/disable corrective/preventive action description based on task planning will go here when we have requirements
        if ( this.caLineItem().detailTaskPlanReq === 'T' ) {
            const updates: any = {
                correctCode: "",
                correctCodeDescription: ""
            };

            if (detailTaskPlanReqChanged) {
                updates.correctiveActionDescription = this.lang().CA_DESCRIPTION_TASK_PLAN_WARN;
                updates.isCaTextRevised = 'T';
                updates.preventiveActionDescription = this.lang().CA_DESCRIPTION_TASK_PLAN_WARN;
                updates.isPreventTextRevised = 'T';
            }

            if(!this.correctiveActionAttachSettings?.attachmentGrp) {
                this.correctiveActionAttachSettings.attachmentGrp = null;
                updates.attachGrpCa = null;
                this.correctiveActionAttachSettings.isViewOnly = true;
                const correctiveEl = this.lookUpUIElementById().get("correctiveActionDescription");
                if (correctiveEl) correctiveEl.isReadOnly = true;
            }

            if(!this.preventiveActionAttachSettings?.attachmentGrp) {
                this.preventiveActionAttachSettings.attachmentGrp = null;
                updates.attachGrpPa = null;
                this.preventiveActionAttachSettings.isViewOnly = true;
                const preventiveEl = this.lookUpUIElementById().get("preventiveActionDescription");
                if (preventiveEl) preventiveEl.isReadOnly = true;
            }

            this.caLineItem.update(current => ({ ...current, ...updates }));
        }
        this.enableDisableFields();
    }

	openZoomMemoFormCaCo: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm()?.openZoomMemoForm(element)
    }

	updateCauseDescription (): void {
        console.log( "updateCauseDescription" );
        this.caLineItem.update(current => ({ ...current, isCauseTextRevised: 'T' }));
        this.dataModified();
    }

    updateCorrectiveActionDescription (): void {
        console.log( "updateCorrectiveActionDescription" );
        this.caLineItem.update(current => ({ ...current, isCaTextRevised: 'T' }));
        this.dataModified();
    }

    updatePreventiveActionDescription (): void {
        console.log( "updatePreventiveActionDescription" );
        this.caLineItem.update(current => ({ ...current, isPreventTextRevised: 'T' }));
        this.dataModified();
    }

	saveCauseAttachments ( attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        console.log( "saveCauseAttachments" );
        this.caLineItem.update(current => ({
            ...current,
            attachGrpCause: attachmentGrp,
            isCauseAttachmentRevised: 'T'
        }));
        let lineIndex = this.getCALineIndex(this.caData().calineCaCo, this.caLineItem().caLetter);
        if (lineIndex >= 0) {
            this.caData().calineCaCo[lineIndex].attachGrpCause = attachmentGrp;
            this.caData().calineCaCo[lineIndex].isCauseAttachmentRevised = 'T';
        }
        this.attachmentRevision++;
        this.causeAttachSettings = {
            ...this.causeAttachSettings,
            attachmentGrp: attachmentGrp,
            revision: this.attachmentRevision
        };

        this.dataModified();
    }

    saveCorrectiveActionAttachments ( attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        console.log( "saveCorrectiveActionAttachments" );
        this.caLineItem.update(current => ({
            ...current,
            attachGrpCa: attachmentGrp,
            isCaAttachmentRevised: 'T'
        }));

        let lineIndex = this.getCALineIndex(this.caData().calineCaCo, this.caLineItem().caLetter);
        if (lineIndex >= 0) {
            this.caData().calineCaCo[lineIndex].attachGrpCa = attachmentGrp;
            this.caData().calineCaCo[lineIndex].isCaAttachmentRevised = 'T';
        }

        this.attachmentRevision++;
        this.correctiveActionAttachSettings = {
            ...this.correctiveActionAttachSettings,
            attachmentGrp: attachmentGrp,
            revision: this.attachmentRevision
        };

        this.dataModified();
    }

    savePreventiveActionAttachments ( attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        console.log( "savePreventiveActionAttachments" );
        this.caLineItem.update(current => ({
            ...current,
            attachGrpPa: attachmentGrp,
            isPaAttachmentRevised: 'T'
        }));

        let lineIndex = this.getCALineIndex(this.caData().calineCaCo, this.caLineItem().caLetter);
        if (lineIndex >= 0) {
            this.caData().calineCaCo[lineIndex].attachGrpPa = attachmentGrp;
            this.caData().calineCaCo[lineIndex].isPaAttachmentRevised = 'T';
        }
        this.attachmentRevision++;
        this.preventiveActionAttachSettings = {
            ...this.preventiveActionAttachSettings,
            attachmentGrp: attachmentGrp,
            revision: this.attachmentRevision
        };

        this.dataModified();
    }
	
	drilldownRevisedBy(): void {
		if (this.caRecord() && this.caLineItem) {
			this.showInfoDrillDown(this.lang().REVISED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().revisedBy,
				businessUnit: this.caRecord().businessUnit
			});
		}
	}

    drilldownRcaPerformedBy (): void {
        if (this.caRecord() && this.caLineItem) {
			this.showInfoDrillDown(this.lang().RCA_PERFORMED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().rcaPerformedBy,
				businessUnit: this.caRecord().businessUnit
			});
        }
    }

    drilldownPcaPerformedBy (): void {
        if (this.caRecord() && this.caLineItem) {
			this.showInfoDrillDown(this.lang().PCA_PERFORMED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().rcaPerformedBy,
				businessUnit: this.caRecord().businessUnit
			});
        }
    }

    drilldownContainPerformedBy(): void {
		if (this.caRecord() && this.caLineItem) {
			this.showInfoDrillDown(this.lang().CONTAINMENT_PERFORMED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().containPerformedBy,
				businessUnit: this.caLineItem().businessUnit
			});
		}
	}

	setResetRcaDefined (): void {
        let today = new Date();
        const isRcaDefined = this.caLineItem().rcaDefined === 'T';
        this.caLineItem.update(current => ({
            ...current,
            dateRcaDefined: isRcaDefined ? dateToFrmtDate( today ) : null,
            rcaPerformedBy: isRcaDefined ? this.userData.loginId : null
        }));
        this.dataModified();
    }

    setResetPcaDefined (): void {
        let today = new Date();
        const isPcaDefined = this.caLineItem().pcaDefined === 'T';
        this.caLineItem.update(current => ({
            ...current,
            datePcaDefined: isPcaDefined ? dateToFrmtDate( today ) : null,
            pcaPerformedBy: isPcaDefined ? this.userData.loginId : null
        }));
        this.dataModified();
    }

	humanFactorChanged (): void {
        if ( this.caLineItem().humanFactorContribution == "F" ) {
            this.caLineItem.update(current => ({ ...current, humanFactorCategory: "" }));
        }
        this.enableDisableFields ();
        // setElementState() mutates objects in lookUpUIElementById, but after any caLineItem effect run
        // humanFactorView holds newer object references. Spread each element with the updated state so
        // tip-qa-ui receives a new reference and re-renders with the correct isReadOnly/isVisible values.
        this.humanFactorView.update(elements => elements.map(el => {
            const state = this.lookUpUIElementById().get(el.id);
            return state ? { ...el, isReadOnly: state.isReadOnly, isLocked: state.isLocked, isRequired: state.isRequired, isVisible: state.isVisible } : el;
        }));
        this.dataModified();
    }

    createCAApprovalGroup ( newWhoResp: string, approvalGroup: string): void {
        if ( newWhoResp ) {
            let params = {
                "nextState":                  'WA',
                "currentState":               this.caRecord().caStatus,
                "casn":                       this.caRecord().casn,
                "caType":                     this.caType.type,
                "enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.caRecord().caLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "isCreateApprovalGroup":      true,
                "caWhoResp":                  newWhoResp,
                "isInternalUser":             true,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,

            };
            this.correctiveActionService.processCa( params ).subscribe( data => {
                let message = data.message;
                if ( message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.lang()[message];
                    }
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    hideModal('#findAssigneeModel');
                    this.caData.update(current => ({ ...current, caResults: data.caRecord }));
                    this.domain.setHeaderInfo( this.caData().caResults);
                    this.setCurrentRecord( this.caData().caResults, true).then(response => {
                        if(response) {
                            this.navigate(['/app/correctiveaction/caapprovals'], params);
                        }
                    });
                }
            } );
        }
    }

    openTaskPlanning () {
        let params = {
            "currentLetter":  this.caLineItem().caLetter,
            "fromState":      this.tipSharedService.stateInfoService.getCurrentState(),
            "screenReadOnly": !this.domain.userHasEditAccess() || !this.domain.relatedCaTypeAllowsEdit() || this.domain.lockedByOther()
        };

        if (this.isEditingRecord()) {
            this.saveData().then(() => {
                this.navigate(['/app/correctiveaction/cataskplan'], params);
            });
        } else {
            this.navigate(['/app/correctiveaction/cataskplan'], params);
        }
    }

	getDefaultContacts(): void {
		if (this.caRecord() && this.caRecord().caSupplier) {
			let params = {
				"supplier": this.caRecord().caSupplier,
				"siteCode": isNullOrEmpty(this.caRecord().siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord().siteCode,
				"businessUnit": this.caRecord().businessUnit
			};

			this.caCauseCorrectiveActionService.getSupplierDefaultContacts(params).subscribe(data => {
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

	showStandardText () {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        this.standardTextGridData.set([]);
        let params: StandardTextListRequestDTO = {
            "standardText": {
                "appliesToCaCause": 'T',
                "businessUnit":     this.userData.businessUnit,
                "RStatus":          'A'
            },
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        if (this.domain.caData()?.caTypes?.useCaToStdText === 'T') {
            params.module = 'CA';
            params.type = this.domain.caData().caTypes.type;
        }
        this.caCauseCorrectiveActionService.getStandardTextList(params).subscribe(data => {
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
        gridConfig.columns = this.caCauseCorrectiveActionService.getStandardTextGridColumns( this.lang() );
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

	getStandardTextMemo(selectedRowData: GStandardText): void {
        // TODO: Fix hlog usage - $log.info( 'getStandardTextMemo()', JSON.stringify( selectedRowData ) );
        let standardTextMemoReqDto: MemoRequestDTO = {
            "moduleType":   'G',
            "rStatus":      "A",
            "mtsn":         selectedRowData.standardTextMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        if ( standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0 ) {
            this.caCauseCorrectiveActionService.getMemoText( standardTextMemoReqDto )
                .subscribe( data => {
                    this.standardTextModalValue = data.text;
                } );
        } else {
            this.standardTextModalValue = '';
        }
        this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardTextAttachTemplate = selectedRowData.attachmentGrpTemplate;
    }

	appendStandardText() {
        let currentText = lodash.clone(this.caLineItem().causeDescription || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardTextModalValue) {
			showModal("#appendReplaceModal");
        } else if (!this.standardTextModalValue) {
            this.actuallyAppendStandardText('C');
        } else {
            this.actuallyAppendStandardText('R');
        }
    }

    actuallyAppendStandardText (appendOrReplace) {
        if (this.standardTextAttachSettings.attachmentGrp || this.standardTextAttachTemplate) {
            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;
			copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrpTemplate = this.standardTextAttachTemplate;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.causeAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.causeAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.causeAttachSettings.attachmentGrp;

            this.angularDataService.copyAttachments( copyAttachmentsDTO )
                .subscribe( result => {
                    this.causeAttachSettings.attachmentGrp = result;
                    this.caLineItem.update(current => ({
                        ...current,
                        attachGrpCause: result,
                        isCauseAttachmentRevised: 'T'
                    }));
                } );
        }

        switch (appendOrReplace) {
            case "A":
                this.caLineItem.update(current => ({
                    ...current,
                    causeDescription: ( current.causeDescription  || '' ) + '\n' + ( this.standardTextModalValue || '' )
                }));
                break;
            case "R":
                this.caLineItem.update(current => ({
                    ...current,
                    causeDescription: ( this.standardTextModalValue || '' )
                }));
                break;
            default:
                break;
        }
        this.updateCauseDescription();
    }

	updateMemosTextForLetter () {
        if ( this.caLineItem().isCauseTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem().causeMtsn, this.caLineItem().causeDescription );
        }

        if ( this.caLineItem().isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem().correctMtsn, this.caLineItem().correctiveActionDescription );
        }

        if ( this.caLineItem().isPreventTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem().preventMtsn, this.caLineItem().preventiveActionDescription );
        }

        if (this.caLineItem().isContainTextRevised == 'T') {
			this.domain.setMemoText(this.caLineItem().containMtsn, this.caLineItem().containmentText);
		}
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
        this.domain.dispatchEvent( 'CA_RECORD_PROCESS', { "assignTo": this.assignToTemp });
    }

	contWithoutSave(): void {
        this.continueWithoutSaving.set(true);
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                const routePath = this.goingToStateWithoutSaving;
                this.navigate([routePath], {});
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord()) {
                    const clonedOriginal = jQuery.extend( true, {}, this.caLineItemOrig );
                    this.caData.update(data => {
                        const updatedCalineCaCo = [...data.calineCaCo];
                        updatedCalineCaCo[this.currentLetterScope().currentNumber] = clonedOriginal;
                        return { ...data, calineCaCo: updatedCalineCaCo };
                    });
                    this.caLineItem.set(clonedOriginal);
				}
            });
        }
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

    showCAPopUp() {
        if (this.caData().caTypes.typeCaPopup != null && this.caData().caTypes.typeCaPopup > 0) {
            if (this.caData().caTypes.typeCaPopup == 81) {
                this.openCa6mPopUp();
            } else if (this.caData().caTypes.typeCaPopup == 78) {
                this.openCaSupplierRecoveryPopUp();
            } else if (this.caData().caTypes.typeCaPopup == 82) {
				this.openPopup82(this.isStatusViewOnly, this.caRecord, (this.caType.frcCmpltCaPop === 'T') ? true : false, this.caLineItem().caLetter);
			} else {
                this.openCaPopup(this.caData().caTypes.typeCaPopup, !this.isPopupEditable("WCA", this.caData().caTypes.editPopupWoReverseWca), this.caRecord(), this.caData().caTypes.frcCmpltCaPop == 'T', this.caLineItem().caLetter);
            }
        }
    }

    openCa6mPopUp() {
        let params = {
            "isStatusViewOnly": this.isStatusViewOnly || !this.caRecord() || this.caRecord().caStatus !== 'WCA',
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
                    caRecord: this.caRecord,
                    isStatusViewOnly: this.isStatusViewOnly || !this.caRecord() || this.caRecord().caStatus !== 'WCA',
                }
                this.caSupplierRecoveryPopUpComponent()?.showCaSupplierRecoveryPopUp(popUpParam);
            }
        });
    }

	cleanup(eventType?: CleanUpEvents, event?: StateTransitionInfo) {
		// TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
		switch (eventType) {
			case "stateChange":
				if (event) {
					//Warn user if leaving without saving
					if ((!this.isFromCaUIConfig() && this.caRecord() && this.caRecord().casn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving()) ||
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
				if ((!event.goingToState.includes("/app/correctiveaction") || event.goingToState.includes("/app/correctiveaction/calist")) && this.caRecord() && this.caRecord().casn > 0) {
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
				if (this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc || this.preventiveActionAttachSettings.viewingDoc) {
					this.causeAttachSettings.viewingDoc = false;
					this.correctiveActionAttachSettings.viewingDoc = false;
					this.preventiveActionAttachSettings.viewingDoc = false;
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

    isMemberOfContainmentGroup(element) {
		return element && this.containmentActionView() && this.containmentActionView().find(e => e.id == element.id);
	}

    setContainmentFieldsEditable() {
		const combinedArrayOfAllSection = [this.containmentActionView()];
		uiLayoutUtils.restoreScreenViewable(combinedArrayOfAllSection);
	}

    saveContainmentAttachments(attachmentGrp: number): void {
		this.caLineItem.update(current => ({
			...current,
			containAttachmentGrp: attachmentGrp,
			isContainAttachmentRevised: 'T'
		}));
		this.dataModified();
	}

    updateContainmentText(): void {
		this.caLineItem.update(current => ({ ...current, isContainTextRevised: 'T' }));
		this.dataModified();
	}

    setResetContainment(): void {
		console.log("setResetContainment");
		let today = new Date();
		this.caLineItem().containImplemented === 'T' ? this.caLineItem().dateContainComplete = dateToFrmtDate(today) : this.caLineItem().dateContainComplete = null;
		this.caLineItem().containImplemented === 'T' ? this.caLineItem().containPerformedBy = this.userData.loginId : this.caLineItem().containPerformedBy = null;
		this.dataModified();
		if (this.caRecord() && this.caLineItem().containImplemented == 'F') {
			this.lookUpUIElementById().get("dateContainmentDue").isReadOnly = false;
		} else if (this.caRecord()) {
			this.lookUpUIElementById().get("dateContainmentDue").isReadOnly = true;
		}
	}

	shouldDisableRootCauseTextButton() {
        return !this.caRecord() || this.caRecord().caStatus !== 'WCA';
    }

    shouldHideRootCauseTextButton() {
        return this.isStatusViewOnly;
    }

    shouldDisableTaskPlanningButton() {
        return this.getIsStatusViewOnly() || isNullOrUndefined(this.caLineItem().detailTaskPlanReq) || this.caLineItem().detailTaskPlanReq == 'F';
    }

    shouldHideTaskPlanningButton() {
        return this.caData()?.caTypes?.disableTaskPlan === 'T';
    }

    shouldDisablePopUpDetailsButton() {
        return this.getIsStatusViewOnly() || !(this.caData()?.caTypes?.typeCaPopup != null && this.caData()?.caTypes?.typeCaPopup > 0) || this.caLineItem()?.caLetter == null || !this.caRecord;
    }

    shouldHideAddDataSegmentButton() {
        return !this.isFromCaUIConfig() || !this.userData.isWebAdmin || !this.caTypeDomain || this.caTypeDomain.isScreenReadOnly;
    }
    
	updateAttachmentSettingsInViewArrays(): void {
		this.attachmentRevision++;
        this.causeAttachSettings = { ...this.causeAttachSettings, attachmentGrp: this.caLineItem().attachGrpCause, revision: this.attachmentRevision };
        this.correctiveActionAttachSettings = { ...this.correctiveActionAttachSettings, attachmentGrp: this.caLineItem().attachGrpCa, revision: this.attachmentRevision };
        this.preventiveActionAttachSettings = { ...this.preventiveActionAttachSettings, attachmentGrp: this.caLineItem().attachGrpPa, revision: this.attachmentRevision };
		this.containmentAttachSettings = { ...this.containmentAttachSettings, attachmentGrp: this.caLineItem().containAttachmentGrp, revision: this.attachmentRevision };
		let causeIndex = this.causeDescriptionView().findIndex(el => el.id === 'causeDescription');
		if (causeIndex >= 0) {
			this.causeDescriptionView[causeIndex] = {
				...this.causeDescriptionView[causeIndex],
				attachmentSettings: this.causeAttachSettings
			};
		}

		let correctiveIndex = this.correctiveActionDescView().findIndex(el => el.id === 'correctiveActionDescription');
		if (correctiveIndex >= 0) {
			this.correctiveActionDescView[correctiveIndex] = {
				...this.correctiveActionDescView[correctiveIndex],
				attachmentSettings: this.correctiveActionAttachSettings
			};
		}

		let preventiveIndex = this.preventiveActionDescView().findIndex(el => el.id === 'preventiveActionDescription');
		if (preventiveIndex >= 0) {
			this.preventiveActionDescView[preventiveIndex] = {
				...this.preventiveActionDescView[preventiveIndex],
				attachmentSettings: this.preventiveActionAttachSettings
			};
		}

		let containmentIndex = this.containmentActionView().findIndex(el => el.id === 'containmentText');
		if (containmentIndex >= 0) {
			this.containmentActionView[containmentIndex] = {
				...this.containmentActionView[containmentIndex],
				attachmentSettings: this.containmentAttachSettings
			};
		}
	}

	getAllAttachments() {
		this.attachmentRevision++;
        this.causeAttachSettings = { ...this.causeAttachSettings, attachmentGrp: this.caLineItem().attachGrpCause, revision: this.attachmentRevision };
        this.correctiveActionAttachSettings = { ...this.correctiveActionAttachSettings, attachmentGrp: this.caLineItem().attachGrpCa, revision: this.attachmentRevision };
        this.preventiveActionAttachSettings = { ...this.preventiveActionAttachSettings, attachmentGrp: this.caLineItem().attachGrpPa, revision: this.attachmentRevision };
		this.containmentAttachSettings = { ...this.containmentAttachSettings, attachmentGrp: this.caLineItem().containAttachmentGrp, revision: this.attachmentRevision };
		this.updateAttachmentSettingsInUIElements();
	}

	updateAttachmentSettingsInUIElements(): void {
		// BUG FIX [2655310]: lookUpUIElementById maps to original elements built at layout load time.
		// The caLineItem effect creates spread copies in the view signals — tip-qa-ui holds those copies.
		// Search current view signal arrays so the correct element object is updated regardless of
		// whether the effect ran before or after this method.
		const allCurrentViews = [
			...this.generalView(),
			...this.subTierSupplierView(),
			...this.causeDescriptionView(),
			...this.correctiveActionDescView(),
			...this.preventiveActionDescView(),
			...this.containmentActionView(),
			...this.rootCauseView(),
			...this.humanFactorView(),
			...this.firstPassYieldView(),
			...this.permanentView(),
			...this.adminDrawerView()
		];
		const causeElement = allCurrentViews.find(el => el.id === 'causeDescription');
		if (causeElement) { causeElement.attachmentSettings = this.causeAttachSettings; }
		const correctiveElement = allCurrentViews.find(el => el.id === 'correctiveActionDescription');
		if (correctiveElement) { correctiveElement.attachmentSettings = this.correctiveActionAttachSettings; }
		const preventiveElement = allCurrentViews.find(el => el.id === 'preventiveActionDescription');
		if (preventiveElement) { preventiveElement.attachmentSettings = this.preventiveActionAttachSettings; }
		const containmentElement = allCurrentViews.find(el => el.id === 'containmentText');
		if (containmentElement) { containmentElement.attachmentSettings = this.containmentAttachSettings; }
	}

	refreshAllAttachmentBars(): void {
		setTimeout(() => {
			if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
				this.domain.allAttachmentBarComponents.forEach(attachmentBar => {
					if (attachmentBar) {
						attachmentBar.refreshCount.update(count => count + 1);
					}
				});
			}
		}, 0);
	}

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
        let causeAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "causeDescription");
        if (causeAttachment) {
            dmAttachmentBarComponents.push(causeAttachment);
            const causeSettings = causeAttachment.settings();
            this.causeAttachSettings = {
                ...causeSettings,
                prevAttachGrp: causeSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn, null,
                    "Root Cause Analysis", this.domain.getCaRecord().casn),
                dmWhereUsedDTOList: []
            };
        }
        let correctiveAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "correctiveActionDescription");
        if (correctiveAttachment) {
            dmAttachmentBarComponents.push(correctiveAttachment);
            const correctiveSettings = correctiveAttachment.settings();
            this.correctiveActionAttachSettings = {
                ...correctiveSettings,
                prevAttachGrp: correctiveSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn, null,
                    "Corrective Action Description", this.domain.getCaRecord().casn),
                dmWhereUsedDTOList: []
            };
        }
        let preventiveAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "preventiveActionDescription");
        if (preventiveAttachment) {
            dmAttachmentBarComponents.push(preventiveAttachment);
            const preventiveSettings = preventiveAttachment.settings();
            this.preventiveActionAttachSettings = {
                ...preventiveSettings,
                prevAttachGrp: preventiveSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn, null,
                    "Preventive Action Description", this.domain.getCaRecord().casn),
                dmWhereUsedDTOList: []
            };
        }
        let containmentAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "containmentText");
        if (containmentAttachment) {
            dmAttachmentBarComponents.push(containmentAttachment);
            const containmentSettings = containmentAttachment.settings();
            this.containmentAttachSettings = {
                ...containmentSettings,
                prevAttachGrp: containmentSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn, null,
                    "Containment Comments", this.domain.getCaRecord().casn),
                dmWhereUsedDTOList: []
            };
        }
        for (let savedLine of this.caData().calineCaCo) {
            let prevLine = this.caDataCopy().calineCaCo?.find(row => row.calineCaCoPk == savedLine.calineCaCoPk);
            if (causeAttachment && (!prevLine || savedLine.attachGrpCause != prevLine.attachGrpCause)) {
                this.causeAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachGrpCause : 0,
                    attachmentGrp: savedLine.attachGrpCause ?? 0,
                    moduleType:    this.causeAttachSettings.moduleType,
                    businessUnit:  this.causeAttachSettings.businessUnit,
                    ...this.causeAttachSettings.additionalDmWhereUsedData
                });
            }
            if (correctiveAttachment && (!prevLine || savedLine.attachGrpCa != prevLine.attachGrpCa)) {
                this.correctiveActionAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachGrpCa : 0,
                    attachmentGrp: savedLine.attachGrpCa ?? 0,
                    moduleType:    this.correctiveActionAttachSettings.moduleType,
                    businessUnit:  this.correctiveActionAttachSettings.businessUnit,
                    ...this.correctiveActionAttachSettings.additionalDmWhereUsedData
                });
            }
            if (preventiveAttachment && (!prevLine || savedLine.attachGrpPa != prevLine.attachGrpPa)) {
                this.preventiveActionAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachGrpPa : 0,
                    attachmentGrp: savedLine.attachGrpPa ?? 0,
                    moduleType:    this.preventiveActionAttachSettings.moduleType,
                    businessUnit:  this.preventiveActionAttachSettings.businessUnit,
                    ...this.preventiveActionAttachSettings.additionalDmWhereUsedData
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
        };

        // Update element references AFTER settings are updated
        // This ensures tip-qa-ui receives complete data when input signal triggers
        if (causeAttachment) {
            this.updateElementAttachmentSettings("causeDescription", this.causeAttachSettings);
        }
        if (correctiveAttachment) {
            this.updateElementAttachmentSettings("correctiveActionDescription", this.correctiveActionAttachSettings);
        }
        if (preventiveAttachment) {
            this.updateElementAttachmentSettings("preventiveActionDescription", this.preventiveActionAttachSettings);
        }
        if (containmentAttachment) {
            this.updateElementAttachmentSettings("containmentActionDescription", this.containmentAttachSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        if (dmAttachmentBarComponents.length > 0) {
            let dmAttachmentSettings: TipAttachmentSettings[] = [];
            if (causeAttachment) dmAttachmentSettings.push(this.causeAttachSettings);
            if (correctiveAttachment) dmAttachmentSettings.push(this.correctiveActionAttachSettings);
            if (preventiveAttachment) dmAttachmentSettings.push(this.preventiveActionAttachSettings);
            if (containmentAttachment) dmAttachmentSettings.push(this.containmentAttachSettings);

            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                dmAttachmentSettings,
                dmAttachmentBarComponents[0].attachmentService,
                dmAttachmentBarComponents[0].lang()
            );
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through all view arrays to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.generalView(),
            this.subTierSupplierView(),
            this.causeDescriptionView(),
            this.correctiveActionDescView(),
            this.preventiveActionDescView(),
            this.containmentActionView(),
            this.firstPassYieldView(),
            this.rootCauseView(),
            this.humanFactorView(),
            this.permanentView(),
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

	popupDataOkclicked(): void {
        if (this.isPopupRequired()) {
			this.caData().calineCaCo.forEach(caLine => {
				if(caLine.caLetter === this.caLineItem().caLetter) {
					caLine.popupComplete = "T";
				}
			});
            this.saveData();
        }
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

    allowNext() {
		// Disable navigation if there are unsaved changes
		if (this.domain.getIsCaUpdating()) {
			return false;
		}
		if (this.currentLetterScope().currentNumber < this.getNumberFromLetter(this.currentLetterScope().letterHighest)) {
			return true;
		}
		return false;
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

}
