'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { FailureModeEffectsCommonController } from "../failureModeEffectsCommon.controller";
import { ExtendedFmeRecord, FailureModeEffectsDomain } from "../failureModeEffects.domain";
import { FailureModeEffectsService } from "../failureModeEffects.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { FmeTypeDomain } from "../fmeAdministration/moduleSetup/fmeType/fmeType.domain";
import { FmeProcessingService } from "./fmeProcessing.service";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiElement, TipQaUiElementId } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { FmeTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanListRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { FmeCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeCreateOrUpdateRequestDTO.model';
import { FmeRecord } from 'src/sm_client/app/common/dataservice/domain/fmeRecord.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipValidationTypeInfoComponent } from '../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';
import { Subscription } from 'rxjs';
import { FmeTaskPlanComponent } from '../fmeTaskPlan/fmeTaskPlan.component';

@Component({
    selector: 'fme-processing',
    templateUrl: './fmeProcessing.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipZoomMemoFormComponent,
        DataSegmentFindFormComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipQaUiComponent,
        TipValidationTypeInfoComponent,
        ReassigneeFindFormComponent,
        FmeTaskPlanComponent
    ]
})
export class FmeProcessingComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeRecord: ExtendedFmeRecord;
    processingCommentAttachSettings: TipAttachmentSettings;
    receiving: boolean;
    updating: boolean;
    standardView: TipQaUiElement[];
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    private routerSubscription: Subscription;

    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild(FmeTaskPlanComponent) fmeTaskPlanComponent: FmeTaskPlanComponent;
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormComponentInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }

    constructor(public fmeProcessingService: FmeProcessingService,
        public domain: FailureModeEffectsDomain,
        public failureModeEffectsService: FailureModeEffectsService,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public fmeTypeDomain: FmeTypeDomain,
        public router: Router) {
        super('fmeProcessing', failureModeEffectsService, domain, tipSharedService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;;
        this.isFromUIConfig = false;
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('fmetypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.fmeRecord = {};
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }


        this.subscribeToEventQueueService(this.fmeTypeDomain, "FME_TYPE_RECORD_CHANGED", (event) => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            let recordSaved = event.payload;
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeFmeProcessingFields();
        });

        this.subscribeToEventQueueService(this.fmeTypeDomain, 'CANCEL_FME_TYPE_CHANGES', () => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.SAVE_FME, () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.VALIDATE_REQUIRED_CUSTOM_FIELDS, (event) => {
            let args = event.payload;
            this.validateRequiredCustomFieldsOfProcessing(args.approvalOrLoginId);
        });

        this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.routerSubscription = this.router.events.pipe(
            filter(event => event instanceof NavigationEnd)
        ).subscribe((event: NavigationEnd) => {
            const currentUrl = event.urlAfterRedirects;
            if (currentUrl.includes('/failuremodeeffects/fmeprocessing')) {
                const previousUrl = this.tipSharedService.stateInfoService.getPreviousState();
                if (previousUrl && previousUrl.includes('/correctiveaction')) {
                    this.domain.dispatchEvent(this.BROADCAST_MESSAGES.FME_RECORD_CHANGED);
                }
            }
        });

        this.domain.currentTab = this.name;
        if (this.domain.editAfterNavigation) {
            this.domain.editAfterNavigation = false;
            this.dataModified();
        }
    }

    ngOnDestroy(): void {
        if (this.routerSubscription) {
            this.routerSubscription.unsubscribe();
        }
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.isFromUIConfig && this.userData.isWebAdmin) {
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer.handleAdminUIPaneOpenClose("FMEProcessingParentId", false);
        }
        this.initializeFmeProcessingFields();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "fmeTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout() {
        this.initAttachmentBars();
        this.loadUILayoutForProcessing().then(()=> {
            this.disableAllValidationIcons();
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView);
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            this.setBackgroundColorForScheduleStatus();
            if (this.isFromUIConfig) {
                this.fmeRecord = {};
                uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.fmeRecord);
                this.loadMemoTextOfProcessingTab();
                this.getAllAttachments();
            }
            if (this.isProcessingViewOnly()) {
                this.setScreenViewOnly();
            }
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
        });
    }

    getAllAttachmentBarSettings (): TipAttachmentSettings[] {
        let attachmentSettingsArray: TipAttachmentSettings[] = [];
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isProcessingViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isFmeStatusNewOrWp();
    }

    isFmeStatusNewOrWp() {
        return (this.domain.getFmeRecord() && [ 'NEW', 'WP' ].includes(this.domain.getFmeRecord().fmeStatus));
    }

    isFmeStatusWp() {
        return (this.domain.getFmeRecord() && this.domain.getFmeRecord().fmeStatus == 'WP');
    }

    isViewOnlyForNewStatus() {
        return (this.isProcessingViewOnly() || !this.isFmeStatusWp());
    }

    getFmeRecordForProcessing() {
        this.fmeRecord = lodash.cloneDeep(this.domain.getFmeRecord() ? this.domain.getFmeRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.standardView ];
    }

    initAttachmentBars () {
        this.processingCommentAttachSettings = {
            "isViewOnly":          this.isProcessingViewOnly(),
            "moduleType":          "FME",
            "canInsertAttachment": !this.isProcessingViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.processingCommentAttachSettings );
    }

    /** Disable and enable field based on FME type */
    enableDisableField() {
        if (this.domain.getFmeType()) {
            this.setElementState("owner", "F", this.domain.getFmeType().ownerValidate);
        }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string) {
        let uiElement: TipQaUiElement = this.lookUpUIElementById.get(element);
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
    }

    activateTypeCodeSetup() {
        uiLayoutUtils.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {
        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateFmeType.bind(this));
    }

    updateFmeType() {
        if (this.isWebAdminAndFromUiConfig()) {
            this.removeFieldsFromAdminDrawerView();
            uiLayoutUtils.setValidationTypeOffForAdminDrawerElements(this.adminDrawerView, this.lookUpUIElementById);
            this.updateCustomElementsValidations();
            this.fmeTypeDomain.recordEdited = true;
            this.fmeTypeDomain.saveDataDisable = false;
            this.domain.getFmeType().ownerValidate = this.lookUpUIElementById.get('owner').validationType;
            uiLayoutUtils.setValidationIconDisableForAdminDrawerAndEnableForOtherViews(this.adminDrawerView, [this.standardView]);
        }
    }

    loadUILayoutForProcessing() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getFmeType()) && this.domain.getFmeType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params: LoadLayoutRequestDTO = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getFmeType().type,
                    "typeRev":      this.domain.getFmeType().typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
                        this.domain.uiLayout = result;
                        if (uiLayoutObj) {
                            // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                        }
                    }
                });
            });
        }
        return Promise.resolve();
    }

    processUILayoutString(uiLayoutObj: any) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView, this.standardView ]);
        let viewList = [ 'adminDrawerView', 'standardView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName: string, uiLayoutObj: any, allSavedElements: Map<string | number, TipQaUiElement>, allDefaultElements: Map<string | number, TipQaUiElement>) {
        if (uiLayoutObj[viewName]) {
            this[viewName] = uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView, true);
        let uiLayout = { "adminDrawerView": adminDrawerView, "standardView": standardView };
        let uiLayoutString = JSON.stringify(uiLayout);

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getFmeType().type,
            "typeRev":      this.domain.getFmeType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSortableOptionsProperties(viewName: string): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName].map((i) => {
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
                    this.updateFmeType();
                }
                this.updating = false;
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
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()  || this.fmeTypeDomain?.isScreenReadOnly) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeFmeProcessingFields() {
        this.getFmeRecordForProcessing();
        this.getScheduleStatusList();
        this.getCategoryList();
        this.initializeUILayout();
    }

    getScheduleStatusList() {
        this.fmeRecord.scheduleStatusList = [ 'Green', 'Yellow', 'Red' ];
    }

    getCategoryList() {
        this.fmeRecord.categoryList = lodash.cloneDeep(this.domain.getCategoryList())
            .map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }));
        this.fmeRecord.categoryList.sort((item1, item2) => item1.name < item2.name ? -1 : 1);
    }

    loadMemoTextOfProcessingTab() {
        this.fmeRecord.processingComment = null;
        this.getMemoTextByMtsn(this.fmeRecord.processingMtsn).then(data => {
            this.fmeRecord.processingComment = data.text;
        });
    }

    getAllAttachments() {
        this.processingCommentAttachSettings.attachmentGrp = this.fmeRecord.processingAttachGrp;
    }

    getReadOnlyFmeRecordOnThisScreen() {
        return lodash.cloneDeep(this.fmeRecord);
    }

    processToNextStatus(approvalOrLoginId: string, userAcceptedAllWarnings: boolean) {
        if (userAcceptedAllWarnings || this.validateRequiredCustomFieldsOfProcessing()) {
            this.domain.dispatchEvent(this.BROADCAST_MESSAGES.PROCESS_TO_NEXT_STATUS, {
                "approvalOrLoginId": approvalOrLoginId,
                "userAcceptedAllWarnings": userAcceptedAllWarnings
            });
        }
    }

    saveData(userAcceptedAllWarnings: boolean = false) {
        this.fmeTaskPlanComponent?.commitPendingTaskPlanEdits();
        if (this.fmeTaskPlanComponent?.hasInvalidActionDueDate()) {
            return;
        }

        let fmeRecordParams: FmeCreateOrUpdateRequestDTO = {
            "fmeRecord":               this.getReadOnlyFmeRecordOnThisScreen() as FmeRecord,
            "isCreating":              this.domain.isFmeCreating,
            "isUpdating":              this.domain.isFmeUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "processingCommentText":   this.fmeRecord.processingComment
        };
        this.formatDatesToString(fmeRecordParams.fmeRecord);

        this.failureModeEffectsService.saveOrUpdateFmeRecord(fmeRecordParams).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleSaveValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.updateDmWhereUsedList();
                this.saveDataCompleted(data.fmeData, data.fmeListRow, fmeRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.fmeRecord = lodash.cloneDeep(this.domain.getFmeRecord());
                this.saveCustomElementsData(this.domain.getFmeRecord())
                    .then(() => this.initializeFmeProcessingFields());
            }
        });
    }

    validateRequiredCustomFieldsOfProcessing(approvalOrLoginId?: string) {
        let viewList = [ 'standardView' ];
        if (super.validateRequiredCustomFields(viewList)) {
            this.domain.dispatchEvent(this.BROADCAST_MESSAGES.CUSTOM_FIELDS_VALIDATION_SUCCESS, {
                "approvalOrLoginId": approvalOrLoginId
            });
        }
    }

    handleSaveValidationErrors(message: string) {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    openPersonApprovalGroupModal(): void {
        this.reassignFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm(false);
        });
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]) {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp) {
                this.fmeRecord.owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.fmeRecord.owner = selectedRows[0].loginId;
            }
            this.dataModified();
        }
    }

    saveProcessingCommentAttachments(attachmentGrp: number) {
        this.fmeRecord.processingAttachGrp = attachmentGrp;
        this.fmeRecord.isProcessingAttachRevised = 'T';
        this.dataModified();
    }

    updateProcessingCommentText () {
        this.fmeRecord.isProcessingTextRevised = 'T';
        this.dataModified();
    }

    setBackgroundColorForScheduleStatus() {
        let key = this.fmeRecord ? this.fmeRecord.scheduleStatus : null;
        switch (key) {
            case 'Green':
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'tip-green-background fme-schedule-status';
                break;
            case 'Yellow':
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'tip-yellow-background fme-schedule-status';
                break;
            case 'Red':
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'tip-red-background-dropdown fme-schedule-status';
                break;
            default:
                this.lookUpUIElementById.get('scheduleStatus').cssClass = 'fme-schedule-status';
                break;
        }
    }

    scheduleStatusChanged() {
        this.setBackgroundColorForScheduleStatus();
        this.dataModified();
    }

    removeFieldsFromAdminDrawerView() {
        let removeableFields = this.getRemoveableFieldsFromAdminDrawer();
        let removeElement = this.adminDrawerView.find(item => Object.keys(removeableFields).includes(item.id as string));
        let index = this.adminDrawerView.indexOf(removeElement);
        if (!isNullOrEmpty(removeElement) && index > -1) {
            this.adminDrawerView.splice(index, 1);
            this[removeableFields[removeElement.id]].push(removeElement);
        }
    }

    getRemoveableFieldsFromAdminDrawer() {
        return {
            'dueDate':  'standardView',
            'category': 'standardView'
        };
    }

    getFmeTaskPlanList() {
        let params: FmeTaskPlanListRequestDTO = {
            "fmesn":        this.fmeRecord.fmesn,
            "businessUnit": this.fmeRecord.businessUnit
        };
        return firstValueFrom(this.fmeProcessingService.getFmeTaskPlanList(params)).then(data => {
            return data.fmeTaskPlanList ? data.fmeTaskPlanList : [];
        });
    }

    defaultUiFields() {
        this.adminDrawerView = [];
        this.standardView = [
            {
                "id":                      "processingComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isProcessingViewOnly(),
                "attachmentSettings":      this.processingCommentAttachSettings,
                "attachmentSaveEvent":     this.saveProcessingCommentAttachments.bind(this),
                "dataSource":              this.fmeRecord,
                "bindValue":               "processingComment",
                "ngChangeEvent":           this.updateProcessingCommentText.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "disableResize":           this.isProcessingViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "dueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           true,
                "dataSource":              this.fmeRecord,
                "bindValue":               "dueDate",
                "width":                   "col-md-2 col-sm-6",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "fmeExtension",
                "elementType":             "date",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "width":                   "col-md-2 col-sm-6",
                "bindValue":               "fmeExtension",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXTENSION"
            },
            {
                "id":                      "scheduleStatus",
                "elementType":             "dropdown",
                "displayLabelID":          "SCHEDULE_STATUS",
                "isVisible":               true,
                "isRequired":              false,
                "isReadOnly":              false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "scheduleStatus",
                "width":                   "col-md-2 col-sm-6",
                "dropdownselection":       "scheduleStatusList",
                "ngChangeEvent":           this.scheduleStatusChanged.bind(this),
                "cssClass":                "fme-schedule-status",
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
                "drawRedBorder":           true,
                "dataSource":              this.fmeRecord,
                "bindValue":               "category",
                "dropdownselection":       "categoryList",
                "ngChangeEvent":           this.dataModified.bind(this),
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "whoModified",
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
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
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
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "owner",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngBlurEvent":             this.validateOwner.bind(this),
                "ngClickEvent":            this.openPersonApprovalGroupModal.bind(this),
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "OWNER"
            }
        ];

        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() ||  this.fmeTypeDomain?.isScreenReadOnly) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.standardView);
        }

        if (this.isFromUIConfig && this.fmeTypeDomain) {
            [ ...this.standardView
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.fmeTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.fmeTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    validateOwner () {
        if (this.fmeRecord.owner) {
            let params: NcBaseDTO = {
                "loginId":      this.fmeRecord.owner,
                "businessUnit": this.userData.businessUnit
            };
            this.fmeProcessingService.validateAssignToData(params).subscribe( data =>{
                if (data.message) {
                    if (data.message.includes("INVALID")) {
                        this.messageDialogBoxService.show(this.getVariMessage('THE_LOGIN_ID_OR_APPROVAL_GROUP_ENTERED_IS_NOT_VALID'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $("#owner").trigger('focus');
                            }, 100);
                        });
                    }
                }
            } );
        }
    }

    openTaskPlanning() {
        this.navigate(['/app/failuremodeeffects/fmetaskplan']);
    }

    disableAllValidationIcons() {
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.standardView);
        }
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.fmeRecord.fmePn,
                        null, "Processing Comments", this.fmeRecord.fmesn)
                };
            });
            this.getAllAttachments();

            // Update element references AFTER settings are updated
            // This ensures tip-qa-ui receives complete data when input signal triggers
            this.updateElementAttachmentSettings("processingComment", this.processingCommentAttachSettings);

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentBarSettings,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through standardView to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.standardView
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
}// Missing CommonModule export
