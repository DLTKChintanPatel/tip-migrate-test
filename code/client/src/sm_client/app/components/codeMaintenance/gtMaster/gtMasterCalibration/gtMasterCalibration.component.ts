'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, ChangeDetectionStrategy, signal, effect, viewChild, viewChildren} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { GtMasterCalibrationService } from "./gtMasterCalibration.service";
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { TipQaDropDownSelectOptions, TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.types';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ProcedureCodeFindFormComponent, ProcedureCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { AssetFamilyFindFormComponent, AssetFamilyFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { TipValidationTypeInfoComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';

@Component({
    selector: 'gt-master-calibration',
    templateUrl: './gtMasterCalibration.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipZoomMemoFormComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        ProcedureCodeFindFormComponent,
        AssetFamilyFindFormComponent,
        SupplierFindFormComponent,
        DataSegmentFindFormComponent,
        TipValidationTypeInfoComponent
    ]
})

export class GtMasterCalibrationComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    goingToStateWithoutSaving: string;
    readonly criticalView = signal<TipQaUiElement[]>([]);
    calibrateCateogory: TipQaDropDownSelectOptions[] = this.getCalibrateCateogoryObjectArray();
    passFailList: TipQaDropDownSelectOptions[] = this.getPassFailListObjectArray();
    freqTypeList: TipQaDropDownSelectOptions[]  = this.getFreqTypeListObjectArray();
    siteCodeList: TipQaDropDownSelectOptions[] = [];
    tabViewOnly: boolean;
    sortableOptionsGTDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    receiving: boolean;
    isStatusViewOnly: boolean;
    dataLoading: any;
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);
    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);

    procedureCodeFindFormRef = viewChild<ProcedureCodeFindFormComponent>(ProcedureCodeFindFormComponent)
    procedureCodeFindForm = new LazyLoadedChildHelper<ProcedureCodeFindFormComponent>();

    supplierFindFormRef = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();

    assetFamilyFindFormRef = viewChild<AssetFamilyFindFormComponent>(AssetFamilyFindFormComponent);
    assetFamilyFindFormComponent = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();

    adminUiDrawerRef = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);

    dataSegmentFindFormRef = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();

    constructor(private gtMasterCalibrationService: GtMasterCalibrationService, public gtMasterService: GtMasterService, public domain: GtMasterDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, public gtTypeDomain: GtTypeDomain, router: Router) {
        super("gtMasterCalibration", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
        this.setupLazyLoadedComponentEffects();
    }

    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.procedureCodeFindFormRef();
            if (component) {
                this.procedureCodeFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.supplierFindFormRef();
            if (component) {
                this.supplierFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.assetFamilyFindFormRef();
            if (component) {
                this.assetFamilyFindFormComponent.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.adminUiDrawerRef();
            if (component) {
                component.handleAdminUIPaneOpenClose('GTMasterIdentificationParentId', false);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.dataSegmentFindFormRef();
            if (component) {
                this.dataSegmentFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();

        this.currentScreenName = 'gtMasterCalibration';
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsCalibration232");

        if (this.tipSharedService.navigationService.getCurrentState().name.includes('gttypeuiconfig')) {
            this.isFromGtMasterUIConfig = true;
            this.gtType = this.gtTypeDomain.gtType;
            this.setLanguageFromUiConfiguration();
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'RECORD_CHANGED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'SELECTED_ROW_CHANGED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'SAVE_CONFIGURATION', () => {
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.formatFrequencyType();
            this.domain.gtMaster.siteCodeList = [];
            this.loadGtMasterIdentificationData();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.formatFrequencyType();
            this.domain.gtMaster.siteCodeList = [];
            this.loadGtMasterIdentificationData();
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.activate();
    }

    getCalibrateCateogoryObjectArray(): TipQaDropDownSelectOptions[] {
        return [
            {
                id: 'I',
                name: 'I'
            },
            {
                id: 'E',
                name: 'E'
            }
        ];
    }

    getPassFailListObjectArray(): TipQaDropDownSelectOptions[] {
        return [
            {
                id: 'P',
                name: 'P'
            },
            {
                id: 'F',
                name: 'F'
            }
        ];
    }

    getFreqTypeListObjectArray(): TipQaDropDownSelectOptions[] {
        return [
            {
                id: 'Days',
                name: 'Days'
            },
            {
                id: 'Weeks',
                name: 'Weeks'
            },
            {
                id: 'Months',
                name: 'Months'
            },
            {
                id: 'Uses',
                name: 'Uses'
            }
        ];
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "gtTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    activate() {
        super.activate();
        if (this.domain.currentSelectedRecord() && this.domain.recordEdited() == false) {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.formatFrequencyType();
            this.domain.gtMaster.siteCodeList = [];
        } else if (this.domain.newRecord() == true && (!this.domain.gtMaster || !this.domain.gtMaster.isInitilized)) {
            this.domain.gtMaster = {};
            this.domain.gtMaster.siteCodeList = [];
        } else if (this.domain.currentSelectedRecord() && (this.domain.recordEdited() == true || this.domain.newRecord() == true)) {
            //Do nothing
        }

        this.getGtType().then(() => {
            this.initUISortingOptions();
            this.loadGtMasterIdentificationData();
        });
    }

    formatFrequencyType () {
        //Some records have frequency type in all upper case. If we don't conver it than it  will be displayed blank in screen
        if (this.domain.gtMaster) {
            this.domain.gtMaster.frequencyType = this.capitalizeFirstLetter(this.domain.gtMaster.frequencyType);
        }
    }

    capitalizeFirstLetter (s) {
        if (typeof s !== 'string') {
            return '';
        }
        if (s) {
            s = s.toLowerCase();
            if (s.length > 1) {
                return s.charAt(0).toUpperCase() + s.slice(1);
            } else {
                return s.charAt(0).toUpperCase();
            }
        } else {
            return s;
        }
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsGTDrawer = {
            "stop":        () => {
                this.updateGtType();
            }};
        this.sortableOptionsCriticalView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateGtType();
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin  || !this.isFromGtMasterUIConfig || !this.gtTypeDomain || this.gtTypeDomain.screenIsViewOnly) {
            this.sortableOptionsGTDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
        }
    }

    saveData() {
        if (this.validateRequiredFields()) {
            this.saveGtMasterDataToDb();
        }
    }

    updateViews() {
        // TODO: Fix hlog usage - $log.info('updateViews');
        this.formatDate();
        this.populateCodes();
        this.domain.gtMasterOrig = lodash.cloneDeep(this.domain.gtMaster);
        this.assignViewDataSources(this.criticalView(), this.GTDrawerView);
    }

    cancelData() {
        this.domain.gtMaster = lodash.cloneDeep(this.domain.gtMasterOrig);
        this.formatFrequencyType();
        this.domain.isGtMasterUpdating = false;
        this.domain.newRecord.set(false);
        this.domain.gtMaster.siteCodeList = [];
        this.updateSiteCode();
        this.updateViews();
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [ this.criticalView(), this.GTDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.domain.gtMaster.message) {
            this.warningMessage = this.domain.gtMaster.message;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    setIsStatusViewOnly(disabled: boolean) {
        this.isStatusViewOnly = disabled;
        if (this.isStatusViewOnly) {
            if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                super.unlockGtMaster(this.domain.gtMaster.toolNum);
            }
        }
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.domain.gtMaster);
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).trigger('focus');
            this.focusId = "";
        }
    }

    isElementValid(element: TipQaUiElement) {
        // TODO: Fix hlog usage - $log.info("isElementValid --> " + element);

        if (element.isRequired &&
            ((element.isCustomElement && isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && isNullOrEmpty(this.domain.gtMaster[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.domain.gtMaster[element.bindValue] == undefined || this.domain.gtMaster[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && this.domain.gtMaster[element.bindValue] < element.minimum)
                    )))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", this.lang()[element.displayLabelID] || element.label);
                this.focusId = element.id + "";
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        this.validData = true;
        this.focusId = "";

        this.criticalView().forEach((element) => {
            this.isElementValid(element);
        });

        if (!this.validData) {
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (!this.domain.gtMaster.toolNum) {
            this.warningMessage = this.lang().TOOL_NUM_REQUIRED;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUiLayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let gtType = this.tipSharedService.navigationService.getCurrentState().name.includes('gttypeuiconfig') ? this.gtTypeDomain.gtType : this.gtType;
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.currentScreenName,
                //"typeCode": this.gtType.gtType,
                "typeCode":     gtType.gtype,
                "typeRev":      1,   //GT Master record is not tied to GT type hence use static value for saving UI layout
                "businessUnit": gtType.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.GTDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.GTDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.GTDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    // TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.gtType.gtType);
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView(), this.GTDrawerView);
                let combinedArrayOfAllSection = [ this.criticalView(), this.GTDrawerView ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                    if (!this.getIsStatusViewOnly()) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.gtMaster.toolNum).then(data => {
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
                                        this.manageSubscription("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                                    }
                                }
                            }
                        });
                    }
                }
                this.enableDisableFields();
                if (this.isFromGtMasterUIConfig) {
                    this.uiConfigSetup(); //Only for GtType maintenance
                    if (!this.isWebAdminAndFromUiConfig() || !this.gtTypeDomain || this.gtTypeDomain.screenIsViewOnly) {
                        uiLayoutUtils.disableValidationIcons(this.criticalView());
                        uiLayoutUtils.disableValidationIcons(this.GTDrawerView);
                    }
                }
                // Call updateViews() immediately so the initial render has correct data regardless of which branch is taken
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                // Trigger change detection after data is loaded (signals handle this automatically)                
                this.domain.refreshDataSource.update(val => val + 1);
                const customDataSub = this.loadCustomElementsData();
                if (customDataSub) {
                    customDataSub.add(() => {
                        // Re-apply after custom data is loaded to reflect fetched attachment group values
                        this.updateViews();
                        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                        this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                        // Manually trigger attachment bar refresh after data is loaded
                        // Use setTimeout(0) to defer to next tick, allowing Angular to complete current cycle
                        setTimeout(() => {
                            this.refreshAllAttachmentBars();
                            // Force immediate synchronous CD on tip-qa-ui components to propagate
                            // the new attachmentSettings reference to TipAttachmentBarComponent
                            this.elementComponentList().forEach(component => {
                                if (component.getElement().elementType.startsWith("attachmentbar")) {
                                    component['cdr'].detectChanges();
                                }
                            });
                        }, 0);
                    });
                } else {
                    // No custom data to load (new record or no custom elements)
                    // updateViews() already called above; refresh attachment bars to ensure OnPush CD fires
                    setTimeout(() => {
                        this.refreshAllAttachmentBars();
                        this.elementComponentList().forEach(component => {
                            if (component.getElement().elementType.startsWith("attachmentbar")) {
                                component['cdr'].detectChanges();
                            }
                        });
                    }, 0);
                }
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /**
     * Manually refresh all attachment bars after custom data is loaded.
     * This forces attachment bars to reload with the updated attachmentGrp values by creating
     * new attachmentSettings object references on the criticalView elements.
     * This triggers Angular's input binding change detection.
     * Note: GTDrawerView elements are not refreshed as they are only visible on the Asset Type
     * UI Configuration tab, not on the Calibration tab where users view records.
     */
    refreshAllAttachmentBars() {
        // Update attachmentSettings in criticalView elements (visible to users on Calibration tab)
        this.criticalView().forEach(element => {
            if (element.elementType && element.elementType.startsWith("attachmentbar") && element.attachmentSettings) {
                element.attachmentSettings = { ...element.attachmentSettings };
                // Sync lookUpUIElementById to the new object reference so saveCustomElementsData()
                // reads the correct attachmentGrp when saving (fixes new-record scenario where
                // the old reference had null attachmentGrp after clearCustomDataElementValues())
                const lookupEl = this.lookUpUIElementById ? this.lookUpUIElementById.get(element.elementId) : null;
                if (lookupEl) {
                    lookupEl.attachmentSettings = element.attachmentSettings;
                }
            }
        });
    }

    setAccess() {
        if (this.isFromGtMasterUIConfig) {
            this.setScreenViewOnly();
        } else {
            if (this.tabViewOnly || this.domain.isGtMasterRecReadOnly()) {
                this.setScreenViewOnly();
            }
        }
    }

    /** Set element state based on CH type */
    setElementState(element: string, readOnlyValue: string, validateValue: string, forceRequired: string) {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = this.tabViewOnly;
        }
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccess;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.GTDrawerView.length; i++) {
                let hiddenElement = this.GTDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.criticalView.update(view => view.filter((el) => {
                    return el.id != element;
                }));
                this.GTDrawerView.push(elmentToMove);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableFields() {
        let gtPwadmin = this.userData.gtData.gtPwadmin || {};
        let gtType =  this.isFromGtMasterUIConfig ? this.gtTypeDomain.gtType : this.gtType;
        this.setElementState("commRefNum", "F", gtType.procedureValidate, "F");
        this.setElementState("toolFamily", "F", gtType.toolFamilyValidate, "F");
        this.setElementState("passFail", gtPwadmin.allowEditCalPf == 'T' ? "F" : "T", "O", "F");
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for GtType setup, it doesn't update the actual value in GtType object. So we have to manualy update the GtType in domain object */
    updateGtType() {
        if (this.gtTypeDomain && this.gtTypeDomain.screenIsViewOnly == false) {
            this.updateCustomElementValidations();
            this.gtTypeDomain.gtType.toolFamilyValidate = this.lookUpUIElementById.get('toolFamily').validationType;
            this.gtTypeDomain.gtType.procedureValidate = this.lookUpUIElementById.get('commRefNum').validationType;
            this.gtTypeDomain.setRecordEdited();
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView(), this.GTDrawerView ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView(), this.GTDrawerView ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType.bind(this));
    }

    assignViewDataSources(criticalView: TipQaUiElement[], GTDrawerView: TipQaUiElement[]) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(GTDrawerView);
    }

    dataModified() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !this.dataLoading && !this.getIsStatusViewOnly()) {
            this.domain.recordIsEdited();
            this.lockGtMasterRecord(this.domain.gtMaster.toolNum);
        }
    }

    defaultUiFields() {
        this.criticalView.set([
            {
                "id":                      "commRefNum",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROCEDURE_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "commRefNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openProcedureCodeFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               81,
                "helpdoc_key":             "PROCEDURE_CODE"
            },
            {
                "id":                      "calIntOrExt",
                "elementType":             "dropdown",
                "displayLabelID":          "CALIBRATE_INTERNAL_EXTERNAL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       this.calibrateCateogory,
                "bindValue":               "calIntOrExt",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CALIBRATION_INTERNAL_EXTERNAL"
            },
            {
                "id":                      "frequency",
                "elementType":             "number",
                "displayLabelID":          "CURRENT_FREQUENCY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "frequency",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CURRENT_FREQUENCY"
            },
            {
                "id":                      "origFrequency",
                "elementType":             "number",
                "displayLabelID":          "ORIGINAL_FREQUENCY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "origFrequency",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ORIGINAL_FREQUENCY"
            },
            {
                "id":                      "frequencyType",
                "elementType":             "dropdown",
                "displayLabelID":          "FREQUENCY_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       this.freqTypeList,
                "bindValue":               "frequencyType",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "FREQUENCY_TYPE"
            },
            {
                "id":                      "lastCalDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_LAST_CALIBRATED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "lastCalDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_LAST_CALIBRATION"
            },
            {
                "id":                      "calDueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_NEXT_CALIBRATION_DUE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              this.domain.gtType.lockCalDueMaint == 'T',
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "calDueDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_NEXT_CALIBRATION_DUE"
            },
            {
                "id":                      "calUses",
                "elementType":             "number",
                "displayLabelID":          "USES_SINCE_LAST_CALIBRATION_INSPECTION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "calUses",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "USES_SINCE_LAST_CALIB_INSP"
            },
            {
                "id":                      "totalNumUses",
                "elementType":             "number",
                "displayLabelID":          "TOTALUSES_TO_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "totalNumUses",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TOTAL_USES_TO_DATE"
            },
            {
                "id":                      "certificateNum",
                "elementType":             "input",
                "displayLabelID":          "CERTIFICATION_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "certificateNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "CERTIFICATE_NUMBER"
            },
            {
                "id":                      "freqChangeDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_FREQUENCY_CHANGED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "freqChangeDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_FREQUENCY_CHANGED"
            },
            {
                "id":                      "vnumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CALIBRATION_SUPPLIER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "vnumber",
                "ngChangeEvent":           this.supplierUpdated.bind(this),
                "ngClickEvent":            this.openSupplierFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.supplierDrillDownOpen.bind(this),
                "maxlength":               30,
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "siteCodeList",
                "bindValue":               "siteCode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "calibrationCost",
                "elementType":             "number",
                "displayLabelID":          "CALIBRATION_COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "calibrationCost",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CALIBRATION_COST",
                "numMaxValue":             99999999999.9999,
                "numMinValue":             0
            },
            {
                "id":                      "toolFamily",
                "elementType":             "searchableinput",
                "displayLabelID":          "ASSET_FAMILY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolFamily",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openAssetFamilyFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               80,
                "helpdoc_key":             "ASSET_FAMILY"
            },
            {
                "id":                      "passFail",
                "elementType":             "dropdown",
                "displayLabelID":          "PASS_OR_FAIL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       this.passFailList,
                "bindValue":               "passFail",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PASS_OR_FAIL_CODE"
            },
            {
                "id":                      "useAsFreqAdj",
                "elementType":             "checkbox",
                "displayLabelID":          "USE_AS_AUTOMATIC_FREQUENCY_ADJUSTMENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "useAsFreqAdj",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "USE_AUTOMATIC_FREQ_ADJ"
            }
    ]);
        if (this.isFromGtMasterUIConfig && this.gtTypeDomain) {
            [ ...this.criticalView()
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.gtTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.gtTypeDomain.screenIsViewOnly;
                    }
                });
        }
    }

    loadGtMasterIdentificationData() {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CH information to the UI: Fields, grids and the CH Objective attachment bar. */
    bindDataToScreen() {
        this.populateCodes();
        // getDefaultContacts
        if (this.userData.restrictSupplier) {
            this.domain.gtMaster.businessUnit = this.userData.businessUnit;
            // this.getDefaultContacts();
        }
        this.formatDate();
        if (this.domain.gtMaster.vnumber) {
            this.validateSupplierAndGetSiteCodes().then(() => {
                this.loadUiLayout();
            });
        } else {
            this.loadUiLayout();
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        const gt = this.domain.gtMaster;
        gt.lastCalDate = dateToFrmtDate(gt.lastCalDate);
        gt.calDueDate = dateToFrmtDate(gt.calDueDate);
        gt.freqChangeDate = dateToFrmtDate(gt.freqChangeDate);
        this.domain.refreshDataSource.update(val => val + 1);
    }

    populateCodes() {
        if (!this.domain.gtMaster) {
            return;
        }
        this.getAssetClassificationList();
        this.getFedSupplyCodeList();
        this.getFedSupplyClassificationList();
        this.getSecurityClassificationList();
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        //First save CH Type then use new revision of CH type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1

        this.updateRecordsToElementsRelation();
        let gtType = this.gtTypeDomain.gtType.gtype;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let GTDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.GTDrawerView, true);

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": GTDrawerView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.currentScreenName,
            "typeCode":     gtType,
            "typeRev":      1,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getCurrentDBTime() {
        this.gtMasterCalibrationService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.currentDate) {
                    return data.currentDate;
                }
            }
        });
    }

    warningClickOk() {
        this.doFocus();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        let goingToState = transitionInfo.goingToState;
        if (this.domain.gtMaster) {
            switch (eventType) {
                case "stateChange":
                    if (transitionInfo) {
                        if ((this.domain.recordEdited() && this.domain.gtMaster && this.domain.gtMaster.toolNum &&
                                (goingToState != "/app/gtmaster/gtmasterpropertyrecord") &&
                                (goingToState != "/app/gtmaster/gtmastercalibration") &&
                                (goingToState != "/app/gtmaster/gtmasteridentification")) ||
                                (this.gtTypeDomain && !this.gtTypeDomain.saveDataDisable)) {
                            this.goingToStateWithoutSaving = goingToState;
                            doLogout = false;
                            this.warningMessage = this.lang().SAVE_DATA_WARNING;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            doLogout = false;
                            break;
                        }
                    }
                    super.cleanup();
                    // TODO: Fix hlog usage - $log.info("goingtostate=", goingToState);
                    this.domain.wasRecordLockedbyOther = this.domain.lockedByOther;
                    this.checkNotGoingToLockedState(transitionInfo);
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    // TODO: Fix hlog usage - $log.info("unloadHandler");
                    super.cleanup();
                    if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                        this.saveGtMasterDataToDb(true);
                        super.unlockGtMaster(this.domain.gtMaster.toolNum);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    openProcedureCodeFindForm() {
        setTimeout(() => {
            this.procedureCodeFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    procedureCodeFindFormGridClickOK(selectedRow: ProcedureCodeFindFormEvent) {
        this.domain.gtMaster.commRefNum = selectedRow[0].commRefNum;
        this.domain.refreshDataSource.update(val => val + 1);
        this.dataModified();
    }

    openAssetFamilyFindForm() {
        setTimeout(() => {
            this.assetFamilyFindFormComponent.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    assetFamilyFindFormGridClickOK(selectedRow: AssetFamilyFindFormEvent) {
        this.domain.gtMaster.toolFamily = selectedRow[0].toolFamily;
        this.domain.refreshDataSource.update(val => val + 1);
        this.dataModified();
    }

    openSupplierFindForm() {
        setTimeout(() => {
            let params: any = {
            //     'mfgOnly':          true,
            //     'isMfgReadOnly':    false
                'calibrationSupplier': true
            }
            this.supplierFindForm.loadComponent().then(component => {
                component.showFindForm(undefined, params);
            });
        }, 0);
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        if (selectedRow != null) {
            this.domain.gtMaster.vnumber = selectedRow[0].supplierNumber;
            this.domain.refreshDataSource.update(val => val + 1);
            this.supplierUpdated();
        }
    }

    supplierUpdated() {
        this.dataModified();
        this.updateSiteCode();
    }

    updateSiteCode() {
        if (this.domain.gtMaster && this.domain.gtMaster.vnumber) {
            this.domain.gtMaster.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        let params: SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.domain.gtMaster.vnumber
        };
        return firstValueFrom(this.gtMasterCalibrationService.getSupplierName(params)).then(data => {
            const siteCodeList = data.siteCodeList ? data.siteCodeList : [];
            this.domain.gtMaster.siteCodeList = siteCodeList;
            if (this.domain.gtMaster.siteCodeList && this.domain.gtMaster.siteCode && this.domain.gtMaster.siteCodeList.indexOf(this.domain.gtMaster.siteCode) < 0) {
                this.domain.gtMaster.siteCode = "";
            }
        });
    }

    supplierDrillDownOpen() {
        this.viewInfoDrilldown(this.domain.gtMaster.vnumber, this.lang().SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.domain.gtMaster.siteCode);
    }
}// Missing CommonModule export
