'use strict';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, QueryList, ViewChild, ViewChildren, signal} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipQaDropDownSelectOptions, TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { ExtendedRskRecord, RiskManagementDomain } from "../riskManagement.domian";
import { RiskManagementService } from "../riskManagement.svc";
import { RiskManagementCommonController } from "../riskManagementCommon.controller";
import { RskProcessingService } from "./rskProcessing.svc";
import { LoadLayoutResponseDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { RskCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskCreateOrUpdateRequestDTO.model';
import { RskRecord } from 'src/sm_client/app/common/dataservice/domain/rskRecord.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { RskTypeDomain } from '../rskAdministration/rskModuleSetup/rskType/rskType.domain';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

interface RskProcessingRecord extends ExtendedRskRecord {
    categoryList?: TipQaDropDownSelectOptions[],
    processingComment?: string}

@Component({
    selector: 'rsk-processing',
    templateUrl: './rskProcessing.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DataSegmentFindFormComponent,
        ReassigneeFindFormComponent,
        TipInfoDrilldownComponent,
        TipZoomMemoFormComponent,
        TipAdminUiDrawerComponent,
        TipQaUiComponent,
        TipUiSortableComponent,
        TipValidationTypeInfoComponent
    ]})
export class RskProcessingComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    rskRecord: RskProcessingRecord;
    standardView: TipQaUiElement[];
    refreshDataSource = signal<number>(0);
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    processingCommentAttachSettings: TipAttachmentSettings;
    receiving: boolean;
    updating: boolean;
    validationWarningMessage: string;
    thisContext: RskProcessingComponent = this;
    dmNumberFindFormParams: {};
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element)
    }
    @ViewChild(TipAdminUiDrawerComponent) set adminUiDrawerInit(element: TipAdminUiDrawerComponent) {
        if(element) {
            element.handleAdminUIPaneOpenClose('RSKProcessingParentId', false);
        }
    }
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;
    
    constructor(public rskProcessingService: RskProcessingService, public rskTypeDomain: RskTypeDomain, domain: RiskManagementDomain, riskManagementService: RiskManagementService, tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super("rskProcessing", domain, tipSharedService, notificationService, riskManagementService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.isFromUIConfig = false;
        this.domain.currentTab = this.name;

        if (this.navigationService.getCurrentState().name?.includes('rsktypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.rskRecord = {};
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.setLanguageFromUiConfiguration();
        }

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.initializeRskProcessingFields();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.SAVE_RSK, () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "RSK_TYPE_RECORD_CHANGED", (recordSaved) => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            if (recordSaved.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "CANCEL_RSK_TYPE_CHANGES", () => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "RSK_SHOW_HISTORY_CHANGED", () => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.initializeUILayout();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeRskProcessingFields();
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "rskTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout(): void {
        this.initAttachmentBars();
        this.loadUILayout().then(()=> {
            this.disableAllValidationIcons();
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView);
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            if (this.isFromUIConfig) {
                this.rskRecord = {};
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.rskRecord);
                this.loadMemoTextOfProcessingTab();
                this.getAllAttachments();
            }
            if (this.isProcessingViewOnly()) {
                this.setScreenViewOnly();
            }
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
            this.subscribeForRecordLockNotification();
            // Trigger change detection for OnPush parent strategy after async layout load
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }

    isProcessingViewOnly(): boolean {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isRskStatusNewOrWp();
    }

    isRskStatusNewOrWp(): boolean {
        return ([ 'NEW', 'WP' ].includes(this.domain.getRskRecord()?.rskStatus));
    }

    isRskStatusWp(): boolean {
        return (this.domain.getRskRecord()?.rskStatus == 'WP');
    }

    isViewOnlyForNewStatus(): boolean {
        return (this.isProcessingViewOnly() || !this.isRskStatusWp());
    }

    getRskRecordForProcessing(): void {
        this.rskRecord = lodash.cloneDeep(this.domain.getRskRecord() ? this.domain.getRskRecord() : {});
    }

    getCombinedArrayOfAllSection(): TipQaUiElement[][] {
        return [ this.adminDrawerView, this.standardView ];
    }

    initAttachmentBars (): void {
        this.processingCommentAttachSettings = {
            "isViewOnly":          this.isProcessingViewOnly(),
            "moduleType":          "RSK",
            "canInsertAttachment": !this.isProcessingViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.processingCommentAttachSettings);
    }

    /** Disable and enable field based on RSK type */
    enableDisableField(): void {
        if (this.domain.getRskType()) {
            this.setElementState("owner", "F", this.domain.getRskType()?.ownerValidate);
        }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string): void {
        let uiElement: TipQaUiElement = this.lookUpUIElementById.get(element);
        if (!uiElement) {
            return;
        }
        uiElement.isReadOnly = (readOnlyValue == 'T');
        uiElement.validationType = validateValue;
        uiElement.isRequired = validateValue == 'V';
    }

    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    activateTypeCodeSetup(): void {
        uiLayoutUtils.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent(): void {
        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateRskType.bind(this));
    }

    updateRskType(): void {
        if (this.isWebAdminAndFromUiConfig() && (this.rskTypeDomain && !this.rskTypeDomain.getIsScreenReadOnly())) {
            this.removeFieldsFromAdminDrawerView();
            this.updateCustomElementsValidations();
            this.rskTypeDomain.setRecordEdited(true);
            this.rskTypeDomain.setSaveDataDisable(false);
            this.domain.getRskType().ownerValidate = this.lookUpUIElementById.get("owner").validationType;
        }
    }

    loadUILayout(): Promise<LoadLayoutResponseDTO> {
        this.defaultUiFields();
        if (this.domain.getRskType()?.typeRev) {
            return this.loadCustomElements().then(() => {
                let params: LoadLayoutRequestDTO = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getRskType().type,
                    "typeRev":      this.domain.getRskType().typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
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

    processUILayoutString(uiLayoutObj: any): void {
        let allSavedElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView ]);
        let allDefaultElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView, this.standardView ]);
        let viewList: string[] = [ 'adminDrawerView', 'standardView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName: string, uiLayoutObj: any, allSavedElements: Map<string|number, TipQaUiElement>, allDefaultElements: Map<string|number, TipQaUiElement>): void {
        if (uiLayoutObj[viewName]) {
            this[viewName] = uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();

        let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);
        let standardView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.standardView, true);
        let uiLayout: any = { "adminDrawerView": adminDrawerView, "standardView": standardView };
        let uiLayoutString: string = JSON.stringify(uiLayout);

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getRskType().type,
            "typeRev":      this.domain.getRskType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage: string = this.getVariMessage("ERROR_SAVING_UI_LAYOUT") + result.message;
                this.showMessageBox(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
                    this.updateRskType();
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions(): void {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsStandardView = {
            "disabled": true
        };
    }

    initUISortingOptions(): void {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.rskTypeDomain && this.rskTypeDomain.isScreenReadOnly())) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly(): void {
        uiLayoutUtils.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeRskProcessingFields(): void {
        this.getRskRecordForProcessing();
        this.getCategoryList();
        this.initializeUILayout();
    }

    getCategoryList(): void {
        this.rskRecord.categoryList = lodash.cloneDeep(this.domain.getCategoryList()).map(item => ({
            "id":   item.category,
            "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
        }));
        this.rskRecord.categoryList.sort((item1, item2) => item1.name < item2.name ? -1 : 1);
    }

    loadMemoTextOfProcessingTab(): void {
        this.rskRecord.processingComment = null;
        this.getMemoTextByMtsn(this.rskRecord.processingMtsn).then(data => {
            this.rskRecord.processingComment = data?.text;
        });
    }

    getAllAttachments(): void {
        this.processingCommentAttachSettings.attachmentGrp = this.rskRecord.processingAttachGrp;
    }

    getReadOnlyRskRecordOnThisScreen(): RskProcessingRecord {
        return lodash.cloneDeep(this.rskRecord);
    }

    saveData(userAcceptedAllWarnings?: boolean): void {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let rskRecordParams: RskCreateOrUpdateRequestDTO = {
            "rskRecord":               this.getReadOnlyRskRecordOnThisScreen() as RskRecord,
            "isCreating":              this.domain.isRskCreating,
            "isUpdating":              this.domain.isRskUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "processingCommentText":   this.rskRecord.processingComment};
        this.formatDatesToString(rskRecordParams.rskRecord);

        this.riskManagementService.saveOrUpdateRskRecord(rskRecordParams).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            let message: string = data?.message;
            if (message) {
                if (data?.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                if(data && data.rskData) {
                    this.updateDmWhereUsedList();
                    this.setDomainRskDataAndRecord(data.rskData);
                }
                this.rskRecord = lodash.cloneDeep(this.domain.getRskRecord());
                this.saveCustomElementsData(this.domain.getRskRecord())
                    .then(() => {
                        this.saveDataCompleted(data?.rskData, data?.rskListRow, rskRecordParams.isCreating);
                        this.initializeRskProcessingFields()
                     });
            }
        });
    }

    validateRequiredCustomFields(): boolean {
        let viewList: string[] = [ 'standardView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrors(message: string): void {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage: string = errorAndWarningMessageObj['errorMessage'];
        let warningMessage: string = errorAndWarningMessageObj['warningMessage'];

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

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO): void {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp) {
                this.rskRecord.owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.rskRecord.owner = selectedRows[0].loginId;
            }
            this.dataModified();
        }
    }

    saveProcessingCommentAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.rskRecord.processingAttachGrp = attachmentGrp;
        this.rskRecord.isProcessingAttachRevised = 'T';
        this.dataModified();
    }

    updateProcessingCommentText (): void {
        this.rskRecord.isProcessingTextRevised = 'T';
        this.dataModified();
    }

    removeFieldsFromAdminDrawerView(): void {
        let removeableFields = this.getRemoveableFieldsFromAdminDrawer();
        let removeElement: TipQaUiElement = this.adminDrawerView.find(item => Object.keys(removeableFields).includes(item.id as string));
        let index: number = this.adminDrawerView.indexOf(removeElement);
        if (!isNullOrEmpty(removeElement) && index > -1) {
            this.adminDrawerView.splice(index, 1);
            this[removeableFields[removeElement.id]].push(removeElement);
        }
    }

    getRemoveableFieldsFromAdminDrawer(): any {
        return {
            'dueDate':  'standardView',
            'category': 'standardView'};
    }

    defaultUiFields(): void {
        this.adminDrawerView = [];
        this.standardView = [
            {
                "id":                      "dueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           true,
                "dataSource":              this.rskRecord,
                "bindValue":               "dueDate",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "rskExtension",
                "elementType":             "date",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskExtension",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXTENSION"
            },
            {
                "id":                      "category",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "drawRedBorder":           true,
                "dataSource":              this.rskRecord,
                "bindValue":               "category",
                "dropdownselection":       "categoryList",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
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
                "dataSource":              this.rskRecord,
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
                "dataSource":              this.rskRecord,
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
                "dataSource":              this.rskRecord,
                "bindValue":               "owner",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngBlurEvent":             this.validateOwner.bind(this),
                "ngClickEvent":            this.openPersonApprovalGroupModal.bind(this),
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
                "attachmentSettings":      this.processingCommentAttachSettings,
                "attachmentSaveEvent":     this.saveProcessingCommentAttachments.bind(this),
                "dataSource":              this.rskRecord,
                "bindValue":               "processingComment",
                "width":                   "col-md-12",
                "ngChangeEvent":           this.updateProcessingCommentText.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "disableResize":           this.isProcessingViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];

        if (this.isFromUIConfig && this.rskTypeDomain) {
            [ ...this.standardView
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.rskTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.rskTypeDomain.isScreenReadOnly();
                    }
                });
        }
    }

    validateOwner(): void {
        if (this.rskRecord.owner) {
            let params: NcBaseDTO = {
                "loginId":      this.rskRecord.owner,
                "businessUnit": this.userData.businessUnit
            };
            this.rskProcessingService.validateAssignToData(params).subscribe(data =>{
                if (data.message) {
                    if (data.message.includes("INVALID")) {
                        this.showMessageBox(this.getVariMessage('THE_LOGIN_ID_OR_APPROVAL_GROUP_ENTERED_IS_NOT_VALID'), MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $("#owner").trigger('focus');
                            }, 100);
                        });
                    }
                }
            });
        }
    }

    openTaskPlanning(): void {
        this.navigate(['/app/riskmanagement/rsktaskplan']);
    }

    disableTaskPlanButton(): boolean {
        if (this.rskRecord == null) {
            return true;
        }
        return false;
    }

    disableAllValidationIcons(): void {
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.rskTypeDomain && this.rskTypeDomain.isScreenReadOnly())) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.standardView);
        }
    }

    openAddDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => super.addDataSegment(element))
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp,
                    attachmentGrp: this.rskRecord.processingAttachGrp,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.rskRecord.rskPn,
                        null, "Processing Comments", this.rskRecord.rsksn)
                };
            });
            this.getAllAttachments();

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentBarSettings,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }
}// Missing CommonModule export
