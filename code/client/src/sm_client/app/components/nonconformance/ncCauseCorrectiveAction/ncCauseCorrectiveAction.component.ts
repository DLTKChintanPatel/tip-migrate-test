
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, viewChildren, effect, signal, WritableSignal} from "@angular/core";
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { NcTypeSetupDomain } from "../ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import NonconformanceDomain from "../nonconformance.domain";
import NonconformanceService from "../nonconformance.service";
import { ExtendedNonconformanceDTO, ExtendedStringCodes, GCaCodeExtended, GCauseCodesExtended, NcLineItem, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import { NcCauseCorrectiveActionService } from "./ncCauseCorrectiveAction.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { NclineCListDTO } from "src/sm_client/app/common/dataservice/dto/nclineCListDTO.model";
import { NcLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncLetterRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { NcProcessToNextStatusResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusResponseDTO.model";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular";
import { PopupAdditionalParamsType } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component";

@Component({
    selector: 'nc-cause-corrective-action',
    templateUrl: './ncCauseCorrectiveAction.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        ReassigneeFindFormComponent,
        TipUiSortableComponent,
        DataSegmentFindFormComponent,
        TipZoomMemoFormComponent,
        GridComponent
    ]
})
export class NcCauseCorrectiveActionComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
	elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);
	loginIdGrid = viewChild.required<GridComponent>('loginIdGrid');
    adminUiDrawer = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    isScreenViewOnly = signal<boolean>(false);
    dataSegmentFindFormRef = viewChild(DataSegmentFindFormComponent);
    doProcessToNextStatus = signal<boolean>(false);
    assignToTemp = signal<string>(null);
    isCreateApprovalGroup = signal<boolean>(false);
    canEditWithoutReverse = signal<boolean>(false);
    canEditThisStatus = signal<boolean>(false);
    continueWithoutSaving = signal<boolean>(false);
    reassignFindFormRef = viewChild(ReassigneeFindFormComponent);
    thisContext = this;  // Required for child components that need parent scope reference
    sortableOptionsGeneralView: TipUiSortableOptions;
    sortableOptionsPopupView: TipUiSortableOptions;
	causeAttachSettings: TipAttachmentSettings;
	correctiveActionAttachSettings: TipAttachmentSettings;
    ncDescAttachmentSettings: TipAttachmentSettings;

	stateName: string;
	processClick = signal<boolean>(false);
	loginIdGridContainer: string = 'loginIdContainer';
	currentLetterScope = signal<{currentNumber?: number; letterHighest?: string;}>({"currentNumber": 0, "letterHighest": "A"});
	screenPerm: boolean;
	hasDependency = signal<boolean>(true);
	dataLoading = signal<boolean>(false);
	generalView = signal<TipQaUiElement[]>([]);
	ncDomainData = signal<ExtendedNonconformanceDTO>(null);
	// ncLineItemOrig inherited from base class
	isStatusViewOnly = signal<boolean>(false);
    origIdx = signal<number>(null);
    nextStatusAssignee = signal<string>(null);
    loginIdGridData = signal<GApprGroupsToLoginRel[]>([]);
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    // zoomElement inherited from base class
    splittedWarningMsgs = signal<string[]>([]);
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    ncLineItemCauseCodesList = signal<GCauseCodesExtended[]>([]);

	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public ncTypeSetupDomain: NcTypeSetupDomain, public nonconformanceService: NonconformanceService, private ncCaCoService: NcCauseCorrectiveActionService, router: Router) {
        super('ncCauseCorrectiveAction', domain, tipSharedService, notificationService, nonconformanceService, router);

        // Setup effects for lazy-loaded components
        effect(() => {
            const comp = this.dataSegmentFindFormRef();
            if (comp) this.dataSegmentFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.reassignFindFormRef();
            if (comp) this.reassignFindForm.componentSetter(comp);
        });

        this.siState = this.domain.getSiStateData();
        this.screenPerm =  this.userData.menuAccessMap.NCtsCauseCorrect349 && this.userData.menuAccessMap.NCtsCauseCorrect349.accessType == 'E';
        this.ncLineItem = {};
        this.isFromNcUIConfig.set(false);
        this.domain.defaultContacts.set([]);
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.domain.updateNcType = this.updateNcType.bind(this);
	}

	ngOnInit(): void {		
		super.onInit();
        this.isScreenViewOnly.set(false);
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.isFromNcUIConfig.set(true);
            this.domain.clear();
            this.domain.ncType.set(this.ncTypeSetupDomain.ncType);
            this.domain.ncTypeObject.set(this.ncTypeSetupDomain.ncType);
            this.setLanguageFromUiConfiguration();
        }
        this.isStatusViewOnly.set(false);

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.ncRecordChangedEvent();
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "RECORD_CHANGED", () => {
            //Called from UI config tab of NC Type Setup
            this.navigateWithReload(this.stateName);
        });

		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.navigateWithReload(this.stateName);
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
            this.saveData(false,true);
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
            this.process();
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

        if (this.tipSharedService.navigationService.getCurrentParams().reverse) {
            this.handleReverse();
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.navigateWithReload(this.stateName);
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly(true);
        });
	}
	
	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
        if (this.isFromNcUIConfig() && this.userData.isWebAdmin) {
            this.adminUiDrawer()?.handleAdminUIPaneOpenClose("NCCauseParentId", false);
        }
        this.isStatusViewOnly.set(false);

        this.ensureDomainNcDataLoaded().then(() => {
            this.loadData();
        });
	}

	setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "ncTypeSetupDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    loadData(): void {
        // No need to check where it came from, ncList always loads current record
        this.dataLoading.set(true);
        this.ncData = this.domain.ncData();
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.ncType();
        this.ncPwAdmin = this.domain.pwAdmin();
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }

        if ((this.ncRecord && this.ncRecord.ncsn) || this.isFromNcUIConfig()) {
            this.activate();
        } else {
            if (this.domain.isNcUpdating() || this.domain.isNcCreating()) {
				this.tipSharedService.messageDialogBoxService.show(this.lang().SAVE_IDENTIFICATION_FIRST, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        setTimeout(() => {
            this.dataLoading.set(false);
        }, 250);
    }

    activate (): void {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        // updateViews() (via getAllAttachments) resolves attachment-bar elements through
        // this.lookUpUIElementById, which loadUILayoutCaCo() builds asynchronously. Defer it until
        // that promise resolves so the per-letter attachmentGrp is bound on first render
        // (matches ncDiscrepancy/ncDisposition, which call updateViews inside the layout .then chain).
        this.loadNcDomainData().then(() => {
            this.updateViews();
        });
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
		this.sortableOptionsNCDrawer = {
            "receive":     () => {
                this.receiving.set(true);
            },
            "stop": () => {
                this.updateNcType();
            },
            "update": () => {
                uiLayoutUtils.checkValidationType(this.NCDrawerView(), this.receiving(), this.updateNcType.bind(this));
            }

        };
		this.sortableOptionsGeneralView = this.getSortableOptionsProperties(this.generalView(), this.updateNcType.bind(this));
        this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView(), this.updateNcType.bind(this));

        if (!this.userData.isWebAdmin || !this.isFromNcUIConfig() || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsNCDrawer = {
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
        this.causeAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.correctiveActionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.ncDescAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

         this.setupAttachBars(this.causeAttachSettings);
         this.setupAttachBars(this.correctiveActionAttachSettings);
         this.setupAttachBars(this.ncDescAttachmentSettings);
    }

    setEmptyDataSourceIfNullAndDefaultValues(generalView: TipQaUiElement[], NCDrawerView: TipQaUiElement[], popupView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(generalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(NCDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupView);
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.NCDrawerView(), this.popupView() ];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

    dataModified(): void {
        if (this.ncRecord.ncsn && !this.dataLoading()) {
            this.domain.isNcUpdating.set(true);
            this.lockNcRecord(this.ncRecord.ncsn);
        }
        this.refreshDataSource.update(v => v + 1);
    }

    caCodeModified(): void {
        this.dataModified();
        if (this.ncType.ncShowCcDesc == 'T' && this.ncLineItem.caCode != '') {
            this.getCauseCodeDesc();
        }
    }

    corrCodeModified(): void {
        this.dataModified();
        if (this.ncType.ncShowCaDesc == 'T' && this.ncLineItem.corrCode != '') {
            this.getCorrCodeDesc();
        }
    }

	drilldownRevisedBy(): void {
        this.showInfoDrillDown(this.lang().REVISED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.ncLineItem.loginid,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    defaultUiFields(): void {
        this.NCDrawerView.set([
            {
                "id":                      "ncDesc",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "NC_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncDesc",
                "attachmentSettings":      this.ncDescAttachmentSettings,
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_DESC",
                "width":                   "col-xs-12 col-sm-6 col-md-6 col-lg-6",
                "stylingMode":             "filled"
            }
        ]);

        this.popupView.set([]);

        this.generalView.set([
            {
                "id":             "ncLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource": 	  this.ncLineItem,
                "dataSourceName":"ncLineItem",
                "bindValue":      "ncLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource": 	  this.currentLetterScope(),
                "dataSourceName":"currentLetterScope",
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "loginId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "loginid",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "ndate",
                "elementType":    "datetime",
                "showSeconds":    true,
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource": 	  this.ncLineItem,
                "dataSourceName":"ncLineItem",
                "bindValue":      "ndate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "caCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "causeCodeList",
                "bindValue":               "caCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEvent":     	   this.caCodeModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "corrCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CORRECTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "correctCodeList",
                "bindValue":               "corrCode",
                "codePropertyName":        "correctCode",
                "descriptionPropertyName": "correctLongDesc",
                "ngChangeEvent":           this.corrCodeModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CORRECTIVE_ACTION"
            },
            {
                "id":                      "subtierSupplier",
                "elementType":             "dropdown",
                "displayLabelID":          "SUBTIER_SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "subtierSupplier",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "subtierSupplierList",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       true,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUB_TIER_SUPPLIER"
            },
            {
                "id":                      "causeDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CAUSE_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "causeDescription",
                "attachmentSettings":      this.causeAttachSettings,
                "attachmentSaveEvent":     this.saveCauseAttachments.bind(this),
                "ngChangeEvent":           this.updateCauseDescription.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "helpdoc_key":             "CAUSE_DESCRIPTION"
            },
            {
                "id":                      "correctiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CORRECTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "correctiveActionDescription",
                "attachmentSettings":      this.correctiveActionAttachSettings,
                "attachmentSaveEvent":     this.saveCorrectiveActionAttachments.bind(this),
                "ngChangeEvent":           this.updateCorrectiveActionDescription.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "helpdoc_key":             "CORRECTIVE_ACTION_DESCRIPTION"
            }
    ]);

        if (this.isFromNcUIConfig() && this.ncTypeSetupDomain) {
            this.generalView().forEach(element => {
                    if (element) {
                        element.localizationService = this.ncTypeSetupDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadNcDomainData(): Promise<void> {
        return this.bindDataToScreen();
    }

    //  /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen(): Promise<void> {
        this.ncDomainData.set(this.domain.ncData());
        let currentLetter = 'A';
        if (this.domain.currentSelectedLetter) {
            currentLetter = this.domain.currentSelectedLetter;
        }
        this.ncLineItem = this.getNCLine(this.ncDomainData().nclinesCaCo, currentLetter);
        if (!objectIsEmpty(this.ncLineItem)) {
            this.currentLetterScope.update(scope => ({...scope, currentNumber: this.getNumberFromLetter(this.ncLineItem.ncLetter)}));
            this.currentLetterScope.update(scope => ({...scope, letterHighest: this.getHighestNCLine(this.ncDomainData().nclinesCaCo).ncLetter}));
            this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        }
        this.updateWithNcRecord(this.ncDomainData().ncRecord);
        //If user is coming from NC Type then don't worry about the NC data
        if (this.ncRecord) {
            this.checkModifyNclineC();
        }
        return this.loadUILayoutCaCo();
    }

    populateCodes(): void {
        this.ncLineItem.causeCodeList = [];
        if (this.ncDomainData().ncCauseCodes) {
            this.ncLineItem.causeCodeList = this.ncDomainData().ncCauseCodes.filter(row => row.ncTraceCauseScr === "T") ;
            this.ncLineItem.causeCodeList.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
            this.ncLineItem.causeCodeList.unshift({"causeCode": ""});
        
            this.addDeletedItemToListIfSelected(this.ncLineItem, 'causeCodeList', 'caCode', ['causeCode']);
            let selectedCauseCode: GCauseCodesExtended = this.ncLineItem.causeCodeList.find(x => x.causeCode == this.ncLineItem.caCode);
            if (selectedCauseCode && isNullOrUndefined(selectedCauseCode.causeLongDesc)) {
                selectedCauseCode.causeLongDesc = this.ncDomainData().allNcCauseCodes?.find(x => x.causeCode == this.ncLineItem.caCode)?.causeLongDesc;
            }

           this.ncLineItemCauseCodesList.set(this.ncLineItem.causeCodeList)
        }

        this.ncLineItem.correctCodeList = [];
        if (this.ncDomainData().ncCaCodes) {
            this.ncLineItem.correctCodeList =  lodash.cloneDeep(this.ncDomainData().ncCaCodes);
            this.ncLineItem.correctCodeList.sort((a, b) => (a.correctCode > b.correctCode) ? 1 : -1);
            this.ncLineItem.correctCodeList.unshift({"correctCode": ""});
        }

        this.addDeletedItemToListIfSelected(this.ncLineItem, 'correctCodeList', 'corrCode', ['correctCode']);
        let selectedCaCode: GCaCodeExtended = this.ncLineItem.correctCodeList.find(x => x.correctCode == this.ncLineItem.corrCode);
        if (selectedCaCode && isNullOrUndefined(selectedCaCode.correctLongDesc)) {
            selectedCaCode.correctLongDesc = this.ncDomainData().allNcCaCodes?.find(x => x.correctCode == this.ncLineItem.corrCode)?.correctLongDesc;
        }

        this.ncLineItem.subtierSupplierList = [];
        if (this.ncDomainData().subtierSuppliers) {
            let obj : ExtendedStringCodes = {};
            obj.id = obj.name = "";
            this.ncLineItem.subtierSupplierList.push(obj);
            for (let i = 0; i < this.ncDomainData().subtierSuppliers.length; i++) {
                let newObj : ExtendedStringCodes = {};
                newObj.id = newObj.name = this.ncDomainData().subtierSuppliers[i];
                this.ncLineItem.subtierSupplierList.push(newObj);
            }
            this.ncLineItem.subtierSupplierList.sort((a, b) => (a.name > b.name) ? 1 : -1);
        }

        this.addDeletedItemToListIfSelected(this.ncLineItem, 'subtierSupplierList', 'subtierSupplier', ['name', 'id'])

        // Trigger OnPush change detection after populating dropdown data
        this.refreshDataSource.update(v => v + 1);
    }

    saveData(cleanup: boolean = false, shouldCheckAutoDisplay?: boolean): Promise<void> {
		let ncLineList = lodash.cloneDeep(this.ncDomainData().nclinesCaCo);
		for (let i = 0; i < ncLineList.length; i++) {
			if (this.domain.isNcUpdating() && this.ncLineItem.ncLetter == ncLineList[i].ncLetter) {
				ncLineList[i].isLetterUpdating = "T";
			}
		}
		let params: NclineCListDTO = {
			"ncLineCList":  ncLineList,
			"ncsn":         this.ncRecord.ncsn,
			"businessUnit": this.userData.businessUnit,
			"loginId":      this.userData.loginId
		};

		this.domain.clearMemoText();

		if (cleanup) {
			super.saveAndCleanup(params, cleanup);
			return Promise.resolve();
		} else {
			return firstValueFrom(this.ncCaCoService.saveCaCoForNc(params))
				.then(data => {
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
						let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineCList);
						return this.saveCustomElementsData(this.ncLineItem.ncLetter, null, null, docRevision).then(() => {
							this.ncDomainData.update(ncData => ({...ncData, nclinesCaCo: data.ncLineCList}));
							this.domain.lineItemUpdated.set(true);
							super.ncDataWasSaved();
							this.dataLoading.set(true);
							this.ncLineItem = this.getNCLine(this.ncDomainData().nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope().currentNumber));
                            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
							this.checkModifyNclineC();
							this.updateViews();
							this.resetMemoTextFlags();
							if (!this.processClick()) {
								this.checkFromState();
							}
                            if (shouldCheckAutoDisplay) {
                                this.checkAutoDisplayPopup();
                            }
							setTimeout(() => {
								this.dataLoading.set(false);
							}, 250);
						});
					}
				});
		}
    }

    checkAutoDisplayPopup(): void {
        let isAutoDisplayPopup = (this.ncType && this.ncType.frcDsplyCaPop == 'T') ? true : false;
        if (isAutoDisplayPopup) {
            this.openPopup(this.ncType.typeCaPopup);
        }
    }
    checkFromState(): void {
        if (this.siState == "/app/sourceinspection/sourcenccriteriaselect") {
            this.navigate(['/app/sourceinspection/sourceresults']);
        }
    }

    setActiveRecord(index: number): void{
        // No need to hit the server if we can't edit the data
        if (this.isStatusViewOnly()) {
            this.currentLetterScope.update(scope => ({...scope, currentNumber: index}));
            this.ncLineItem = this.getNCLine(this.ncDomainData().nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope().currentNumber));
            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
            this.domain.currentSelectedLine = -1;
            this.loadCustomElementsData(this.ncLineItem.ncLetter);
            this.checkModifyNclineC();
            this.updateViews();
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        } else {
            this.saveData().then(() => {
                this.currentLetterScope.update(scope => ({...scope, currentNumber: index}));
                this.ncLineItem = this.getNCLine(this.ncDomainData().nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope().currentNumber));
                this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                this.domain.currentSelectedLine = -1;
                this.loadCustomElementsData(this.ncLineItem.ncLetter);
                this.checkModifyNclineC();
                this.updateViews();
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
            });
        }
    }

    clickPrevious(): void {
        if (this.currentLetterScope().currentNumber <= 0) {
            return;
        }
        let index = this.currentLetterScope().currentNumber - 1;
        this.setActiveRecord(index);
    }

    clickNext(): void {
        if (this.currentLetterScope().currentNumber < 0 || this.currentLetterScope().currentNumber >= 701 || this.currentLetterScope().currentNumber >= this.getNumberFromLetter(this.currentLetterScope().letterHighest)) {
            return;
        }
        let index = this.currentLetterScope().currentNumber + 1;
        this.setActiveRecord(index);
    }

    clickFirst(): void {
        if (this.currentLetterScope().currentNumber <= 0) {
            return;
        }
        this.setActiveRecord(0);
    }

    clickLast(): void {
        if (this.currentLetterScope().currentNumber < 0 || this.currentLetterScope().currentNumber == 701 || this.currentLetterScope().currentNumber == this.getNumberFromLetter(this.currentLetterScope().letterHighest)) {
            return;
        }
        let index = this.getNumberFromLetter(this.currentLetterScope().letterHighest);
        this.setActiveRecord(index);
    }

    clickCancel(): void {
        this.ncDomainData.update(data => {
            const updated = {...data};
            updated.nclinesCaCo[this.currentLetterScope().currentNumber] = lodash.cloneDeep(this.ncLineItem);
            return updated;
        });
        this.ncLineItem = lodash.cloneDeep(this.ncLineItem);
        this.loadCustomElementsData(this.ncLineItem.ncLetter);
        this.checkModifyNclineC();
        this.updateViews();
    }

    checkModifyNclineC(): void {
        if (this.ncLineItem) {
            this.hasDependency.set(true);
            this.enableDisableFields();
            let params: NcLetterRequestDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter
            };
            this.ncCaCoService.checkModifyNclineC(params).subscribe(data => {
                this.hasDependency.set(!data.modifiable);
                this.enableDisableFields();
            });
        }
    }

    updateViews(): void {
        this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
        this.populateCodes();
        this.resetMemoTextFlags();
        let promise1 = this.loadMemosForLine();
        promise1.then(() => {
            this.getAllAttachments();
            this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.NCDrawerView(), this.popupView());
            this.updateUiElementDataSource();
            this.refreshDataSource.update(v => v + 1);
        });
    }

    updateMemosTextForLetter(): void {
        if (this.ncLineItem.isCauseTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.causeMtsn, this.ncLineItem.causeDescription);
        }

        if (this.ncLineItem.isCaTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.correctMtsn, this.ncLineItem.correctiveActionDescription);
        }
    }

    getCauseCodeDesc(): void {
        for (var i = 0; i < this.ncData.ncCauseCodes.length; i++) {
            if (this.ncData.ncCauseCodes[i].causeCode == this.ncLineItem.caCode) {
                this.ncLineItem.causeDescription = (this.ncLineItem.causeDescription || '') + '\n' + (this.ncData.ncCauseCodes[i].causeLongDesc || '');
            }
        }
        this.ncLineItem.isCauseTextRevised = 'T';
    }

    getCorrCodeDesc(): void {
        for (var i = 0; i < this.ncData.ncCaCodes.length; i++) {
            if (this.ncData.ncCaCodes[i].correctCode == this.ncLineItem.corrCode) {
                this.ncLineItem.correctiveActionDescription = (this.ncLineItem.correctiveActionDescription || '') + '\n' + (this.ncData.ncCaCodes[i].correctLongDesc || '');
            }
        }
        this.ncLineItem.isCaTextRevised = 'T';
    }

    loadMemosForLine(): Promise<void> {
        // if (lineIndex > -1 && this.ncData.nclines.length > lineIndex) {
        let promise1 = this.loadCauseTextForLetter();
        let promise2 = this.loadCorrActionMemoTextForLetter();
        return Promise.all([promise1, promise2]).then(() => {});
    }

    loadCauseTextForLetter(): Promise<void> {
        let causeMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.causeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if (causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0) {
            let caMemoText = this.domain.getMemoText(causeMemoReqDto.mtsn);

            if (caMemoText != null) {
                this.ncLineItem.causeDescription = caMemoText;
				return Promise.resolve();
            } else {
                return firstValueFrom(this.ncCaCoService.getMemoText(causeMemoReqDto))
                    .then(data => {
                        if (causeMemoReqDto.mtsn == this.ncLineItem.causeMtsn) {
                            this.ncLineItem.causeDescription = data.text;
                            this.domain.setMemoText(causeMemoReqDto.mtsn, data.text);
                        }
                    });
            }
        } else {
            this.ncLineItem.causeDescription = '';
            return Promise.resolve();
        }
    }

    loadCorrActionMemoTextForLetter(): Promise<void> {
        let correctMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.correctMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if (correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0) {
            let coMemoText = this.domain.getMemoText(correctMemoReqDto.mtsn);

            if (coMemoText != null) {
                this.ncLineItem.correctiveActionDescription = coMemoText;
				return Promise.resolve();
            } else {
                return firstValueFrom(this.ncCaCoService.getMemoText(correctMemoReqDto))
                    .then(data => {
                        if (correctMemoReqDto.mtsn == this.ncLineItem.correctMtsn) {
                            this.ncLineItem.correctiveActionDescription = data.text;
                            this.domain.setMemoText(correctMemoReqDto.mtsn, data.text);
                        }
                    });
            }
        } else {
            this.ncLineItem.correctiveActionDescription = '';
			return Promise.resolve();
        }

    }

    saveCauseAttachments(attachmentGrp: number): void {
        this.ncLineItem.attachGrpCause = attachmentGrp;
        this.ncLineItem.isCauseAttachmentRevised = 'T';
        this.dataModified();
    }

    saveCorrectiveActionAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncLineItem.attachGrpCa = attachmentGrp;
        this.ncLineItem.isCaAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCauseDescription(): void  {
        this.ncLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    updateCorrectiveActionDescription(): void  {
        this.ncLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags(): void  {
        if (this.ncDomainData().nclinesCaCo) {
            this.ncDomainData.update(data => {
                const updated = {...data};
                for (let i = 0; i < updated.nclinesCaCo.length; i++) {
                    updated.nclinesCaCo[i].isCauseTextRevised = 'F';
                    updated.nclinesCaCo[i].isCaTextRevised = 'F';
                    updated.nclinesCaCo[i].isCauseAttachmentRevised = 'F';
                    updated.nclinesCaCo[i].isCaAttachmentRevised = 'F';
                }
                return updated;
            });
        }
    }

    setScreenViewOnly(canEditThisStatus: boolean): void  {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        this.causeAttachSettings.isViewOnly = true;
        this.correctiveActionAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView(), this.NCDrawerView(), this.popupView() ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        this.isScreenViewOnly.set(true);
    }

    setIsStatusViewOnly(disabled: boolean, canEditThisStatus: boolean = false): void {
        this.domain.processEnabled.set(!disabled);
        if (!canEditThisStatus) {
            this.isStatusViewOnly.set(disabled);
        }
        if (this.isStatusViewOnly()) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
        // Trigger UI refresh for OnPush change detection
        this.refreshDataSource.update(v => v + 1);
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly();
    }

    process(): void {
        this.processClick.set(true);
        this.saveData().then(() => {
            let promise1 = this.loadCustomElementsDataForValidation(this.ncDomainData().nclinesCaCo);
            Promise.all([ promise1 ]).then(() => {
                if (this.isPopupComplete(this.ncType.frcCmpltCaPop, this.ncDomainData().nclinesCaCo, null, this.ncType.typeCaPopup) && this.validateNcLinesCaCo()) {
                    this.processToNextNcStatus();
                }
            });
        });
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            super.doFocus(this.focusId);
        }
    }

    isRequired(element: TipQaUiElementId, value: any, message: string): boolean {
        if (this.lookUpUIElementById.get(element).isRequired && isNullOrEmpty(value)) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.ncLineItem.ncLetter;
            this.focusId = element.toString();
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate(): void {
        if (this.currentLetterScope().currentNumber != this.origIdx()) {
            this.updateViews();
        }
    }

    validateNcLinesCaCo(): boolean {
        this.warningMessage = '';
        this.origIdx.set(this.currentLetterScope().currentNumber);

        for (let i = 0; i < this.ncDomainData().nclinesCaCo.length; i++) {
            if (this.currentLetterScope().currentNumber != i) {
                this.currentLetterScope.update(scope => ({...scope, currentNumber: i}));
                this.ncLineItem = this.getNCLine(this.ncDomainData().nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope().currentNumber));
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
            }
            if (this.isRequired("caCode", this.ncLineItem.caCode, this.lang().CAUSE_CODE_REQUIRED)) {
                this.checkModifyNclineC();
                return false;
            }
            if (this.ncLineItem.caCode && this.ncType.srCauseCodeUsedFromTab == 'C' && this.checkIfSupplierNeeded(this.ncLineItem, this.ncDomainData().ncCauseCodes, "caCode")) {
                this.checkModifyNclineC();
                return false;
            }
            if (this.isRequired("corrCode", this.ncLineItem.corrCode, this.lang().CORRECTIVE_ACTION_REQUIRED)) {
                this.checkModifyNclineC();
                return false;
            }
            if (this.isRequired("subtierSupplier", this.ncLineItem.subtierSupplier, this.lang().ENTER_SUBTIER_SUPPLIER_REQUIRED)) {
                this.checkModifyNclineC();
                return false;
            }
            if(!this.validateNCLineCauseCode(this.ncLineItem.caCode, this.ncLineItemCauseCodesList())) {
                let warningMessage = this.lang().PLEASE_ENTER_A_VALID_CAUSE_CODE_FOR_LINE + " " + this.ncLineItem.ncLetter;
                this.focusId = "caCode";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus();
                });
                this.checkModifyNclineC();
                this.checkViewUpdate();
                return false;
            }
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.validData = true;
            this.focusId = "";
            this.generalView().forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.popupView().forEach((element) => {
                this.isCustomElementValid(element);
            });
            if (!this.validData) {
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.ncLine);
                this.checkViewUpdate();
                this.checkModifyNclineC();
                return false;
            }
            /* Custom Element validation ends */
        }
        if (this.currentLetterScope().currentNumber != this.origIdx()) {
            this.currentLetterScope.update(scope => ({...scope, currentNumber: this.origIdx()}));
            this.ncLineItem = this.getNCLine(this.ncDomainData().nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope().currentNumber));
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        }
        return true;
    }

    processToNextNcStatus(): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncCaCoService.getNextStatusAssignTo(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!isNullOrEmptyString(data.approvalGroup)) {
                    this.nextStatusAssignee.set(data.approvalGroup);
                    if (this.nextStatusAssignee() === this.nextStatusAssignee().toLowerCase()) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee();
                        this.processToNextStatus();
                    } else {
                        let params: ApprovalGroupRequestDTO = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee()
                        };
                        this.ncCaCoService.getApprovalData(params)
                            .subscribe(result => {
                                if (result.message) {
                                    if (this.lang()[result.message]) {
                                        this.warningMessage = this.lang()[result.message];
                                    } else {
                                        this.warningMessage = result.message;
                                    }
                                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.loginIdGridData.set(result.loginIdList);
                                    if (!listNullOrEmpty(this.loginIdGridData())) {
                                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doProcessToNextStatus.set(true);
                                        showModal('#loginIdModal');
                                    } else {
                                        this.ncRecord.ncWhoResp = result.approvalGroup;
                                        this.processToNextStatus();
                                    }
                                }
                            });
                    }
                } else {
                    this.processToNextStatus();
                }
            }
        });
    }

    handleReverse(): void {
        let nextStatusAssignee = this.ncRecord.ncWhoResp;
        if (nextStatusAssignee === nextStatusAssignee.toLowerCase()) {
            this.ncRecord.ncWhoResp = nextStatusAssignee;
        } else {
            let params: ApprovalGroupRequestDTO = {
                "businessUnit":  this.userData.businessUnit,
                "approvalGroup": nextStatusAssignee
            };
            this.ncCaCoService.getApprovalData(params)
                .subscribe(appData => {
                    if (appData.message) {
                        if (this.lang()[appData.message]) {
                            this.warningMessage = this.lang()[appData.message];
                        } else {
                            this.warningMessage = appData.message;
                        }
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.loginIdGridData.set(appData.loginIdList);
                        if (this.loginIdGridData() && this.loginIdGridData().length > 0) {
                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                            this.doProcessToNextStatus.set(false);
                            showModal('#loginIdModal');
                        } else {
                            this.ncRecord.ncWhoResp = appData.approvalGroup;
                            super.setHeaderInfo(this.ncRecord);
                            this.domain.isNcUpdating.set(true);
                            super.saveNcData(this.ncRecord);
                        }
                    }
                });
        }
    }

    loginIdModalClickOk(): void {
        this.ncRecord.ncWhoResp = this.assignToTemp();
        hideModal('#loginIdModal');
        if (this.doProcessToNextStatus()) {
            this.processToNextStatus();
        } else {
            super.setHeaderInfo(this.ncRecord);
            this.domain.isNcUpdating.set(true);
            super.saveNcData(this.ncRecord);
        }
    }

    loginIdModalClickCancel(): void {
        this.assignToTemp.set(null);
        hideModal('#loginIdModal');
    }

    processToNextStatus(userAcceptedAllWarnings?: boolean): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "loginId":                    this.userData.loginId,
            "ncWhoResp":                  this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings":    userAcceptedAllWarnings,
            "alreadyCheckedPopupData":    this.ncType.typeCaPopup != TIP_POPUP_IDS.NC_5_WHY_POPUP
        };
        this.ncCaCoService.processToNextNcStatus(params)
            .subscribe(data => {
                if ( data.message && data.message == "THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES" ) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.message.includes("PROCESSING_NC_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED")) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if(data.message && data.message.includes(this.getVariMessage("NC_LETTER"))) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.lang().COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    }
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.message.includes(this.lang().A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.messageType == "WARNING") {
                    this.splittedWarningMsgs.set(data.message.split("%split%"));
                    this.showNextSplittedWarningMessage();
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.tipSharedService.messageDialogBoxService.show(this.lang().IP_MOD_LINK_CAN_NOT_BE_COMPLETED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                    }
                    if (data.isCreateApprovalGroup) {
                        this.isCreateApprovalGroup.set(data.isCreateApprovalGroup);
                        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        this.reassignFindFormSettings = {
                            fromModule: "NC_APPROVALS",
                            approvalOnly: false,
                            selectionModeMultiple: false,
                            supplierRestObj: supplierRestObj
                        }
                        this.reassignFindForm.loadComponent().then(element => {
                            element.showPersonApprovalFindForm(false);
                        });
                    } else {
                        let reqParams: NonconformanceGetRequestDTO = {
                            "ncnumber":       data.ncRecord.ncnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           data.ncRecord.ncsn,
                            "siteCode":       data.ncRecord.siteCode,
                            "supplierNumber": data.ncRecord.ncSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.nonconformanceService.getNcRecord(reqParams)
                            .subscribe(ncData => {
                                if (ncData.message) {
                                    //
                                } else {
                                    this.domain.ncData.set(ncData);
                                    this.ncRecord = ncData.ncRecord;
                                    this.updateWithNcRecord(this.ncRecord);
                                    this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
                                    // Based on NC status change the state
                                    this.changeState();
                                }
                            });
                    }
                }
            });
    }
    

    changeState(): void {
        this.clearSelectedLetterAndLine();
        if (this.ncRecord.ncStatus == 'WPD') {
            let isAutoDisplayPopup75 = this.ncType ? (this.ncType.frcDsplyPrePop == 'T' && this.ncType.typePrePopup == 75) : false;
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyPrePop == 'T' && this.ncType.typePrePopup == 84) : false;
            super.navigateToPage('ncdiscrepancy', { "autoDisplayPopup75": isAutoDisplayPopup75,
        "autoDisplayPopup84":  isAutoDisplayPopup84});
        } else if (this.ncRecord.ncStatus == 'WD') {
            if (this.domain.pwAdmin().allowViewWdPriorToWcl == 'F') {
                super.navigateToPage('ncidentification');
            } else {
                let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyDisPop == 'T' && this.ncType.typeDisPopup == 84) : false;
                super.navigateToPage( 'ncdisposition' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
            }
        } else if (this.ncRecord.ncStatus == 'WA') {
            super.navigateToPage('ncapprovals');
        } else if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyClsPop == 'T'  && this.ncType.typeClsPopup == 84 && this.ncRecord.ncStatus == 'WCL') : false;
            super.navigateToPage( 'ncclosure' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        }
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutCaCo(): Promise<void> {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        return Promise.all([ loadCustomElementPromise ]).then(() => {
            let ncType = this.ncType.typeCode;
            let typeRev = this.ncType.typeRev;
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     ncType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            return super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([uiLayoutObj.generalView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.generalView(), this.NCDrawerView(), this.popupView()]);
                        if (uiLayoutObj.adminDrawerView) {
                            this.NCDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.NCDrawerView(), allSavedElements, allDefaultElements));
                            this.originalNCDrawerView = [];
                            this.NCDrawerView().forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if (uiLayoutObj.generalView) {
                            this.generalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView(), allSavedElements, allDefaultElements));
                        }
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView(), this.NCDrawerView(), this.popupView());
                let combinedArrayOfAllSection = [ this.generalView(), this.NCDrawerView(), this.popupView() ];
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.applyAttachmentSettingsToElements();
                super.setHeaderInfo(this.ncRecord);
                if (this.isFromNcUIConfig()) {
                    this.setScreenViewOnly(true);
                    this.currentLetterScope.update(scope => ({...scope, letterHighest: ''}));
                } else {
                    let userCanEdit = (this.domain.userHasEditAccess() && this.ncRecord && this.ncRecord.ncStatus
                                        && !this.ncData.recordAlreadyLocked && this.screenPerm && this.domain.relatedNcTypeAllowsEdit());
                    this.canEditWithoutReverse.set(false);
                    this.canEditThisStatus.set(false);
                    if (userCanEdit) {
                        this.canEditThisStatus.set(this.ncRecord.ncStatus == "WCA");
                        if (!this.canEditThisStatus()) {
                            switch (this.ncRecord.ncStatus) {
                                case "VD":
                                    this.canEditWithoutReverse.set(false);
                                    break;
                                case "CLS":
                                    this.canEditWithoutReverse.set(this.ncPwAdmin.alwEditWoRevCls == 'T');
                                    break;
                                default:
                                    this.canEditWithoutReverse.set(this.ncPwAdmin.alwEditWoRev == 'T');
                            }
                        }
                    }
                    let canEditThisStatus = this.ncRecord.ncStatus == "WCA" || this.canEditWithoutReverse();
                    if (!userCanEdit || !this.canEditThisStatus() || (this.userData.restrictSupplier && this.domain.readOnlyForSupplierRestrictedUser()) || (this.domain.isNCOnHold())) {
                        this.setScreenViewOnly(canEditThisStatus);
                    }
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if (data.isLocked && this.domain.lockedByOther()) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers(), this.notificationService);
                            }
                        }
                    });
                }
                this.enableDisableFields();
                this.applyDataSegmentEditLogic();
                if (this.isFromNcUIConfig()) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                    this.refreshDataSource.update(v => v + 1);
                } else {
                    if (this.stateParams.autoDisplayPopup84 && !isNullOrEmpty(this.ncLineItem.ncLetter)) {
                        this.openPopup84(this.isScreenViewOnly(), this.ncRecord, (this.ncType.frcCmpltCaPop === 'T') ? true : false, this.ncLineItem.ncLetter);
                    }
                    this.loadCustomElementsData(this.ncLineItem.ncLetter);
                }
                this.domain.allAttachmentBarComponents.set(uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList()));
                this.refreshDataSource.update(v => v + 1);
            });
        });
    }

    /**
     * Applies the "Edit without Reversing" logic to data segments based on:
     * - NC status
     * - Element's canEditWithoutReversing toggle
     * - Module-level permissions
     *
     * Note: Cause/Corrective Action tab logic applies per NC Letter (Line)
     */
    applyDataSegmentEditLogic(): void {
        // Skip if in UI Config mode - all fields should be editable for configuration
        if (this.isFromNcUIConfig()) {
            return;
        }

        if (this.domain.isNcCreating() && (!this.ncRecord?.ncsn || this.ncRecord.ncsn === 0)) {
            return;
        }

        if (!this.canEditWithoutReverse() && !this.canEditThisStatus()) {
            // Let the global lock remain in place for ALL elements
            return;
        }

        // Cause/Corrective Action tab allowed status: WCA
        const allowedStatuses = ['WCA'];

        // Apply granular edit logic to data segments only when global permission allows
        const allViews = [
            this.generalView(),
            this.NCDrawerView(),
            this.popupView()
        ];

        allViews.forEach(view => {
            if (view) {
                view.forEach(element => {
                    // Only apply to custom elements (data segments)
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

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly() || this.domain.readOnlyForSupplierRestrictedUser()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus() || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse()));
        }
        if(this.lookUpUIElementById.get(element).attachmentSettings){
            this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly =  this.lookUpUIElementById.get(element).isReadOnly;
        }
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessNcType();
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
    }

    enableDisableFields(): void {
        if (this.lookUpUIElementById) {
            this.setElementState("subtierSupplier", "F", this.ncType.subtierSupplierValidate, "F");
            this.setElementState("caCode", "F", "O", this.ncType.fillCcWca, this.ncType.editCauseOnCauseTab);
            this.setElementState("causeDescription", "F", "O", "F", this.ncType.editCauseDescOnCauseTab);
            this.setElementState("corrCode", "F", "O", this.ncType.fillCaWca, this.ncType.editCaOnCauseTab);
            this.setElementState("correctiveActionDescription", "F", "O", "F", this.ncType.editCaDescOnCauseTab);
            
        } else {
            setTimeout(() => this.enableDisableFields(), 0);
        }
        if (this.ncRecord) {
            if (this.domain.readOnlyForSupplierRestrictedUser()) {
                this.domain.processEnabled.set(false);
            } else if (this.ncPwAdmin.allowProcWca == 'T' && this.ncRecord.ncStatus == 'WCA') {
                this.domain.processEnabled.set(true);
            } else if (this.ncPwAdmin.allowProcWca != 'T' && this.ncRecord.ncStatus == 'WCA') {
                this.domain.processEnabled.set(false);
            }
        }
        // Trigger UI refresh for OnPush change detection
        this.refreshDataSource.update(v => v + 1);
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType(): void {
        this.updateCustomElementValidations();
        this.ncType.subtierSupplierValidate = this.lookUpUIElementById.get("subtierSupplier").validationType;
        this.ncTypeSetupDomain.createNewDisable = true;
        this.ncTypeSetupDomain.deleteDisable = true;
        this.ncTypeSetupDomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.NCDrawerView(), this.popupView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.NCDrawerView(), this.popupView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateNcType.bind(this));
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        //First save NC Type then use new revision of NC type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        this.domain.ncType.set(this.ncTypeSetupDomain.ncType);
        this.domain.ncTypeObject.set(this.ncTypeSetupDomain.ncType);
        const ncDataObj = this.domain.ncData();
        this.ncType = ncDataObj.ncTypeObject ? ncDataObj.ncTypeObject : this.domain.ncType();
        this.updateRecordsToElementsRelation();
        let NCDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.NCDrawerView(), true);
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView(), true);
        let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView(), true);
        let uiLayout = { "adminDrawerView": NCDrawerView, "generalView": generalView, "popupView": popupView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.ncType.typeCode,
            "typeRev":      this.ncType.typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    openTaskPlanning(): void {
        let params: any = {
            "currentLetter": this.ncLineItem.ncLetter,
            "fromState":     this.stateName
        };
        super.navigateToPage('nctaskplan', params);
    }

    getDefaultContacts(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncCaCoService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.lang().VIEW_PERSON_APPR_GRP;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    const contacts: any[] = [];
                    if (data.contactList.length > 0) {
                        contacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            contacts[1] = data.contactList[1];
                        }
                    }
                    this.domain.defaultContacts.set(contacts);
                }
            });
        }
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdGridContainer);
        gridConfig.columns = this.ncCaCoService.getLoginIdGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.setData(e.component.getSelectedRowsData()[0]);
            } else {
                this.setData(e.component.getSelectedRowsData()[0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData(e.data);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData(data: GApprGroupsToLoginRel): void {
        if (data) {
            this.assignToTemp.set(data.loginid);
        }
    }

    contWithoutSave(): void {
        this.continueWithoutSaving.set(true);
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
                this.domain.isNcUpdating.set(false);
                this.domain.isNcCreating.set(false);
                this.domain.isNcCreateInit.set(false);
                this.ncDomainData.update(data => {
                    const updated = {...data};
                    updated.nclinesCaCo[this.currentLetterScope().currentNumber] = lodash.cloneDeep(this.ncLineItemOrig);
                    return updated;
                });
                this.ncLineItem = lodash.cloneDeep(this.ncLineItemOrig);
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                setTimeout(() => {
                    this.navigate([this.goingToStateWithoutSaving]);
                }, 100);
            });
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {
                    if (transitionInfo) {

                        let goingToState = transitionInfo.goingToState;
                        if(!this.checkBeforeGoingToTestInspection(goingToState)) {
                            return false;
                        }

                        //Need to show warning when user wants to navigate to different screen without creating a NC
                        if (!this.isFromNcUIConfig() && this.ncRecord && this.ncRecord.ncsn && !this.continueWithoutSaving() && this.domain.isNcUpdating()) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            this.warningMessage = this.lang().WARN_ON_NAVIGATION;
                            // Return Promise to wait for user confirmation
                            return this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.contWithoutSave();
                                        return true; // Allow navigation after cleanup
                                    }
                                    return false; // Block navigation if user cancels
                                });
                        }
                    }
                    super.cleanup();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("/app/nonconformance") && !transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance"))
                            || transitionInfo.goingToState.includes("/app/nonconformance/nclist") || transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance/sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
                        this.saveData(true);
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    break;
            }
        }
        return true;
    }

    /**Used when WD status is disabled and while processing from WCA to WA */
    createNCApprovalGroup(newWhoResp: string, approvalGroup: string): void {
        if (newWhoResp) {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":                       this.ncRecord.ncsn,
                "ncType":                     this.ncType.typeCode,
                "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.ncRecord.ncLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,
                "ncWhoResp":                  newWhoResp};
            this.createApproval(params).then(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.lang()[message];
                    }
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncRecord = data.ncRecord;
                    this.ncData.ncRecord = data.ncRecord;
                    this.domain.ncData.update(d => ({ ...d, ncRecord: data.ncRecord }));
                    this.updateWithNcRecord(this.ncRecord);
                    super.navigateToPage('ncapprovals', {}, true);
                }
            });
        }
    }

    createApproval(params: NcProcessToNextStatusRequestDTO): Promise<NcProcessToNextStatusResponseDTO> {
        return firstValueFrom(this.ncCaCoService.processToNextNcStatus(params)).then(result => result);
    }

    openZoomMemoFormCaCo: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm().openZoomMemoForm(element)
    }

    displayErrorMessage(message: string): void {
        this.warningMessage = message;
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cancleDisable(): boolean {
        let isDisable = !!(!this.userData.menuAccessMap || this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V'
            || this.userData.menuAccessMap.NCtsCauseCorrect349.accessType == 'V' || this.domain.readOnlyForSupplierRestrictedUser());
        return isDisable;
    }

    allowNavNextLine(): boolean {
        if (!isNullOrEmpty(this.ncDomainData()) && !isNullOrEmpty(this.ncDomainData().nclinesCaCo)
        && (this.currentLetterScope().currentNumber != null || this.currentLetterScope().currentNumber != undefined)
        && this.ncDomainData().nclinesCaCo.length - 1 > this.currentLetterScope().currentNumber
        && !this.isFromNcUIConfig()) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine(): boolean {
        if (!isNullOrEmpty(this.ncDomainData()) && !isNullOrEmpty(this.ncDomainData().nclinesCaCo)
        && (this.currentLetterScope().currentNumber != null || this.currentLetterScope().currentNumber != undefined)
        && this.currentLetterScope().currentNumber > 0
        && !this.isFromNcUIConfig()) {
            return false;
        }
        return true;
    }

    showNextSplittedWarningMessage(): void {
        if (this.splittedWarningMsgs()?.length) {
            this.warningMessage = this.splittedWarningMsgs()[0];
            this.showSplittedWarningYesNo();
        } else {
            this.processToNextStatus(true);
        }
    }

	showSplittedWarningYesNo(): void {
		this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickSplittedWarningYes();
            }
        });
	}
    
    clickSplittedWarningYes(): void {
        this.splittedWarningMsgs.update(msgs => { msgs.splice(0, 1); return msgs; });
        this.showNextSplittedWarningMessage();
    }

    openPopup(popupVal: number): void {
        if (popupVal === 84) {
            this.openPopup84(this.isScreenViewOnly(), this.ncRecord, (this.ncType.frcCmpltCaPop === 'T') ? true : false, this.ncLineItem.ncLetter);
        } else {
            let additionalParams: PopupAdditionalParamsType = {};
            let lineNumber =  this.getLineIfPopupDisplaysMultiTabs(popupVal);
            if (lineNumber == -1) {
                lineNumber = null;
            }

            if(popupVal == TIP_POPUP_IDS.NC_CLOSURE_POPUP_4) {
                this.populateDropdownDataForNcClosurePop4(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                this.populateDropdownDataForNcConclusionPop(additionalParams);
                additionalParams.modalWidth = "1150px";
            } else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_1) {
                additionalParams.modalWidth = "1330px";
                this.populateDropDownDataForNcGenericPopup1(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64) {
                additionalParams.modalWidth = "1500px";
            } else if (popupVal == TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
                this.populateDropDownDataForNcCustInterface(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_13){
                this.populateDropDownDataForNcPredisp13(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2){
                this.populateDropdownDataForNcCustInterfacePopup2(additionalParams);
                lineNumber = 1;
            }  else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_4) {
                additionalParams.modalWidth = "1600px";
            }
            this.openNcPopup(popupVal, !this.canEditPopup(), this.ncRecord, (this.ncType.frcCmpltCaPop === 'T') ? true : false, this.ncLineItem.ncLetter, lineNumber, additionalParams);
        }
    }

    populateDropDownDataForNcPredisp13(additionalParams: PopupAdditionalParamsType){
        additionalParams.dropDownData = {
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "departmentResponsibleList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}).sort((a, b) => a.codeDesc.localeCompare(b.codeDesc))};
    }

    canEditPopup(): boolean {
        return !this.isStatusViewOnly() 
            && this.screenPerm
            && (this.canEditPopupInStatus(this.ncRecord.ncStatus) || this.canEditPopupWithoutrevesing(this.ncRecord.ncStatus));
    }

    canEditPopupInStatus(status: string): boolean {
        return status === 'WCA';
    }

    canEditPopupWithoutrevesing(status: string): boolean {
        return this.ncType.editPopupWoReverseWca === 'T' 
            && this.doesPwAdminAllowEditWithoutRevese(status);
    }

	getAllAttachments() {
        this.domain.allAttachmentBarComponents.set([]);
        this.elementComponentList().forEach(component => {
            if (component.getElement().elementType.startsWith("attachmentbar")) {
                // Update the local settings objects (source) instead of attachment bar's input signal
                if (component.getElement().id == "causeDescription") {
                    this.causeAttachSettings = {
                        ...this.causeAttachSettings,
                        additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Cause Description", this.ncRecord.ncsn)
                    };
                } else if (component.getElement().id == "correctiveActionDescription") {
                    this.correctiveActionAttachSettings = {
                        ...this.correctiveActionAttachSettings,
                        additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Corrective Action Description", this.ncRecord.ncsn)
                    };
                }
                this.domain.allAttachmentBarComponents.set([...this.domain.allAttachmentBarComponents(), component.getAttachmentBarComponent()]);
            }
        });
        // Update prevAttachGrp by updating local settings objects
        this.domain.allAttachmentBarComponents().forEach(att => {
            const currentSettings = att.settings();
            // Note: We can't directly update settings here as we don't know which local object to update
            // The parent should have already set prevAttachGrp before calling getAllAttachments
        });
        this.applyAttachmentSettingsToElements();
	}

    applyAttachmentSettingsToElements(): void {
        this.causeAttachSettings = {...this.causeAttachSettings, attachmentGrp: this.ncLineItem.attachGrpCause, prevAttachGrp: this.causeAttachSettings.attachmentGrp};
        this.correctiveActionAttachSettings = {...this.correctiveActionAttachSettings, attachmentGrp: this.ncLineItem.attachGrpCa, prevAttachGrp: this.correctiveActionAttachSettings.attachmentGrp};
        this.ncDescAttachmentSettings = {...this.ncDescAttachmentSettings, attachmentGrp: this.getNcDescriptionAttachmentGrp(this.ncLineItem.ncLetter), prevAttachGrp: this.ncDescAttachmentSettings.attachmentGrp};

        const causeEl = this.lookUpUIElementById?.get("causeDescription");
        if (causeEl) causeEl.attachmentSettings = this.causeAttachSettings;
        const caEl = this.lookUpUIElementById?.get("correctiveActionDescription");
        if (caEl) caEl.attachmentSettings = this.correctiveActionAttachSettings;
        const ncDescEl = this.lookUpUIElementById?.get("ncDesc");
        if (ncDescEl) ncDescEl.attachmentSettings = this.ncDescAttachmentSettings;
    }

    updateDmWhereUsedList(): void {
        this.getAllAttachments();

        // Build settings array from component settings
        let dmAttachmentSettings: TipAttachmentSettings[] = [];
        this.domain.allAttachmentBarComponents().forEach(att => {
            const element = this.elementComponentList().find(comp =>
                comp.getElement().elementType.startsWith("attachmentbar") &&
                comp.getAttachmentBarComponent() === att
            );
            if (element) {
                const id = element.getElement().id;
                if (id == "causeDescription") {
                    dmAttachmentSettings.push(this.causeAttachSettings);
                } else if (id == "correctiveActionDescription") {
                    dmAttachmentSettings.push(this.correctiveActionAttachSettings);
                } else {
                    dmAttachmentSettings.push(this.ncDescAttachmentSettings);
                }
            }
        });

        // Use new method with settings directly (avoids timing issues)
        if (this.domain.allAttachmentBarComponents().length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                dmAttachmentSettings,
                this.domain.allAttachmentBarComponents()[0].attachmentService,
                this.domain.allAttachmentBarComponents()[0].lang()
            );
        }
    }

    popupDataOkclicked(): void {
        if (this.ncType && this.ncType.frcCmpltCaPop == 'T') {
            let updatedNcLine = this.ncDomainData().nclinesCaCo.find(ncLine => ncLine.ncLetter == this.domain.popupOkClickedData().letter);
            updatedNcLine.isLetterUpdating = "T";
            updatedNcLine.popupComplete = 'T';
            this.saveData();
        }
    }

    isPopupDetailsDisabled(): boolean {
        return !this.ncType?.typeCaPopup
                || this.isFromNcUIConfig()
                || !this.domain.relatedNcTypeAllowsEdit()
                || !this.ncLineItem
                || !this.ncLineItem?.ncLetter;
    }

    isPopupRequired(): boolean {
        return this.ncType?.frcCmpltCaPop == 'T' && this.ncRecord?.ncStatus == 'WCA';
    }

}
