import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, ChangeDetectionStrategy, viewChild, viewChildren, effect, signal } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { FindFormSurveyApprovalListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormSurveyApprovalListRequestDTO.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmSurveyResultsService } from "./smSurveyResults.svc";
import { VendorSurveyCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/vendorSurveyCreateOrUpdateRequestDTO.model";
import { VendorSurveyRequestDTO } from "src/sm_client/app/common/dataservice/dto/vendorSurveyRequestDTO.model";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { SupplierCategoryDomain } from "../../supplierCategory/supplierCategory.domain";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { SurveyApprovalFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/surveyApprovalFindForm/surveyApprovalFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";

@Component({
    selector: 'sm-survey-results',
    templateUrl: './smSurveyResults.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipAdminUiDrawerComponent,
        TipInfoDrilldownComponent,
        TipQaUiSignalComponent,
        TipUiSortableComponent,
        TipZoomMemoFormComponent,
        LoginIdFindFormComponent,
        DataSegmentFindFormComponent,
        LoginIdFindFormComponent,
        SurveyApprovalFindFormComponent,
    ]
})
export class SmSurveyResultsComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    lookUp: any;
    smRecord: any;
    smSurveyResultsData: any;
    smPwadmin: any;
    performClickOk: any;
    commentsAttachSettings: any;
    isSmViewOnly: boolean;
    sortableOptionsSMDrawer: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    sortableOptionsCriticalView: TipUiSortableOptions;
    criticalView = signal<TipQaUiElement[]>([]);
    sortableAuditResultsView: TipUiSortableOptions;
    auditResultsView = signal<TipQaUiElement[]>([]);
    zoomElement: TipQaUiElement;
    goingToStateWithoutSaving: string;
    adminUiDrawer = viewChild.required<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    dataSegmentFindFormViewChild = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    surveyApprovalFindForm = new LazyLoadedChildHelper<SurveyApprovalFindFormComponent>();
    surveyApprovalFindFormViewChild = viewChild<SurveyApprovalFindFormComponent>(SurveyApprovalFindFormComponent);
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownViewChild = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormViewChild = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);

    stateName: string;
    userCanEdit: boolean;
    internalUser: boolean;
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);

    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService, public supplierCategoryDomain: SupplierCategoryDomain, public supplierMasterService: SupplierMasterService, public smSurveyResultsService: SmSurveyResultsService, router: Router) {
        super('smSurveyResults', domain, tipSharedService, notificationService, supplierMasterService, router);
        this.stateName = this.navigationService.getCurrentState().name;

        // Effects for LazyLoadedChildHelper initialization
        effect(() => {
            const element = this.dataSegmentFindFormViewChild();
            if (element) {
                this.dataSegmentFindForm.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.surveyApprovalFindFormViewChild();
            if (element) {
                this.surveyApprovalFindForm.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.infoDrillDownViewChild();
            if (element) {
                this.infoDrillDown.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.loginIdFindFormViewChild();
            if (element) {
                this.loginIdFindForm.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.isFromSupplierCategoryUIConfig.set(false);
        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig.set(true);
            this.supplierCategoryDomain.isFromSuppplierUiConfig = true;
            this.domain.clear();
            this.smRecord = null;
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        }
        this.initUISortingOptions();
        if (!this.domain.accessMap.tsSurveyResults7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.lang().NOT_AUTHORIZED;
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsSurveyResults7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.userData.restrictSupplier == null) {
            this.internalUser = true;
        } else {
            this.internalUser = false;
        }
        this.isSmViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.isFromSupplierCategoryUIConfig());

        this.activate();
        this.loadSurveyResults();

        var self = this;
        this.subscribeToEventQueueService(this.domain, "SITE_CODE_CHANGED", () => {
            self.loadSurveyResults();
        });

        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            if (self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rStatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmViewOnly = !self.userCanEdit;
                if (self.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }
            self.loadSurveyResults();
            self.loadUILayout();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_SAVE", () => {
            self.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CANCEL", () => {
            self.loadSurveyResults();
            self.loadUILayout();
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "SR_CATEGORY_UI_CONFIG_LOADED", (event) => {
            let categoryInfo = event.payload;
            if (categoryInfo) {
                this.getSrSetupAndSaveConfiguration(categoryInfo);
            } else {
                this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
                this.loadUILayout();
            }
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES", () => {
            this.domain.clear();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.loadUILayout();
        });

        this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if ( this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin) {
            this.adminUiDrawer().handleAdminUIPaneOpenClose("SMGeneralParentId", false);
        }
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    activate(): void {
        super.activate();
        this.lookUp = {};
        this.smRecord = {};
        this.smSurveyResultsData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
        this.initAttachmentBars();
        this.loadUILayout();
    }

    loadSurveyResults(): void {
        if (this.isFromSupplierCategoryUIConfig()) {
            return;
        }
        var curSite = this.domain.getCurrentSiteCode();
        var curSup = this.domain.getCurrentSupplierNumber();
        var curBU = this.domain.getSupplierBusinessUnit();
        let isCreating = false;
        if (this.domain.smRecords.smResults) {
            isCreating = true;
        }
        if (isCreating) {
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
            this.emptySiteInfo();
        }
        let vendorSurveyRequestDTO: VendorSurveyRequestDTO = {
            "businessUnit":                curBU,
            "siteCode":                    curSite,
            "supplierNumber":              curSup,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };
        this.smSurveyResultsService.getSurveyRecord(vendorSurveyRequestDTO)
            .subscribe(data => {
                if (data.message) {
                    if (data.message.indexOf("exception") >= 0) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.lang()[data.message];
                    }
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.clickedOk();
                    });
                } else {
                    this.smRecord = data;
                    this.smRecord.isSmUpdating = "T";
                    this.smRecord.isSmCreating = "F";
                    this.smRecord.isCommentsRevised = "F";
                    this.smRecord.isAttachmentRevised = "F";
                    this.commentsAttachSettings.attachmentGrp = this.smRecord.attachmentGrp;
                    this.commentsAttachSettings.businessUnit = this.smRecord.businessUnit;
                    if (!this.commentsAttachSettings.businessUnit) {
                        this.commentsAttachSettings.businessUnit = this.userData.businessUnit;
                    }
                    this.loadMemoText();
                    this.formatDateForScreen();
                    if (data.supplier == null) {
                        this.smRecord.isSmUpdating = "F";
                        this.smRecord.isSmCreating = "T";
                        this.emptySiteInfo();
                    }
                    if (this.isSmViewOnly) {
                        this.setScreenViewOnly();
                    }
                    this.updateViews();
                    this.loadUILayout();
                }
                this.refreshDataSource.update(v => v + 1);
            });
    }

    clickedOk(): void {
        if (this.performClickOk) {
            this.performClickOk();
        }
    }

    getSortableOptionsProperties(viewName: string): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName]().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSMSurveyResults();
                }
                this.updating = false;
            }
        };
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        this.sortableOptionsSMDrawer = this.getSortableOptionsProperties("adminDrawerView");
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties("criticalView");
        this.sortableAuditResultsView = this.getSortableOptionsProperties("auditResultsView");

        if (this.userData.isWebAdmin == false
            || this.isFromSupplierCategoryUIConfig() == false
            || (this.supplierCategoryDomain && this.supplierCategoryDomain.isSrSetupReadOnly)) {
            this.sortableOptionsSMDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
            this.sortableAuditResultsView = {
                "disabled": true
            };
        }
    }

    updateSMSurveyResults(): void {
        console.log('updateSMSurveyResults');
        this.updateCustomElementValidations();
        this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.surveyByValidate = this.lookUpUIElementById.get('surveyBy').validationType;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
        let auditResultsView = uiLayoutUtils.getViewWithoutDataSources(this.auditResultsView(), true);

        let uiLayout = {
            "criticalView":     criticalView,
            "adminDrawerView":  adminDrawerView,
            "auditResultsView": auditResultsView
        };
        let uiLayoutString = JSON.stringify(uiLayout);
        this.supplierCategoryDomain.generalUILayout = uiLayoutString;
        this.supplierCategoryDomain.generalUILayoutChanged = true;
        this.supplierCategoryDomain.dataModified();
        this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
    }
    
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView(), this.auditResultsView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView(), this.auditResultsView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSMSurveyResults.bind(this));
    }

    assingViewDataSources(criticalView, adminDrawerView, auditResultsView): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(auditResultsView);
    }

    defaultUiFields(): void {
        this.adminDrawerView.set([

        ]);
        this.criticalView.set([
            {
                "id":                "surveyLast",
                "elementType":       "tipDate",
                "displayLabelID":    "DATE_LAST_SURVEYED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "surveyLast",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DATE_LAST_SURVEYED"
            },
            {
                "id":                      "surveyBy",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "SURVEY_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "maxlength":               80,
                "dataSource":              this.smRecord,
                "bindValue":               "surveyBy",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownSurveyBy.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openLoginIdFindForm.bind(this),
                "isLookupIconVisible":     this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin,
                "isNullIconVisible":       this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin,
                "isValidationIconVisible": this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin,
                "helpdoc_key":             "SURVEY_BY"
            },
            {
                "id":                "appClass",
                "elementType":       "searchableinput",
                "displayLabelID":    "SURVEY_APPROVAL_CLASS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSource":    this.smRecord,
                "bindValue":         "appClass",
                "ngChangeEvent": this.dataModified.bind(this),
                "ngClickEvent":  this.openSurveyApprovalFind.bind(this),
                "helpdoc_key":       "SURVEY_APPROVAL_CLASS"
            },
            {
                "id":                "surveyNext",
                "elementType":       "tipDate",
                "displayLabelID":    "DATE_SURVEY_DUE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "surveyNext",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DATE_SURVEY_DUE"
            },
            {
                "id":                "sfollowDue",
                "elementType":       "tipDate",
                "displayLabelID":    "DATE_FOLLOW_UP_DUE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "sfollowDue",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DATE_FOLLOW_UP_DUE"
            },
            {
                "id":                "surveyType",
                "elementType":       "input",
                "displayLabelID":    "SURVEY_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSource":    this.smRecord,
                "bindValue":         "surveyType",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "SURVEY_TYPE"
            },
            {
                "id":                "sfollowDone",
                "elementType":       "tipDate",
                "displayLabelID":    "DATE_FOLLOW_UP_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "sfollowDone",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DATE_FOLLOW_UP_COMPLETED"
            },
            {
                "id":                "surveyReq",
                "elementType":       "input",
                "displayLabelID":    "SURVEY_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         1,
                "dataSource":    this.smRecord,
                "bindValue":         "surveyReq",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "SURVEY_REQUIRED"
            },
            {
                "id":                "certificationFlag",
                "elementType":       "checkbox",
                "displayLabelID":    "CERTIFIED_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "certificationFlag",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "CERTIFIED_SUPPLIER"
            },
            {
                "id":                      "comments",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "SM_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.smRecord,
                "bindValue":               "comments",
                "width":                   "col-md-12", //default is 'col-xs-12 col-sm-6 col-md-4'
                "attachmentSettings":  this.commentsAttachSettings,
                "attachmentSaveEvent": this.saveCommentsAttachments.bind(this),
                "ngChangeEvent":       this.updateCommentsText.bind(this),
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }

        ]);

        this.auditResultsView.set([
            {
                "id":                "amsn",
                "elementType":       "number",
                "displayLabelID":    "SEQUENCE_NUMBER",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "amsn",
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "SEQUENCE_NUMBER"
            },
            {
                "id":                "pcntMaxWeighted",
                "elementType":       "input",
                "displayLabelID":    "PERCENT_MAX_WEIGHTED_SCORE",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "pcntMaxWeighted",
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "PERCENT_MAX_WEIGHTED_SCORE"
            },
            {
                "id":                "pcntPassed",
                "elementType":       "number",
                "displayLabelID":    "PERCENT_QUANTITY_PASSED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "pcntPassed",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "PERCENT_QUANTITY_PASSED"
            }
    ]);
        if (this.isFromSupplierCategoryUIConfig() && this.supplierCategoryDomain) {
            [ ...this.criticalView(),
                ...this.auditResultsView()
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.supplierCategoryDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    dataModified(): void {
        this.domain.dataEdited = true;
    }

    initAttachmentBars(): void {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    saveData(acceptWarning?: boolean): void {
        if (!this.validateRequiredField()) {
            this.drawRedBorders();
            return;
        }
        this.validateApprovalClass().then(isValid => {
            if (!isValid) {
                return;
            }

            let smRecordParams: VendorSurveyCreateOrUpdateRequestDTO = lodash.cloneDeep(this.smRecord);
            this.formatDateForDB(smRecordParams);
            smRecordParams.siteCode = this.domain.getCurrentSiteCode();
            smRecordParams.supplier = this.domain.getCurrentSupplierNumber();
            smRecordParams.businessUnit = this.domain.getSupplierBusinessUnit();
            smRecordParams.manageSupplierBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false;
            smRecordParams.defaultBusinessUnitSiteCode = this.userData.businessUnitObj.defaultSiteCode;
            smRecordParams.srCategory = this.domain.srSetup.srCategory;
            smRecordParams.acceptWarning = acceptWarning;
            this.smSurveyResultsService.saveSurveyRecord(smRecordParams)
                .subscribe(data => {
                    let message = data.message;
                    if (message) {
                        if (data.validationFailed) {
                            this.handleValidationErrors(data.message);
                        } else {
                            if (message.indexOf("exception") >= 0) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.lang()[message];
                            }
                            this.showWarningMessage(this.warningMessage);
                        }             
                    } else {
                        this.updateDmWhereUsedList();
                        this.saveCustomElementsData(data.smRecord, false).then(() => {
                            this.eraseRedBorders();
                            this.domain.dataEdited = false;
                            this.loadSurveyResults();
                        });
                    }
                    this.smRecord.isCommentsRevised = "F";
                    this.smRecord.isAttachmentRevised = "F";
                });
        });
    }

    /**Validate required fields */
    validateRequiredField(): boolean {
        let isValid = true;
        const isSiteCodeRequired = this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' && !this.userData.businessUnitObj.defaultSiteCode;
        if (isSiteCodeRequired && !this.domain.currentSiteCode) {
            isValid = false;
        }
        this.criticalView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        if (!this.smRecord.skipLotUseSupplier) {
            isValid = false;
        }
        if (!isValid) {
            if (isSiteCodeRequired && !this.domain.currentSiteCode) {
                this.warningMessage = this.lang()['PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING'];
            } else {
                this.warningMessage = this.lang()['ENTER_REQUIRED_FIELDS'];
            }
            this.showWarningMessage(this.warningMessage);
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders(): void {
        if (this.lookUpUIElementById.get("certificationFlag").isRequired && !this.smRecord.certificationFlag) {
            this.lookUpUIElementById.get("certificationFlag").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("certificationFlag").drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders(): void {
        this.lookUpUIElementById.get("certificationFlag").drawRedBorder = false;
    }

    /** Load default UI layout. Layout saving feature is not available for this screen */
    loadUILayout(): Promise<any> {
        let srCategory = this.isFromSupplierCategoryUIConfig() ?
            lodash.get( this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory') : this.domain.srSetup.srCategory;
        let typeRev = this.isFromSupplierCategoryUIConfig() ?
            lodash.get( this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev') : this.domain.srSetup.srCategoryRev;
        if (this.supplierCategoryDomain && this.supplierCategoryDomain.isCategoryCreating) {
            srCategory = "";
            typeRev = 0;
        }
        this.defaultUiFields();
        return this.loadCustomElements().then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   'smSurveyResults',
                "typeCode":     srCategory,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView, uiLayoutObj.auditResultsView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.adminDrawerView(), this.auditResultsView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.auditResultsView) {
                            this.auditResultsView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.auditResultsView, this.auditResultsView(), allSavedElements, allDefaultElements));
                        }
                    }
                } else {
                    this.defaultUiFields();
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }

                this.assingViewDataSources(this.criticalView(), this.adminDrawerView(), this.auditResultsView());
                let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView(), this.auditResultsView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                if (this.isSmViewOnly) {
                    this.setScreenViewOnly();
                }
                this.applyMenuItemAccess();
                $('#comments').attr('contenteditable', !this.lookUpUIElementById.get("comments").isReadOnly ? "true": "false");
                if (this.isFromSupplierCategoryUIConfig()) {
                    this.uiConfigSetup();
                }
                this.loadCustomElementsData(this.smRecord, false);
                this.updateViews();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                this.refreshDataSource.update(v => v + 1);
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.auditResultsView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    getSrSetupAndSaveConfiguration(categoryInfo): void {
        this.getSrSetupRecord(categoryInfo).then(data => {
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory = data;
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.saveConfiguration();
        });
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();
        let srCategory = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory');
        let typeRev = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev');

        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
        let auditResultsView = uiLayoutUtils.getViewWithoutDataSources(this.auditResultsView(), true);

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView, "auditResultsView": auditResultsView };
        let uiLayoutString: string = JSON.stringify(uiLayout);  //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     srCategory,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                this.showWarningMessage(this.warningMessage);
            }
        });
    }

    updateViews(): void {
        this.assingViewDataSources(this.criticalView(), this.adminDrawerView(), this.auditResultsView());
    }

    emptySiteInfo(): void {
        // SurveyResultsTab
        this.smRecord.supplier = '';
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = '';
        this.smRecord.GVendorSurveyPk = 0;
        this.smRecord.surveyLast = null;
        this.smRecord.surveyNext = null;
        this.smRecord.surveyType = '';
        this.smRecord.surveyReq = '';
        this.smRecord.surveyBy = '';
        this.smRecord.sfollowDue = null;
        this.smRecord.sfollowDone = null;
        this.smRecord.appClass = '';
        this.smRecord.certificationFlag = 'F';
        this.smRecord.amsn = 0;
        this.smRecord.pcntMaxWeighted = 0;
        this.smRecord.pcntPassed = 0;
        this.smRecord.surveyMtsn = 0;
        this.smRecord.attachmentGrp = 0;
        this.smRecord.skipLotUseSupplier = 'F';
        this.smRecord.isCommentsRevised = 'F';
    }

    setDefaultValues(): void {
        this.smRecord.certificationFlag = 'F';
        this.smRecord.attachmentGrp = 0;
        this.smRecord.skipLotUseSupplier = 'F';
        this.setHeaderInfo(this.smRecord);
    }

    clearFields(): void {
        this.emptySiteInfo();
        this.setDefaultValues();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
        this.smRecord.isCommentsRevised = "F";
    }

    loadMemoText(): void {
        let memoRequestDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.smRecord.surveyMtsn,
            "businessUnit": this.smRecord.businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.supplierMasterService.getMemo(memoRequestDto)
                .subscribe(data => {
                    this.smRecord.comments = data.text;
                });
        } else {
            this.smRecord.comments = '';
        }
    }

    saveCommentsAttachments(attachmentGrp): void {
        this.smRecord.attachmentGrp = attachmentGrp;
        this.smRecord.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCommentsText(): void {
        console.log("updateCommentsText");
        this.smRecord.isCommentsRevised = "T";
        this.dataModified();
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDateForDB(smRecordParams: VendorSurveyCreateOrUpdateRequestDTO): void {
        smRecordParams.surveyLast = smRecordParams.surveyLast ? dateToFrmtDate(smRecordParams.surveyLast) : null;
        smRecordParams.surveyNext = smRecordParams.surveyNext ? dateToFrmtDate(smRecordParams.surveyNext) : null;
        smRecordParams.sfollowDue = smRecordParams.sfollowDue ? dateToFrmtDate(smRecordParams.sfollowDue) : null;
        smRecordParams.sfollowDone = smRecordParams.sfollowDone ? dateToFrmtDate(smRecordParams.sfollowDone) : null;
    }

    formatDateForScreen(): void {
        this.smRecord.surveyLast = this.smRecord.surveyLast ? frmtDateToDate(this.smRecord.surveyLast) : null;
        this.smRecord.surveyNext = this.smRecord.surveyNext ? frmtDateToDate(this.smRecord.surveyNext) : null;
        this.smRecord.sfollowDue = this.smRecord.sfollowDue ? frmtDateToDate(this.smRecord.sfollowDue) : null;
        this.smRecord.sfollowDone = this.smRecord.sfollowDone ? frmtDateToDate(this.smRecord.sfollowDone) : null;
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView(), this.auditResultsView() ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    drilldownSurveyBy(): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(this.smRecord.surveyBy, this.lang().SURVEY_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        });
    }

    openSurveyApprovalFind(): void {
        this.surveyApprovalFindForm.loadComponent().then(element => {
             element.showFindForm();
        })
     }
 
     surveyApprovalFindFormGridClickOK(selectedRow): void {
         if (selectedRow != null) {
            this.smRecord.appClass = selectedRow[0].appClass;
            this.dataModified();
            this.refreshDataSource.update(v => v + 1);
         }
     }

    validateApprovalClass(): Promise<any> {
        let params: FindFormSurveyApprovalListRequestDTO = {
            "appClass":     this.smRecord.appClass,
            "businessUnit": this.userData.businessUnit
        };

        return firstValueFrom( this.smSurveyResultsService.findSurveyApprovalList(params)).then(data => {
            let warningMessage = null;
            if (data.message) {
                warningMessage = data.message;
            } else if (!data.surveyApprovalList || data.surveyApprovalList.length == 0) {
                warningMessage = "PLEASE_ENTER_VALID_SURVEY_APPROVAL_CLASS";
            }

            if (!isNullOrEmptyString(warningMessage)) {
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                    this.doFocus("appClass");
                });
                return false;
            }
            return true;
        });
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp
                };
            });
            this.commentsAttachSettings = {
                ...this.commentsAttachSettings,
                attachmentGrp: this.smRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, null, "Survey Results Comments", this.domain.currentSupplier.supplier)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.commentsAttachSettings],
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }

    openLoginIdFindForm(): void {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent): void {
            if (selectedRowsData && selectedRowsData.length > 0) {
                this.smRecord.surveyBy = selectedRowsData[0].loginId;
                this.dataModified();
                this.refreshDataSource.update(v => v + 1);
            }
    }

    handleValidationErrors(message: string): Record<string, string> {
        let errorAndWarningMessageObj: Record<string, string> = super.handleValidationErrors(message);
        let errorMessage: string = errorAndWarningMessageObj['errorMessage'];
        let warningMessage: string = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
        return errorAndWarningMessageObj;
    }

    /** Disable and enable field based on SM type */
    enableDisableField(): void {
        let smType: any = this.domain.srSetup;
        if (smType) {
            this.setElementState("surveyBy", "F", smType.surveyByValidate, "F");
        }
    }

    /** Set element state based on SM type */
    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string): void {
        if (readOnlyValue == 'T' || this.isSmViewOnly) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
            if(this.lookUpUIElementById.get(element).attachmentSettings){
                this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = true;
            }
        }
        
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V";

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
                this.lookUpUIElementById.delete(element)
                elmentToMove.isVisible = true;
                elmentToMove.isValidationIconDisabled = true;
                this.criticalView.set(this.criticalView().filter((el) => {
                    return el.id != element;
                }));
                this.auditResultsView.set(this.auditResultsView().filter((el) => {
                    return el.id != element;
                }));
                this.adminDrawerView.update(arr => [...arr, elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    setTypeCodes(): void {
        if (this.lookUpUIElementById) {
            this.lookUpUIElementById.get("surveyBy").validationType = this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.surveyByValidate;
        }
    }

    cleanup( eventType?: CleanUpEvents, transitionInfo ?: StateTransitionInfo ): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (transitionInfo) {
                    if (this.isFromSupplierCategoryUIConfig() && !this.supplierCategoryDomain.saveDataDisable) {
                        this.showWarningMessage("SAVE_DATA_WARNING");
                        return false;
                    }
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (this.domain.dataEdited) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        doLogout = false;
                        let warningMessage = this.lang().WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                                            this.domain.dataEdited = false;
                                            this.domain.isCreating = false;
                                            this.navigate([this.goingToStateWithoutSaving]);
                                        });
                                    }
                                }
                            });
                            return false;
                        break;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return true;
    }
}