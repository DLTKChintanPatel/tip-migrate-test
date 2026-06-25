import * as lodash from 'lodash';
import { LazyLoadedChildHelper } from './../../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { FmeCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeCreateOrUpdateRequestDTO.model';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { FailureModeEffectsService } from './../failureModeEffects.service';
import { FmeTypeDomain } from './../fmeAdministration/moduleSetup/fmeType/fmeType.domain';
import { FmeClosureService } from './fmeClosure.service';
import { TipSharedService } from './../../../sharedTools/tipSharedService.service';
import { Router, RouterModule } from '@angular/router';import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { FailureModeEffectsDomain, ExtendedFmeRecord } from './../failureModeEffects.domain';
import { FailureModeEffectsCommonController } from './../failureModeEffectsCommon.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { LoadLayoutResponseDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model';
import { FmeRecord } from 'src/sm_client/app/common/dataservice/domain/fmeRecord.model';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipValidationTypeInfoComponent } from '../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';

interface FmeClosureFmeRecord extends ExtendedFmeRecord {
    closureComment?: string}

@Component({
    selector: 'fme-closure',
    templateUrl: './fmeClosure.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        TipZoomMemoFormComponent,
        TipUiSortableComponent,
        TipAdminUiDrawerComponent,
        TipInfoDrilldownComponent,
        DataSegmentFindFormComponent,
        TipValidationTypeInfoComponent,
        TipQaUiComponent
    ]
})
export class FmeClosureComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeRecord: FmeClosureFmeRecord;
    closureAttachSettings: TipAttachmentSettings;
    generalView: TipQaUiElement[] = [];
    receiving: boolean;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsGeneralView: TipUiSortableOptions;
    updating: boolean;

    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }

    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormComponentInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }

    constructor( public domain: FailureModeEffectsDomain, public tipSharedService: TipSharedService, public fmeIdentificationService: FmeClosureService,
        public notificationService: NotificationService, public failureModeEffectsService: FailureModeEffectsService, public fmeTypeDomain: FmeTypeDomain, router: Router) {
        super('fmeClosure', failureModeEffectsService, domain, tipSharedService, notificationService, router);        
    }

    ngOnInit(): void {
        super.onInit();
        this.isFromUIConfig = false;
        if (this.navigationService.getCurrentState().name?.includes('fmetypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.fmeRecord = {};
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }
        this.subscribeToEventQueueService(this.domain, "MAKE_SCREEN_VIEW_ONLY", () => {             
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "FME_RECORD_SAVE", () => {              
            this.saveData(false);
        });

        this.subscribeToEventQueueService(this.domain, "FME_RECORD_CHANGED", () => {                
            this.subscribeForRecordLockNotification();
            this.initializeFmeClosureFields();
        });

        this.subscribeToEventQueueService(this.fmeTypeDomain, "FME_TYPE_RECORD_CHANGED", (event) => {          
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            let recordSaved = event.payload;
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.fmeTypeDomain, "CANCEL_FME_TYPE_CHANGES", () => {         
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.domain, "VALIDATE_REQUIRED_CUSTOM_FIELDS", (event) => {
            let args = event.payload;
            this.validateRequiredCustomFieldsOfClosure(args.approvalOrLoginId);
        });

        this.domain.currentTab = this.name;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeFmeClosureFields();
        if (this.navigationService.getCurrentState().name?.includes('fmetypeuiconfig')  && this.userData.isWebAdmin) {
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer.handleAdminUIPaneOpenClose("FMEClosureParentId", false);
        }
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "fmeTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout() {
        this.initAttachmentBars();
        this.loadUILayout().then(()=> {
            this.disableAllValidationIcons();
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.generalView);
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            if (this.isFromUIConfig) {
                this.fmeRecord = {};
                uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            } else {
                this.loadCustomElementsData(this.fmeRecord);
                this.loadMemoTextOfClosureTab();
                this.getAllAttachments();
            }
            if (this.isClosureViewOnly()) {
                this.setScreenViewOnly();
            }
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray: TipAttachmentSettings[] = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isClosureViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isFmeStatusWCL();
    }

    isFmeStatusWCL() {
        return (this.domain.getFmeRecord() && this.domain.getFmeRecord().fmeStatus == 'WCL');
    }

    getFmeRecordForClosure() {
        this.fmeRecord = lodash.cloneDeep(this.domain.getFmeRecord() ? this.domain.getFmeRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.generalView ];
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.generalView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView, this.generalView ]);
        let viewList = [ 'adminDrawerView', 'generalView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName: string, uiLayoutObj, allSavedElements: Map<string|number, TipQaUiElement>, allDefaultElements: Map<string|number, TipQaUiElement>) {
        if (uiLayoutObj[viewName]) {
            this[viewName] = uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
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
        this.sortableOptionsGeneralView = {
            "disabled": true
        };
    }

    initUISortingOptions () {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsGeneralView = this.getSortableOptionsProperties('generalView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.fmeTypeDomain?.isScreenReadOnly) {
            this.disableSortableOptions();
        }
    }

    initAttachmentBars () {
        let isViewOnly = this.isClosureViewOnly();
        this.closureAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "FME",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.closureAttachSettings );
    }

    setScreenViewOnly () {
        super.setScreenViewOnly( this.getCombinedArrayOfAllSection() );
    }

    loadUILayout(): Promise<LoadLayoutResponseDTO> {
        this.defaultUiFields();
        if (!objectIsEmpty(this.domain.getFmeType()) && this.domain.getFmeType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getFmeType().type,
                    "typeRev":      this.domain.getFmeType().typeRev,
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

    updateFmeType() {
        uiLayoutUtils.setValidationTypeOffForAdminDrawerElements(this.adminDrawerView, this.lookUpUIElementById);
        this.updateCustomElementsValidations();
        this.removeFieldsFromAdminDrawerView();
        this.fmeTypeDomain.recordEdited = true;
        this.fmeTypeDomain.saveDataDisable = false;
        uiLayoutUtils.setValidationIconDisableForAdminDrawerAndEnableForOtherViews(this.adminDrawerView, [this.generalView]);
    }

    saveConfiguration () {
        this.updateRecordsToElementsRelation();

        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView, true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);
        let uiLayout = { "generalView": generalView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = JSON.stringify(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getFmeType().type,
            "typeRev":      this.domain.getFmeType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    initializeFmeClosureFields() {
        this.getFmeRecordForClosure();
        this.initializeUILayout();
    }

    loadMemoTextOfClosureTab() {
        this.fmeRecord.closureComment = null;
        this.getMemoTextByMtsn(this.fmeRecord.closureMtsn).then(data => {
            this.fmeRecord.closureComment = data.text;
        });
    }

    getAllAttachments() {
        this.closureAttachSettings = {
            ...this.closureAttachSettings,
            attachmentGrp: this.fmeRecord.closureAttachmentGrp
        };
        this.updateElementAttachmentSettings("closureComment", this.closureAttachSettings);
    }

    saveClosureAttachments (attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent) {
        this.fmeRecord.closureAttachmentGrp = attachmentGrp;
        this.fmeRecord.isClosureAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClosureComment () {
        this.fmeRecord.isClosureTextRevised = 'T';
        this.dataModified();
    }

    saveData(userAcceptedAllWarnings: boolean) {
        let fmeRecordParams: FmeCreateOrUpdateRequestDTO = {
            "fmeRecord":               this.getReadOnlyFmeRecordOnThisScreen() as FmeRecord,
            "isCreating":              this.domain.isFmeCreating,
            "isUpdating":              this.domain.isFmeUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "closureCommentText":      this.fmeRecord.closureComment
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
                    .then( () => this.initializeFmeClosureFields() );
            }
        });
    }

    getReadOnlyFmeRecordOnThisScreen() {
        return lodash.cloneDeep(this.fmeRecord);
    }

    validateRequiredCustomFieldsOfClosure(approvalOrLoginId: string) {  
        let viewList = [ 'generalView' ];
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
            'fmeDocumentCompleted': 'generalView'
        };
    }

    drilldownRevisedBy(): void {
        this.showInfoDrilldownFrom(this.fmeRecord.whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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

    defaultUiFields () {
        this.adminDrawerView = [];
        this.generalView = [
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.fmeRecord,
                "bindValue":               "whoModified",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "dateModified",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "fmeDocumentCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "FMEA_DOCUMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeDocumentCompleted",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "FMEA_DOCUMENT_COMPLETE"
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isClosureViewOnly(),
                "attachmentSettings":      this.closureAttachSettings,
                "attachmentSaveEvent":     this.saveClosureAttachments.bind(this),
                "dataSource":              this.fmeRecord,
                "bindValue":               "closureComment",
                "width":                   "col-md-12",
                "ngChangeEvent":           this.updateClosureComment.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "disableResize":           this.isClosureViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
        ];

        if (this.isFromUIConfig && this.fmeTypeDomain) {
            [ ...this.generalView
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.fmeTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.fmeTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    disableAllValidationIcons() {
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()  || this.fmeTypeDomain?.isScreenReadOnly) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.generalView);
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
                        null, "Closure Comments", this.fmeRecord.fmesn)
                };
            });
            this.getAllAttachments();

            // Update element references AFTER settings are updated
            // This ensures tip-qa-ui receives complete data when input signal triggers
            this.updateElementAttachmentSettings("closureComment", this.closureAttachSettings);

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
     * Searches through generalView to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.generalView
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
