'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GtMasterPropertyRecordService } from "./gtMasterPropertyRecord.service";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';

@Component({
    selector: 'gt-master-property-record',
    templateUrl: './gtMasterPropertyRecord.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipAdminUiDrawerComponent,
        TipQaUiComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        DepartmentFindFormComponent,
        DataSegmentFindFormComponent
    ]
})
export class GtMasterPropertyRecordComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateName: string;
    validationTypes: string[];
    tabViewOnly: boolean;
    sortableOptionsGTDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsContractView: TipUiSortableOptions;
    sortableOptionsInventoryView: TipUiSortableOptions;
    criticalView: TipQaUiElement[];
    contractView: TipQaUiElement[];
    inventoryView: TipQaUiElement[];
    receiving: boolean;
    isStatusViewOnly: boolean;
    dataLoading: boolean;
    goingToStateWithoutSaving: string;

    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        this.departmentFindForm.componentSetter(element);
    }

    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }

    constructor(private gtMasterPropertyRecordService: GtMasterPropertyRecordService, public gtMasterService: GtMasterService, public domain: GtMasterDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, public gtTypeDomain: GtTypeDomain, private router: Router) {
        super("gtMasterPropertyRecord", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.currentScreenName = 'gtMasterPropertyRecord';
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsPropertyRecord232");

        if (this.tipSharedService.stateInfoService.getCurrentState().includes('gttypeuiconfig')) {
            this.isFromGtMasterUIConfig = true;
            this.gtType = this.gtTypeDomain.gtType;
            this.setLanguageFromUiConfiguration();
        } else {
            this.isFromGtMasterUIConfig = false;
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)]).then(() => window.location.reload());
        } );

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveData();
        } );

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.updateViews();
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'RECORD_CHANGED', () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)]).then(() => window.location.reload());
        } );

        this.subscribeToEventQueueService(this.gtTypeDomain, 'SELECTED_ROW_CHANGED', () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)]).then(() => window.location.reload());
        } );

        this.subscribeToEventQueueService(this.gtTypeDomain, 'SAVE_CONFIGURATION', () => {
            this.saveConfiguration();
        } );

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)]).then(() => window.location.reload());
        } );

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)]).then(() => window.location.reload());
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.isFromGtMasterUIConfig) {
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer.handleAdminUIPaneOpenClose("GTMasterIdentificationParentId", false);
        }
        this.activate();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "gtTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    activate() {
        super.activate();
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else if (this.domain.newRecord == true && (!this.domain.gtMaster || !this.domain.gtMaster.isInitilized)) {
            this.domain.gtMaster = {};
        }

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
            },
        };
        this.sortableOptionsCriticalView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map((i) => {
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
        this.sortableOptionsContractView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.contractView.map((i) => {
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
        this.sortableOptionsInventoryView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.inventoryView.map((i) => {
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
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsContractView = {
                "disabled": true,
            };
            this.sortableOptionsInventoryView = {
                "disabled": true,
            };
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
        this.domain.gtMasterOrig = lodash.cloneDeep(this.domain.gtMaster);
        this.assignViewDataSources(this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView);
    }

    cancelData() {
        this.domain.gtMaster = lodash.cloneDeep(this.domain.gtMasterOrig);
        this.domain.isGtMasterUpdating = false;
        this.domain.newRecord = false;
        this.updateViews();
        // this.router.navigate([this.navigationService.getRouteForState('app.nonconformance.chlist')]));
        // super.navigateToPage('chlist');
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.domain.gtMaster.message) {
            this.showWarningMessageWithFocus(this.domain.gtMaster.message);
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
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID] || element.label);
                this.focusId = element.id + "";
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        this.validData = true;
        this.focusId = "";
        this.criticalView.forEach((element) => {
            this.isElementValid(element);
        });

        this.inventoryView.forEach((element) => {
            this.isElementValid(element);
        });

        this.contractView.forEach((element) => {
            this.isElementValid(element);
        });

        if (!this.validData) {
            showModal('#warningMessGTMasterIdentification');
            return false;
        }

        if (!this.domain.gtMaster.toolNum) {
            this.showWarningMessageWithFocus(this.vari[0].TOOL_NUM_REQUIRED);
            return false;
        }

        return true;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutOfPropertyRecord() {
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
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.contractView, uiLayoutObj.inventoryView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.contractView) {
                            this.contractView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.contractView, this.contractView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.inventoryView) {
                            this.inventoryView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.inventoryView, this.inventoryView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.GTDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.GTDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    // TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.gtType.gtype);
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView);
                let combinedArrayOfAllSection = [ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();

                if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                    if (!this.getIsStatusViewOnly()) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.gtMaster.toolNum).then(data => {
                            if (!objectIsEmpty(data)) {
                                if (data.message) {
                                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else if (data.isLocked && this.domain.lockedByOther) {
                                    this.setScreenViewOnly();
                                    if (data.lockedBy != this.userData.loginId) {
                                        let warningMessage = this.generateRecordLockInfoMessage(data);
                                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                        uiLayoutUtils.disableValidationIcons(this.criticalView);
                        uiLayoutUtils.disableValidationIcons(this.inventoryView);
                        uiLayoutUtils.disableValidationIcons(this.contractView);
                        uiLayoutUtils.disableValidationIcons(this.GTDrawerView);
                    }
                }
                this.loadCustomElementsData();
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.contractView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.inventoryView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    setAccess() {
        if (this.isFromGtMasterUIConfig) {
            this.setScreenViewOnly();
        } else {
            if (this.tabViewOnly || this.domain.isGtMasterRecReadOnly) {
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
                this.criticalView = this.criticalView.filter(function (el) {
                    return el.id != element;
                });
                this.contractView = this.contractView.filter(function (el) {
                    return el.id != element;
                });
                this.inventoryView = this.inventoryView.filter(function (el) {
                    return el.id != element;
                });
                this.GTDrawerView.push(elmentToMove);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableFields() {
        let gtPwadmin =  this.userData.gtData.gtPwadmin || {};
        let isContractFieldsReadonly = gtPwadmin.editContractFields == 'T' ? 'F' : 'T';
        let isInventoryFieldsReadonly = gtPwadmin.editInventoryFields == 'T' ? 'F' : 'T';
        let gtType =  this.isFromGtMasterUIConfig ? this.gtTypeDomain.gtType : this.gtType;
        this.setElementState("fedSupplyClass", "F", gtType.fedSupplyClassValidate, "F");
        this.setElementState("fedSupplyCode", "F", gtType.fedSupplyCodeValidate, "F");
        this.setElementState("owningDepartment", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractAuthDoc", isContractFieldsReadonly, "O", "F");
        this.setElementState("owningOrganization", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractPostDate", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractAuthDate", isContractFieldsReadonly, "O", "F");
        this.setElementState("owningContract", (isContractFieldsReadonly == 'T' || gtType.editContract == 'F') ? 'T' : 'F', gtType.contractValidate, "F");
        this.setElementState("invDate", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invPostDate", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invRefDoc", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invRefDocDate", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("toolClass", "F", gtType.toolClassValidate, "F");
        this.setElementState("invLastAccounted", gtPwadmin.allowEditInvLastAccounted == 'T' ? 'F' : 'T', "O", "F");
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
            this.gtTypeDomain.gtType.toolClassValidate = this.lookUpUIElementById.get('toolClass').validationType;
            this.gtTypeDomain.gtType.fedSupplyCodeValidate = this.lookUpUIElementById.get('fedSupplyCode').validationType;
            this.gtTypeDomain.gtType.fedSupplyClassValidate = this.lookUpUIElementById.get('fedSupplyClass').validationType;
            this.gtTypeDomain.setRecordEdited();
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.contractView, this.inventoryView, this.GTDrawerView ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType.bind(this));
    }

    assignViewDataSources(criticalView: TipQaUiElement[], contractView: TipQaUiElement[], inventoryView: TipQaUiElement[], GTDrawerView: TipQaUiElement[]) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(contractView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(inventoryView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(GTDrawerView);
    }

    dataModified() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !this.dataLoading && !this.getIsStatusViewOnly()) {
            this.domain.recordIsEdited();
            this.lockGtMasterRecord(this.domain.gtMaster.toolNum);
        }
    }

    updateExtendedCost() {
        if (!this.dataLoading) {
            if (this.domain.gtMaster.cost && this.domain.gtMaster.toolQuantity) {
                this.domain.gtMaster.extendedCost = this.domain.gtMaster.cost * this.domain.gtMaster.toolQuantity;
            } else {
                this.domain.gtMaster.extendedCost = null;
            }
            this.domain.recordIsEdited();
        }
    }

    defaultUiFields() {
        this.GTDrawerView = [

        ];

        this.criticalView = [
            {
                "id":                      "unitOfMeasure",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "UNIT_OF_MEASURE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "unitOfMeasure",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "UNIT_OF_MEASURE"
            },
            {
                "id":                      "weight",
                "elementType":             "input",
                "displayLabelID":          "WEIGHT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "weight",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "WEIGHT"
            },
            {
                "id":                      "toolClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ASSET_CLASSIFICATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "assetClassificationList",
                "bindValue":               "toolClass",
                "codePropertyName":        "toolClass",
                "descriptionPropertyName": "toolClassDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ASSET_CLASSIFICATION"
            },
            {
                "id":                      "natoStockroomNumber",
                "elementType":             "input",
                "displayLabelID":          "NATO_STOCK_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "natoStockroomNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NATO_STOCK_NUMBER"
            },
            {
                "id":                      "loantype",
                "elementType":             "input",
                "displayLabelID":          "UK_MD_LOAN_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "loantype",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "UK_MD_LOAN_TYPE"
            },
            {
                "id":                      "industrialSecClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "INDUSTRIAL_SECURITY_CLASSIFICATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "securityClassificationList",
                "bindValue":               "industrialSecClass",
                "codePropertyName":        "industrialSecClass",
                "descriptionPropertyName": "industrialSecClassDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INDUSTRIAL_SECURITY_CLASSIFICATION"
            },
            {
                "id":                      "toolQuantity",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolQuantity",
                "ngChangeEvent":           this.updateExtendedCost.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY"
            },
            {
                "id":                      "cost",
                "elementType":             "number",
                "displayLabelID":          "COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "cost",
                "ngChangeEvent":           this.updateExtendedCost.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COST"
            },
            {
                "id":                      "extendedCost",
                "elementType":             "number",
                "displayLabelID":          "EXTENDED_COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "extendedCost",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "EXTENDED_COST"
            },
            {
                "id":                      "fedSupplyCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "FEDERAL_SUPPLY_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "fedSupplyCodeList",
                "bindValue":               "fedSupplyCode",
                "codePropertyName":        "fedSupplyCode",
                "descriptionPropertyName": "fedSupplyCodeDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FEDERAL_SUPPLY_CODE"
            },
            {
                "id":                      "fedSupplyClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "FEDERAL_SUPPLY_CLASSIFICATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "fedSupplyClassificationList",
                "bindValue":               "fedSupplyClass",
                "codePropertyName":        "fedSupplyClass",
                "descriptionPropertyName": "fedSupplyClassDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FEDERAL_SUPPLY_CLASSIFICATION"
            }
        ];

        this.contractView = [
            {
                "id":                      "owningContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "OWNING_CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "owningContract",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openOwningContractFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OWNING_CONTRACT"
            },
            {
                "id":                      "owningDepartment",
                "elementType":             "searchableinput",
                "displayLabelID":          "OWNING_DEPARTMENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "owningDepartment",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openOwningDepartmentFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OWNING_DEPARTMENT"
            },
            {
                "id":                      "contractAuthDoc",
                "elementType":             "input",
                "displayLabelID":          "AUTHORIZING_DOCUMENT_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "contractAuthDoc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "AUTHORIZING_DOCUMENT_NUMBER"
            },
            {
                "id":                      "owningOrganization",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "owningOrganization",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openCustomerFind.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "contractPostDate",
                "elementType":             "date",
                "displayLabelID":          "CONTRACT_POST_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "contractPostDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CONTRACT_POSTED"
            },
            {
                "id":                      "contractAuthDate",
                "elementType":             "date",
                "displayLabelID":          "CONTRACT_AUTH_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "contractAuthDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_AUTHORIZING_DOCUMENT"
            }
        ];

        this.inventoryView = [
            {
                "id":                      "invDate",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_OF_INVENTORY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_INVENTORY"
            },
            {
                "id":                      "invPostDate",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_INVENTORY_POSTED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invPostDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_INVENTORY_POSTED"
            },
            {
                "id":                      "invRefDoc",
                "elementType":             "input",
                "displayLabelID":          "INVENTORY_AUTHORIZING_DOCUMENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invRefDoc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INVENTORY_AUTHORIZING_DOCUMENT"
            },
            {
                "id":                      "invRefDocDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_AUTHORIZING_DOCUMENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invRefDocDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_AUTHORIZING_DOCUMENT"
            },
            {
                "id":                      "invLastAccounted",
                "elementType":             "checkbox",
                "displayLabelID":          "ACCOUNT_DURING_LAST_INV",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invLastAccounted",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ACCOUNT_DURING_LAST_INV"
            }
        ];
        if (this.isFromGtMasterUIConfig && this.gtTypeDomain) {
            [ ...this.criticalView,
                ...this.contractView,
                ...this.inventoryView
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
        this.loadUILayoutOfPropertyRecord();
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.domain.gtMaster.contractAuthDate = frmtDateToDate(this.domain.gtMaster.contractAuthDate);
        this.domain.gtMaster.contractPostDate = frmtDateToDate(this.domain.gtMaster.contractPostDate);
        this.domain.gtMaster.invDate = frmtDateToDate(this.domain.gtMaster.invDate);
        this.domain.gtMaster.invRefDocDate = frmtDateToDate(this.domain.gtMaster.invRefDocDate);
        this.domain.gtMaster.invPostDate = frmtDateToDate(this.domain.gtMaster.invPostDate);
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
        this.updateRecordsToElementsRelation();
        let gtType = this.gtTypeDomain.gtType.gtype;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);
        let contractView = uiLayoutUtils.getViewWithoutDataSources(this.contractView, true);
        let inventoryView = uiLayoutUtils.getViewWithoutDataSources(this.inventoryView, true);
        let GTDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.GTDrawerView, true);

        let uiLayout = { "criticalView": criticalView, "contractView": contractView, "inventoryView": inventoryView, "adminDrawerView": GTDrawerView };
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
                let warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getCurrentDBTime() {
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        if (this.domain.currentSelectedRecord) {
            switch (eventType) {
                case "stateChange":
                    if (transitionInfo) {
                        if ((this.domain.recordEdited && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.toolNum &&
                                (transitionInfo.goingToState != "app.gtmaster.gtmasterpropertyrecord") &&
                                (transitionInfo.goingToState != "app.gtmaster.gtmastercalibration") &&
                                (transitionInfo.goingToState != "app.gtmaster.gtmasteridentification")) ||
                                (this.gtTypeDomain && !this.gtTypeDomain.saveDataDisable)) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            doLogout = false;
                            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    openOwningContractFindForm() {
        this.contractFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    contractFindFormGridClickOK(selectedRows: ContractFindFormEvent) {
        if (lodash.size(selectedRows)) {
            this.domain.gtMaster.owningContract = selectedRows[0].contract;
            this.dataModified();
        }
    }

    openCustomerFind() {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    customerFindFormGridClickOK(selectedRows: CustomerFindFormEvent) {
        if (lodash.size(selectedRows)) {
            this.domain.gtMaster.owningOrganization = selectedRows[0].customer;
            this.dataModified();
        }
    }

    openOwningDepartmentFindForm() {
        this.departmentFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    departmentFindFormGridClickOK(selectedRows: DepartmentFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.gtMaster.owningDepartment = selectedRows[0].deptNumber;
            this.dataModified();
        }
    }

    showWarningMessageWithFocus(message: string) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.warningClickOk()
        });
    }
}// Missing CommonModule export
