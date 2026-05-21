import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, effect, signal, untracked, viewChild, viewChildren} from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import * as lodash from 'lodash';
import { CaLineItem, CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CaData, CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaClosureService } from "./caClosure.service";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { isNullOrEmpty, isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { listNullOrEmpty } from "../../../utils/listUtils";
import { uiLayoutUtils } from "../../../utils/uiLayoutUtils";
import { dateToFrmtDate } from "../../../utils/dateUtils";
import { firstValueFrom } from "../../../utils/observableUtils";
import { hideModal, showModal } from "../../../utils/htmlComponentUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipQaUiSignalComponent } from "../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";

@Component({
	selector: 'ca-follow-up',
	templateUrl: './caClosure.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipZoomMemoFormComponent,
        TipValidationTypeInfoComponent,
        GridComponent,
        DataSegmentFindFormComponent,
		DxTextBoxModule,
		DxHtmlEditorModule
    ]
})
export class CaClosureComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	currentLetterScope = signal<{ currentNumber?: number; letterHighest?: string; }>({ "currentNumber": 0, "letterHighest": "A" });
	canEditWithoutReverse = signal<boolean>(false);
	canEditThisStatus = signal<boolean>(false);
	defaultContacts = signal<SupplierContactDTO[]>([]);
	userAcceptedAllWarnings = signal<boolean>(false);
	deleteTaskplanData = signal<boolean>(false);
	isCreateApprovalGroup = signal<boolean>(false);
	userAcceptedClientWarnings = signal<boolean>(false);
	isCaViewOnly = signal<boolean>(false);
	generalView = signal<TipQaUiElement[]>([]);
	d7EffectivenessView = signal<TipQaUiElement[]>([]);
	teamRecognitionView = signal<TipQaUiElement[]>([]);
	sortableOptionsGeneralView: TipUiSortableOptions;
	sortableOptionsTeamRecognitionView: TipUiSortableOptions;
	sortableOptionsD7EffectivenessView: TipUiSortableOptions;
	savedDataWarningMsgs: any[];
	closureAttachSettings: TipAttachmentSettings;
	effectivenessAttachSettings: TipAttachmentSettings;
	thisContext: any;
	lookUp: {};
	caRecordOrig = signal<ExtendedCaRecord>({});
	standardTextModalValue = signal<string>('');
	continueWithoutSaving = signal<boolean>(false);
	caLineItemOrig = signal<CaLineItem>({});
	updateHeader = signal<boolean>(true);
	hasUnsavedClosureAttachmentChanges = signal<boolean>(false);

	elementComponentList = viewChildren(TipQaUiComponent);
	adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
	private zoomMemoFormSignal = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
	dataSegmentFindFormSignal = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
	forceLoginIdListGrid = viewChild<GridComponent>('forceLoginIdListGrid');

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public caTypeDomain: CaTypeDomain, public correctiveActionService: CorrectiveActionService, private caClosureService: CaClosureService, router: Router, private cdr: ChangeDetectorRef) {
        super('caClosure', domain, tipSharedService, notificationService, correctiveActionService, router);

		this.caData.set(this.domain.getCaData());
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecord.set(this.caData().caResults);
		if(isNullOrUndefined(this.caRecord())){
			this.caRecord.set({});
		}
		this.caTypeDomain = caTypeDomain;
		this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.internalUser = (this.userData.restrictSupplier == null ? true : false);
		this.caLineItem.set({});
		this.currentLetterScope.update(scope => ({ ...scope, letterHighest: 'A' }));
		this.thisContext = this;
		this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
		this.domain.updateCaType = this.updateCaType.bind(this);
		effect(() => {
			const record = this.caLineItem();
			this.generalView.update(elements =>
				elements.map(el => el.isCustomElement ? el : el.id == 'letterHighest' ? el : {...el, dataSource: record})
			);

			this.teamRecognitionView.update(elements =>
				elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
			);

			this.adminDrawerView.update(elements =>
				elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
			);

			if (record && record.caLetter) {
				untracked(() => {
					const caClosure = this.caData().caClosure;
					if (caClosure) {
						const index = caClosure.findIndex(item => item.caLetter === record.caLetter);
						if (index !== -1) {
							this.caData.update(data => ({
								...data,
								caClosure: data.caClosure.map((item, i) =>
									i === index ? { ...item, ...record } : item
								)
							}));
						}
					}
				});
			}
			
		});

		effect(() => {
			const record = this.caRecord();

			// Update dataSource with reference equality check to prevent unnecessary object recreation
			this.d7EffectivenessView.update(elements =>
				elements.map(el => {
					if (el.isCustomElement) return el;
					// Only create new object if dataSource actually changed
					if (el.dataSource === record) return el;
					return {...el, dataSource: record};
				})
			);
		});

		effect(() => {
			const record = this.currentLetterScope();
			this.generalView.update(elements =>
				elements.map(el => el.isCustomElement  ? el : el.id == 'letterHighest' ? {...el, dataSource: record} : el)
			);
		});

		effect(() => {
			const element = this.dataSegmentFindFormSignal();
			if (element) {
				this.dataSegmentFindForm.componentSetter(element);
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
		this.caDataCopy.set(lodash.cloneDeep(this.domain.getCaData()));
		if (this.tipSharedService.stateInfoService.getCurrentState().includes('catypeuiconfig')) {
			this.isFromCaUIConfig.set(true);
			this.domain.clearDomainData();
			this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
			this.caType = this.domain.getCaType();
			// this.caTypeOrig = angular.copy(this.caType);

			this.subscribeToEventQueueService(this.caTypeDomain, "CANCEL_CA_TYPE_CHANGES", () => {
				// this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeOrig);
				this.navigateWithReload(this.stateName, {});
			});

			this.subscribeToEventQueueService(this.caTypeDomain, "CA_TYPE_RECORD_CHANGED", () => {
				// this.caTypeOrig = angular.copy(this.caTypeDomain.currentSelectedRecord);
			});

			this.subscribeToEventQueueService(this.caTypeDomain, "CA_TYPE_RECORD_CHANGED_CHILD", () => {
				this.navigateWithReload(this.stateName, {});
			});

			this.setLanguageFromUiConfiguration();
		}

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
			this.navigateWithReload(this.stateName, {});
			this.domain.clearMemoText();
			this.activate();
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_SAVE", () => {
			this.saveData().then(data => {
				this.resetMemoTextFlags();
			});
		});

		this.subscribeToEventQueueService(this.caTypeDomain, "SAVE_CONFIGURATION", () => {
			this.saveConfiguration();
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_PROCESS", (assignTo) => {
			if (assignTo?.payload?.assignTo && typeof assignTo.payload.assignTo === 'string') {
				console.log("child", assignTo);
				this.process(assignTo.payload.assignTo);
			} else {
				this.process();
			}
		});

		this.subscribeToEventQueueService(this.domain, "CA_REASSIGNED", () => {
			this.navigateWithReload(this.stateName, {});
		});

		this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
			this.setLanguageFromUiConfiguration();
		});

		this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.navigateWithReload(this.stateName, {});
			this.domain.clearMemoText();
			this.activate();
        });

	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		if (this.isFromCaUIConfig() && this.userData.isWebAdmin) {
			this.adminUiDrawer()?.handleAdminUIPaneOpenClose("CAFollowUpParentId", false);
		}
		this.populateDateEffectivenessDueVaule();
		this.activate();
	}

	activate() {
		super.activate();
		this.initAttachmentBars();
		this.initUISortingOptions();
		this.bindDataToScreen();
		if (this.caRecord() && this.caRecord().casn && this.caRecord().casn > 0) {
			// super.lockCa( this.caRecord().casn );
			this.domain.setHeaderInfo(this.caRecord());
		}
	}

	/** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
	initUISortingOptions() {
		this.sortableOptionsAdminDrawer = {
			"stop": () => {
				this.updateCaType();
			},
			"receive": () => {
				this.receiving = true;
			},
			"update": () => {
				uiLayoutUtils.checkValidationType(this.adminDrawerView(), this.receiving, this.updateCaType.bind(this));
			}
		};
		this.sortableOptionsGeneralView = this.getSortableOptionsProperties(this.generalView(), this.updateCaType.bind(this));
		this.sortableOptionsTeamRecognitionView = this.getSortableOptionsProperties(this.teamRecognitionView(), this.updateCaType.bind(this));
		this.sortableOptionsD7EffectivenessView = this.getSortableOptionsProperties(this.d7EffectivenessView(), this.updateCaType.bind(this));

		this.sortableOptionsTeamRecognitionView = {
			"disabled": true
		};

		this.sortableOptionsD7EffectivenessView = {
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
		}
	}

	initAttachmentBars() {
		let isViewOnly = this.isFromCaUIConfig() || this.isViewOnlyUIConfig() || !this.domain.relatedCaTypeAllowsEdit;
		this.closureAttachSettings = {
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

		this.effectivenessAttachSettings = {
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

		this.setupAttachBars(this.closureAttachSettings);
		this.setupAttachBars(this.effectivenessAttachSettings);
	}

	/** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
	bindDataToScreen() {
		this.caData.set(this.domain.getCaData());
		this.caLineItem.set(this.getCALine(this.caData().caClosure, this.getLowestCALine(this.caData().caClosure).caLetter));
		if (!this.objectIsEmpty(this.caLineItem())) {
			this.currentLetterScope.update(scope => ({ ...scope, currentNumber: 0, letterHighest: this.getHighestCALine(this.caData().caClosure).caLetter }));
			this.caLineItemOrig.set(jQuery.extend(true, {}, this.caLineItem()));
		} else if (this.caData().caClosure) {
			this.currentLetterScope.update(scope => ({ ...scope, currentNumber: 0, letterHighest: this.getHighestCALine(this.caData().caClosure).caLetter }));
		}
		this.loadUILayoutCaClosure();
	}

	/** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
	loadUILayoutCaClosure() {
		this.defaultUiFields();
		let loadCustomElementPromise = this.loadCustomElements();
		Promise.all([loadCustomElementPromise]).then(() => {
			let params = {
				"loginId": this.userData.loginId,
				"screenName": this.name,
				"typeCode": this.caType ? this.caType.type : null,
				"typeRev": this.caType ? this.caType.typeRev : null,
				"businessUnit": this.caType ? this.caType.businessUnit : null
			};
			super.loadUILayout(params).then(result => {
				if (result && lodash.isString(result.layoutObject)) {
					let uiLayoutObj = JSON.parse(result.layoutObject);
					if (uiLayoutObj) {
						// TODO: Fix hlog usage - $log.info("Loading custom layout from server");
						let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([uiLayoutObj.generalView, uiLayoutObj.teamRecognitionView, uiLayoutObj.adminDrawerView, uiLayoutObj.d7EffectivenessView]);
						let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.generalView(), this.teamRecognitionView(), this.adminDrawerView(), this.d7EffectivenessView()]);
						if (uiLayoutObj.generalView) {
							this.generalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.teamRecognitionView) {
							this.teamRecognitionView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.teamRecognitionView, this.teamRecognitionView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.adminDrawerView) {
							this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
						}
						if (uiLayoutObj.d7EffectivenessView) {
							this.d7EffectivenessView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.d7EffectivenessView, this.d7EffectivenessView(), allSavedElements, allDefaultElements));
						}
						// FIX: mergeUiLayout only merges saved properties for elements that moved sections
						// (Case 3). For elements that stayed in their original section (Case 1),
						// canEditWithoutReversing is NOT a DB column so it is absent from loadCustomElements()
						// and is lost after merge. Restore it here from allSavedElements.
						[this.generalView(), this.teamRecognitionView(), this.adminDrawerView(), this.d7EffectivenessView()].forEach(view => {
							if (view) {
								view.forEach(element => {
									if (element.isCustomElement) {
										const savedEl = allSavedElements.get(element.id);
										if (savedEl && savedEl.canEditWithoutReversing !== undefined) {
											element.canEditWithoutReversing = savedEl.canEditWithoutReversing;
										}
									}
								});
							}
						});
					}
				} else {
					let caTypeLocal = this.caType && this.caType.type ? this.caType.type : "";
					// TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caTypeLocal);
					if (result && result.message) {
						// TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
					}
				}
				this.applyMenuItemAccess();
				this.assingViewDataSources(this.generalView(), this.teamRecognitionView(), this.adminDrawerView(), this.d7EffectivenessView());
				// this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.teamRecognitionView(), this.adminDrawerView, this.d7EffectivenessView());
				let combinedArrayOfAllSection = [this.generalView(), this.teamRecognitionView(), this.adminDrawerView(), this.d7EffectivenessView()];
				this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection));
				let readOnlyForSupplierRestrictedUser: boolean = false;
				if (this.isFromCaUIConfig()) {
					// this.setScreenViewOnly();
					this.setIsStatusViewOnly(true);
					this.uiConfigSetup(); //Only for CaType maintenance
					this.refreshDataSource.update(v => v + 1);
				} else if (this.caRecord()) {
					if ((this.caRecord().caStatus && this.caRecord().caStatus != 'WCL') || this.caData().recordAlreadyLocked) {
						this.setScreenViewOnly();
					} else if (this.userData.restrictSupplier) {
						this.isValidUserForSupplierSite(this.caRecord().caSupplier, this.caRecord()?.siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode, this.caRecord().caWhoResp,
							this.userData.businessUnit, this.enums.MODULE_NAME.CA, this.userData.loginId).then(data => {
								if (!data) {
									readOnlyForSupplierRestrictedUser = true;
									this.setScreenViewOnly();
								}
							});
					}
					if (!this.canEditThisRecord(this.caRecord())) {
						this.setScreenViewOnly();
					}
				}

				if (this.isFromCaUIConfig() != true) {
					if (this.caRecord()) {
						if (this.domain.getCaPwadmin()?.allowProcWcl == 'T' && this.caRecord().caStatus == 'WCL' && !readOnlyForSupplierRestrictedUser && this.canEditThisRecord(this.caRecord())) {
							this.domain.setProcessEnabled(true);
						} else {
							this.domain.setProcessEnabled(false);
						}
					}
				}

				this.showHideFieldsBasedOnCaType();
				if (this.caRecord() && this.caRecord().casn > 0) {
					//Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
					this.checkRecordLockStatus(this.caRecord().casn).then(data => {
						if (!this.objectIsEmpty(data)) {
							if (data.message) {
								this.warningMessage = this.getVariMessage(data.message);
								this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
							} else if (data.isLocked && this.domain.lockedByOther) {
								this.setScreenViewOnly();
								if (data.lockedBy != this.userData.loginId) {
									this.warningMessage = this.generateRecordLockInfoMessage(data);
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
				let userCanEdit = (this.domain.userHasEditAccess && this.caRecord() && this.caRecord().caStatus && !this.caData().recordAlreadyLocked && this.domain.relatedCaTypeAllowsEdit);
				let canEditWithoutReverse = this.caRecord() && this.caRecord().caStatus != 'VD' && ((this.caRecord().caStatus != 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRev == 'T') ||
					(this.caRecord().caStatus == 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRevCls == 'T'));
				this.canEditWithoutReverse.set(canEditWithoutReverse);
				this.canEditThisStatus.set(userCanEdit && (this.caRecord().caStatus == "WCL" || canEditWithoutReverse));

				this.enableDisableFields();
				this.applyDataSegmentEditLogic();
				if (this.isViewOnlyUIConfig()) {
					uiLayoutUtils.disableValidationIcons(this.adminDrawerView());
					uiLayoutUtils.disableValidationIcons(this.generalView());
					uiLayoutUtils.disableValidationIcons(this.teamRecognitionView());
					uiLayoutUtils.disableValidationIcons(this.d7EffectivenessView());
				}
				this.drawAsterisks();
				this.updateViews();
				
			});
		});
	}

	setElementState(element: TipQaUiElementId, readOnlyValue?: string, validateValue?: string, forceRequired?: string, editWoRevValue?: string) {
		if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
			this.lookUpUIElementById().get(element).isReadOnly = true;
		} else {
			this.lookUpUIElementById().get(element).isReadOnly = !((this.canEditThisStatus() && this.caRecord().caStatus?.match(/^(WCL)$/)) || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()));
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
				this.generalView.set(this.generalView().filter((el) => {
					return el.id != element;
				}));
				this.teamRecognitionView.set(this.teamRecognitionView().filter((el) => {
					return el.id != element;
				}));
				this.d7EffectivenessView.set(this.d7EffectivenessView().filter((el) => {
					return el.id != element;
				}));
				this.adminDrawerView.set([...this.adminDrawerView(), elmentToMove]);
				this.lookUpUIElementById().set(elmentToMove.id, elmentToMove);
			}
		}
	}

	enableDisableFields() {
		if (this.caType) {
			this.caType.typeStyle === 'T' ? this.lookUpUIElementById().get("effectivenessText").displayLabelID = "D7_EFFECTIVENESS_COMMENTS" : this.lookUpUIElementById().get("effectivenessText").displayLabelID = "EFFECTIVENESS_COMMENTS";
			this.setElementState("effectivenessText", "F", "O", this.caType.mustEnterEffectivenessText, "F");
		} else {
			this.lookUpUIElementById().get("effectivenessText").isReadOnly = true;
			this.lookUpUIElementById().get("closureComment").isReadOnly = true;
		}
		if (this.isFromCaUIConfig() || !this.domain.relatedCaTypeAllowsEdit) {
			this.lookUpUIElementById().get("effectVerified").isReadOnly = true;
			this.lookUpUIElementById().get("teamRecognized").isReadOnly = true;
			this.lookUpUIElementById().get("dateEffectivenessDue").isReadOnly = true;
			this.lookUpUIElementById().get("effectivenessText").isReadOnly = true;
			this.lookUpUIElementById().get("closureComment").isReadOnly = true;
		}
	}

	/**
	 * Applies the "Edit without Reversing" logic to data segments based on:
	 * - CA status
	 * - Element's canEditWithoutReversing toggle
	 * - Module-level permissions
	 *
	 * Note: Closure tab logic applies per CA Letter (Line)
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
		const allowedStatuses = ['WCL'];
		const allViews = [
			this.generalView(),
			this.d7EffectivenessView(),
			this.teamRecognitionView(),
			this.adminDrawerView()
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

	defaultUiFields (): void {
        this.adminDrawerView.set([

		]);
        this.d7EffectivenessView.set([
            {
                "id":                      "effectVerified",
                "elementType":             "checkbox",
                "displayLabelID":          "CA_EFFECTIVENESS_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "effectVerified",
                "isRequired":              this.caType && this.caType?.effectiveness === 'T',
                "drawRedBorder":           false,
                "ngChangeEvent":       	   this.setResetEffectiveness.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "VERIFIED"
            },
            {
                "id":                      "dateEffectivenessDue",
                "elementType":             "date",
                "displayLabelID":          "DATE_EFFECTIVENESS_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "dateEffectivenessDue",
                "ngChangeEvent":           this.dateEffectivenessDueModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "effectVerifiedBy",
                "elementType":             "input",
                "displayLabelID":          "EFFECTIVENESS_VERIFIED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "effectVerifiedBy",
                "isDrilldown":             true,
                "drilldownClickEvent": 	   this.drilldownEffectVerifiedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "VERIFIED_BY"
            },
            {
                "id":                      "dateEffectVerified",
                "elementType":             "date",
                "displayLabelID":          "DATE_EFFECTIVITY_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "dateEffectVerified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_VERIFIED"
            },
            {
                "id":                      "effectivenessText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "EFFECTIVENESS_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12',
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "attachmentSettings": 	   this.effectivenessAttachSettings,
                "attachmentSaveEvent": 	   this.saveEffectivenessAttachments.bind(this),
                "isRequired":              this.caType && this.caType.mustEnterEffectivenessText === 'T' && this.caType.effectiveness === 'T',
                "drawRedBorder":           false,
                "ngChangeEvent":           this.updateEffectivenessText.bind(this),
                "bindValue":               "effectivenessText",
                "zoomMemoEvent":           this.openZoomMemoFormCaClosure.bind(this),
                "disableResize":           this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
    ]);

        this.generalView.set([
            {
                "id":                      "caLetter",
                "elementType":             "input",
                "displayLabelID":          "LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "caLetter",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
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
                "dataSourceName":          "scope",
				"dataSource": 	  		   this.currentLetterScope(),
                "bindValue":               "letterHighest",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "cssClass":                "uppercase",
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
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isDrilldown":             true,
                "drilldownClickEvent": 	   this.drilldownRevisedBy.bind(this),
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
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "attachmentSettings":  	   this.closureAttachSettings,
                "attachmentSaveEvent":     this.saveClosureAttachments.bind(this),
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "closureComment",
                "width":                   "col-md-12", //default is 'col-xs-12 col-sm-6 col-md-4'
                "ngChangeEvent":           this.updateClosureComment.bind(this),
                "zoomMemoEvent":           this.openZoomMemoFormCaClosure.bind(this),
                "disableResize":           this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
        ]);
        this.teamRecognitionView.set([
            {
                "id":                      "teamRecognized",
                "elementType":             "checkbox",
                "displayLabelID":          "TEAM_RECOGNIZED",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "teamRecognized",
                "ngChangeEvent":           this.setResetTeamRecognition.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "dateTeamRecognized",
                "elementType":             "input",
                "displayLabelID":          "DATE_RECOGNITION_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "dateTeamRecognized",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "teamRecognizedBy",
                "elementType":             "input",
                "displayLabelID":          "RECOGNITION_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caLineItem(),
                "dataSourceName":          "caLineItem",
                "bindValue":               "teamRecognizedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownTeamRecognizedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ]);

        if (this.isFromCaUIConfig() && this.caTypeDomain) {
            [ ...this.d7EffectivenessView(),
                ...this.generalView(),
                ...this.teamRecognitionView()
            ]
                .forEach(element => {
                    if (element) {
						element.localizationService = this.caTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.caTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

	/**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
	uiConfigSetup() {
		this.activateTypeCodeSetup();
		this.assignTypeCodeChangeEvent();
	}

	/**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
	activateTypeCodeSetup() {
		let combinedArrayOfAllSection = [this.adminDrawerView(), this.generalView(), this.teamRecognitionView(), this.d7EffectivenessView()];
		uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
	}

	/**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
	assignTypeCodeChangeEvent() {
		let combinedArrayOfAllSection = [this.adminDrawerView(), this.generalView(), this.teamRecognitionView(), this.d7EffectivenessView()];
		uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType.bind(this));
	}

	/**This function will update the properties in UI layout based on setup*/
	showHideFieldsBasedOnCaType(): void {
		if (this.caType && this.caType.typeStyle === 'T') {
			this.lookUpUIElementById().get("teamRecognized").isVisible = true;
			this.lookUpUIElementById().get("dateTeamRecognized").isVisible = true;
			this.lookUpUIElementById().get("teamRecognizedBy").isVisible = true;
		} else {
			this.lookUpUIElementById().get("teamRecognized").isVisible = false;
			this.lookUpUIElementById().get("dateTeamRecognized").isVisible = false;
			this.lookUpUIElementById().get("teamRecognizedBy").isVisible = false;
		}
	}

	setScreenViewOnly() {
		this.setIsStatusViewOnly(true);
		this.closureAttachSettings.isViewOnly = true;
		this.effectivenessAttachSettings.isViewOnly = true;
		// setTimeout(() =>{
		//     $('#closureComment').attr('contenteditable', false);
		//     $('#effectivenessText').attr('contenteditable', false);
		//     if (this.customDataDivArray) {
		//         this.customDataDivArray.map(e =>{
		//             $("#" + e).attr('contenteditable', false);
		//         });
		//     }
		// });
		let combinedArrayOfAllSection = [this.adminDrawerView(), this.generalView(), this.teamRecognitionView(), this.d7EffectivenessView()];
		uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
	}

	updateViews() {
		// TODO: Fix hlog usage - $log.info('updateViews');
		this.hasUnsavedClosureAttachmentChanges.set(false);
		this.caLineItemOrig.set(jQuery.extend(true, {}, this.caLineItem()));

		// Create new settings object for effectiveness attachments
		let newEffectivenessAttachmentGrp = this.caRecord() ? this.caRecord().effectAttachmentGrp : 0;
		this.effectivenessAttachSettings = {
			...this.effectivenessAttachSettings,
			attachmentGrp: newEffectivenessAttachmentGrp
		};

		// BUG FIX [2655310]: lookUpUIElementById maps to original elements built at layout load time.
		// The caLineItem effect creates spread copies in the view signals — tip-qa-ui holds those copies.
		// Search current view signal arrays so the correct element object is updated.
		const allCurrentViewsClosure = [
			...this.generalView(),
			...this.teamRecognitionView(),
			...this.adminDrawerView(),
			...this.d7EffectivenessView()
		];
		const effectivenessElement = allCurrentViewsClosure.find(el => el.id === "effectivenessText");
		if (effectivenessElement) {
			effectivenessElement.attachmentSettings = this.effectivenessAttachSettings;
		}

		if (this.caRecord() && this.caLineItem()) {
			this.loadCustomElementsData(this.caLineItem().caLetter);
		}
		// CRITICAL: Create new settings object to trigger Angular change detection
		// Simply changing attachmentGrp property won't trigger the attachment component to reload
		let newAttachmentGrp = this.caRecord() ? this.caLineItem().attachmentGrp : 0;
		this.closureAttachSettings = {
			...this.closureAttachSettings,
			attachmentGrp: newAttachmentGrp
		};

		const closureCommentElement = allCurrentViewsClosure.find(el => el.id === "closureComment");
		if (closureCommentElement) {
			closureCommentElement.attachmentSettings = this.closureAttachSettings;
		}

		if (this.caRecord() && this.caLineItem()) {
			this.resetMemoTextFlags();
			setTimeout(() => {
				this.loadMemoTextForLetter();
			}, 100);
		}
		// this.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView, this.generalView(), this.teamRecognitionView(), this.d7EffectivenessView());
		// this.updateUiElementDataSource();
		this.assingViewDataSources(this.generalView(), this.teamRecognitionView(), this.adminDrawerView, this.d7EffectivenessView());
		this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
	}

	loadMemoTextForLetter() {
		let closureMemoReqDto = {
			"moduleType": "CA",
			"rStatus": "A",
			"mtsn": this.caLineItem().closureMtsn,
			"businessUnit": this.userData.businessUnit
		};

		if (closureMemoReqDto.mtsn != null && closureMemoReqDto.mtsn != 0) {
			let closeMemoText = this.domain.getMemoText(closureMemoReqDto.mtsn);

			if (closeMemoText != null) {
				this.caLineItem.set({ ...this.caLineItem(), closureComment: closeMemoText });
			} else {
				this.caClosureService.getMemoText(closureMemoReqDto)
					.subscribe(data => {
						this.caLineItem.set({ ...this.caLineItem(), closureComment: data?.text });
						// this.domain.setMemoText( closureMemoReqDto.mtsn, data.text );
					});
			}
		} else {
			this.caLineItem.set({ ...this.caLineItem(), closureComment: '' });
		}

		let effectivenessMemoReqDto = {
			"moduleType": "CA",
			"rStatus": "A",
			"mtsn": this.caRecord().effectMtsn,
			"businessUnit": this.userData.businessUnit
		};

		if (effectivenessMemoReqDto.mtsn != null && effectivenessMemoReqDto.mtsn != 0) {
			let effectMemoText = this.domain.getMemoText(effectivenessMemoReqDto.mtsn);

			if (effectMemoText != null) {
				this.caRecord.set({ ...this.caRecord(), effectivenessText: effectMemoText });
			} else {
				this.caClosureService.getMemoText(effectivenessMemoReqDto)
					.subscribe(data => {
						this.caRecord.set({ ...this.caRecord(), effectivenessText: data?.text });
						this.domain.setMemoText(effectivenessMemoReqDto.mtsn, data?.text);
					});
			}
		} else {
			this.caRecord.set({ ...this.caRecord(), effectivenessText: '' });
		}
	}

	getAllAttachmentBarSettings() {
		let attachmentSettingsArray = [];
		this.generalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.teamRecognitionView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		this.d7EffectivenessView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
		return attachmentSettingsArray.filter(settings => settings);
	}

	saveClosureAttachments(attachmentGrp) {
		this.caLineItem.set({ ...this.caLineItem(), attachmentGrp: attachmentGrp, isAttachmentRevised: 'T' });
		// Set flag to disable navigation buttons until save
		this.hasUnsavedClosureAttachmentChanges.set(true);
		this.dataModified();
	}

	setResetTeamRecognition() {
		let today = new Date();
		const teamRecognized = this.caLineItem().teamRecognized;
		this.caLineItem.set({
			...this.caLineItem(),
			dateTeamRecognized: teamRecognized === 'T' ? dateToFrmtDate(today) : null,
			teamRecognizedBy: teamRecognized === 'T' ? this.userData.loginId : null
		});

		// Update the array immutably
		this.caData.update(data => ({
			...data,
			caClosure: data.caClosure.map(item =>
				item.calineClsPk === this.caLineItem().calineClsPk
					? {
						...item,
						teamRecognized: this.caLineItem().teamRecognized,
						dateTeamRecognized: this.caLineItem().dateTeamRecognized,
						teamRecognizedBy: this.caLineItem().teamRecognizedBy
					}
					: item
			)
		}));
		this.dataModified();
	}

	updateClosureComment() {
		this.caLineItem.set({ ...this.caLineItem(), isTextRevised: 'T' });
		this.dataModified();
	}

	resetMemoTextFlags() {
		if (this.caData().caClosure) {
			// Update all items immutably
			this.caData.update(data => ({
				...data,
				caClosure: data.caClosure.map(item => ({
					...item,
					isTextRevised: 'F',
					isAttachmentRevised: 'F'
				}))
			}));
		}
		this.caRecord.set({ ...this.caRecord(), isEffectAttachmentRevised: 'F', isEffectTextRevised: 'F' });
	}

	drawAsterisks() {
		this.lookUpUIElementById().get("teamRecognized").isRequired = ((this.caType && this.caType.typeStyle === 'T') ? true : false);
	}

	getIsStatusViewOnly() {
		return this.isCaViewOnly() || super.objectIsEmpty(this.caRecord());
	}

	setIsStatusViewOnly(disabled?: boolean) {
		if (!disabled && this.domain.lockedByOther()) { disabled = true; }
		if (disabled || !this.domain.relatedCaTypeAllowsEdit) {
			this.isCaViewOnly.set(disabled);
		}
		disabled = disabled || !this.isRelatedCATypeAllowsToProcess();
		if ((this.caRecord() && this.caRecord().caStatus != "WCL") || this.domain.getCaPwadmin()?.allowProcWcl != "T") {
			disabled = true;
		}
		this.domain.setProcessEnabled(!disabled);
	}

	applyMenuItemAccess() {
		this.domain.userHasEditAccess.set(false);
		if (this.isFromCaUIConfig() == false) {
			if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsClosure336)) {
				if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAtsClosure336)) {
					this.setIsStatusViewOnly(false);
					this.domain.userHasEditAccess.set(true);
				} else {
					this.setScreenViewOnly();
				}
			} else {
				this.setScreenViewOnly();
				this.warningMessage = this.lang().NOT_AUTHORIZED_CA_CLS;
				this.navigate(['error'], { "data": this.warningMessage });
			}
		}
	}

	updateUiElementDataSource(): void {
		let combinedArrayOfAllSection = [this.generalView(), this.teamRecognitionView(), this.adminDrawerView(), this.d7EffectivenessView()];
		uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
	}

	setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView: TipQaUiElement[], generalView: TipQaUiElement[], teamRecognitionView: TipQaUiElement[], d7EffectivenessView: TipQaUiElement[]) {
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(generalView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(teamRecognitionView);
		uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(d7EffectivenessView);
	}

	assingViewDataSources(adminDrawerView, generalView, teamRecognitionView, d7EffectivenessView) {
		this.assignUILayoutDataSources(adminDrawerView);
		this.assignUILayoutDataSources(generalView);
		this.assignUILayoutDataSources(teamRecognitionView);
		this.assignUILayoutDataSources(d7EffectivenessView);
	}

	/**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
	updateCaType(): void {
		this.updateCustomElementsValidations();
		this.caTypeDomain.recordEdited = true;
		this.caTypeDomain.saveDataDisable = false;
	}

	/** Save UI layout configuration into the database */
	saveConfiguration() {
		// this.saveCaType().then(success => {
		//     if (success) {
		this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
		this.caType = this.domain.getCaType();
		this.updateRecordsToElementsRelation();
		let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView(), true);
		let teamRecognitionView = uiLayoutUtils.getViewWithoutDataSources(this.teamRecognitionView(), true);
		let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
		let d7EffectivenessView = uiLayoutUtils.getViewWithoutDataSources(this.d7EffectivenessView(), true);

		let uiLayout = { "generalView": generalView, "teamRecognitionView": teamRecognitionView, "adminDrawerView": adminDrawerView, "d7EffectivenessView": d7EffectivenessView };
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

	saveData(cleanup: boolean = false): Promise<void> {
		return this.saveCustomElementsData(this.caLineItem().caLetter).then(() => {
			let caClosureList = lodash.clone(this.caData().caClosure);
			for (var i = 0; i < caClosureList.length; i++) {
				caClosureList[i].revisedDate = dateToFrmtDate(caClosureList[i].revisedDate);
			}
			let params = {
				"calineClsList": caClosureList,
				"casn": this.caRecord().casn,
				"businessUnit": this.userData.businessUnit,
				"loginId": this.userData.loginId
			};

			this.domain.clearMemoText();

			if (cleanup) {
				super.saveAndCleanup(params, cleanup);
				return Promise.resolve();
			} else {
				return firstValueFrom(this.caClosureService.saveCaClosure(params))
					.then(async data => {
						// TODO: Fix hlog usage - $log.info('Received: ', data);
						let message = data?.message;
						if (message) {
							if (message.indexOf("exception") >= 0) {
								this.warningMessage = message;
							} else {
								this.warningMessage = this.lang()[message];
							}
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						} else {
							this.caData.set({ ...this.caData(), caClosure: data?.calineClsList });
							this.caLineItem.set(this.getCALineItem(this.getLetterFromNumber(this.currentLetterScope().currentNumber)));
							this.caDataWasSaved();

							this.saveCAData().then(() => {
								this.resetMemoTextFlags();
							});
							this.updateDmWhereUsedList();
							Promise.resolve([]);
						}
					});
			}
		});
	}

	saveCAData(): Promise<void> {
		//if auto processing flags are not resetting properly. setting default to false as closure does not have follow  up editability.
		this.caRecord.set({ ...this.caRecord(), isFollowupTextRevised: "F", isFollowupAttachmentRevised: "F" });
		let coRecordParams = lodash.clone( this.caRecord() );
		coRecordParams.correct = lodash.clone(this.caRecord());
		this.formatDatesDB ( coRecordParams );
		this.formatDatesDB ( coRecordParams.correct );
		coRecordParams.loginId = this.userData.loginId;
		coRecordParams.isCaCreating = false;
		coRecordParams.isCaUpdating = true;
		coRecordParams.userAcceptedAllWarnings = true; // don't want server to validate Identification values again, which has both client & server warning validations
		coRecordParams.businessUnit = this.userData.businessUnit;
		coRecordParams.followupText = this.caRecord().followupText;
		coRecordParams.effectivenessText = this.caRecord().effectivenessText;
		return firstValueFrom(this.caClosureService.saveCaRecord( coRecordParams ))
			.then( data => {
				let message = data?.message;
				if ( message ) {
					if (this.lang()[message]) {
						this.warningMessage = this.lang()[message];
					} else {
						this.warningMessage = message;
					}
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.caRecord.set(lodash.clone( data?.caRecord ));
					this.caData.set({ ...this.caData(), caResults: lodash.clone( data?.caRecord ) });
					this.formatDatesUX(this.caRecord());
					this.domain.setCaRecord( this.caRecord() );
					this.caDataWasSaved();
					if (this.updateHeader()) {
						this.domain.setHeaderInfo( this.caRecord());
						this.updateViews();
					}
					this.updateHeader.set(true);
				}
			} );
    }

	async process(reassignTo?: string): Promise<void> {
		if (this.validateCaData()) {
			this.updateHeader.set(false);
			let promiseSaveData = this.saveData()
			Promise.all([promiseSaveData]).then(async () => {
				await new Promise(resolve => setTimeout(resolve, 1000));
				let promise1 = this.loadCustomElementsDataForValidation(this.caData().caClosure);
				Promise.all([promise1]).then(async () => {
					if (this.validateCaLines()) {
						await new Promise(resolve => setTimeout(resolve, 500));
						await this.processToCLS(reassignTo);
					}
					return Promise.resolve();
				});
			});
		}
		return Promise.resolve();
	}

	isElementValid(element) {
        // TODO: Fix hlog usage - $log.info("isElementValid");
        if (element.isRequired && (element.isCustomElement && isNullOrEmpty(this.customElementData[element.bindValue]))) {
            this.lookUpUIElementById().get(element.id).drawRedBorder = true;
            this.validData.set(false);
            if (element.elementType == 'number') {
                this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
            } else {
                this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
            }
            if (element.isCustomElement) {
                this.warningMessage = this.warningMessage.replace("%1%", element.label);
            } else {
                this.warningMessage = this.warningMessage.replace("%1%", this.lang()[element.displayLabelID]);
            }
        } else if (element.isRequired) {
            if (isNullOrEmpty(element.dataSource[element.bindValue])) {
                this.lookUpUIElementById().get(element.id).drawRedBorder = true;
            } else if ( element.id === 'caFlwOk' && this.caRecord().caFlwOk === 'F' ) {
                this.lookUpUIElementById().get(element.id).drawRedBorder = true;
            } else {
                this.lookUpUIElementById().get(element.id).drawRedBorder = false;
            }
        } else {
            this.lookUpUIElementById().get(element.id).drawRedBorder = false;
        }
    }

	validateCaData() {
        this.warningMessage = "";
        if ( this.caRecord().effectVerified === 'F' && this.caType.effectiveness === 'T' ) {
            this.warningMessage = this.lang().EFFECTIVENESS_NOT_CONFIRMED;
        } else if ( !this.caRecord().effectivenessText && this.caType.mustEnterEffectivenessText === 'T' && this.caType.effectiveness === 'T' ) {
            this.warningMessage = this.lang().ENTER_EFFECTIVENESS_TEXT_WARN;
        }
        this.d7EffectivenessView().forEach((element) => {
            this.isElementValid(element);
        });
        this.lookUpUIElementById().get("effectVerified").drawRedBorder = false;
        if ( this.lookUpUIElementById().get("effectVerified").isRequired && (isNullOrEmpty( this.caRecord().effectVerified ) || this.caRecord().effectVerified == "F") ) {
            this.lookUpUIElementById().get("effectVerified").drawRedBorder = true;
        }
        this.lookUpUIElementById().get("effectivenessText").drawRedBorder = false;
        if ( this.lookUpUIElementById().get("effectivenessText").isRequired && isNullOrEmpty( this.caRecord().effectivenessText ) ) {
            this.lookUpUIElementById().get("effectivenessText").drawRedBorder = true;
        }
        if ( this.warningMessage ) {
            this.warningMessage = this.warningMessage + "";
			this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    validateCaLines () {
        this.warningMessage = '';
        for ( let i = 0; i < this.caData().caClosure.length; i++ ) {
            if ( this.caData().caClosure[i].teamRecognized === 'F' && this.caType.typeStyle === 'T' ) {
                this.warningMessage = this.lang().CHECK_TEAM_RECOGNITION_WARN;
            }
            this.validData.set(true);
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView().forEach( (element) => {
                this.isCustomElementValid(element, this.caData().caClosure[i].caLetter);
            });
            this.teamRecognitionView().forEach( (element) => {
                this.isCustomElementValid(element, this.caData().caClosure[i].caLetter);
            });

            if (!this.validData) {
                //TODO - Navigate to letter where error is occurred
                // this.loadCustomElementsData(this.caLineItem.caLetter);
                // this.checkModifyNcline();
                // this.checkViewUpdate();
            }
            /* Custom Element validation ends */
        }

        if ( this.warningMessage ) {
			this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

	processToCLS (reassignTo?: string): void {
        let params = {
            "nextState":    'CLS',
            "currentState": this.caRecord().caStatus,
            "casn":         this.caRecord().casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "reassignTo":   reassignTo};
		this.correctiveActionService.processCa( params ).subscribe( data => {
            let message = data?.message;
            if ( message ) {
                if (message === "ASSIGN_LOGIN") {
                    this.forceLoginIdOpen(data?.loginIdList);
                } else if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.warningMessage = this.lang()[message];
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.caData.set({ ...this.caData(), caResults: data?.caRecord });
                this.caRecord.set(data?.caRecord);
                this.domain.setCaRecord(data?.caRecord);
                this.setScreenViewOnly();
                this.caDataWasSaved();
                this.domain.setHeaderInfo( this.caData().caResults);
            }
        } );
    }

	clickPrevious () {
        // TODO: Fix hlog usage - $log.info( 'clickPrevious' );
        let nextLine: any = this.getPrevCaLine(this.caData().caClosure, this.caLineItem().caLetter);
        if ( this.currentLetterScope().currentNumber <= 0 || (!nextLine || !nextLine.caLetter)) {
            return;
        }
        this.saveData().then( () => {
            this.currentLetterScope.update(scope => ({ ...scope, currentNumber: scope.currentNumber - 1 }));
            // self.caLineItem = nextLine;
            this.caLineItem.set(this.getCALineItem( this.getLetterFromNumber( this.currentLetterScope().currentNumber ) ));
            this.updateViews();
        } );
    }

    clickNext () {
        // TODO: Fix hlog usage - $log.info( 'clickNext' );
        let nextLine: any = this.getNextCaLine(this.caData().caClosure, this.caLineItem().caLetter);
        if ( this.currentLetterScope().currentNumber < 0 || this.currentLetterScope().currentNumber >= 701 || (!nextLine || !nextLine.caLetter) ) {
            return;
        }
        this.saveData().then( () => {
            this.currentLetterScope.update(scope => ({ ...scope, currentNumber: scope.currentNumber + 1 }));
            // self.caLineItem = nextLine;
            this.caLineItem.set(this.getCALineItem( this.getLetterFromNumber( this.currentLetterScope().currentNumber ) ));

            this.updateViews();
        } );
    }

    clickFirst () {
        // TODO: Fix hlog usage - $log.info( 'clickFirst' );
        if ( this.currentLetterScope().currentNumber <= 0 ) {
            return;
        }
        this.saveData().then( () => {
            this.currentLetterScope.update(scope => ({ ...scope, currentNumber: 0 }));
            //self.caLineItem = self.getCALine( self.caData.caClosure, self.getLetterFromNumber( self.scope.currentNumber ) );
            this.caLineItem.set(this.getLowestCALine( this.caData().caClosure ));
            this.updateViews();
        } );
    }

    clickLast () {
        // TODO: Fix hlog usage - $log.info( 'clickLast' );
        if ( this.currentLetterScope().currentNumber < 0 || this.currentLetterScope().currentNumber == 701 || this.currentLetterScope().currentNumber == this.getNumberFromLetter( this.currentLetterScope().letterHighest ) ) {
            return;
        }
        this.saveData().then( () => {
            this.currentLetterScope.update(scope => ({ ...scope, currentNumber: this.getNumberFromLetter( scope.letterHighest ) }));
            //self.caLineItem = self.getCALine( self.caData.caClosure, self.scope.letterHighest );
            this.caLineItem.set(this.getHighestCALine( this.caData().caClosure ));
            this.updateViews();
        } );
    }

    clickCancel () {
        // TODO: Fix hlog usage - $log.info( 'clickCancel' );
        const restoredItem = jQuery.extend( true, {}, this.caLineItemOrig() );
        this.caLineItem.set(restoredItem);
        // Update the array immutably
        this.caData.update(data => ({
            ...data,
            caClosure: data.caClosure.map((item, i) =>
                i === this.currentLetterScope().currentNumber ? restoredItem : item
            )
        }));
        this.domain.clearMemoText();
        this.updateViews();
    }

	getCALineItem ( currentLetter ) {
        if ( currentLetter != '' ) {
            if ( this.caData().caClosure && this.caData().caClosure.length > 0 ) {
                for ( let i = 0; i < this.caData().caClosure.length; i++ ) {
                    if ( this.caData().caClosure[i].caLetter === currentLetter ) {
                        return this.caData().caClosure[i];
                    }
                }
            }
        }
        return {};
    }

    getLetterFromNumber ( currentNumber ) {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

	updateMemosTextForLetter () {
        if ( this.caLineItem().isTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem().closureMtsn, this.caLineItem().closureComment );
        }

        if ( this.caLineItem().isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.caRecord().effectMtsn, this.caRecord().effectivenessText );
        }
    }

	populateDateEffectivenessDueVaule(): void {
		if (this.caType && this.caRecord() && this.caType.effectiveness == 'T'
			&& this.caRecord().caStatus == "WCL" && !this.caRecord().dateEffectivenessDue) {
			let targetDate = new Date();
			targetDate.setDate(targetDate.getDate() + (this.caType.caTypeExt?.dfltEffectivenessDays ? this.caType.caTypeExt.dfltEffectivenessDays : 0));
			this.caRecord.set({ ...this.caRecord(), dateEffectivenessDue: targetDate });
			this.populateEscalationDate();
		}
	}

	populateEscalationDate(): void {
		if (this.caType && this.caRecord() && this.caType.caTypeExt && this.caType.effectiveness == 'T'
			&& this.caRecord().caStatus == "WCL" && this.caType.caTypeExt.useDateEffectivenessDue && this.caType.caTypeExt.useDateEffectivenessDue == 'T') {
			this.caRecord.set({ ...this.caRecord(), nextEscDate: this.caRecord().dateEffectivenessDue, lastEscLoginid: null });
		}
	}

	dataModified () {
        this.userAcceptedClientWarnings.set(false);
        this.domain.setIsCaUpdating( true );
        this.lockCaRecord(this.caRecord().casn);
    }

	setLanguageFromUiConfiguration() {
		const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
		if (lang) {
			this.lang.set(lang);
		}
	}

	drilldownRevisedBy (): void {
        if (this.caRecord() && this.caLineItem()) {
			this.showInfoDrillDown(this.lang().REVISED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().revisedBy,
				businessUnit: this.caRecord().businessUnit
			});
        }
    }

    drilldownTeamRecognizedBy (): void {
        if (this.caRecord() && this.caLineItem()) {
			this.showInfoDrillDown(this.lang().RECOGNITION_PERFORMED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().teamRecognizedBy,
				businessUnit: this.caRecord().businessUnit
			});
        }
    }

    drilldownEffectVerifiedBy (): void {
        if (this.caRecord()) {
			this.showInfoDrillDown(this.lang().EFFECTIVENESS_VERIFIED_BY, {
				drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
				drilldownValue: this.caLineItem().effectVerifiedBy,
				businessUnit: this.caRecord().businessUnit
			});
        }
    }

	setResetEffectiveness (): void {
        let today = new Date();
		const effectVerified = this.caRecord().effectVerified;
        this.caRecord.set({
			...this.caRecord(),
			dateEffectVerified: effectVerified === 'T' ? today : null,
			effectVerifiedBy: effectVerified === 'T' ? this.userData.loginId : null
		});
        this.dataModified();
    }

	dateEffectivenessDueModified(): void {
        this.populateEscalationDate();
        this.dataModified();
    }

	updateEffectivenessText (): void {
        this.caRecord.set({ ...this.caRecord(), isEffectTextRevised: 'T' });
        this.dataModified();
    }

	saveEffectivenessAttachments ( attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent ): void {
        this.caRecord.set({ ...this.caRecord(), effectAttachmentGrp: attachmentGrp, isEffectAttachmentRevised: 'T' });
        this.dataModified();
    }

    openZoomMemoFormCaClosure: TipQaUiEvent = (e, element) => {
        if (this.caRecord()) {
            this.zoomElement = element;
			this.zoomMemoForm()?.openZoomMemoForm(element)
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
        let selectedRows = dataGrid.getSelectedRowsData();
        this.assignToTemp = selectedRows[0].loginid;
        hideModal('#forceLoginIdModal');
        console.log("parent", this.assignToTemp);
        this.domain.dispatchEvent( 'CA_RECORD_PROCESS', { "assignTo": this.assignToTemp } );
    }

	getDefaultContacts(): void {
		if (this.caRecord() && this.caRecord().caSupplier) {
			let params = {
				"supplier": this.caRecord().caSupplier,
				"siteCode": isNullOrEmpty(this.caRecord().siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord().siteCode,
				"businessUnit": this.caRecord().businessUnit
			};

			this.caClosureService.getSupplierDefaultContacts(params).subscribe(data => {
				if (data?.message) {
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

	contWithoutSave() {
        this.continueWithoutSaving.set(true);
        if (this.goingToStateWithoutSaving) {
			TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.navigate([this.goingToStateWithoutSaving], {});
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord()) {
                    const restoredItem = jQuery.extend( true, {}, this.caLineItemOrig() );
                    this.caLineItem.set(restoredItem);
                    // Update the array immutably
                    this.caData.update(data => ({
                        ...data,
                        caClosure: data.caClosure.map((item, i) =>
                            i === this.currentLetterScope().currentNumber ? restoredItem : item
                        )
                    }));
                }
            });
        }
    }

    updateDmWhereUsedList(): void {
		let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
		let clsAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "closureComment");
		if (clsAttachment) {
			const clsSettings = clsAttachment.settings();
			this.closureAttachSettings = {
				...clsSettings,
				prevAttachGrp: clsSettings.attachmentGrp,
				dmWhereUsedDTOList: []
			};
			for (let savedLine of this.caData().caClosure) {
				let prevLine = this.caDataCopy().caClosure?.find(row => row.calineClsPk == savedLine.calineClsPk);
				if (!prevLine || savedLine.attachmentGrp != prevLine.attachmentGrp) {
					let tempObjForDmWhereDTO = {
						moduleType:     this.closureAttachSettings.moduleType,
						businessUnit:   this.closureAttachSettings.businessUnit,
						partAssetNum:   this.domain.getCaRecord().caPn,
						critTaskSerial: null,
						seqSuppNum:     this.domain.getCaRecord().casn.toString(),
						attachBarName:  "Closure Comments"};
					this.closureAttachSettings.dmWhereUsedDTOList.push({
						prevAttachGrp: prevLine ? prevLine.attachmentGrp : 0,
						attachmentGrp: savedLine.attachmentGrp ?? 0,
						...tempObjForDmWhereDTO});
					dmAttachmentBarComponents.push(clsAttachment);
				}
			}

		}
        let effectivenessAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "effectivenessText");
		if (effectivenessAttachment) {
			const effectSettings = effectivenessAttachment.settings();
			let prevAttachGrp = effectSettings.attachmentGrp;
			if(prevAttachGrp !=  this.domain.getCaRecord().effectAttachmentGrp) {
				this.effectivenessAttachSettings = {
					...effectSettings,
					prevAttachGrp: prevAttachGrp,
					attachmentGrp: this.domain.getCaRecord().effectAttachmentGrp,
					dmWhereUsedDTOList: [],
					additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null,
						this.domain.getCaRecord().caPn, null, "Effectiveness Comments", this.domain.getCaRecord().casn)
				};
				dmAttachmentBarComponents.push(effectivenessAttachment);
			}
		}

		// Update element references AFTER settings are updated
		// This ensures tip-qa-ui receives complete data when input signal triggers
		if (clsAttachment) {
			this.updateElementAttachmentSettings("closureComment", this.closureAttachSettings);
		}
		if (effectivenessAttachment) {
			this.updateElementAttachmentSettings("effectivenessText", this.effectivenessAttachSettings);
		}

		// Use new method with settings directly (avoids timing issues)
		if (dmAttachmentBarComponents.length > 0) {
			let dmAttachmentSettings: TipAttachmentSettings[] = [];
			if (clsAttachment && this.closureAttachSettings.dmWhereUsedDTOList.length > 0) {
				dmAttachmentSettings.push(this.closureAttachSettings);
			}
			if (effectivenessAttachment) {
				dmAttachmentSettings.push(this.effectivenessAttachSettings);
			}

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
			this.d7EffectivenessView(),
			this.teamRecognitionView()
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

	cleanup(eventType?: CleanUpEvents, event?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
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
                // TODO: Fix hlog usage - $log.info( "goingtostate=", event.goingToState );
                // this.saveData();
                if ( ( !event?.goingToState.includes( "/app/correctiveaction" ) || event.goingToState.includes( "/app/correctiveaction/calist" ) ) && this.caRecord() && this.caRecord().casn > 0 ) {
                    super.unlockCa( this.caRecord().casn );
                } else {
                    this.updateMemosTextForLetter();
                }
                if ( !event?.goingToState.includes( "/app/correctiveaction" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }
                //this.domain.lockedByOther = false;
                if (this.caRecord()) {
                    this.notificationService.unsubscribe("CA" + this.caRecord().casn + this.userData.businessUnit, this);
                }
                break;
            case "tip:download":
                if ( this.closureAttachSettings.viewingDoc || this.effectivenessAttachSettings.viewingDoc) {
                    this.closureAttachSettings.viewingDoc = false;
                    this.effectivenessAttachSettings.viewingDoc = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.caRecord() && this.caRecord().casn > 0 ) {
                    this.saveData( true );
                    super.unlockCa( this.caRecord().casn );
                    if (this.caRecord()) {
                        this.notificationService.unsubscribe("CA" + this.caRecord().casn + this.userData.businessUnit, this);
                    }
                }
                break;
        }
        return true;
    }

	allowPrevious() {
		if (this.currentLetterScope().currentNumber > 0) {
			return true;
		}
		return false;
	}

    allowNext() {
		if (this.currentLetterScope().currentNumber < this.getNumberFromLetter(this.currentLetterScope().letterHighest)) {
			return true;
		}
		return false;
	}

    allowFirst() {
		if (this.currentLetterScope().currentNumber > 0) {
			return true;
		}
		return false;
	}

    allowLast() {
		if (this.currentLetterScope().currentNumber < this.getNumberFromLetter(this.currentLetterScope().letterHighest)) {
			return true;
		}
		return false;
	}

}// Missing CommonModule export
