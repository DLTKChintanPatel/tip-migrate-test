'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, ChangeDetectionStrategy, signal, effect, viewChild, viewChildren} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { GtMasterToolStatusService } from "./gtMasterToolStatus.service";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.types';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { AssetLimitationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetLimitationFindForm/assetLimitationFindForm.component';
import { TipQaDropDownSelectOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.types';
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { AssetCriticalityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetCriticalityFindForm/assetCriticalityFindForm.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { TipValidationTypeInfoComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';

@Component({
    selector: 'gt-master-tool-status',
    templateUrl: './gtMasterToolStatus.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipZoomMemoFormComponent,
        TipAdminUiDrawerComponent,
        TipQaUiSignalComponent,
        TipValidationTypeInfoComponent,
        LocationFindFormComponent,
        AssetLimitationFindFormComponent,
        DepartmentFindFormComponent,
        DataSegmentFindFormComponent,
        AssetCriticalityFindFormComponent
    ]
})
export class GtMasterToolStatusComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateName: string;
    tabViewOnly: boolean;
    sortableOptionsGTDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsCalibrationDueView: TipUiSortableOptions;
    sortableOptionsCommentView: TipUiSortableOptions;
    sortableOptionsSfeMaterialView: TipUiSortableOptions;
    readonly criticalView = signal<TipQaUiElement[]>([]);
    readonly calibrationDueView = signal<TipQaUiElement[]>([]);
    readonly commentView = signal<TipQaUiElement[]>([]);
    readonly sfeMaterialView = signal<TipQaUiElement[]>([]);
    receiving: boolean;
    commentAttachSettings: TipAttachmentSettings;
    isStatusViewOnly: boolean;
    goingToStateWithoutSaving: string;
    priorityList: TipQaDropDownSelectOptions[] = this.getPriorityListObjectArray();

    criticalityFindFormRef = viewChild<AssetCriticalityFindFormComponent>(AssetCriticalityFindFormComponent);
    criticalityFindForm = new LazyLoadedChildHelper<AssetCriticalityFindFormComponent>();

    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);

    locationFindFormRef = viewChild<LocationFindFormComponent>(LocationFindFormComponent);
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();

    assetLimitationFindFormRef = viewChild<AssetLimitationFindFormComponent>(AssetLimitationFindFormComponent);
    assetLimitationFindForm = new LazyLoadedChildHelper<AssetLimitationFindFormComponent>();

    departmentFindFormRef = viewChild<DepartmentFindFormComponent>(DepartmentFindFormComponent);
    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();

    adminUiDrawerRef = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);

    dataSegmentFindFormRef = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();

    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);

    constructor(private gtMasterToolStatusService: GtMasterToolStatusService, public gtMasterService: GtMasterService, public domain: GtMasterDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, public gtTypeDomain: GtTypeDomain, router: Router) {
        super("gtMasterToolStatus", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
        this.setupLazyLoadedComponentEffects();
    }

    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.criticalityFindFormRef();
            if (component) {
                this.criticalityFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.locationFindFormRef();
            if (component) {
                this.locationFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.assetLimitationFindFormRef();
            if (component) {
                this.assetLimitationFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.departmentFindFormRef();
            if (component) {
                this.departmentFindForm.componentSetter(component);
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
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.currentScreenName = 'gtMasterToolStatus';
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsToolStatus232");
        this.isFromGtMasterUIConfig = false;

        if (this.tipSharedService.stateInfoService.getCurrentState().includes('gttypeuiconfig')) {
            this.isFromGtMasterUIConfig = true;
            this.gtType = this.gtTypeDomain.gtType;
            this.setLanguageFromUiConfiguration();
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.navigateWithReload(this.stateName, {});
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.initAttachmentBars();
            this.loadGtMasterIdentificationData();
            this.updateViews();
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'RECORD_CHANGED', () => {
            this.navigateWithReload(this.stateName, {});
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'SELECTED_ROW_CHANGED', () => {
            this.navigateWithReload(this.stateName, {});
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'SAVE_CONFIGURATION', () => {
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.navigateWithReload(this.stateName, {});
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, 'DATA_MODIFIED', () => {
            this.dataModified();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.navigateWithReload(this.stateName, {});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.activate();
    }
    
    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "gtTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    getPriorityListObjectArray(): TipQaDropDownSelectOptions[] {
        return [
            {
                id: '0',
                name: '0'
            },
            {
                id: '1',
                name: '1'
            },
            {
                id: '2',
                name: '2'
            },
            {
                id: '3',
                name: '3'
            },
            {
                id: '4',
                name: '4'
            },
            {
                id: '5',
                name: '5'
            },
            {
                id: '6',
                name: '6'
            },
            {
                id: '7',
                name: '7'
            },
            {
                id: '8',
                name: '8'
            },
            {
                id: '9',
                name: '9'
            }
        ]
    }

    activate() {
        super.activate();
        if (this.domain.currentSelectedRecord() && this.domain.recordEdited() == false) {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
        } else if (this.domain.newRecord() == true && (!this.domain.gtMaster || !this.domain.gtMaster.isInitilized)) {
            this.domain.gtMaster = {};
        }
        this.initAttachmentBars();

        this.getGtType().then(() => {
            this.initUISortingOptions();
            this.loadGtMasterIdentificationData();
        });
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
        this.sortableOptionsCalibrationDueView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.calibrationDueView().map((i) => {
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
        this.sortableOptionsCommentView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.commentView().map((i) => {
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

        this.sortableOptionsSfeMaterialView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.sfeMaterialView().map((i) => {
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

        if (this.userData.isWebAdmin == false || !this.isFromGtMasterUIConfig || !this.gtTypeDomain || this.gtTypeDomain.screenIsViewOnly) {
            this.sortableOptionsGTDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
            this.sortableOptionsCalibrationDueView = {
                "disabled": true};
            this.sortableOptionsSfeMaterialView = {
                "disabled": true};
            this.sortableOptionsCommentView = {
                "disabled": true};
        }
    }

    initAttachmentBars () {
        this.commentAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.gtMaster?.toolLimitationAttachGrp || 0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.commentAttachSettings );
    }

    saveData() {
        if (this.validateRequiredFields()) {
            this.saveGtMasterDataToDb();
        }
    }

    updateViews() {
        // TODO: Fix hlog usage - $log.info('updateViews');
        this.formatDate();
        this.loadCommentData();
        this.domain.gtMasterOrig = lodash.cloneDeep(this.domain.gtMaster);
        this.commentAttachSettings.attachmentGrp = this.domain.gtMaster.toolLimitationAttachGrp;
        this.assignViewDataSources(this.criticalView(), this.calibrationDueView(), this.commentView(), this.GTDrawerView, this.sfeMaterialView());
    }

    cancelData() {
        this.domain.gtMaster = lodash.cloneDeep(this.domain.gtMasterOrig);
        this.domain.isGtMasterUpdating = false;
        this.domain.newRecord.set(false);
        this.updateViews();
        // super.navigateToPage('chlist');
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [ this.criticalView(), this.calibrationDueView(), this.commentView(), this.GTDrawerView, this.sfeMaterialView() ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        this.commentAttachSettings.isViewOnly = true;
        if (this.domain.gtMaster.message) {
            this.showWarningMessageWithFocus(this.domain.gtMaster.message);
        }
    }

    setIsStatusViewOnly(disabled: boolean) {
        this.isStatusViewOnly = disabled;
        if (this.isStatusViewOnly) {
            if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                super.unlockGtMaster(this.domain.gtMaster.toolNum);
                this.notificationService.unsubscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
            }
        }
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || objectIsEmpty(this.domain.gtMaster);
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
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

        this.commentView().forEach((element) => {
            this.isElementValid(element);
        });

        this.calibrationDueView().forEach((element) => {
            this.isElementValid(element);
        });

        this.sfeMaterialView().forEach((element) => {
            this.isElementValid(element);
        });

        if (!this.validData) {
            showModal('#warningMessGTMasterIdentification');
            return false;
        }

        if (!this.domain.gtMaster.toolNum) {
            this.showWarningMessageWithFocus(this.getVariMessage("TOOL_NUM_REQUIRED"));
            return false;
        }
        if (this.domain.gtMaster.recalcCalDue === "T" && this.domain.gtMaster.calDueDate == null) {
            this.showWarningMessageWithFocus(this.getVariMessage("DATE_NEXT_DUE_NEEDED_FOR_ASSET_STATUS"));
            return false;
        }

        return true;
    }

    loadCommentData() {
        if ( this.domain.gtMaster && this.domain.gtMaster.toolLimitationMtsn > 0 && this.domain.gtMaster.toolLimitationMtsn != this.domain.gtMaster.toolLimitationMtsnLoaded ) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType":   "GT",
                "rStatus":      this.domain.gtMaster.rstatus,
                "mtsn":         this.domain.gtMaster.toolLimitationMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.gtMasterToolStatusService.getMemo(memoRequestDto)
                    .subscribe(data => {
                        this.domain.gtMaster.toolLimitationComments = data.text;
                        this.domain.gtMaster.toolLimitationMtsnLoaded = lodash.cloneDeep(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtMaster.toolLimitationComments = "";
            }
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutOfToolStatus() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let gtType = this.tipSharedService.stateInfoService.getCurrentState().includes('gttypeuiconfig') ? this.gtTypeDomain.gtType : this.gtType;
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.currentScreenName,
                "typeCode":     gtType.gtype,
                "typeRev":      1,   //GT Master record is not tied to GT type hence use static value for saving UI layout
                "businessUnit": gtType.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.calibrationDueView, uiLayoutObj.commentView, uiLayoutObj.adminDrawerView, uiLayoutObj.sfeMaterialView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.calibrationDueView(), this.commentView(), this.GTDrawerView, this.sfeMaterialView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.calibrationDueView) {
                            this.calibrationDueView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.calibrationDueView, this.calibrationDueView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.commentView) {
                            this.commentView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.commentView, this.commentView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.GTDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.GTDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.sfeMaterialView) {
                            this.sfeMaterialView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.sfeMaterialView, this.sfeMaterialView(), allSavedElements, allDefaultElements));
                        }
                    }
                } else {
                    // TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.gtType.gtype);
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView(), this.calibrationDueView(), this.commentView(), this.GTDrawerView, this.sfeMaterialView());
                let combinedArrayOfAllSection = [ this.criticalView(), this.calibrationDueView(), this.commentView(), this.GTDrawerView, this.sfeMaterialView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                if (!this.getIsStatusViewOnly()) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.domain.gtMaster.toolNum).then(data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.showWarningMessageWithFocus(this.getVariMessage(data.message));
                            } else if (data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.showWarningMessageWithFocus(this.generateRecordLockInfoMessage(data));
                                }
                            } else {
                                if (this.notificationService) {
                                    this.manageSubscription("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                                }
                            }
                        }
                    });
                }
                this.enableDisableFields();
                if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
                    if (this.notificationService) {
                        this.manageSubscription("GT" + this.domain.currentSelectedRecord().toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                    }
                }
                $('#toolLimitationComments').attr('contenteditable', `${!this.lookUpUIElementById.get("toolLimitationComments").isReadOnly}`);
                $('#transOutDisplayMessage').attr('contenteditable', `${!this.lookUpUIElementById.get("transOutDisplayMessage").isReadOnly}`);

                if (this.isFromGtMasterUIConfig) {
                    this.uiConfigSetup(); //Only for GtType maintenance
                    if (!this.isWebAdminAndFromUiConfig() || !this.gtTypeDomain || this.gtTypeDomain.screenIsViewOnly) {
                        uiLayoutUtils.disableValidationIcons(this.criticalView());
                        uiLayoutUtils.disableValidationIcons(this.calibrationDueView());
                        uiLayoutUtils.disableValidationIcons(this.commentView());
                        uiLayoutUtils.disableValidationIcons(this.GTDrawerView);
                        uiLayoutUtils.disableValidationIcons(this.sfeMaterialView());
                    }
                }
                // Call updateViews() immediately so the initial render has correct data regardless of which branch is taken
                this.updateViews();

                // Create new attachmentSettings objects so wrapper detects changes
                [this.criticalView(), this.calibrationDueView(), this.commentView(), this.sfeMaterialView()].forEach(view => {
                    view.forEach(el => {
                        if (el.attachmentSettings) {
                            el.attachmentSettings = { ...el.attachmentSettings };
                        }
                    });
                });

                // Force view signals to emit new values after attachmentSettings are updated
                this.criticalView.set([...this.criticalView()]);
                this.calibrationDueView.set([...this.calibrationDueView()]);
                this.commentView.set([...this.commentView()]);
                this.sfeMaterialView.set([...this.sfeMaterialView()]);

                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                this.domain.toolLimitationAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "toolLimitationComments");
                const customDataSub = this.loadCustomElementsData();
                if (customDataSub) {
                    customDataSub.add(() => {
                        // Re-apply after custom data is loaded to reflect fetched attachment group values
                        this.updateViews();
                        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                        this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                        this.domain.toolLimitationAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "toolLimitationComments");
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
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                this.domain.toolLimitationAttachment =  uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "toolLimitationComments");

                // Trigger change detection after data is loaded
                this.domain.refreshDataSource.update(val => val + 1);
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.calibrationDueView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.commentView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.sfeMaterialView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /**
     * Manually refresh all attachment bars after custom data is loaded.
     * This forces attachment bars to reload with the updated attachmentGrp values by creating
     * new attachmentSettings object references on the view elements.
     * This triggers Angular's input binding change detection.
     */
    refreshAllAttachmentBars() {
        [this.criticalView(), this.calibrationDueView(), this.commentView(), this.sfeMaterialView()].forEach(view => {
            if (view) {
                view.forEach(element => {
                    if (element.elementType && element.elementType.startsWith("attachmentbar") && element.attachmentSettings) {
                        element.attachmentSettings = { ...element.attachmentSettings };
                        const lookupEl = this.lookUpUIElementById ? this.lookUpUIElementById.get(element.elementId) : null;
                        if (lookupEl) {
                            lookupEl.attachmentSettings = element.attachmentSettings;
                        }
                    }
                });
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
                this.calibrationDueView.update(view => view.filter((el) => {
                    return el.id != element;
                }));
                this.commentView.update(view => view.filter((el) => {
                    return el.id != element;
                }));
                this.sfeMaterialView.update(view => view.filter((el) => {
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
        this.setElementState("gtStatusCode", "F", gtType.statusValidate, "F");
        this.setElementState("dueDate", gtPwadmin.allowEditDueDate == 'T' ? 'F' : 'T', "O", "F");
        //according to Jim and req on issue 37808 recalcCaldue should always be read only
        //this.setElementState("recalcCalDue", gtPwadmin.allowMaintainRecalcStatus == 'T' ? 'F' : 'T', "O", "F");
        this.setElementState("recalcCalStatusDate", gtPwadmin.allowEditRecalcDueDate == 'T' ? 'F' : 'T', "O", "F");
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
            this.gtTypeDomain.gtType.statusValidate = this.lookUpUIElementById.get('gtStatusCode').validationType;
            this.gtTypeDomain.setRecordEdited();
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView(), this.calibrationDueView(), this.commentView(), this.GTDrawerView, this.sfeMaterialView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView(), this.calibrationDueView(), this.commentView(), this.GTDrawerView, this.sfeMaterialView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType.bind(this));
    }

    assignViewDataSources(criticalView: TipQaUiElement[], calibrationDueView: TipQaUiElement[], commentView: TipQaUiElement[], GTDrawerView: TipQaUiElement[], sfeMaterialView: TipQaUiElement[]) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(calibrationDueView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(commentView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(GTDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(sfeMaterialView);
    }

    dataModified() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !this.getIsStatusViewOnly()) {
            this.domain.recordIsEdited();
            this.lockGtMasterRecord(this.domain.gtMaster.toolNum);
        }
    }

    defaultUiFields() {
        this.GTDrawerView = [

        ];

        this.criticalView.set([
            {
                "id":                      "gtStatusCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ASSET_STATUS",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "assetStatusList",
                "bindValue":               "gtStatusCode",
                "codePropertyName":        "gtStatusCode",
                "descriptionPropertyName": "statusDesc",
                "ngChangeEvent":           this.gtStatusCodeUpdated.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ASSET_STATUS"
            },
            {
                "id":                      "statusCodeLogin",
                "elementType":             "input",
                "displayLabelID":          "STATUS_REVISED_BY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "statusCodeLogin",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.statusCodeLoginDrillDownOpen.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "statusCodeDate",
                "elementType":             "input",
                "displayLabelID":          "DATE_STATUS_REVISED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "statusCodeDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_STATUS_CHANGED_REVISED"
            },
            {
                "id":                      "toolCriticalityCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "TOOL_CRITICALITY_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolCriticalityCode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openCriticalityCodeFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "CRITICALITY_CODE"
            },
            {
                "id":                      "toolLimitationCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "TOOL_LIMITATION_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "maxlength":               15,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolLimitationCode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.assetLimitaionQuery.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TOOL_LIMITATION_CODE"
            },
            {
                "id":                      "locationCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "locationCode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openLocationFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "dueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_EXPECTED_RETURN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "dueDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXPECTED_RETURN"
            },
            {
                "id":                      "priority",
                "elementType":             "dropdown",
                "displayLabelID":          "PRIORITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       this.priorityList,
                "bindValue":               "priority",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY"
            },
            {
                "id":                      "transOutDisplayMessage",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "DISPLAY_THE_FOLLOWING_MESSAGE_ON_CHECK_TRANSFER_OUT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                // "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "transOutDisplayMessage",
                "ngChangeEvent":           this.updateCommentText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ]);

        this.calibrationDueView.set([
            {
                "id":                      "recalcCalDue",
                "elementType":             "checkbox",
                "displayLabelID":          "RECALCULATED_CALIBRATION_DUE_DATE_OUT_TRANSACTIONS",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "recalcCalDue",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECALCULATE_CALDUEDATE"
            },
            {
                "id":                      "recalcCalStatusDate",
                "elementType":             "date",
                "displayLabelID":          "RECALCULATE_CALIBRATION_STATUS_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "max":                     this.getCurrentFrmtDate(),
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "recalcCalStatusDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECALCULATE_CALDUEDATE"
            }
        ]);

        this.commentView.set([
            {
                "id":                      "toolLimitationComments",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "TOOL_LIMITATION_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolLimitationComments",
                "attachmentSettings":      this.commentAttachSettings,
                "attachmentSaveEvent":     this.saveCommentAttachments.bind(this),
                "ngChangeEvent":           this.updateCommentText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
    ]);
        this.sfeMaterialView.set([
            {
                "id":                      "setAllocMatCureOnOpComp",
                "elementType":             "checkbox",
                "displayLabelID":          "RECORDING_OF_THIS_ASSET_IN_SFE_WILL_SET_ALLOCATED_MATERIAL_TO_BE_CURED_UPON_OP_COMPLETION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "setAllocMatCureOnOpComp",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "initMachHandlExpInSfe",
                "elementType":             "checkbox",
                "displayLabelID":          "RECORDING_OF_THIS_ASSET_IN_SFE_INITIATES_STAGING_LIFE_EXPIRATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "initMachHandlExpInSfe",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
    ]);
        if (this.isFromGtMasterUIConfig && this.gtTypeDomain) {
            [ ...this.criticalView(),
                ...this.calibrationDueView(),
                ...this.commentView(),
                ...this.sfeMaterialView()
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
        if (this.userData.restrictSupplier) {
            this.domain.gtMaster.businessUnit = this.userData.businessUnit;
            // this.getDefaultContacts();
        }
        this.formatDate();
        this.loadUILayoutOfToolStatus();
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        const gt = this.domain.gtMaster;
        gt.dueDate = frmtDateToDate(gt.dueDate);
        gt.recalcCalStatusDate = frmtDateToDate(gt.recalcCalStatusDate);
        this.domain.refreshDataSource.update(val => val + 1);
    }

    populateCodes() {
        if (!this.domain.gtMaster) {
            return;
        }
        this.getAssetStatusList();
        this.getAssetClassificationList();
        this.getFedSupplyCodeList();
        this.getFedSupplyClassificationList();
        this.getSecurityClassificationList();
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let gtType = this.gtTypeDomain.gtType.gtype;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let calibrationDueView = uiLayoutUtils.getViewWithoutDataSources(this.calibrationDueView(), true);
        let commentView = uiLayoutUtils.getViewWithoutDataSources(this.commentView(), true);
        let GTDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.GTDrawerView, true);
        let sfeMaterialView = uiLayoutUtils.getViewWithoutDataSources(this.sfeMaterialView(), true);

        let uiLayout = { "criticalView": criticalView, "calibrationDueView": calibrationDueView, "commentView": commentView, "adminDrawerView": GTDrawerView, "sfeMaterialView": sfeMaterialView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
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
                let warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateCommentText () {
        this.domain.gtMaster.isToolLimitationCommentUpdated = true;
        this.dataModified();
    }

    saveCommentAttachments( attachmentGrp: number ) {
        this.domain.gtMaster.toolLimitationAttachGrp = attachmentGrp;
        this.domain.gtMaster.isToolLimitationAttachmentUpdated = true;
        this.dataModified();
    }

    warningClickOk() {
        this.doFocus();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        if (this.domain.gtMaster) {
            switch (eventType) {
                case "stateChange":
                    if (transitionInfo) {
                        if ((this.domain.recordEdited() && this.domain.gtMaster && this.domain.gtMaster.toolNum &&
                            (transitionInfo.goingToState != "/app/gtmaster/gtmasterpropertyrecord") &&
                            (transitionInfo.goingToState != "/app/gtmaster/gtmastercalibration") &&
                            (transitionInfo.goingToState != "/app/gtmaster/gtmasteridentification")) ||
                            (this.gtTypeDomain && !this.gtTypeDomain.saveDataDisable)) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            doLogout = false;
                            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
                            break;
                        }
                    }
                    super.cleanup();
                    // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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
                        this.notificationService.unsubscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
                    }
                    break;
            }
        }
        return doLogout;
    }

    openDepartmentFindForm() {
        this.departmentFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    departmentFindFormGridClickOK(selectedRows: DepartmentFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.gtMaster.owningDepartment = selectedRows[0].deptNumber;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openCriticalityCodeFindForm() {
        this.criticalityFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    criticalityCodeFindFormGridClickOK(selectedRow: any) {
        this.domain.gtMaster.toolCriticalityCode = selectedRow[0].toolCriticalityCode;
        this.domain.refreshDataSource.update(val => val + 1);
        this.dataModified();
    }

    openLocationFindForm() {
        this.locationFindForm.loadComponent().then(component => {
            let findFormParams = {
                moduleType: "GT"
            };
            component.showFindForm(findFormParams)
        });
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent) {
        if (lodash.size(selectedRows)) {
            this.domain.gtMaster.locationCode = selectedRows[0].locateCode;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    assetLimitaionQuery() {
        this.assetLimitationFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetLimitaionFindFormGridClickOK(selectedRows: any) {
        if (lodash.size(selectedRows)) {
            this.domain.gtMaster.toolLimitationCode = selectedRows[0].toolLimitationCode;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    statusCodeLoginDrillDownOpen() {
        this.viewInfoDrilldown(this.domain.gtMaster.statusCodeLogin, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    getCurrentFrmtDate() {
        let currentDate = dateToFrmtDateYyyyMmDd(new Date());
        return currentDate;
    }

    showWarningMessageWithFocus(message: string) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.warningClickOk()
        });
    }
} 
