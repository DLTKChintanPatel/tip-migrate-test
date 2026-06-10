import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild, viewChildren, effect } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqRecord } from "src/sm_client/app/common/dataservice/domain/apqRecord.model";
import { ApqTaskPlan } from "src/sm_client/app/common/dataservice/domain/apqTaskPlan.model";
import { ApqCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqCreateOrUpdateRequestDTO.model";
import { ApqTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTaskPlanListRequestDTO.model";
import { AssigneeRecordDataDTO } from "src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { LoadLayoutResponseDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmpty, objectIsEmpty, isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { TipQaDropDownSelectOptions, TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { AdvProductQualityDomain, ExtendedApqRecord } from "../advProductQuality.domain";
import { AdvProductQualityService } from "../advProductQuality.svc";
import { AdvProductQualityCommonController } from "../advProductQualityCommon.controller";
import { ApqTypeDomain } from "../apqAdministration/moduleSetup/apqType/apqType.domain";
import { ApqProcessingService } from "./apqProcessing.svc";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { TipValidationTypeInfoComponent } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";

interface ApqProcessingRecord extends ExtendedApqRecord {
    riskAssessmentComment?: string;
    processingComment?: string;
    riskAssessmentLevelList?: TipQaDropDownSelectOptions[];
    categoryList?: TipQaDropDownSelectOptions[];
    scheduleStatusList?: TipQaDropDownSelectOptions[];
}

@Component({
    selector: 'apq-processing',
    templateUrl: './apqProcessing.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipZoomMemoFormComponent,
        ReassigneeFindFormComponent,
        TipInfoDrilldownComponent,
        DataSegmentFindFormComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipValidationTypeInfoComponent
    ]
})
export class ApqProcessingComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    // ✨ SIGNALS: Main data record
    apqRecord = signal<ApqProcessingRecord>({} as ApqProcessingRecord);

    // ✨ SIGNALS: UI Views
    standardView = signal<TipQaUiElement[]>([]);
    riskAssessmentView = signal<TipQaUiElement[]>([]);

    // ✨ SIGNALS: Loading flags
    receiving = signal<boolean>(false);
    updating = signal<boolean>(false);

    // ✨ SIGNALS: DevExtreme refresh trigger (inherited from base class)
    // refreshDataSource is already defined in AdvProductQualityCommonController

    // Configuration objects (not signals - static config)
    processingCommentAttachSettings: TipAttachmentSettings;
    riskAssessmentAttachSettings: TipAttachmentSettings;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsRiskAssessmentView: TipUiSortableOptions;
    thisContext: any;

    // ✨ NEW: viewChildren() signal
    elementComponentList = viewChildren(TipQaUiSignalComponent);

    // ✨ NEW: viewChild() signals
    adminUiDrawerView = viewChild(TipAdminUiDrawerComponent);
    reassignFindFormView = viewChild(ReassigneeFindFormComponent);
    infoDrillDownView = viewChild(TipInfoDrilldownComponent);
    dataSegmentFindFormView = viewChild(DataSegmentFindFormComponent);
    zoomMemoFormView = viewChild(TipZoomMemoFormComponent);

    // ✨ Keep LazyLoadedChildHelper for backward compatibility
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    constructor(public angularDataService: AngularDataService, public navigationService: NavigationService, public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public advProductQualityService: AdvProductQualityService, private apqProcessingService: ApqProcessingService, public apqTypeDomain: ApqTypeDomain, router: Router) {
        super( 'apqProcessing', angularDataService, navigationService, domain, tipSharedService, notificationService, advProductQualityService, router);
        this.isFromUIConfig = false;
        this.domain.currentTab = this.name;
        this.thisContext = this;

        // ✨ Setup effects for lazy-loaded components
        this.setupLazyLoadedComponentEffects();

        // ✨ Setup effect for admin UI drawer
        this.setupAdminUiDrawerEffect();
    }

    /**
     * ✨ Setup effects to sync viewChild signals with LazyLoadedChildHelper
     */
    private setupLazyLoadedComponentEffects(): void {
        // Effect for ReassignFindForm
        effect(() => {
            const component = this.reassignFindFormView();
            if (component) {
                this.reassignFindForm.componentSetter(component);
            }
        });

        // Effect for InfoDrillDown
        effect(() => {
            const component = this.infoDrillDownView();
            if (component) {
                this.infoDrillDownComponent.componentSetter(component);
            }
        });

        // Effect for DataSegmentFindForm
        effect(() => {
            const component = this.dataSegmentFindFormView();
            if (component) {
                this.dataSegmentFindForm.componentSetter(component);
            }
        });
    }

    /**
     * ✨ Setup effect for admin UI drawer initialization
     */
    private setupAdminUiDrawerEffect(): void {
        effect(() => {
            const component = this.adminUiDrawerView();
            if (component) {
                component.handleAdminUIPaneOpenClose('APQProcessingParentId', false);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        if (this.navigationService.getCurrentState().name?.includes('apqtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.apqRecord.set({} as ApqProcessingRecord);
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }

        this.subscribeToEventQueueService(this.domain, "APQ_RECORD_CHANGED", () => {
            this.initializeApqProcessingFields();
        });

        this.subscribeToEventQueueService(this.domain, "MAKE_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_APQ", () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, 'APQ_TYPE_RECORD_CHANGED', (recordSaved) => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            if (recordSaved.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, 'CANCEL_APQ_TYPE_CHANGES', () => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "APQ_SHOW_HISTORY_CHANGED", () => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.initializeApqProcessingFields();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeApqProcessingFields();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "apqTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            // Skip the task-plan fetch in UI Config (no apqsn; it rejects and skipped the setup below, hiding the validation icons).
            const taskPlanPromise = this.isFromUIConfig ? Promise.resolve() : this.getApqTaskPlanList();
            taskPlanPromise.then(()=>{
                this.initUISortingOptions();
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView());
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.riskAssessmentView());
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView());
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
                this.enableDisableField();
                this.setBackgroundColorForScheduleStatus();
                if (this.isFromUIConfig) {
                    this.apqRecord.set({} as ApqProcessingRecord);
                    this.uiConfigSetup();
                } else {
                    this.loadCustomElementsData(this.apqRecord());
                    this.loadMemoTextOfProcessingTab();
                    this.getAllAttachments();
                }
                if (this.isProcessingViewOnly()) {
                    this.setScreenViewOnly();
                }
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                this.subscribeForRecordLockNotification();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.riskAssessmentView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isProcessingViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isApqStatusNewOrWp();
    }

    isApqStatusNewOrWp() {
        return (this.domain.getApqRecord() && [ 'NEW', 'WP' ].includes(this.domain.getApqRecord().apqStatus));
    }

    isTaskPlanningDisable() {
        let isInvalidStatus = this.domain.getApqRecord() && this.domain.getApqRecord().apqStatus == 'NEW';
        if(isNullOrUndefined(isInvalidStatus)) {
            return true;
        }
        return isInvalidStatus;
    }

    isApqStatusWp() {
        return (this.domain.getApqRecord() && this.domain.getApqRecord().apqStatus == 'WP');
    }

    isViewOnlyForNewStatus() {
        return (this.isProcessingViewOnly() || !this.isApqStatusWp());
    }

    getApqRecordForProcessing() {
        this.apqRecord.set(lodash.cloneDeep(this.domain.getApqRecord() ? this.domain.getApqRecord() : {}) as ApqProcessingRecord);
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView(), this.standardView(), this.riskAssessmentView() ];
    }

    initAttachmentBars () {
        this.processingCommentAttachSettings = {
            "isViewOnly":          this.isProcessingViewOnly(),
            "moduleType":          "APQ",
            "canInsertAttachment": !this.isProcessingViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.riskAssessmentAttachSettings = {
            "isViewOnly":          this.isViewOnlyForNewStatus(),
            "moduleType":          "APQ",
            "canInsertAttachment": !this.isViewOnlyForNewStatus(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.processingCommentAttachSettings );
        this.setupAttachBars( this.riskAssessmentAttachSettings );
    }

    /** Disable and enable field based on APQ type */
    enableDisableField() {
        if (this.domain.getApqType()) {
            this.setElementState("owner", "F", this.domain.getApqType().ownerValidate);
        }
    }

    setElementState(element: string, readOnlyValue: string, validateValue: string) {
        let uiElement = this.lookUpUIElementById.get(element);
        if (!uiElement) {
            return;
        }
        uiElement.isReadOnly = (readOnlyValue == 'T');
        uiElement.validationType = validateValue;
        uiElement.isRequired = validateValue == 'V';
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        // activateTypeCodeSetup() mutates typeCodeSetup in place; bump refreshDataSource so the OnPush components re-render and show the icons.
        this.refreshDataSource.update(val => !val);
    }

    activateTypeCodeSetup() {
        uiLayoutUtils.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {
        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateApqType.bind(this));
    }

    updateApqType() {
        if (this.isWebAdminAndFromUiConfig() && this.apqTypeDomain && !this.apqTypeDomain.isScreenReadOnly) {
            // Rebuild the lookup map from the current views so we read the just-toggled element (not stale/orphaned objects from a prior rebuild).
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.removeFieldsFromAdminDrawerView();
            this.updateCustomElementsValidations();
            this.apqTypeDomain.recordEdited = true;
            this.apqTypeDomain.saveDataDisable = false;
            this.domain.getApqType().ownerValidate = this.lookUpUIElementById.get("owner").validationType;
        }
    }

    loadUILayout() {
        this.initAttachmentBars();
        this.defaultUiFields();
        if (!objectIsEmpty(this.domain.getApqType()) && this.domain.getApqType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getApqType().type,
                    "typeRev":      this.domain.getApqType().typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
                        // this.domain.uiLayout = result;                         
                        if (uiLayoutObj) {
                            // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                        }
                    }
                    return result;
                });
            });
        }
        return Promise.resolve({} as LoadLayoutResponseDTO);
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView, uiLayoutObj.riskAssessmentView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView(), this.standardView(), this.riskAssessmentView() ]);
        let viewList = [ 'adminDrawerView', 'standardView', 'riskAssessmentView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
        this.resetSegmentLabelEditEnabled([ this.adminDrawerView(), this.standardView(), this.riskAssessmentView() ]);
    }

    mergeUiLayout(viewName, uiLayoutObj, allSavedElements, allDefaultElements) {
        if (uiLayoutObj[viewName]) {
            this[viewName].set(uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName](), allSavedElements, allDefaultElements));
        }
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();

        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
        let riskAssessmentView = uiLayoutUtils.getViewWithoutDataSources(this.riskAssessmentView(), true);
        let uiLayout = { "adminDrawerView": adminDrawerView, "standardView": standardView, "riskAssessmentView": riskAssessmentView };
        let uiLayoutString = JSON.stringify(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getApqType().type,
            "typeRev":      this.domain.getApqType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSortableOptionsProperties(viewName): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving.set(true);
            },
            "update": () => {
                if (this.receiving()) {
                    this[viewName]().map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving.set(false);
                }
                this.updating.set(true);
            },
            "stop": () => {
                if (this.updating()) {
                    this.updateApqType();
                }
                this.updating.set(false);
            }
        };
    }

    disableSortableOptions() {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsStandardView = {
            "disabled": true
        };
        this.sortableOptionsRiskAssessmentView = {
            "disabled": true
        };
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        this.sortableOptionsRiskAssessmentView = this.getSortableOptionsProperties('riskAssessmentView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the screen in view only mode */
    setScreenViewOnly() {
        uiLayoutUtils.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeApqProcessingFields() {
        this.getApqRecordForProcessing();
        this.getScheduleStatusList();
        this.getCategoryList();
        this.getRiskAssessmentLevelList();
        this.initializeUILayout();
    }

    getScheduleStatusList() {
        this.apqRecord().scheduleStatusList = [
            {
                "id":       'Green',
                "name":     'Green',
                "disabled": this.domain.getApqType() && this.domain.getApqType().scheduleAutomation == "A"
            },
            {
                "id":       'Red',
                "name":     'Red',
                "disabled": this.domain.getApqType() && this.domain.getApqType().scheduleAutomation == "A"
            },
            {
                "id":       'Suspended',
                "name":     'Suspended',
                "disabled": false
            },
            {
                "id":       'Yellow',
                "name":     'Yellow',
                "disabled": false
            }
        ];
    }

    getCategoryList() {
        this.apqRecord().categoryList = this.domain.getCategoryList()
            .map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }))
            .sort((item1, item2) => item1.name.localeCompare(item2.name));
    }

    getRiskAssessmentLevelList() {
        this.apqRecord().riskAssessmentLevelList = this.domain.getRiskAssessmentLevelList().map(item => ({
            id: item,
            name: item 
        }));
    }

    loadMemoTextOfProcessingTab() {
        this.apqRecord().processingComment = null;
        this.apqRecord().riskAssessmentComment = null;
        this.getMemoTextByMtsn(this.apqRecord().processingMtsn).then(data => {
            this.apqRecord().processingComment = data.text;
            this.refreshDataSource.update(val => !val);
        });

        this.getMemoTextByMtsn(this.apqRecord().riskMtsn).then(data => {
            this.apqRecord().riskAssessmentComment = data.text;
            this.refreshDataSource.update(val => !val);
        });
    }

    getAllAttachments() {
        this.processingCommentAttachSettings.attachmentGrp = this.apqRecord().processingAttachGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.apqRecord().riskAttachmentGrp;
    }

    getReadOnlyApqRecordOnThisScreen() {
        return lodash.cloneDeep(this.apqRecord());
    }

    saveData(userAcceptedAllWarnings?) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let apqRecordParams: ApqCreateOrUpdateRequestDTO = {
            "apqRecord":                 this.getReadOnlyApqRecordOnThisScreen() as ApqRecord,
            "isCreating":                this.domain.isApqCreating(),
            "isUpdating":                this.domain.isApqUpdating(),
            "isDeleting":                false,
            "userAcceptedAllWarnings":   userAcceptedAllWarnings,
            "businessUnit":              this.userData.businessUnit,
            "conditions":                this.getListQueryConditions(),
            "processingCommentText":     this.apqRecord().processingComment,
            "riskAssessmentCommentText": this.apqRecord().riskAssessmentComment
        };
        this.formatDatesToString(apqRecordParams.apqRecord);

        this.advProductQualityService.saveOrUpdateApqRecord(apqRecordParams).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.updateDmWhereUsedList();
				let apqData = data?.apqData?.apqRecord ? lodash.cloneDeep(data.apqData.apqRecord) : this.domain.getApqRecord();
                this.saveCustomElementsData(apqData)
                    .then(() => {
                    this.saveDataCompleted(data.apqData, data.apqListRow, apqRecordParams.isCreating);
                    this.apqRecord.set(lodash.cloneDeep(this.domain.getApqRecord()) as ApqProcessingRecord);
                    this.initializeApqProcessingFields();
                });
            }
        });
    }

    validateRequiredCustomFields() {
        let viewList = [ 'standardView', 'riskAssessmentView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrors(message) {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
        return errorAndWarningMessageObj;
    }

    openPersonApprovalGroupModal() {
        this.reassignFindForm
            .loadComponent()
            .then((element) => {
                element.showPersonApprovalFindForm(false);
            });
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]) {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp) {
                this.apqRecord().owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.apqRecord().owner = selectedRows[0].loginId;
            }
            this.dataModified();
        }
    }

    saveProcessingCommentAttachments (attachmentGrp) {
        this.apqRecord().processingAttachGrp = attachmentGrp;
        this.apqRecord().isProcessingAttachRevised = 'T';
        this.dataModified();
    }

    updateProcessingCommentText () {
        this.apqRecord().isProcessingTextRevised = 'T';
        this.dataModified();
    }

    saveRiskAssessCommentAttachments (attachmentGrp) {
        this.apqRecord().riskAttachmentGrp = attachmentGrp;
        this.apqRecord().isRiskAttachmentRevised = 'T';
        this.dataModified();
    }

    updateRiskAssessCommentText () {
        this.apqRecord().isRiskTextRevised = 'T';
        this.dataModified();
    }

    setBackgroundColorForScheduleStatus() {
        let key = this.apqRecord ? this.apqRecord().scheduleStatus : null;
        switch (key) {
            case 'Green':
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'tip-green-background apq-schedule-status';
                break;
            case 'Yellow':
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'tip-yellow-background apq-schedule-status';
                break;
            case 'Red':
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'tip-red-background-dropdown apq-schedule-status';
                break;
            case 'Suspended':
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'tip-orange-background-dropdown apq-schedule-status';
                break;
            default:
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'apq-schedule-status';
                break;
        }
    }

    scheduleStatusChanged() {
        this.setBackgroundColorForScheduleStatus();
        this.dataModified();
    }
    
    addDataSegment() {
        this.dataSegmentFindForm.loadComponent()
            .then(element => super.addDataSegment(element))
    }

    removeFieldsFromAdminDrawerView() {
        let removableFields = this.getRemovableFieldsFromAdminDrawer();
        let removeElement = this.adminDrawerView().find(item => Object.keys(removableFields).includes(String(item.id)));
        let index = this.adminDrawerView().indexOf(removeElement);
        if (!isNullOrEmpty(removeElement) && index > -1) {
            this.adminDrawerView.update(list => list.toSpliced(index, 1));
            this[removableFields[removeElement.id]].push(removeElement);
        }
    }

    getRemovableFieldsFromAdminDrawer() {
        return {
            'dueDate':             'standardView',
            'category':            'standardView',
            'riskAssessmentLevel': 'riskAssessmentView'
        };
    }

    setResetRiskAssessment () {
        let shouldUpdateRiskCompletedFieldPromise = Promise.resolve(true);
        if (this.apqRecord().riskCompleted == 'T') {
            shouldUpdateRiskCompletedFieldPromise = this.isValidForRiskComplete();
        }
        shouldUpdateRiskCompletedFieldPromise
            .then(updateAllowed => {
                if (!updateAllowed) {
                    this.apqRecord().riskCompleted = this.apqRecord().riskCompleted == "T" ? "F" : "T";
                } else {
                    this.apqRecord().riskCompletedBy = this.apqRecord().riskCompleted == 'T' ? this.userData.loginId : null;
                    this.setDateRiskCompleted();
                    this.dataModified();
                }
            });
    }

    getApqTaskPlanList() {
        let params: ApqTaskPlanListRequestDTO = {
            "apqsn":        this.apqRecord().apqsn,
            "businessUnit": this.apqRecord().businessUnit
        };
        return firstValueFrom(this.apqProcessingService.getApqTaskPlanList(params))
            .then(data => {
                this.domain.apqTaskPlanGridData.set(data.apqTaskPlanList ? data.apqTaskPlanList : []);
            });
    }

    setDateRiskCompleted() {
        if (this.apqRecord().riskCompleted == 'F') {
            this.apqRecord().dateRiskCompleted = null;
        } else {
            this.angularDataService.getCurrentDBTime()
                .subscribe(data => {
                    if (data.currentDate) {
                        this.apqRecord().dateRiskCompleted = frmtDateToDate(data.currentDate);
                    }
                });
        }
    }

    isValidForRiskComplete() {
        let errorMessage = '';
        if (this.isNotCompletedTaskPlanExist(this.domain.apqTaskPlanGridData()) || this.isNotTaskPlansApproved(this.domain.apqTaskPlanGridData())) {
            errorMessage += this.getVariMessage('RISK_ASSESMENT_CANNOT_COMPLETED_AS_TASK_PLAN_NOT_COMPLETED_OR_APPROVED') + '\n';
            this.focusId = 'riskCompleted';
        }
        if (!this.isTaskExist(this.domain.apqTaskPlanGridData())) {
            errorMessage += this.getVariMessage('RISK_ASSESSMENT_CANNOT_BE_COMPLETED_AS_NO_TASK_PLAN_EXISTS') + '\n';
            this.focusId = 'riskCompleted';
        }
        if (!isNullOrEmpty(errorMessage)) {
            return this.showWarningMessage(errorMessage).then(res => {
                if(res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    return Promise.resolve(false);
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    isNotCompletedTaskPlanExist(apqTaskPlanList: ApqTaskPlan[]) {
        return apqTaskPlanList.filter(item => item.taskComplete != 'T').length > 0;
    }

    isNotTaskPlansApproved(apqTaskPlanList: ApqTaskPlan[]) {
        return lodash.find(apqTaskPlanList, (item) => {
            return item.approvalRequired == 'T' && isNullOrEmpty(item.dateApproved);
        }) != undefined;
    }

    drilldownRevisedBy() {
        this.showInfoDrilldownFrom(this.apqRecord().whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: number, fieldData2?: string) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            this.infoDrillDownComponent
                .loadComponent()
                .then(element => {
                    let params: InfoDrilldownRequestDTO = {
                        "drilldownValue":  fieldData,
                        "drilldownValue2": fieldData2,
                        "businessUnit":    this.userData.businessUnit,
                        "drilldownType":   type
                    };
                    element.showInfoDrilldown(caption, params);
                })
        }
    }

    isTaskExist(apqTaskPlanList: ApqTaskPlan[]) {
        return apqTaskPlanList.length > 0;
    }

    defaultUiFields() {
        this.adminDrawerView.set([]);
        this.standardView.set([
            {
                "id":                      "dueDate",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           true,
                "dataSource":          this.apqRecord(),
                "bindValue":               "dueDate",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "apqExtension",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.apqRecord(),
                "bindValue":               "apqExtension",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXTENSION"
            },
            {
                "id":                      "scheduleStatus",
                "elementType":             "dropdownWithDisabledOptions",
                "displayLabelID":          "SCHEDULE_STATUS",
                "isVisible":               true,
                "isRequired":              false,
                "isReadOnly":              false,
                "dataSource":          this.apqRecord(),
                "bindValue":               "scheduleStatus",
                "dropdownselection":       "scheduleStatusList",
                "ngChangeEvent":       this.scheduleStatusChanged.bind(this),
                "cssClass":                "apq-schedule-status",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SCHEDULE_STATUS"
            },
            {
                "id":                      "category",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource":          this.apqRecord(),
                "bindValue":               "category",
                "dropdownselection":       "categoryList",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CATEGORY_CODE"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.apqRecord(),
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownRevisedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.apqRecord(),
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "owner",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.apqRecord(),
                "bindValue":               "owner",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openPersonApprovalGroupModal.bind(this),
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "OWNER"
            },
            {
                "id":                      "processingComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isProcessingViewOnly(),
                "attachmentSettings":  this.processingCommentAttachSettings,
                "attachmentSaveEvent": this.saveProcessingCommentAttachments.bind(this),
                "dataSource":          this.apqRecord(),
                "bindValue":               "processingComment",
                "width":                   "col-md-12",
                "ngChangeEvent":       this.updateProcessingCommentText.bind(this),
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "disableResize":           this.isProcessingViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ]);
        this.riskAssessmentView.set([
            {
                "id":                      "riskAssessmentComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "RISK_ASSESSMENT_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "attachmentSettings":  this.riskAssessmentAttachSettings,
                "attachmentSaveEvent": this.saveRiskAssessCommentAttachments.bind(this),
                "dataSource":          this.apqRecord(),
                "bindValue":               "riskAssessmentComment",
                "width":                   "col-md-12",
                "ngChangeEvent":       this.updateRiskAssessCommentText.bind(this),
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "disableResize":           this.isViewOnlyForNewStatus(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "riskCompletedBy",
                "elementType":             "input",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0009.29
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.apqRecord(),
                "bindValue":               "riskCompletedBy",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMPLETED_BY"
            },
            {
                "id":                      "riskAssessmentLevel",
                "elementType":             "dropdown",
                "displayLabelID":          "RISK_ASSESSMENT_LEVEL",
                "isVisible":               true,
                "isRequired":              this.isApqStatusWp(),
                "isReadOnly":              !this.isApqStatusWp(),
                "dataSource":          this.apqRecord(),
                "bindValue":               "riskAssessmentLevel",
                "dropdownselection":       "riskAssessmentLevelList",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RISK_ASSESSMENT_LEVEL"
            },
            {
                "id":                      "dateRiskCompleted",
                "elementType":             "date",
                "displayLabelID":          "DATE_RISK_ASSESSMENT_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0009.30
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.apqRecord(),
                "bindValue":               "dateRiskCompleted",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_COMPLETED"
            },
            {
                "id":                      "riskCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              !this.isApqStatusWp(),
                "isRequired":              this.isApqStatusWp(),
                "dataSource":          this.apqRecord(),
                "bindValue":               "riskCompleted",
                "ngChangeEvent":       this.setResetRiskAssessment.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RISK_ASSESSMENT_COMPLETED"
            }
    ]);
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView());
            uiLayoutUtils.disableValidationIcons(this.riskAssessmentView());
            uiLayoutUtils.disableValidationIcons(this.standardView());
        }
        if (this.isFromUIConfig && this.apqTypeDomain) {
            [ ...this.standardView(),
                ...this.riskAssessmentView()
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.apqTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.apqTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    openTaskPlanning() {
        this.navigate(['/app/advproductquality/apqtaskplan']);
    }

    updateDmWhereUsedList(): void {
        let processingCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "processingComment");
        if (processingCommentAttach) {
            const currentSettings = processingCommentAttach.settings();
            this.processingCommentAttachSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.apqRecord().processingAttachGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.apqRecord().apqPn,
                    null, "Comments", this.apqRecord().apqsn)
            };
        }
        let riskAssessmentCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "riskAssessmentComment");
        if (riskAssessmentCommentAttach) {
            const riskSettings = riskAssessmentCommentAttach.settings();
            this.riskAssessmentAttachSettings = {
                ...riskSettings,
                prevAttachGrp: riskSettings.attachmentGrp,
                attachmentGrp: this.apqRecord().riskAttachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.apqRecord().apqPn,
                    null, "Risk Assessment Comments", this.apqRecord().apqsn)
            };
        }
        this.getAllAttachments();

        // Update element references with complete settings
        // This ensures tip-qa-ui receives updated data when input signal triggers
        if (processingCommentAttach) {
            this.updateElementAttachmentSettings("processingComment", this.processingCommentAttachSettings);
        }
        if (riskAssessmentCommentAttach) {
            this.updateElementAttachmentSettings("riskAssessmentComment", this.riskAssessmentAttachSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        const settingsArray = [];
        if (processingCommentAttach) {
            settingsArray.push(this.processingCommentAttachSettings);
        }
        if (riskAssessmentCommentAttach) {
            settingsArray.push(this.riskAssessmentAttachSettings);
        }
        if (settingsArray.length > 0 && this.domain.allAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                settingsArray,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through standardView and riskAssessmentView to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        // Get current signal values
        const standardViewArray = this.standardView();
        const riskAssessmentViewArray = this.riskAssessmentView();

        const allViews = [
            { signal: this.standardView, array: standardViewArray },
            { signal: this.riskAssessmentView, array: riskAssessmentViewArray }
        ];

        // Search across all view arrays to find the element
        for (const view of allViews) {
            if (!view.array) continue; // Skip null/undefined arrays

            const elementIndex = view.array.findIndex(e => e && e.id === elementId);
            if (elementIndex !== -1) {
                // Found the element - create updated array with new settings
                const updatedArray = [...view.array];
                updatedArray[elementIndex] = {
                    ...updatedArray[elementIndex],
                    attachmentSettings: newSettings
                };
                // Update the signal with the new array
                view.signal.set(updatedArray);
                return; // Element updated, exit
            }
        }

        // Element not found in any view - log warning for debugging
        console.warn(`updateElementAttachmentSettings: Element "${elementId}" not found in any view array`);
    }
}