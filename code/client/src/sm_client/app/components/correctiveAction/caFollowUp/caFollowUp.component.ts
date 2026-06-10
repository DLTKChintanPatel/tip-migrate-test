import $log from 'hlog';
import lodash from "lodash";
import { Ca6mPopUpComponent } from './../ca6mPopUp/ca6mPopUp.component';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, effect, signal, viewChild, viewChildren} from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaFollowUpService } from "./caFollowUp.service";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { GStandardText } from "src/sm_client/app/common/dataservice/domain/gStandardText.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty, isNullOrUndefined, isNullOrUndefinedOrOnlySpaces, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { StandardTextListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model";
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TIP_POPUP_IDS } from 'src/sm_client/app/components/common/enums-angular';
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { TipQaUiSignalComponent } from '../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';

@Component({
	changeDetection: ChangeDetectionStrategy.OnPush,
	selector: 'ca-follow-up',
	templateUrl: './caFollowUp.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent,
        DxHtmlEditorModule,
        GridComponent,
        DataSegmentFindFormComponent,
        Ca6mPopUpComponent,
        TipValidationTypeInfoComponent,
        TipUiSortableComponent
    ]})
export class CaFollowUpComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	stateParams: any;
	//caRecord: ExtendedCaRecord;
	currentLetterScope = signal<{ currentNumber?: number; letterHighest?: string; }>({ "currentNumber": 0, "letterHighest": "A" });
	canEditWithoutReverse = signal<boolean>(false);
	canEditThisStatus = signal<boolean>(false);
	defaultContacts: SupplierContactDTO[] = [];
	userAcceptedAllWarnings = signal<boolean>(false);
	deleteTaskplanData = signal<boolean>(false);
	isCreateApprovalGroup = signal<boolean>(false);
	userAcceptedClientWarnings = signal<boolean>(false);
	disStdTextElement: any;
	sortableOptionsFollowUpView: TipUiSortableOptions;
	sortableOptionsReinspectionResultView: TipUiSortableOptions;
	sortableOptionsEffectivityView: TipUiSortableOptions;
	sortableOptionsD6PermanentCorrectiveView: TipUiSortableOptions;
	sortableOptionsPopupView: TipUiSortableOptions;
	standardTextGridContainer: string = 'standardTextGridContainer';
	standardTextGridConfig: TipGridConfig<GStandardText>;
	standardTextGridData = signal<GStandardText[]>([]);
	savedDataWarningMsgs = signal<any[]>([]);
	followupAttachSettings: TipAttachmentSettings;
	standardTextAttachSettings: TipAttachmentSettings;
	followUpView = signal<TipQaUiElement[]>([]);
	reinspectionResultView = signal<TipQaUiElement[]>([]);
	effectivityView = signal<TipQaUiElement[]>([]);
	d6PermanentCorrectiveView = signal<TipQaUiElement[]>([]);
	popupView = signal<TipQaUiElement[]>([]);
	thisContext: any;
	lookUp: {};
	folStdTextElement: any;
	caFlwUpPrevStatus: any;
	hasTaskPlans = signal<boolean>(false);
	caRecordOrig: ExtendedCaRecord;
	standardTextModalValue: string;
    standardTextAttachTemplate: number;
	continueWithoutSaving = signal<boolean>(false);
	prevFollowUpAttachGrp: number;
    comingfromProcess = signal<boolean>(false);

	elementComponentList = viewChildren<TipQaUiComponent>(TipQaUiComponent);
	adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
	private zoomMemoFormSignal = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);

	dataSegmentFindFormSignal = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
	reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
	reassignFindFormSignal = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);
    ca6mPopUpFindForm = new LazyLoadedChildHelper<Ca6mPopUpComponent>();
    ca6mPopUpFindFormSignal = viewChild<Ca6mPopUpComponent>(Ca6mPopUpComponent);
	standardTextAttachment = viewChild<TipAttachmentBarComponent>("standardTextAttachment");
	standardTextComments = viewChild<DxHtmlEditorComponent>("standardTextComments");
	forceLoginIdListGrid = viewChild<GridComponent>('forceLoginIdListGrid');

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public caTypeDomain: CaTypeDomain, public correctiveActionService: CorrectiveActionService, private caFollowUpService: CaFollowUpService, private changeDetectorRef: ChangeDetectorRef, router: Router) {
        super('caFollowUp', domain, tipSharedService, notificationService, correctiveActionService, router);

		this.caData.set(this.domain.getCaData());
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecord.set(this.caData().caResults);
        this.prevFollowUpAttachGrp = this.caRecord()?.attachGrpFlw;
		this.caTypeDomain = caTypeDomain;
		this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.internalUser = (this.userData.restrictSupplier == null ? true : false);
		this.caLineItem.set({});
		this.currentLetterScope.set({ currentNumber: 0, letterHighest: 'A' });
		this.thisContext = this;
		this.caFlwUpPrevStatus = [ "NEW", "WCA", "WA" ];
		this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
        this.domain.updateCaType = this.updateCaType.bind(this);

         // ✨ Effect: Update dataSource for non-custom elements when caRecord changes - SIGNAL FRIENDLY
        effect(() => {
            const record = this.caRecord();

            // Update dataSource with reference equality check to prevent unnecessary object recreation
            this.followUpView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.reinspectionResultView.update(elements =>
                elements.map(el => {
                    if (el.isCustomElement) return el;
                    // Only create new object if dataSource actually changed
                    if (el.dataSource === record) return el;
                    return {...el, dataSource: record};
                })
            );

            this.effectivityView.update(elements =>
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

            this.d6PermanentCorrectiveView.update(elements =>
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
        });

        // Effects for setter-based ViewChild migrations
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
		this.setIsStatusViewOnly(false);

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

			this.setLanguageFromUiConfiguration();
		}

		this.subscribeToEventQueueService(this.caTypeDomain, "SAVE_CONFIGURATION", () => {
			this.saveConfiguration();
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
			this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
			this.activate();
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_SAVE", () => {
			this.saveData();
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_PROCESS", (req) => {
			if (req && req.payload && req.payload.assignTo && typeof req.payload.assignTo === 'string') {
				console.log("child", req.payload.assignTo);
				this.process(req.payload.assignTo);
			} else {
				this.process();
			}
		});

		this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
			this.setLanguageFromUiConfiguration();
		});

        this.subscribeToEventQueueService(this.domain, "TIP_POPUP_OK_CLICKED", () => {
            this.tipPopupOkClicked();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
			this.activate();
        });
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.activate();
		this.initUISortingOptions();
        this.bindDataToScreen();
        if ( this.caRecord() && this.caRecord().casn > 0 ) {
            // super.lockCa( this.caRecord().casn );
            this.domain.setHeaderInfo(this.caRecord());
        }

        this.folStdTextElement = {
            "id":         "tafolstdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };
		if (this.isFromCaUIConfig() && this.userData.isWebAdmin) {
			this.adminUiDrawer()?.handleAdminUIPaneOpenClose("CAFollowUpParentId", false);
		}

		this.setEditorConfigStandardText();
	}

	activate () {
        super.activate();
        this.initAttachmentBars();
        this.lookUp = {};
        this.caRecord.set({});
        this.prevFollowUpAttachGrp = 0;
        this.caData.set(this.domain.getCaData());
        this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
        this.caPwadmin = this.domain.getCaPwadmin();
    }

	/** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
	bindDataToScreen(): void {
		this.caRecord.set(this.caData().caResults ? this.caData().caResults : this.caRecord());
        this.prevFollowUpAttachGrp = this.caRecord()?.attachGrpFlw;
		this.caLineItem.set(this.getCALine(this.caData().calineCaCo, 'A'));
        this.loadUILayoutCaFollowUp();
		if (this.userData.restrictSupplier) {
			this.getDefaultContacts();
		}

		if (this.shouldLoadDefaultFollowUpCommentData()) {
			this.handleDefaultFollowUpCommentData(this.caType.caTypeExt.followUpDesc).then(() => {
				this.saveData();
				this.domain.canLoadFollowUpCommentData = false;
			});
		}
	}

	shouldLoadDefaultFollowUpCommentData(): boolean {
        return this.caType?.caTypeExt?.followUpDesc && !(this.caRecord().attachGrpFlw || this.caRecord().followupText)
            && (this.domain.canLoadFollowUpCommentData || this.caRecord().caStatus == 'NEW' || this.caRecord().caStatus == 'WCA' || this.caRecord().caStatus == 'WA');
    }

    handleDefaultFollowUpCommentData(followUpDesc :string): Promise<void> {
        return this.getDefaultDiscrepanyDescData(followUpDesc).then((followUpDescData)=>{
            return this.getStandardTextMemo(followUpDescData).then(() => {
                return this.actuallyAppendStandardText('R');
            });
        });
    }

    getDefaultDiscrepanyDescData(followUpDesc :string): Promise<GStandardText>  {
        let params: StandardTextListRequestDTO = {
            "standardText": {
                "appliesToCaFollowup": 'T',
                "businessUnit":        this.userData.businessUnit,
                "RStatus":             'A',
                "shortDesc":           followUpDesc
            },
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };

        return firstValueFrom(this.caFollowUpService.getStandardTextList(params)).then( data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return {};
            } else {
                return data.standardTextList[0];
            }
        } );
    }

	initAttachmentBars () {
        let isViewOnly = this.isFromCaUIConfig() || this.isViewOnlyUIConfig();
        this.followupAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "CA",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.standardTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.followupAttachSettings );
        this.setupAttachBars( this.standardTextAttachSettings );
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
		this.sortableOptionsFollowUpView = this.getSortableOptionsProperties(this.followUpView(), this.updateCaType.bind(this));
		this.sortableOptionsReinspectionResultView = this.getSortableOptionsProperties(this.reinspectionResultView(), this.updateCaType.bind(this));
		this.sortableOptionsEffectivityView = this.getSortableOptionsProperties(this.effectivityView(), this.updateCaType.bind(this));
		this.sortableOptionsD6PermanentCorrectiveView = this.getSortableOptionsProperties(this.d6PermanentCorrectiveView(), this.updateCaType.bind(this));
		this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView(), this.updateCaType.bind(this));

		this.sortableOptionsD6PermanentCorrectiveView = {
			"disabled": true
		};

		//Disable drag and drop when accessType is 'N' or 'V'
		if (!this.userData.isWebAdmin || !this.isFromCaUIConfig() ||
			(this.isFromCaUIConfig() && this.caTypeDomain && this.caTypeDomain.isScreenReadOnly)) {
			this.sortableOptionsAdminDrawer = {
				"disabled": true
			};
			this.sortableOptionsFollowUpView = {
				"disabled": true
			};
			this.sortableOptionsReinspectionResultView = {
				"disabled": true
			};
			this.sortableOptionsEffectivityView = {
				"disabled": true
			};
			this.sortableOptionsPopupView = {
				"disabled": true
			};
		}
	}

	loadUILayoutCaFollowUp (): void {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let caType = this.caType ? this.caType.type : null;
            let caTypeRev = this.caType ? this.caType.typeRev : null;
            let caTypeBusinessUnit = this.caType ? this.caType.businessUnit : null;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     caType,
                "typeRev":      caTypeRev,
                "businessUnit": caTypeBusinessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.followUpView, uiLayoutObj.reinspectionResultView, uiLayoutObj.effectivityView, uiLayoutObj.d6PermanentCorrectiveView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(),  this.adminDrawerView() ]);
                        if (uiLayoutObj.followUpView) {
                            this.followUpView.update(view => uiLayoutUtils.mergeUiLayout(uiLayoutObj.followUpView, view, allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.reinspectionResultView) {
                            this.reinspectionResultView.update(view => uiLayoutUtils.mergeUiLayout(uiLayoutObj.reinspectionResultView, view, allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.effectivityView) {
                            this.effectivityView.update(view => uiLayoutUtils.mergeUiLayout(uiLayoutObj.effectivityView, view, allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.d6PermanentCorrectiveView) {
                            this.d6PermanentCorrectiveView.update(view => uiLayoutUtils.mergeUiLayout(uiLayoutObj.d6PermanentCorrectiveView, view, allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView.update(view => uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, view, allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView.update(view => uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, view, allSavedElements, allDefaultElements));
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }

                this.applyMenuItemAccess();
                this.assingViewDataSources(this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(),  this.adminDrawerView(), this.popupView());
                // this.setEmptyDataSourceIfNullAndDefaultValues(this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(),  this.adminDrawerView(), this.popupView());
                let combinedArrayOfAllSection = [ this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(), this.adminDrawerView(), this.popupView() ];
				this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
				this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection));
                if (this.isFromCaUIConfig()) {
                    // this.setScreenViewOnly();
                    this.setIsStatusViewOnly(true);
                    this.uiConfigSetup(); //Only for CaType maintenance
                    this.refreshDataSource.update(v => v + 1);
                } else if (this.caRecord()) {
                    if (this.caRecord().caStatus && !this.caRecord().caStatus.match(/^(WFL)$/)) {
                        this.setScreenViewOnly();
                    }
                    // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                    let userCanEdit = (this.domain.userHasEditAccess && this.caRecord() && this.caRecord().caStatus && !this.caData().recordAlreadyLocked && this.domain.relatedCaTypeAllowsEdit);
                    let canEditWithoutReverse = this.caRecord().caStatus != 'VD' && ((this.caRecord().caStatus != 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRev == 'T') ||
                    (this.caRecord().caStatus == 'CLS' && this.domain.getCaPwadmin()?.alwEditWoRevCls == 'T'));
                    this.canEditThisStatus.set(userCanEdit && (this.caRecord().caStatus == "WFL" || canEditWithoutReverse));
                    this.setIsStatusViewOnly(!this.canEditThisStatus());
                    this.canEditWithoutReverse.set(canEditWithoutReverse);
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
                // this.showHideFieldsBasedOnCaType();
                // this.drawAsterisks();
                this.enableDisableFields();
                this.applyDataSegmentEditLogic();
                if (this.isViewOnlyUIConfig()) {
                    uiLayoutUtils.disableValidationIcons((this.adminDrawerView()));
                    uiLayoutUtils.disableValidationIcons(this.followUpView());
                    uiLayoutUtils.disableValidationIcons(this.reinspectionResultView());
                    uiLayoutUtils.disableValidationIcons(this.effectivityView());
                    uiLayoutUtils.disableValidationIcons(this.d6PermanentCorrectiveView());
                    uiLayoutUtils.disableValidationIcons(this.popupView());
                }
                if (this.caRecord() && this.caRecord().casn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.caRecord().casn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther) {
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
                this.showHideTaskPlanningButton();
                this.updateViews();
            });
        });
	}

	defaultUiFields (): void {
        this.adminDrawerView.set( [

        ]);
        this.popupView.set([]);
        this.followUpView.set([
            {
                "id":                      "caFlwOk",
                "elementType":             "checkbox",
                "displayLabelID":          "VERIFIED",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "caFlwOk",
                "isRequired":              true,
                "drawRedBorder":           false,
                "embeddedHtml":            false,
                "ngChangeEvent":           this.setResetVerified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "VERIFIED"
            },
            {
                "id":                      "caFlwDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "caFlwDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_VERIFIED"
            },
            {
                "id":                      "caFlwWho",
                "elementType":             "input",
                "displayLabelID":          "VERIFIED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "caFlwWho",
                "isDrilldown":             true,
                "drilldownClickEvent":	   this.drilldownCaFlwWho.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "VERIFIED_BY"
            },
            {
                "id":                      "caFlwActionDue",
                "elementType":             "date",
                "displayLabelID":          "DATE_ACTION_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "caFlwActionDue",
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_ACTION_DUE"
            },
            {
                "id":                      "flwWhoModified",
                "elementType":             "input",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "flwWhoModified",
                "isDrilldown":             true,
                "drilldownClickEvent": 	   this.drilldownWhoModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "flwDateModified",
                "elementType":             "date",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "flwDateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "followupText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "FOLLOW_UP_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-8',
                "attachmentSettings":  	   this.followupAttachSettings,
                "attachmentSaveEvent":     this.saveFollowupAttachments.bind(this),
                "ngChangeEvent":       	   this.updateFollowupText.bind(this),
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "followupText",
                "zoomMemoEvent":       		this.openZoomMemoFormCaFollowUp.bind(this),
                "disableResize":           this.isFromCaUIConfig() || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "FOLLOW_UP_COMMENTS"
            }
    ]);
        this.reinspectionResultView.set([
            {
                "id":                      "caReinOh",
                "elementType":             "number",
                "displayLabelID":          "ON_HAND",
                "isVisible":               true,
                "isReadOnly":              this.isFromCaUIConfig() && this.caTypeDomain && this.caTypeDomain.isScreenReadOnly ? true : false,
                "dataSource": 	  		   this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caReinOh",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REINSPECTION_RESULTS_GB"
            },
            {
                "id":                      "caReinAcc",
                "elementType":             "number",
                "displayLabelID":          "ACCEPTED",
                "isVisible":               true,
                "isReadOnly":              this.isFromCaUIConfig() && this.caTypeDomain && this.caTypeDomain.isScreenReadOnly ? true : false,
                "dataSource": 	  		   this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caReinAcc",
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REINSPECTION_RESULTS_GB"
            },
            {
                "id":                      "caReinDiscr",
                "elementType":             "number",
                "displayLabelID":          "DISCREPANT",
                "isVisible":               true,
                "isReadOnly":              this.isFromCaUIConfig() && this.caTypeDomain && this.caTypeDomain.isScreenReadOnly ? true : false,
                "dataSource": 	  		   this.caRecord(),
				"dataSourceName":          "caRecord",
                "bindValue":               "caReinDiscr",
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REINSPECTION_RESULTS_GB"
            }
    ]);
        this.effectivityView.set([
            {
                "id":                      "caDateEff",
                "elementType":             "date",
                "displayLabelID":          "DATE_EFFECTIVE",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "caDateEff",
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EFFECTIVE_LOCAL"
            },
            {
                "id":                      "caEffectQty",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_EFFECTIVE",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "caEffectQty",
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_EFFECTIVE_LOCAL"
            },
            {
                "id":                      "caEffectUnit",
                "elementType":             "input",
                "displayLabelID":          "UNIT_EFFECTIVE",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "caEffectUnit",
                "ngChangeEvent":       	   this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "UNIT_EFFECTIVE_LOCAL"
            }
    ]);

        this.d6PermanentCorrectiveView.set([
            {
                "id":                      "pcaEffectivityVerified",
                "elementType":             "checkbox",
                "displayLabelID":          "PCA_EFFECTIVITY_VERI",
                "isVisible":               true,
                "isReadOnly":              false,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "pcaEffectivityVerified",
                "isRequired":              this.caType && this.caType.effectiveness === 'T' && this.caType.typeStyle === 'T',
                "drawRedBorder":           false,
                "ngChangeEvent":       	   this.setResetPca.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "pcaVerifiedBy",
                "elementType":             "input",
                "displayLabelID":          "PCA_VERIFIED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "pcaVerifiedBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownPCAVerifiedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "datePcaVerified",
                "elementType":             "date",
                "displayLabelID":          "DATE_PCA_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              true,
				"dataSource": 	  		   this.caRecord(),
                "dataSourceName":          "caRecord",
                "bindValue":               "datePcaVerified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
    ]);

        if (this.isFromCaUIConfig() && this.caTypeDomain) {
            [ ...this.followUpView(),
                ...this.reinspectionResultView(),
                ...this.effectivityView(),
                ...this.d6PermanentCorrectiveView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.caTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.caTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

	getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.followUpView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.reinspectionResultView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.effectivityView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.d6PermanentCorrectiveView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

	enableDisableFields () {
        if (this.caType) {
            this.setElementState( "caDateEff", "F", "O", "F", this.caType.editDateEffOnFlwTab );
            this.setElementState( "caEffectQty", "F", "O", "F", this.caType.editQtyEffOnFlwTab );
            this.setElementState( "caEffectUnit", "F", "O", "F", this.caType.editUnitEffOnFlwTab );
            this.setElementState( "caFlwActionDue", this.domain.getCaPwadmin()?.allowDateActionEdit == 'T' ? 'F' : 'T', "O", this.caType.forceDateActionDue, this.caType.editDateActDueOnFlwTab );
            this.setElementState( "followupText", this.shouldDisableStandardTextButton() ? "T" : "F", "O", this.caType.reqFollowupComment == "P" ? "T" : "F", this.caType.editFlwCommOnFlwTab );
            // setTimeout(() =>{
            //     $('#followupText').attr('contenteditable', !this.lookUpUIElementById.get("followupText").isReadOnly);
            // });
        }
        if (this.isFromCaUIConfig()) {
            this.lookUpUIElementById().get("caFlwOk").isReadOnly = true;
            this.lookUpUIElementById().get("pcaEffectivityVerified").isReadOnly = true;
            this.lookUpUIElementById().get("caReinOh").isReadOnly = true;
            this.lookUpUIElementById().get("caReinAcc").isReadOnly = true;
            this.lookUpUIElementById().get("caReinDiscr").isReadOnly = true;
        }
    }

	/**
	 * Applies the "Edit without Reversing" logic to data segments based on:
	 * - CA status
	 * - Element's canEditWithoutReversing toggle
	 * - Module-level permissions
	 *
	 * Note: Follow-up tab logic applies per CA Letter (Line)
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
		const allowedStatuses = ['WFL'];
		const allViews = [
			this.followUpView(),
			this.reinspectionResultView(),
			this.effectivityView(),
			this.d6PermanentCorrectiveView(),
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

	/**This function will update the properties in UI layout based on setup*/
	setElementState(element: TipQaUiElementId, readOnlyValue?: string, validateValue?: string, forceRequired?: string, editWoRevValue?: string) {
		if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
			this.lookUpUIElementById().get(element).isReadOnly = true;
		} else {
			this.lookUpUIElementById().get(element).isReadOnly = !((this.canEditThisStatus() && this.caRecord().caStatus.match(/^(WFL)$/)) || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()));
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
			for (let i = 0; i < this.adminDrawerView.length; i++) {
				let hiddenElement = this.adminDrawerView[i];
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
				this.followUpView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.reinspectionResultView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.effectivityView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.d6PermanentCorrectiveView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.popupView.update(view => view.filter((el) => {
					return el.id != element;
				}));
				this.adminDrawerView.set([...this.adminDrawerView(), elmentToMove]);
				this.lookUpUIElementById().set(elmentToMove.id, elmentToMove);
			}
		}
	}

	updateViews (): void {
        $log.info( 'updateViews' );
        this.caRecordOrig = jQuery.extend( true, {}, this.caRecord() );
        this.loadCustomElementsData();
        this.followupAttachSettings = { ...this.followupAttachSettings, attachmentGrp: this.caRecord().attachGrpFlw };
        const followupEl = this.lookUpUIElementById().get("followupText");
        if (followupEl) followupEl.attachmentSettings = this.followupAttachSettings;
        this.formatDatesUX( this.caRecord() );
        this.loadMemoText();
        this.resetMemoTextFlags();
        this.assingViewDataSources(this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(),  this.adminDrawerView(), this.popupView());
        // this.setEmptyDataSourceIfNullAndDefaultValues( this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(), this.adminDrawerView(), this.popupView() );
		// this.updateUiElementDataSource();
		this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
    }

    assingViewDataSources(followUpView, reinspectionResultView, effectivityView, d6PermanentCorrectiveView, adminDrawerView, popupView) {
        this.assignUILayoutDataSources(followUpView);
        this.assignUILayoutDataSources(reinspectionResultView);
        this.assignUILayoutDataSources(effectivityView);
        this.assignUILayoutDataSources(d6PermanentCorrectiveView);
        this.assignUILayoutDataSources(adminDrawerView);
        this.assignUILayoutDataSources(popupView);
    }

	updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(), this.adminDrawerView(), this.popupView() ];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

	/**Show task plan button if one or more ca line item has task planning enabled*/
	showHideTaskPlanningButton(): void {
		this.hasTaskPlans.set(false);
		if (this.isFromCaUIConfig() == false && this.caData().calineCaCo) {
			for (let i = 0; i < this.caData().calineCaCo.length && !this.hasTaskPlans(); i++) {
				this.hasTaskPlans.set(this.caData().calineCaCo[i].detailTaskPlanReq === 'T' ? true : false);
			}
		}
	}

	setEmptyDataSourceIfNullAndDefaultValues ( followUpView: TipQaUiElement[], reinspectionResultView: TipQaUiElement[], effectivityView: TipQaUiElement[], d6PermanentCorrectiveView: TipQaUiElement[], adminDrawerView: TipQaUiElement[], popupView: TipQaUiElement[] ) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( followUpView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( reinspectionResultView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( effectivityView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( d6PermanentCorrectiveView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( adminDrawerView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( popupView );
    }

	/**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
	uiConfigSetup(): void {
		this.activateTypeCodeSetup();
		if (!this.isViewOnlyUIConfig()) {
			this.assignTypeCodeChangeEvent();
		}
	}

	/**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
	updateCaType(): void {
		this.caTypeDomain.currentSelectedRecord.forceDateActionDue = this.lookUpUIElementById().get("caFlwActionDue").forceRequired ? "T" : "F";
		this.updateCustomElementsValidations();
		this.caTypeDomain.recordEdited = true;
		this.caTypeDomain.saveDataDisable = false;
	}

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(), this.adminDrawerView(), this.popupView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(), this.adminDrawerView(), this.popupView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType.bind(this));
    }

	setIsStatusViewOnly(disabled?: boolean): void {
		if (!disabled && this.domain.lockedByOther()) { disabled = true; }
		disabled = disabled || !this.domain.relatedCaTypeAllowsEdit;
		this.isStatusViewOnly = disabled;
		if (this.caRecord() && this.caRecord().caStatus != "WFL" || this.domain.getCaPwadmin()?.allowProcWfl !== "T") {
			disabled = true;
		}
		this.domain.setProcessEnabled(!disabled);
	}

	async process (reassignTo?: string) : Promise<void> {
        if(this.validateCaFlw())
        {
            this.comingfromProcess.set(true);
            this.saveDatatoDB().then( async () => {
                await new Promise(resolve => setTimeout(resolve, 2000));
                    this.validateRequiredFields().then((result: boolean) => {
                        if(result){
                            this.processToWCL(reassignTo);
                        }
                    })
            });
        }
		return Promise.resolve();
    }

	processToWCL (reassignTo?: string): void {
        let params = {
            "nextState":    'WCL',
            "currentState": this.caRecord().caStatus,
            "casn":         this.caRecord().casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "reassignTo":   reassignTo};
		this.correctiveActionService.processCa( params ).subscribe( data => {
            let message = data.message;
			if ( message ) {
				if (message === "ASSIGN_LOGIN") {
					this.forceLoginIdOpen(data.loginIdList);
				} else if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.warningMessage = this.lang()[message];
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.caData.set({ ...this.caData(), caResults: data.caRecord });
                this.caData.set({ ...this.caData(), caClosure: data.calineCls });
                this.domain.setHeaderInfo( this.caData().caResults );
                this.setCurrentRecord( this.caData().caResults, true).then(response => {
                    if(response) {
                        if (this.getMenuAccessMatch('CAtsClosure336') == 'N') {
                            this.navigate([this.tipSharedService.stateInfoService.getCurrentState()], {});
                        } else {
                            this.navigate(['/app/correctiveaction/caclosure'], {});
                        }
                    }
                });
            }
        } );
    }

	validateCaFlw () {
        this.warningMessage = '';
        if ( this.caRecord().caFlwOk !== 'T' ) {
            this.warningMessage = this.lang().CHECK_VERIFIED_WARN;
            this.lookUpUIElementById().get("caFlwOk").drawRedBorder = true;
        }  else if ( this.caRecord().pcaEffectivityVerified === 'F' && this.caType.effectiveness === 'T' && this.caType.typeStyle === 'T' ) {
            this.warningMessage = this.lang().CHECK_PCA_VERIFIED_WARN;
        }

        this.followUpView().forEach((element) => {
            this.isElementValid(element);
        });
        this.reinspectionResultView().forEach((element) => {
            this.isElementValid(element);
        });
        this.effectivityView().forEach((element) => {
            this.isElementValid(element);
        });
        this.d6PermanentCorrectiveView().forEach((element) => {
            this.isElementValid(element);
        });
        this.popupView().forEach((element) => {
            this.isElementValid(element);
        });

        this.lookUpUIElementById().get("pcaEffectivityVerified").drawRedBorder = false;
        if ( this.lookUpUIElementById().get("pcaEffectivityVerified").isRequired && (this.isNullOrEmpty( this.caRecord().pcaEffectVerified ) || this.caRecord().pcaEffectVerified == "F")) {
            this.lookUpUIElementById().get("pcaEffectivityVerified").drawRedBorder = true;
        }

        if(isNullOrUndefinedOrOnlySpaces(this.warningMessage) && this.caData().caTypes.frcCmpltFlwPop == 'T' && this.caRecord().popupCompleteFlw != 'T') {
            this.warningMessage = this.getVariMessage("POPUP_IS_INCOMPLETE");
        }

        if ( this.warningMessage ) {
			this.displayErrorMessage( this.warningMessage);
			this.warningMessage = this.warningMessage + "";
            return false;
        }

        if (this.caData().caTypes.frcCmpltFlwPop == 'T' && !this.checkPopupDataCompletedForFollowUp()) {
            return false;
        }
        return true;
    }

    isElementValid(element) {
        $log.info("isElementValid");
        if (element.isRequired && (element.isCustomElement && ((element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F') || this.isNullOrEmpty(this.customElementData[element.bindValue])))) {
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

	setLanguageFromUiConfiguration() {
		const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
		if (lang) {
			this.lang.set(lang);
		}
	}

	getIsStatusViewOnly(): boolean {
		return this.isStatusViewOnly || objectIsEmpty(this.caRecord());
	}

	displayErrorMessage ( message: string ): void {
        this.warningMessage = message;
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

	applyMenuItemAccess(): void {
		this.domain.userHasEditAccess.set(false);
		if (this.isFromCaUIConfig() == false) {
			if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsFollowup336)) {
				if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAtsFollowup336)) {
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

	/** Save UI layout configuration into the database */
	saveConfiguration() {
		// this.saveCaType().then(success => {
		//     if (success) {
			this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
			this.caType = this.domain.getCaType();
			this.updateRecordsToElementsRelation();
			let caType = this.caType.type;
			let typeRev = this.caType.typeRev;
			let followUpView = uiLayoutUtils.getViewWithoutDataSources(this.followUpView(), true);
			let reinspectionResultView = uiLayoutUtils.getViewWithoutDataSources(this.reinspectionResultView(), true);
			let effectivityView = uiLayoutUtils.getViewWithoutDataSources(this.effectivityView(), true);
			let d6PermanentCorrectiveView = uiLayoutUtils.getViewWithoutDataSources(this.d6PermanentCorrectiveView(), true);
			let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources((this.adminDrawerView()), true);
			let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView(), true);

			let uiLayout = { "followUpView": followUpView, "reinspectionResultView": reinspectionResultView, "effectivityView": effectivityView, "d6PermanentCorrectiveView": d6PermanentCorrectiveView, "adminDrawerView": adminDrawerView, "popupView": popupView };
			let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

			let params = {
				"loginId":      this.userData.loginId,
				"screenName":   this.name,
				"typeCode":     caType,
				"typeRev":      typeRev,
				"businessUnit": this.caType.businessUnit,
				"layoutObject": uiLayoutString
			};
			$log.info("UI Layout save obj:", params);
			super.saveUILayout(params).then(result => {
				if (result.message) {
					this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				}
			});
		//     }
		// });
	}

	updateMemosTextForLetter () {
        if ( this.caLineItem() ) {
            if ( this.caLineItem().isCauseTextRevised == 'T' ) {
                this.domain.setMemoText( this.caRecord().followupMtsn, this.caRecord().followupText );
            }
        }
    }

    async saveData(cleanup: boolean = false ): Promise<void>{
        this.comingfromProcess.set(false);
        this.validateRequiredFields().then((result: boolean) => {
            if(result) {
                return this.saveDatatoDB(cleanup).then(() => {
                    this.checkAutoDisplayPopup(this, 'WFL', this.caType.frcDsplyFlwPop);
                });
            } else {
                return Promise.resolve();
            }
        })
    }
	 saveDatatoDB ( cleanup: boolean = false ): Promise<void> {
                return this.saveCustomElementsData().then(() => {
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

                        this.domain.clearMemoText();

                        if ( cleanup ) {
                            super.saveAndCleanup( coRecordParams, cleanup );
                            return Promise.resolve();
                        } else {
                            return firstValueFrom(this.caFollowUpService.saveCaRecord( coRecordParams ))
                                .then(data => {
                                    let message = data.message;
                                    if ( message ) {
                                        // Bug 2474460: Handle validation errors consistently with Identification tab
                                        this.handleValidationErrors(message);
                                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage , this.enums.MESSAGE_DIALOG_BOX.OK);

                                    } else {
                                        this.updateDmWhereUsedList();
                                        this.caRecord.set(lodash.clone( data.caRecord ));
                                        this.caData.set({ ...this.caData(), caResults: lodash.clone( data.caRecord ) });
                                        this.prevFollowUpAttachGrp = this.caRecord()?.attachGrpFlw;
                                        this.domain.setCaRecord( this.caRecord() );
                                        this.caDataWasSaved();
                                        this.domain.setHeaderInfo( this.caRecord());
                                        this.updateViews();
                                        return Promise.resolve();
                                    }
                                } );
                        }
                    });

    }

	 validateRequiredFields () {
        this.warningMessage = '';
        this.savedDataWarningMsgs.set([]);

        return new Promise<boolean>((resolve, reject) => {
        if ( this.lookUpUIElementById().get("caFlwActionDue").isRequired && isNullOrEmpty( this.caRecord().caFlwActionDue ) ) {
            this.warningMessage = this.lang().ENTER_ACTION_DUE_DATE;
        }
        if ( this.lookUpUIElementById().get("followupText").isRequired && isNullOrEmpty( this.caRecord().followupText ) ) {
            this.warningMessage = this.lang().FOLLOW_UP_COMMENTS_REQUIRED;
        }
        if ( this.warningMessage ) {
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            resolve(false);
        }

        // now create warning message list for "M" (warning message) types that can be skipped by user
        if ( !this.userAcceptedClientWarnings() ) {
            if ( this.caType.reqFollowupComment == "M" && isNullOrEmpty( this.caRecord().followupText ) ) {
                this.savedDataWarningMsgs.update(msgs => [...msgs, "followupText"]);
            }
        }

        if ( this.savedDataWarningMsgs().length > 0 ) {
             this.showNextWarningMessage();
             resolve(false);
        }
         resolve(true);
        });
    }

	 showNextWarningMessage () {
        if ( this.savedDataWarningMsgs().length ) {
            let key = this.savedDataWarningMsgs()[0];
            this.focusId.set(key);
            setTimeout(() => {
                this.warningMessage = (key == "followupText") ? this.lang().YES_NO_VARIABLE_EMPTY : this.lang().YES_NO_VARIABLE;
                this.warningMessage = this.warningMessage.replace( "%1%", this.lang()[this.lookUpUIElementById().get(key).displayLabelID] );
               this.tipSharedService.messageDialogBoxService.show( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response =>{
                if ( response == this.enums.MESSAGE_DIALOG_BOX.YES ) {
                    let index = this.savedDataWarningMsgs().indexOf( this.focusId() );
                    if ( index > -1 ) {
                        this.savedDataWarningMsgs.update(msgs => msgs.filter((_, i) => i !== index));
                    }
                    this.showNextWarningMessage();
                }
               })
            }, 0);
            return false;

        } else {
            this.userAcceptedClientWarnings.set(true);
            if(!this.comingfromProcess()){
                this.saveDatatoDB();
            }else{
                this.processToWCL();
                return true;
            }
        }
    }

	clickWarningYes () {
        let index = this.savedDataWarningMsgs().indexOf( this.focusId() );
        if ( index > -1 ) {
            this.savedDataWarningMsgs.update(msgs => msgs.filter((_, i) => i !== index));
        }

       this.closeModal().then((result: void) => {
        this.showNextWarningMessage();
       });

    }

    closeModal() : Promise<void> {
        return new Promise<void>((resolve) => {
            hideModal('#warningMessYesNoCaFlw');
            resolve();
        });
    }

    clickWarningNo () {
		hideModal('#warningMessYesNoCaFlw');
        this.doFocus();
    }

	clickCancel () {
        this.caRecord.set(lodash.clone( this.caRecordOrig ));
        this.caData.set({ ...this.caData(), caResults: lodash.clone( this.caRecordOrig ) });
        this.updateViews();
    }

	doFocus () {
        if ( this.focusId() ) { //set focus for validation.
            $( '#' + this.focusId() ).focus();
            this.focusId.set("");
        }
    }

    loadMemoText () {
        let followupMemoReqDto: any = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caRecord().followupMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( followupMemoReqDto.mtsn != null && followupMemoReqDto.mtsn != 0 ) {
            let followMemoText = this.domain.getMemoText( followupMemoReqDto.followupMtsn );

            if ( followMemoText != null ) {
                this.caRecord.update(record => ({ ...record, followupText: followMemoText }));
            } else {
                this.caFollowUpService.getMemoText( followupMemoReqDto )
                    .subscribe( data => {
                        this.caRecord.update(record => ({ ...record, followupText: data.text }));
                        this.domain.setMemoText( followupMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caRecord.update(record => ({ ...record, followupText: '' }));
        }
    }

	getStandardTextMemo(selectedRowData: GStandardText): Promise<void> {
        $log.info( 'getStandardTextMemo()', JSON.stringify( selectedRowData ) );
        let standardTextMemoReqDto = {
            "moduleType":   'G',
            "rStatus":      "A",
            "mtsn":         selectedRowData.standardTextMtsn,
            "businessUnit": selectedRowData.businessUnit
        };

        let memoTextPromise = Promise.resolve();
        if ( standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0 ) {
            memoTextPromise = firstValueFrom(this.caFollowUpService.getMemoText( standardTextMemoReqDto ))
                .then( data => {
                    this.standardTextModalValue = data.text;
                } );
        } else {
            this.standardTextModalValue = '';
        }
        this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardTextAttachTemplate = selectedRowData.attachmentGrpTemplate;
        return memoTextPromise;
    }

    appendStandardText() {
        let currentText = lodash.cloneDeep(this.caRecord().followupText || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardTextModalValue) {
			showModal("#appendReplaceModal");
        } else if (!this.standardTextModalValue) {
            this.actuallyAppendStandardText('C');
        } else {
            this.actuallyAppendStandardText('R');
        }
    }

    actuallyAppendStandardText (appendOrReplace: string): Promise<void> {
        let responsePromise = Promise.resolve();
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

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.followupAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.followupAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.followupAttachSettings.attachmentGrp;

            responsePromise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
                .then( result => {
                    this.caRecord.update(record => ({ ...record, attachGrpFlw: result }));
                    this.followupAttachSettings.attachmentGrp = result;
                    this.caRecord.update(record => ({ ...record, isFollowupAttachmentRevised: 'T' }));
                } );
        }

        switch (appendOrReplace) {
            case "A":
                this.caRecord.update(record => ({ ...record, followupText: ( record.followupText  || '' ) + '\n' + ( this.standardTextModalValue || '' ) }));
                break;
            case "R":
                this.caRecord.update(record => ({ ...record, followupText: ( this.standardTextModalValue || '' ) }));
                break;
            default:
                break;
        }
        this.updateFollowupText();
        return responsePromise;
    }

    saveFollowupAttachments ( attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.caRecord.update(record => ({ ...record, attachGrpFlw: attachmentGrp }));
        this.followupAttachSettings.attachmentGrp = attachmentGrp;
        this.caRecord.update(record => ({ ...record, isFollowupAttachmentRevised: 'T' }));
        this.dataModified();
    }

	dataModified (): void {
        this.userAcceptedClientWarnings.set(false);
        this.domain.setIsCaUpdating( true );
        this.lockCaRecord(this.caRecord().casn);
    }


    showStandardText () {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
		this.standardTextModalValue = '';
		this.standardTextAttachSettings.attachmentGrp = 0;
		this.standardTextAttachTemplate = 0;

        this.standardTextGridData.set([]);
        let params: StandardTextListRequestDTO = {
            "standardText": {
                "appliesToCaFollowup": 'T',
                "businessUnit":        this.userData.businessUnit,
                "RStatus":             'A'
            },
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        if (this.domain.caData()?.caTypes?.useCaToStdText === 'T') {
            params.module = 'CA';
            params.type = this.domain.caData().caTypes.type;
        }
        this.caFollowUpService.getStandardTextList(params).subscribe(data => {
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
		gridConfig.columns = this.caFollowUpService.getStandardTextGridColumns( this.lang() );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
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
            $log.info( 'onSelectionChanged', e );
			if ( typeof e === 'object' && e.selectedRowsData[0] ) {
                this.getStandardTextMemo( e.selectedRowsData[0] );
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

	/**Set scrren in view only mode */
	setScreenViewOnly() {
		this.setIsStatusViewOnly(true);
		this.followupAttachSettings.isViewOnly = true;
		this.standardTextAttachSettings.isViewOnly = true;
		let combinedArrayOfAllSection = [this.followUpView(), this.reinspectionResultView(), this.effectivityView(), this.d6PermanentCorrectiveView(), this.adminDrawerView(), this.popupView()];
		uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
	}

    setResetVerified = async () => {
        // Read current record (includes UI's mutations to the dataSource object)
        const currentRecord = this.caRecord();
        if ( currentRecord.caFlwOk == 'F' || (currentRecord.caFlwOk == 'T' && await this.isTaskPlansCompleted()) ) {
            let today = new Date();
            // Update signal with new object to trigger subscribers and set derived fields
            this.caRecord.update(record => ({
                ...record,
                caFlwDate: currentRecord.caFlwOk === 'T' ? today : null,
                caFlwWho: currentRecord.caFlwOk === 'T' ? this.userData.loginId : null
            }));
            this.dataModified();
            setTimeout(() => {
                this.changeDetectorRef.detectChanges();
            });
        } else if ( currentRecord.caFlwOk == 'T' ) {
            this.caRecord.update(record => ({ ...record, caFlwOk: 'F' }));
            this.warningMessage = this.lang().CAN_NOT_VERIFY_CA;
			this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            setTimeout(() => {
                this.changeDetectorRef.detectChanges();
            });
        }
    }

	async isTaskPlansCompleted() {
        if (this.caData() && this.caData().calineCaCo && this.caData().calineCaCo.length > 0) {
            let cont = false;
            for (let caLine of this.caData().calineCaCo) {
                if (caLine.detailTaskPlanReq == 'T') {
                    cont = true;
                    break;
                }
            }
            if (cont) {
                let params = {
                    "businessUnit": this.caRecord().businessUnit,
                    "casn":         this.caRecord().casn
                };
                let data = await this.caFollowUpService.isTaskPlansCompleted( params );
                if ( data ) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

	openTaskPlanning () {
        let params = {
            "fromState":      this.tipSharedService.stateInfoService.getCurrentState(),
            "screenReadOnly": !this.domain.userHasEditAccess()  || !this.domain.relatedCaTypeAllowsEdit()
        };
        this.navigate(['/app/correctiveaction/cataskplan'], params);
    }

	setResetPca (event?: any) {
        // Use setTimeout to ensure UI has finished updating the dataSource before we read it
        setTimeout(() => {
            const currentRecord = this.caRecord();
            let today = new Date();
            // Update signal with new object including the UI's changes and derived fields
            this.caRecord.update(record => ({
                ...record,
                pcaEffectivityVerified: currentRecord.pcaEffectivityVerified, // Ensure UI change is captured
                datePcaVerified: currentRecord.pcaEffectivityVerified === 'T' ? today : null,
                pcaVerifiedBy: currentRecord.pcaEffectivityVerified === 'T' ? this.userData.loginId : null
            }));
            this.dataModified();
        }, 0);
    }

    updateFollowupText (): void  {
        this.caRecord.update(record => ({ ...record, isFollowupTextRevised: 'T' }));
        this.dataModified();
    }

    resetMemoTextFlags (): void  {
        this.caRecord.update(record => ({ ...record, isFollowupTextRevised: 'F' }));
        this.caRecord.update(record => ({ ...record, isEffectTextRevised: 'F' }));
        this.caRecord.update(record => ({ ...record, isFollowupAttachmentRevised: 'F' }));
        this.caRecord.update(record => ({ ...record, isEffectAttachmentRevised: 'F' }));
    }

    isCaStatusInWflPrevStatus(caStatus): boolean {
        let searchedStatus = this.caFlwUpPrevStatus.find(status => status == caStatus);
        return searchedStatus ? true : false;
    }

	drilldownCaFlwWho () {
        if (this.caRecord()) {
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caRecord().caFlwWho, this.lang().VERIFIED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownWhoModified () {
        if (this.caRecord()) {
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caRecord().whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownPCAVerifiedBy () {
        if (this.caRecord()) {
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caRecord().pcaVerifiedBy, this.lang().PCA_REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownEffectVerifiedBy () {
        if (this.caRecord()) {
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caRecord().effectVerifiedBy, this.lang().EFFECTIVENESS_VERIFIED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

	openZoomMemoFormCaFollowUp: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm()?.openZoomMemoForm(element)
    }

	viewInfoDrilldown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType, drilldownValue2?: string) {
        this.domain.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    drilldownValue2: drilldownValue2,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

	contWithoutSave(): void {
        this.continueWithoutSaving.set(true);
        if (this.goingToStateWithoutSaving) {
			TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.navigate([this.goingToStateWithoutSaving], {});
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord()) {
                    this.caRecord.set(lodash.clone( this.caRecordOrig ));
                    this.caData.set({ ...this.caData(), caResults: lodash.clone( this.caRecordOrig ) });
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

	forceLoginIdOpen(loginList): void {
        this.loginIdContainer = 'loginIdContainer';
        this.loginIdGridConfig = this.getLoginIdGridConfig( this.loginIdContainer, this.forceLoginIdListGrid());
        this.loginIdGridData.set(loginList);
        showModal('#forceLoginIdModal');
    }

    forceLoginIdModalClickCancel(): void {
        //do nothing else for now this might be disabled in the future - rjs
        hideModal('#forceLoginIdModal');
    }

    forceLoginIdModalClickOk(): void {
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

			this.caFollowUpService.getSupplierDefaultContacts(params).subscribe(data => {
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

	reassignInfoOkClick () {
        this.navigateWithReload('/app/correctiveaction/cafollowup', {});
    }

	showFlwPopUp() {
        if (this.caData().caTypes.typeFlwPopup != null && this.caData().caTypes.typeFlwPopup > 0) {
            if (this.caData().caTypes.typeFlwPopup == 81) {
                let params = {
                    "isStatusViewOnly": this.isStatusViewOnly || !this.caRecord() || this.caRecord().caStatus !== "WFL",
                    "caRecord": this.caRecord()
                };

                this.ca6mPopUpFindForm.loadComponent().then((element) => {
                    element.openCa6mPopUp(params);
                 });
            } else {
                this.openCaPopup(
                    this.caData().caTypes.typeFlwPopup,
                    !this.isPopupEditable("WFL", this.caData().caTypes.editPopupWoReverseFlw),
                    this.caRecord(),
                    this.caData().caTypes.frcCmpltFlwPop == 'T',
                    this.caData().caTypes.typeFlwPopup == TIP_POPUP_IDS.CA_MARINE_LOCATION_POPUP ? " " : null
                );
            }
        }
    }

    allowEditPopup(): boolean {
        return !this.getIsStatusViewOnly()
            && (this.caRecord().caStatus == 'WFL'
                || (!['CLS', 'VD'].includes(this.caRecord().caStatus) && this.caData().caTypes.editPopupWoReverseFlw == 'T' && this.caPwadmin.alwEditWoRev == 'T')
                || (this.caRecord().caStatus == 'CLS' && this.caData().caTypes.editPopupWoReverseFlw == 'T' && this.caPwadmin.alwEditWoRevCls == 'T'));
    }

	 cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange":
                if (transitionInfo) {
                    //Warn user if leaving without saving
                    if ((!this.isFromCaUIConfig() && this.caRecord() && this.caRecord().casn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving()) ||
                        (this.isFromCaUIConfig() && this.caTypeDomain.recordEdited && !this.continueWithoutSaving())) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
						this.tipSharedService.messageDialogBoxService.show(this.lang().WARN_ON_NAVIGATION || 'WARN_ON_NAVIGATION', this.enums.MESSAGE_DIALOG_BOX.YESNO)
						.then(response => {
							if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
								this.contWithoutSave();
							}
						});
                        break;
                    } else if (this.isFromCaUIConfig() && this.caTypeDomain.recordEdited && this.continueWithoutSaving()) {
                        this.caTypeDomain.currentSelectedRecord = lodash.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeDomain.currentSelectedRecordOriginalData);
                        this.caTypeDomain.clearFlags();
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                // this.saveData();
                if ( ( !transitionInfo.goingToState.includes( "/app/correctiveaction" ) || transitionInfo.goingToState.includes( "/app/correctiveaction/calist" ) ) && this.caRecord() && this.caRecord().casn > 0 ) {
                    super.unlockCa( this.caRecord().casn );
                } else {
                    this.updateMemosTextForLetter();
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
                if ( this.followupAttachSettings.viewingDoc ) {
                    this.followupAttachSettings.viewingDoc = false;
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

	shouldDisableStandardTextButton(): boolean {
        return this.isStatusViewOnly || !this.caRecord() || this.isCaStatusInWflPrevStatus(this.caRecord().caStatus)
            || !(this.caRecord().caStatus == "WFL" || (this.caType?.editFlwCommOnFlwTab == "T" && this.canEditWithoutReverse()));
    }

    shouldHideStandardTextButton() {
        return this.isStatusViewOnly;
    }

    shouldDisableTaskPlanningButton() {
        return this.getIsStatusViewOnly() || isNullOrUndefined(this.caLineItem().detailTaskPlanReq) || this.caLineItem().detailTaskPlanReq == 'F';
    }

    shouldHideTaskPlanningButton() {
        return this.caData()?.caTypes?.disableTaskPlan === 'T';
    }

    shouldDisablePopUpDetailsButton() {
        return this.getIsStatusViewOnly() || isNullOrUndefined(this.caRecord()) || !(this.caData()?.caTypes?.typeFlwPopup != null && this.caData()?.caTypes?.typeFlwPopup > 0);
    }

    shouldHidePopUpDetailsButton() {
        return this.isFromCaUIConfig();
    }

    shouldHideAddDataSegmentButton() {
        return !this.isFromCaUIConfig() || !this.userData.isWebAdmin || !this.caTypeDomain || this.caTypeDomain.isScreenReadOnly;
    }

    updateDmWhereUsedList(): void {
        let followupAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "followupText");
        if (followupAttachment) {
            const settings = followupAttachment.settings();
            this.followupAttachSettings = {
                ...settings,
                prevAttachGrp: this.prevFollowUpAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn,
                    null, "Follow Up Comments", this.domain.getCaRecord().casn)
            };

            // Update element references AFTER settings are updated
            // This ensures tip-qa-ui receives complete data when input signal triggers
            this.updateElementAttachmentSettings("followupText", this.followupAttachSettings);

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.followupAttachSettings],
                followupAttachment.attachmentService,
                followupAttachment.lang()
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
            this.followUpView(),
            this.reinspectionResultView(),
            this.effectivityView(),
            this.d6PermanentCorrectiveView()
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

    tipPopupOkClicked() {
        if(this.caData().caTypes.frcCmpltFlwPop == 'T' && this.caRecord().caStatus == 'WFL') {
            this.caRecord.update(record => ({ ...record, popupCompleteFlw: 'T' }));
            this.saveDatatoDB();
        }
    }

    checkPopupDataCompletedForFollowUp(): boolean {
        if(this.caRecord().popupCompleteFlw == 'T') {
            return true;
        }
        return false;
    }

    /**
     * Bug 2474460: Handle validation errors consistently with Identification tab
     * Parse JSON error responses and create user-friendly error messages
     */
    handleValidationErrors(message: string): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            // Handle non-JSON messages (exceptions, plain text errors)
            if (this.lang()[message]) {
                this.warningMessage = this.lang()[message];
            } else {
                this.warningMessage = message;
            }
        } else {
            try {
                // Parse JSON validation errors and create proper error messages
                let errors = JSON.parse(message);
                let errorMsg = '';
                let self = this;
                let str = '';

                Object.keys(errors).forEach(key => {
                    if (errors[key] == 'V' || errors[key] == 'N') {
                        // Get proper error message template
                        str = self.lang().ENTER_VALID_VARIABLE;
                        // Handle specific field mappings and get display label
                        let fieldLabel = '';

                        if (key === 'caPo' || key === 'CaPo') {
                            // Special handling for PO Number field
                            fieldLabel = self.lang().PO_NUMBER || 'PO Number';
                        } else {
                            // Try to get field display label from UI configuration
                            let element = self.lookUpUIElementById()?.get(key);
                            if (element && element.displayLabelID && self.lang()[element.displayLabelID]) {
                                fieldLabel = self.lang()[element.displayLabelID];
                            } else {
                                fieldLabel = key;
                            }
                        }

                        errorMsg += str.replace("%1%", fieldLabel) + '\n';
                    }
                });

                this.warningMessage = errorMsg.trim() || message;
            } catch (error) {
                console.warn('Error parsing validation JSON:', error);
                this.warningMessage = message;
            }
        }
    }

    /**
     * Bug 2474460: Helper method to check if string is valid JSON
     */
    IsJsonString(str: string): boolean {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }
}
export class Ca6mPopUpModule {}
