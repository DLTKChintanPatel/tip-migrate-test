'use strict';

import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild, viewChildren, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { ApqRecord } from 'src/sm_client/app/common/dataservice/domain/apqRecord.model';
import { ApqCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqCreateOrUpdateRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { AdvProductQualityDomain, ExtendedApqRecord } from '../advProductQuality.domain';
import { AdvProductQualityService } from '../advProductQuality.svc';
import { AdvProductQualityCommonController } from '../advProductQualityCommon.controller';
import { ApqTypeDomain } from '../apqAdministration/moduleSetup/apqType/apqType.domain';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LoadLayoutResponseDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { stringifyWithCircularReference } from 'src/sm_client/app/utils/stringUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipValidationTypeInfoComponent } from '../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';

interface ApqClosureApqRecord extends ExtendedApqRecord {
    closureComment?: string}

@Component({
	selector: 'apq-closure',
	templateUrl: './apqClosure.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipZoomMemoFormComponent,
        DataSegmentFindFormComponent,
        TipAdminUiDrawerComponent,
        TipQaUiSignalComponent,
        TipUiSortableComponent,
        TipInfoDrilldownComponent,
        TipValidationTypeInfoComponent
    ]})
export class ApqClosureComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    // ✨ SIGNALS: Main data
    apqRecord = signal<ApqClosureApqRecord>({} as ApqClosureApqRecord);
    generalView = signal<TipQaUiElement[]>([]);

    // ✨ SIGNALS: Loading flags
    receiving = signal<boolean>(false);
    updating = signal<boolean>(false);

    // Regular properties
    closureAttachSettings: TipAttachmentSettings;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsGeneralView: TipUiSortableOptions;

    // ✨ NEW: viewChildren() and viewChild() signals
    elementComponentList = viewChildren(TipQaUiSignalComponent);
    zoomMemoFormView = viewChild(TipZoomMemoFormComponent);
    adminUiDrawerView = viewChild(TipAdminUiDrawerComponent);

    // ✨ NEW: Lazy loaded child helpers
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    dataSegmentFindFormView = viewChild(DataSegmentFindFormComponent);
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownView = viewChild(TipInfoDrilldownComponent);
    constructor(public angularDataService: AngularDataService, public navigationService: NavigationService,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService, public apqTypeDomain: ApqTypeDomain, public router: Router) {
        super( 'apqClosure', angularDataService, navigationService, domain, tipSharedService, notificationService, advProductQualityService, router);
        this.isFromUIConfig = false;
        this.domain.currentTab = this.name;
        this.setupLazyLoadedComponentEffects();
    }

    /**
     * Setup effects to sync lazy-loaded child components when they become available
     */
    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.dataSegmentFindFormView();
            if (component) {
                this.dataSegmentFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.infoDrillDownView();
            if (component) {
                this.infoDrillDownComponent.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.adminUiDrawerView();
            if (component) {
                component.handleAdminUIPaneOpenClose('APQClosureParentId', false);
            }
        });
    }
    
    ngOnInit(): void {
        super.onInit();
        if (this.navigationService.getCurrentState().name?.includes('apqtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.apqRecord.set({});
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }
        this.subscribeToEventQueueService(this.domain, "MAKE_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_APQ", () => {
            this.saveData(false);
        });

        this.subscribeToEventQueueService(this.domain, "APQ_RECORD_CHANGED", () => {
            this.initializeApqClosureFields();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "APQ_TYPE_RECORD_CHANGED", (recordSaved) => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            if (recordSaved.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "CANCEL_APQ_TYPE_CHANGES", () => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "APQ_SHOW_HISTORY_CHANGED", () => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.initializeApqClosureFields();
        });

        this.domain.currentTab = this.name;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeApqClosureFields();
    }

    initAttachmentBars(): void {
        this.closureAttachSettings = {
            "isViewOnly":          this.isClosureViewOnly(),
            "moduleType":          "APQ",
            "canInsertAttachment": !this.isClosureViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.closureAttachSettings );
    }

    saveClosureAttachments (attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.apqRecord().closureAttachmentGrp = attachmentGrp;
        this.apqRecord().isClosureAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClosureComment () {
        this.apqRecord().isClosureTextRevised = 'T';
        this.dataModified();
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "apqTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout(): void {
        this.loadUILayout().then(() => {
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView());
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.generalView());
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            if (this.isFromUIConfig) {
                this.apqRecord.set({});
            } else {
                this.loadCustomElementsData(this.apqRecord());
                this.loadMemoTextOfClosureTab();
                this.getAllAttachments();
            }
            if (this.isClosureViewOnly()) {
                this.setScreenViewOnly();
            }
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
            this.subscribeForRecordLockNotification();
        });
    }

    loadMemoTextOfClosureTab(): void {
        this.apqRecord().closureComment = null;
        this.getMemoTextByMtsn(this.apqRecord().closureMtsn).then(data => {
            this.apqRecord().closureComment = data.text;
            this.refreshDataSource.update(val => !val);
        });
    }

    getAllAttachments(): void {
        this.closureAttachSettings.attachmentGrp = this.apqRecord().closureAttachmentGrp;
    }

    getAllAttachmentBarSettings(): TipAttachmentSettings[] {
        let attachmentSettingsArray: TipAttachmentSettings[] = [];
        this.generalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    initUISortingOptions(): void {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsGeneralView = this.getSortableOptionsProperties('generalView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            this.disableSortableOptions();
        }
    }

    getSortableOptionsProperties(viewName: string): TipUiSortableOptions {
        return {
            // 'ui-floating': true,
            // "helper":      'clone',
            "receive":     () => {
                this.receiving.set(true);
            },
            "update": () => {
                if (this.receiving()) {
                    this[viewName]().map((i)=> {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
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

    disableSortableOptions(): void {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsGeneralView = {
            "disabled": true
        };
    }

    updateApqType(): void {
        this.updateCustomElementsValidations();
        this.removeFieldsFromAdminDrawerView();
        this.apqTypeDomain.recordEdited = true;
        this.apqTypeDomain.saveDataDisable = false;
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
            'apqDocumentCompleted': 'generalView'
        };
    }

    loadUILayout(): Promise<LoadLayoutResponseDTO> {
        this.initAttachmentBars();
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getApqType()) && this.domain.getApqType().typeRev) {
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
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.generalView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView(), this.generalView() ]);
        let viewList = [ 'adminDrawerView', 'generalView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
        this.resetSegmentLabelEditEnabled([ this.adminDrawerView(), this.generalView() ]);
    }

    mergeUiLayout(viewName: string, uiLayoutObj, allSavedElements: Map<string|number, TipQaUiElement>, allDefaultElements: Map<string|number, TipQaUiElement>) {
        if (uiLayoutObj[viewName]) {
            this[viewName].set(uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName](), allSavedElements, allDefaultElements));
        }
    }

    setScreenViewOnly(): void {
        uiLayoutUtils.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }
    
    getCombinedArrayOfAllSection(): TipQaUiElement[][] {
        return [ this.adminDrawerView(), this.generalView() ];
    }

    initializeApqClosureFields(): void {
        this.getApqRecordForClosure();
        this.initializeUILayout();
    }

    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView(), true);
        let uiLayout = { "adminDrawerView": adminDrawerView, "generalView": generalView };
        let uiLayoutString = stringifyWithCircularReference(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getApqType().type,
            "typeRev":      this.domain.getApqType().typeRev,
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

    addDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => super.addDataSegment(element))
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

    getApqRecordForClosure(): void {
        this.apqRecord.set(lodash.cloneDeep(this.domain.getApqRecord() ? this.domain.getApqRecord() : {}));
    }

    validateRequiredCustomFields(): boolean {
        let viewList = [ 'generalView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    getReadOnlyApqRecordOnThisScreen(): ExtendedApqRecord {
        return lodash.cloneDeep(this.apqRecord());
    }

    saveData(userAcceptedAllWarnings: boolean): void {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let apqRecordParams: ApqCreateOrUpdateRequestDTO = {
            "apqRecord":               this.getReadOnlyApqRecordOnThisScreen() as ApqRecord,
            "isCreating":              this.domain.isApqCreating(),
            "isUpdating":              this.domain.isApqUpdating(),
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "closureCommentText":      this.apqRecord().closureComment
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
                    .then( () => {
                        this.saveDataCompleted(data.apqData, data.apqListRow, apqRecordParams.isCreating);
                        this.apqRecord.set(lodash.cloneDeep(this.domain.getApqRecord()));
                        this.initializeApqClosureFields() 
                    });
            }
        });
    }

    handleValidationErrors(message: string) {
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

    isClosureViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isApqStatusWCL() 
            || this.isClsAssignedToUser(this.domain.getApqRecord(), this.domain.getApqType());
    }

    isApqStatusWCL() {
        return (this.domain.getApqRecord() && this.domain.getApqRecord().apqStatus == 'WCL');
    }

    defaultUiFields () {
        this.adminDrawerView.set([]);
        this.generalView.set([
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.apqRecord(),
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
                "dataSource":              this.apqRecord(),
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
                "id":                      "apqDocumentCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "APQP_DOCUMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.apqRecord(),
                "bindValue":               "apqDocumentCompleted",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "APQP_DOCUMENT_COMPLETE"
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isClosureViewOnly(),
                "attachmentSettings":      this.closureAttachSettings,
                "attachmentSaveEvent":     this.saveClosureAttachments.bind(this),
                "dataSource":              this.apqRecord(),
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
        ]);
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView());
            uiLayoutUtils.disableValidationIcons(this.generalView());
        }
        if (this.isFromUIConfig && this.apqTypeDomain) {
            [ ...this.generalView()
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.apqTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.apqTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    updateDmWhereUsedList(): void {
        let closureCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "closureComment");
        if (closureCommentAttach) {
            const currentSettings = closureCommentAttach.settings();
            this.closureAttachSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.apqRecord().closureAttachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.apqRecord().apqPn,
                    null, "Closure Comments", this.apqRecord().apqsn)
            };
        }

        // Update element reference with complete settings
        // This ensures tip-qa-ui receives updated data when input signal triggers
        if (closureCommentAttach) {
            this.updateElementAttachmentSettings("closureComment", this.closureAttachSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        const settingsArray = closureCommentAttach ? [this.closureAttachSettings] : [];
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
            this.generalView()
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
