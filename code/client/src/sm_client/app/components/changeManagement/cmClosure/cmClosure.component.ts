import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren} from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import lodash from "lodash";
import $log from 'hlog';
import { LoadLayoutResponseDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { ChangeManagementDomain, ExtendedCmRecord } from "../changeManagement.domain";
import { ChangeManagementService } from "../changeManagement.svc";
import { ChangemanagementCommonController } from "../changeManagementCommon.controller";
import { CmClosureService } from "./cmClosure.svs";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import { CmTypeDomain } from "../../changeManagement/cmAdministration/cmModuleSetup/cmType/cmType.domain";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

interface CmClosureApqRecord extends ExtendedCmRecord {
    closureComment?: string}

@Component({
    selector: 'cm-closure',
    templateUrl: './cmClosure.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiComponent,
        TipInfoDrilldownComponent,
        DataSegmentFindFormComponent,
        TipZoomMemoFormComponent,
        TipUiSortableComponent,
        TipAdminUiDrawerComponent
    ]
})
export class CmClosureComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmRecord: CmClosureApqRecord;
    closureAttachSettings: TipAttachmentSettings;
    closureCommentAttachmentSettings: TipAttachmentSettings;
    generalView: TipQaUiElement[] = [];
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsGeneralView: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }

    @ViewChild(TipZoomMemoFormComponent)
    zoomMemoForm: TipZoomMemoFormComponent;
    constructor( public domain: ChangeManagementDomain, public tipSharedService: TipSharedService, public cmIdentificationService: CmClosureService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService, public cmTypeDomain: CmTypeDomain, router: Router) {
        super('cmClosure', domain, tipSharedService, notificationService, changeManagementService, router);

    }

    ngOnInit(): void {
        super.onInit();
        if (this.navigationService.getCurrentState().name?.includes('cmtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.cmRecord = {};
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
        }
        this.subscribeToEventQueueService(this.domain, "MAKE_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_CM", () => {
            this.saveData(false);
        });

        this.subscribeToEventQueueService(this.domain, "CM_RECORD_CHANGED", () => {
            this.subscribeForRecordLockNotification();
            this.initializeCmClosureFields();
        });

        this.subscribeToEventQueueService(this.cmTypeDomain, "CM_TYPE_RECORD_CHANGED", (recordSaved) => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            if (recordSaved.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.cmTypeDomain, "CANCEL_CM_TYPE_CHANGES", () => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.cmTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.cmTypeDomain, "CM_SHOW_HISTORY_CHANGED", () => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.domain.currentTab = this.name;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeCmClosureFields();
        if (this.navigationService.getCurrentState().name?.includes('cmtypeuiconfig')) {
            this.setLanguageFromUiConfiguration();
        }
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "cmTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout(): void {
        this.loadUILayout().then(()=> {
            this.initAttachmentBars();
            this.initUISortingOptions();
            if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
                uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
                uiLayoutUtils.disableValidationIcons(this.generalView);
            }
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            if (this.isFromUIConfig) {
                this.cmRecord = {};
            } else {
                this.loadCustomElementsData(this.cmRecord);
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

    getAllAttachmentBarSettings(): TipAttachmentSettings[] {
        let attachmentSettingsArray: TipAttachmentSettings[] = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isClosureViewOnly(): boolean {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isCmStatusWCL() || this.isClsAssignedToUser(this.domain.getCmRecord(), this.domain.getCmType());
    }

    isCmStatusWCL(): boolean {
        return (this.domain.getCmRecord() && this.domain.getCmRecord().cmStatus == 'WCL');
    }

    getCmRecordForClosure(): void {
        this.cmRecord = lodash.cloneDeep(this.domain.getCmRecord() ? this.domain.getCmRecord() : {});
    }

    getCombinedArrayOfAllSection(): TipQaUiElement[][] {
        return [ this.adminDrawerView, this.generalView ];
    }

    processUILayoutString(uiLayoutObj): void {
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

    getSortableOptionsProperties(viewName): TipUiSortableOptions {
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
                    this.updateCmType();
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions(): void {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsGeneralView = {
            "disabled": true
        };
    }

    initUISortingOptions (): void {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsGeneralView = this.getSortableOptionsProperties('generalView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    initAttachmentBars (): void {
        let isViewOnly = this.isClosureViewOnly();
        this.closureAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "CM",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.cmRecord?.closureAttachmentGrp ? this.cmRecord.closureAttachmentGrp : 0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.closureAttachSettings );
    }

    setScreenViewOnly (): void {
        uiLayoutUtils.setScreenViewOnly( this.getCombinedArrayOfAllSection() );
    }

    loadUILayout(): Promise<LoadLayoutResponseDTO> {
        this.initAttachmentBars();
        this.defaultUiFields();
        if (!objectIsEmpty(this.domain.getCmType()) && this.domain.getCmType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getCmType().type,
                    "typeRev":      this.domain.getCmType().typeRev,
                    "businessUnit": this.domain.getCmType().businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
                        if (uiLayoutObj) {
                            $log.info("Loading custom layout from server");
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            $log.warn("Error from server on uiLoad: ", result.message);
                        }
                    }
                    return result;
                });
            });
        }
        return Promise.resolve({} as LoadLayoutResponseDTO);
    }

    updateCmType(): void {
        this.updateCustomElementsValidations();
        this.removeFieldsFromAdminDrawerView();
        this.cmTypeDomain.recordEdited = true;
        this.cmTypeDomain.saveDataDisable = false;
    }

    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView, true);
        let uiLayout = { "adminDrawerView": adminDrawerView, "generalView": generalView };
        let uiLayoutString = JSON.stringify(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getCmType().type,
            "typeRev":      this.domain.getCmType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    initializeCmClosureFields(): void {
        this.getCmRecordForClosure();
        this.initializeUILayout();
    }

    loadMemoTextOfClosureTab(): void {
        this.cmRecord.closureComment = null;
        this.getMemoTextByMtsn(this.cmRecord.closureMtsn).then(data => {
            this.cmRecord.closureComment = data.text;
        });
    }

    getAllAttachments(): void {
        this.closureAttachSettings.attachmentGrp = this.cmRecord.closureAttachmentGrp;
    }

    saveClosureAttachments (attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.cmRecord.closureAttachmentGrp = attachmentGrp;
        this.cmRecord.isClosureAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClosureComment (): void {
        this.cmRecord.isClosureTextRevised = 'T';
        this.dataModified();
    }

    openAddDataSegment(fromEngr?: boolean): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => super.addDataSegment(element, fromEngr))
    }

    saveData(userAcceptedAllWarnings): void {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let cmRecordParams = {
            "cmRecord":                this.getReadOnlyCmRecordOnThisScreen() as CmRecord,
            "isCreating":              this.domain.isCmCreating,
            "isUpdating":              this.domain.isCmUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "closureCommentText":      this.cmRecord.closureComment
        };
        this.formatDatesToString(cmRecordParams.cmRecord);

        this.changeManagementService.saveOrUpdateCmRecord(cmRecordParams).subscribe(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrorsForClosure(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.updateDmWhereUsedList();
				let cmData = data?.cmData?.cmRecord ? lodash.cloneDeep(data.cmData.cmRecord) : this.domain.getCmRecord();
                this.saveCustomElementsData(cmData)
                    .then( () => {
                        this.saveDataCompleted(data.cmData, data.cmListRow, cmRecordParams.isCreating);
                        this.domain.doNotCheckRecordLockStatus = true;
                        this.subscribeForRecordLockNotification();
                        this.cmRecord = lodash.cloneDeep(this.domain.getCmRecord());
                        this.initializeCmClosureFields()
                    });
            }
        });
    }

    getReadOnlyCmRecordOnThisScreen() : CmRecord | ExtendedCmRecord {
        return lodash.cloneDeep(this.cmRecord);
    }

    validateRequiredCustomFields(): boolean {
        let viewList = [ 'generalView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrorsForClosure(message): void {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    removeFieldsFromAdminDrawerView(): void {
        let removeableFields = this.getRemoveableFieldsFromAdminDrawer();
        let removeElement = this.adminDrawerView.find(item => Object.keys(removeableFields).includes(item.id as string));
        let index = this.adminDrawerView.indexOf(removeElement);
        if (!isNullOrEmpty(removeElement) && index > -1) {
            this.adminDrawerView.splice(index, 1);
            this[removeableFields[removeElement.id]].push(removeElement);
        }
    }

    getRemoveableFieldsFromAdminDrawer(): any {
        return {
            'cmDocumentCompleted': 'generalView'
        };
    }

    drilldownRevisedBy(): void {
        this.showInfoDrilldownFrom(this.cmRecord.whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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

    defaultUiFields (): void {
        this.adminDrawerView = [];
        this.generalView = [
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.cmRecord,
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
                "dataSource":              this.cmRecord,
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
                "id":                      "cmDocumentCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "CM_DOCUMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmDocumentCompleted",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                // "drawRedBorder":           true,
                "isRequired":              true,
                "helpdoc_key":             "CM_DOCUMENT_COMPLETE"
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isClosureViewOnly(),
                "attachmentSettings":      this.closureAttachSettings,
                "attachmentSaveEvent":     this.saveClosureAttachments.bind(this),
                "dataSource":              this.cmRecord,
                "dataSourceName":          "cmRecord",
                "bindValue":               "closureComment",
                "width":                   "col-md-12",
                "ngChangeEvent":           this.updateClosureComment.bind(this),
                "zoomMemoEvent":            this.openZoomMemoForm.bind(this),
                "disableResize":           this.isClosureViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
        ];
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.generalView);
        }
        if (this.isFromUIConfig && this.cmTypeDomain) {
            [ ...this.adminDrawerView,
                ...this.generalView
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.cmTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.cmTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    updateDmWhereUsedList(): void {
        let closureCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "closureComment");
        if (closureCommentAttach) {
            const closureCommentSettings = closureCommentAttach.settings();
            this.closureCommentAttachmentSettings = {
                ...closureCommentSettings,
                prevAttachGrp: closureCommentSettings.attachmentGrp,
                attachmentGrp: this.cmRecord.closureAttachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.cmRecord.cmPn,
                    null, "Closure Comments", this.cmRecord.cmsn)
            };
        }

        // Update element reference with complete settings
        // This ensures tip-qa-ui receives updated data when input signal triggers
        if (closureCommentAttach) {
            this.updateElementAttachmentSettings("closureComment", this.closureCommentAttachmentSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        const settingsArray = closureCommentAttach ? [this.closureCommentAttachmentSettings] : [];
        if (settingsArray.length > 0 && this.domain.allAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                settingsArray,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view array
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
}
