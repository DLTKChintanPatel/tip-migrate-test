/**
 * Base controller class
 */
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../services/navigation.service';
import { Router } from '@angular/router';
import { hideModal, makeAllTipUsedModalResizableAndDraggable, showModal, unhideBackgroundTab } from '../utils/htmlComponentUtils';
import { fillUpFromToDatesIfNull, focusElementById as focusElementByIdUtil } from '../utils/tipElementUtils';
import {environment} from "../../../environments/environment";
import { Observable, Subscription} from "rxjs";
import {EventQueueService} from "../appEvent/event.queue.service";
import { AppEvent } from '../appEvent/event.class';
import { TipAttachmentSettings } from './tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { getRestrictSupplierParamInfoObj, getVariMessage } from '../utils/tipUtils';
import { firstValueFrom } from '../utils/observableUtils';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { SupplierRestrictionObj } from '../types/tipBasicTypes';
import { map } from 'rxjs/operators';
import { InterfaceProfileRequestDTO } from 'src/sm_client/app/common/dataservice/dto/interfaceProfileRequestDTO.model';
import { InterfaceProfileListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/interfaceProfileListResponseDTO.model';
import { dateToFrmtDateDetailed, frmtDateToDate } from '../utils/dateUtils';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { Enums, MESSAGE_DIALOG_BOX } from './common/enums-angular';
import { AppDomain } from '../app.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { isValueInList } from '../utils/listUtils';
import { DmWhereUsedChangeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedChangeRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { SupplierRestrictOptions } from './common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
import { UserData } from 'src/sm_client/app/common/user/user';
import { RecordLockStatusDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model';
import { generateRecordLockInfoMessage } from '../utils/recordLockUtils';
import { DomainInterface } from '../interfaces/domain.interface';

export type StateTransitionInfo = {
    leavingState: string,
    goingToState: string,
    goingToStateParams: any
}
export type CleanUpEvents = "stateChange"|"tip:download"|"tip:logout"|"unloadHandler"|"messageHandler";
export type AttachmentModuleName = "AC"|"AM"|"CA"|"CH"|"DM"|"G"|"GT"|"IP"|"NC"|"RI"|"SN"|"SPC"|"SR"|"TM"|"TCM"|"APQ"|"FME"|"RSK"|"CM"
export type MemoModuleName = "AC"|"AM"|"CA"|"CH"|"DM"|"G"|"GT"|"IP"|"NC"|"RI"|"SN"|"SPC"|"SR"|"TM"|"TCM"|"APQ"|"FME"|"RSK"|"CM";
/** Contains the USER information */
const USER = new WeakMap();
const NOT_SUPPORTED_FORMATS_FOR_JASPER = new Set([ "alignCenter", "alignRight", "alignJustify", "codeBlock", "blockquote" ]);

class BaseComponentController {
    private static isProcessingLogout: boolean = false;
    vari:any;
    userData: UserData;
    messageHandler: any;
    stateTransitionList: string[];
    stateToList: string[];
    selectBoxInstance: {};
    selectedGridLayoutConfig: {};
    configListMap: {};
    securityGroups: {};
    gridConfigList: any;
    enums: Enums;
    unloadHandler: () => void;
    beforeunloadHandler: (event?: BeforeUnloadEvent) => void;
    hasLanguageLoadedForUnAuthenticated: any;
    locale: any;
    language: any;
    config: any;
    tempLayoutArray: any;
    warningMessage: any;
    lang: any;
    selectedGridColumnsWithOriginalOrder: any;
    private eventQueueServiceSubscriptions: Subscription[];
    supplierRestrictionObj: SupplierRestrictionObj;
    lookUpMap: any;
    workOrderStatusList: any;
    workOrderStatusListWithEmptyString: any;
    appDomain: AppDomain;
    angularDataService: AngularDataService;
    recordLockIsProcessing: boolean;

    constructor(public name: string, angularDataService: AngularDataService, public navigationService: NavigationService, domain: DomainInterface|null, public tipSharedService: TipSharedService, protected router: Router) {
        this.angularDataService = angularDataService;
        USER.set(this, this.angularDataService.getUser());
        this.initialize();
        this.selectBoxInstance = {}; //dropdown menu of config list
        this.selectedGridLayoutConfig = {};
        this.gridConfigList = {};
        this.configListMap = {};
        this.securityGroups = {};
        this.enums = new Enums();
        this.appDomain = tipSharedService?.appDomain;
        this.eventQueueServiceSubscriptions = [];
        //Added to clear domain on business Unit change
        this.userData = this.angularDataService.getUser() ? this.angularDataService.getUser().getUserData() : null;
        if (domain) {
            if (this.userData) {
                if(domain.shouldClear(this.userData)) {
                    domain.clear();
                }
            }
        }
        this.vari = this.angularDataService.returnLanguage();
        if (!this.vari) {
           this.initLanguage();
        }

        this.messageHandler = (event) => {
            if (event.data === 'iframe_close') {
                $log.info("CAPTURED iframe_close.");
                if (this.cleanup("unloadHandler")) {
                    if(environment.production) {
                        this.logout(true);
                    }
                } else {
                    if(environment.production) {
                        this.logout(false);
                    }
                }
            }
        };

        //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
        this.unloadHandler = () => {
            $log.info("CAPTURED unload via unload event.");

            // Unlock records when page is actually unloading (user confirmed exit)
            // This runs AFTER user confirms in the beforeunload dialog
            $log.info("Unlocking records on confirmed page unload");
            this.unlockRecordsOnExit();

            if (this.cleanup("unloadHandler")) { //JPC 5/27/16 ID#32765 Don't logout in some cases of this event. Let decendent decide.
                if(environment.production) {
                    //this.logout(true); //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
                }
            }
        };

        this.beforeunloadHandler = (event?: BeforeUnloadEvent) => {
            $log.info("CAPTURED beforeUnload event.");

            // Skip warning if logout is already being processed
            if (BaseComponentController.isProcessingLogout) {
                $log.info("Logout already being processed - skipping beforeunload warning");
                return;
            }

            if (this.angularDataService.deleteOnUnload) {
                this.angularDataService.deleteFilesFromDirectory();
            }

            // Check if there are unsaved changes
            const hasUnsavedChanges = this.hasUnsavedChanges();
            $log.info("hasUnsavedChanges check result:", hasUnsavedChanges);

            if (hasUnsavedChanges) {
                $log.info("Unsaved changes detected - showing confirmation dialog");

                // NOTE: We do NOT unlock here because user might cancel the dialog
                // Unlock will happen in unloadHandler when page actually unloads

                // Show browser confirmation dialog
                const confirmationMessage = this.vari && this.vari[0] && this.vari[0].UNSAVED_CHANGES_EXIT_WARNING
                    ? this.vari[0].UNSAVED_CHANGES_EXIT_WARNING
                    : "You have unsaved changes. Are you sure you want to exit?";

                // Modern browsers ignore custom messages, but we set it anyway for older browsers
                if (event) {
                    event.preventDefault();
                    event.returnValue = confirmationMessage;
                }

                return confirmationMessage;
            }

            this.cleanup("tip:download");
        };

    }

    subscribeToEventQueueService<T,R>(eventQueueService: EventQueueService<T,R>, eventType: T,
            next?: (value: AppEvent<T,R>) => void, error?: (error: any) => void, complete?: () => void) {
        const subscription = eventQueueService.on(eventType).subscribe(next, error, complete);
        this.eventQueueServiceSubscriptions.push(subscription);
        return subscription;
    }

    onInit(): void {
        this.initModal();
        this.addLogoutEventListener();
        this.updateLanguageListener();
    }

    onDestroy(): void {
        this.deregisterAllEvents();
    }

    deregisterAllEvents() {
        this.eventQueueServiceSubscriptions
            .filter(subscription => !subscription.closed)
            .forEach(subscription => subscription.unsubscribe());

        this.cleanUpHelpModal();
    }

    checkWorkOrderCancelled(workOrder) {
        return objectIsEmpty(workOrder) || workOrder.workOrderStatus == "CLS";
    }

    cleanUpHelpModal() {
        if (!isNullOrUndefined(this.tipSharedService.tipHelpModalService.helpEventListener)) {
            document.removeEventListener("keydown", this.tipSharedService.tipHelpModalService.helpEventListener);
        }
        if (!isNullOrUndefined(this.tipSharedService.tipHelpModalService.helpEventListenerKeyup)) {
            document.removeEventListener("keyup", this.tipSharedService.tipHelpModalService.helpEventListenerKeyup);
        }
        this.tipSharedService.tipHelpModalService.loadDefaultData();
    }

    initModal() {
        makeAllTipUsedModalResizableAndDraggable()
    }

    initLanguage(): Promise<void> {
        if (!this.angularDataService.returnLanguage()) {
            let hasLangObj = this.angularDataService.getUser() ?  this.angularDataService.getUser().getUserData().hasLangObj : false;
            if (!hasLangObj || (!this.angularDataService.getUser() && !this.hasLanguageLoadedForUnAuthenticated)) {
                let loginId = this.angularDataService.getUser() ? this.angularDataService.getUser().getUserData().loginId : null;
                let loginIdObj = { "loginId": loginId, "authenticated": !!this.angularDataService.getUser() };
                return firstValueFrom(this.angularDataService.getLanguagePreferanceFromDB(loginIdObj)
                    .pipe(map(response => response.body)))
                    .then(result => {
                        let tempLData = null;
                        let availablelanguages = result.langList;
                        let selectedLanguage = null;
                        for (var i = 0; i < result.langList.length; i++) {
                            if (result.langList[i].isEnabled == true) {
                                selectedLanguage = result.langList[i].langLocale;
                            }
                        }
                        if (!selectedLanguage) {
                            selectedLanguage = 'en_US';
                        }
                        let langObj = {
                            "language": selectedLanguage
                        };
                        this.locale = selectedLanguage;
                        tempLData = { "workorder": [], "language": selectedLanguage };
                        return firstValueFrom(this.angularDataService.getLanguage(langObj)
                            .pipe(map(response => response.body)))
                            .then(resultLang => {
                                this.language = resultLang;
                                this.angularDataService.setLanguage(this.language); //alert("usersvc",this.language);
                                if (this.angularDataService.getUser()) {
                                    this.angularDataService.getUser().getUserData().hasLangObj = true;
                                } else {
                                    this.hasLanguageLoadedForUnAuthenticated = true;
                                }
                                this.setLanguage();
                                this.waitForLanguage(1);
                        });
                });
            } else {
                this.setLanguage();
            }
        } else {
            return Promise.resolve();
        }
    }

    waitForLanguage(loop) {
        $log.info("waitForLanguage", loop);
        if (!this.angularDataService.returnLanguage() && loop < 20) {
            setTimeout(() => {
                this.waitForLanguage(++loop);
            }, 100);
        } else {
            this.languageReady();
        }
    }

    languageReady() {
        this.appDomain.dispatchEvent('LANGUAGE_READY');
    }

    setLanguage() {
        this.vari = this.angularDataService.returnLanguage();
    }

    /**
     * @deprecated
     *
     * Try to use the util method instead
     */
    objectIsNullOrEmpty(obj) {
        return isObjectNullOrEmpty(obj);
    }

    /**
     * @deprecated
     *
     * Try to use the util method instead
     */
    objectIsEmpty(obj) {
        return objectIsEmpty(obj);
    }

    /**
     * Perform initialization actions in this method
     */
    initialize() {
        // summary
        // http://js.devexpress.com/Documentation/Guide/UI_Widgets/Data_Grid/Summaries/?version=15_1#Custom_Aggregate_Functions

        // config contains devextreme specific config values from
        // http://js.devexpress.com/Documentation/ApiReference/UI_Widgets/dxDataGrid/Configuration/?version=15_1
        this.config = {
            "columns": {
                "alignment": {
                    "right":     "right",
                    "left":      "left",
                    "center":    "center",
                    "undefined": undefined
                },
                "dataType": {
                    "string":  "string",
                    "number":  "number",
                    "date":    "date",
                    "boolean": "boolean"
                },
                "format": {
                    "currency":       "currency",
                    "fixedPoint":     "fixedPoint",
                    "percent":        "percent",
                    "decimal":        "decimal",
                    "exponential":    "exponential",
                    "largeNumber":    "largeNumber",
                    "thousands":      "thousands",
                    "millions":       "millions",
                    "billions":       "billions",
                    "trillions":      "trillions",
                    "longDate":       "longDate",
                    "longTime":       "longTime",
                    "monthAndDay":    "monthAndDay",
                    "monthAndYear":   "monthAndYear",
                    "quarterAndYear": "quarterAndYear",
                    "shortDate":      "shortDate",
                    "shortTime":      "shortTime",
                    "millisecond":    "millisecond",
                    "day":            "day",
                    "month":          "month",
                    "quarter":        "quarter",
                    "year":           "year"
                }
            },
            "summaryType": {
                "sum":    "sum",
                "min":    "min",
                "max":    "max",
                "avg":    "avg",
                "count":  "count",
                "custom": "custom"
            }
        };
    }

    showChildBUCheckBox() {
        return this.userData.businessUnitObj.buIsMasterBu == 'T' && this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint == 'T';
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings: TipAttachmentSettings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        if (!settings.businessUnit) {
            settings.businessUnit = userData.businessUnit;
        }
    }
    /**
     * Simple getter method for the USER instance
     */
    getUser() {
        return USER.get(this);
    }

    //Wrapper funtion so that whoever inherits the baseComponentController will have the function by default saving the import.
    protected focusElementById(elementId: string, timeoutMs: number = 100): void {
        focusElementByIdUtil(elementId, timeoutMs);
    }

    removeOrAddListeners(add) {
        if (window.addEventListener) {
            window.removeEventListener("message", this.messageHandler, false);
            window.removeEventListener("beforeunload", this.beforeunloadHandler, false);
            window.removeEventListener("unload", this.unloadHandler, false);
        } else {
            (<any>window).detachEvent("onmessage", this.messageHandler);
            (<any>window).detachEvent("onunload", this.unloadHandler);
            (<any>window).detachEvent("onbeforeunload", this.beforeunloadHandler);
        }

        if (add) {
            if (window.addEventListener) {
                window.addEventListener("message", this.messageHandler, false);
                window.addEventListener("beforeunload", this.beforeunloadHandler, false);
                window.addEventListener("unload", this.unloadHandler, false); //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
            } else {
                (<any>window).attachEvent("onmessage", this.messageHandler);
                (<any>window).attachEvent("onunload", this.unloadHandler);
                (<any>window).attachEvent("onbeforeunload", this.beforeunloadHandler);
            }
        }
    }

    springlogout(samlUser?: boolean) {
        return firstValueFrom(this.angularDataService.springLogout()).then(() => {
            if(!samlUser) {
                let link = window.location.href;
                if (link.includes("/sfe/")) {
                    window.location.replace("./../sfe/login.html");
                } else if (link.includes("/views/")) {
                    window.location.replace("login.html");
                } else if (this.userData.moduleId == this.enums.MODULE_NAME.SFE) {
                    window.location.replace("./../sfe/login.html");
                } else {
                    window.location.replace("login.html");
                }
            }
            return Promise.resolve();
        });
    }

    logout(dologout) {
        $log.info("Component Logout");
        let user = this.getUser();
        let isSamlUser = false;
        if (dologout) {
            this.angularDataService.deleteLoggedInUsers(user.getLoginId(), user.getBusinessUnit(), true);
            this.angularDataService.logout(user.getLoginId(), user.getBusinessUnit(), user.getLoginSessionID(), true);
            if (this && this.userData && this.userData.samlUser) {
                isSamlUser = true;
                this.springlogout(isSamlUser).then(() => {
                    this.samlUserLogout();
                })
            }
        }
        if(!isSamlUser) {
            this.springlogout();
        }

    }

    samlUserLogout() {
        $log.info("Saml Logout");
        window.localStorage.clear();
        window.location.replace("../saml/logout");
    }

    hasUnsavedChanges(): boolean {
        // Base implementation returns false
        // Child controllers should override this to check for unsaved changes
        return false;
    }

    unlockRecordsOnExit(): void {
        // Base implementation does nothing
        // Child controllers should override this to unlock records
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        switch (eventType) {
            case "tip:download":
                break;
            case "tip:logout":
            case "unloadHandler":
				sessionStorage.clear();
                this.removeOrAddListeners(false);
                break;
        }
        return true;
    }

    activate() {
        this.removeOrAddListeners(true);
    }

    loadUILayout(params: LoadLayoutRequestDTO) {
        return firstValueFrom(this.tipSharedService.angularDataService.loadUILayout(params)).then(result => result.body);
    }

    saveUILayout(params: SaveLayoutRequestDTO) {
        return firstValueFrom(this.tipSharedService.angularDataService.saveUILayout(params)).then(result => result.body);
    }

    //Grid stuff
    onGridConfigDeleteClick(gridContainer, confirm, pageScope, gridColumns) {
        let self = pageScope;
        hideModal('#' + gridContainer + 'DeletePrompt');
        if (!confirm &&  self.gridConfigList[gridContainer].length > 0 && self.selectedGridLayoutConfig[gridContainer] && self.selectedGridLayoutConfig[gridContainer].configPk) {
            this.warningMessage = this.vari[0].DELETE_CONFIG_WARN;
            showModal('#' + gridContainer + 'DeletePrompt');
            this.selectedGridColumnsWithOriginalOrder = gridColumns;
            return;
        }
        if (self.selectedGridLayoutConfig[gridContainer] && self.selectedGridLayoutConfig[gridContainer].configPk && !self.selectedGridLayoutConfig[gridContainer].canEdit && self.gridConfigList[gridContainer].length > 0) {
            $log.warn('You can not delete this public config.');
            this.warningMessage = this.lang.CAN_NOT_DELETE_WARN;
            showModal('#' + gridContainer + 'Warn');
            return;
        }
        if (self.selectedGridLayoutConfig[gridContainer] && self.selectedGridLayoutConfig[gridContainer].configPk) {
            self.angularDataService.deleteGridLayoutCofig(self.selectedGridLayoutConfig[gridContainer].configPk).then(result => {
                if (!result.data.message) {
                    self.gridConfigList[gridContainer] = self.gridConfigList[gridContainer].filter(function (el) {
                        return el.value !== self.selectedGridLayoutConfig[gridContainer].configPk;
                    });
                    self.selectBoxInstance[gridContainer].option("items", self.gridConfigList[gridContainer]);
                    delete self.configListMap[gridContainer][self.selectedGridLayoutConfig[gridContainer].configPk];
                    self.mapSecurityGroupAndSelectGridLayoutConfig(gridContainer);
                    self.restoreOriginalGridConfig(gridContainer);
                }
            });
        }
    }
/**
 * @deprecated
 *
 * Try to use the util method instead
 */
    isNullOrEmptyZeroAsNotNull(field) {
        return field == undefined || field == null || field === "";
    }

    onInitializedGridConfigList(gridContainer, genericConfigName, configList, instance) {
        this.gridConfigList[gridContainer] = configList;
        this.configListMap[gridContainer] = {};
        this.angularDataService.getGridLayoutConfigList(this.getUser(), genericConfigName).then(data => {
            if (data) {
                this.userData = this.angularDataService.getUser().getUserData();
                //Create a configuration list to display in dropdown list
                for (var i = 0; i < data.length; i++) {
                    this.gridConfigList[gridContainer].push({ "value": data[i].gUserSettingsPk, "text": data[i].configName });
                }
                //Create map of grid config list where id is primary key of gUserSettings and value is grid config object
                this.tempLayoutArray = data;
                for (let j = 0; j < this.tempLayoutArray.length; j++) {
                    this.tempLayoutArray[j].ldata = JSON.parse(this.tempLayoutArray[j].ldata);
                    let canEdit = true;
                    let secGroupCount = 0;
                    for (var securityGroup in this.tempLayoutArray[j].securityGroups) {
                        for (let k = 0; k < this.userData.secGrpToGridConfig.length; k++) {
                            if (this.tempLayoutArray[j].securityGroups[securityGroup] === this.userData.secGrpToGridConfig[k].securityGroup && this.userData.secGrpToGridConfig[k].alllowMaintainPublicGrid) {
                                secGroupCount++;
                            }
                        }
                    }
                    if (this.tempLayoutArray[j].securityGroups && secGroupCount !== this.tempLayoutArray[j].securityGroups.length) {
                        canEdit = false;
                    }
                    this.tempLayoutArray[j].canEdit = canEdit;
                    this.configListMap[gridContainer][this.tempLayoutArray[j].gUserSettingsPk] = this.tempLayoutArray[j];
                }
            }
        });

        this.selectBoxInstance[gridContainer] = instance;
        this.mapSecurityGroupAndSelectGridLayoutConfig(gridContainer);
    }

    mapSecurityGroupAndSelectGridLayoutConfig(gridContainer) {
        //Create a map of security group associated to login id and mark value to true if grid config applies to that securtiy group
        this.securityGroups[gridContainer] = {};
        this.selectedGridLayoutConfig[gridContainer] = {};
        if (this.userData) {
            for (let i = 0; i < this.userData.secGrpToGridConfig.length; i++) {
                if (this.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid) {
                    let index = this.selectedGridLayoutConfig[gridContainer].securityGroups ? this.selectedGridLayoutConfig[gridContainer].securityGroups.indexOf(this.userData.secGrpToGridConfig[i].securityGroup) : -1;
                    let isEnabled = (index < 0) ? false : true;
                    let securityGroup = this.userData.secGrpToGridConfig[i].securityGroup;
                    this.securityGroups[gridContainer][securityGroup] = isEnabled;

                    //Allow user to select grid config as public if permitted
                    this.selectedGridLayoutConfig[gridContainer].canEdit = true;
                }
            }
        }
        this.selectedGridLayoutConfig[gridContainer].hasSecGroups = !lodash.isEqual(this.securityGroups[gridContainer], {});
    }

    onValueChangedGridConfig(gridContainer, gridInstance, selectedValue) {
        this.selectedGridLayoutConfig[gridContainer].configPk = this.configListMap[gridContainer][selectedValue].gUserSettingsPk;
        this.selectedGridLayoutConfig[gridContainer].configName = this.configListMap[gridContainer][selectedValue].configName;
        this.selectedGridLayoutConfig[gridContainer].isPublic = this.configListMap[gridContainer][selectedValue].isPublic;
        this.selectedGridLayoutConfig[gridContainer].securityGroups = this.configListMap[gridContainer][selectedValue].securityGroups;
        this.selectedGridLayoutConfig[gridContainer].canEdit = this.configListMap[gridContainer][selectedValue].canEdit;
        //Create a map of security group associated to login id and mark value to true if grid config applies to that securtiy group
        this.securityGroups[gridContainer] = {};
        for (var i = 0; i < this.userData.securityGroups.length; i++) {
            if (this.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid) {
                let index = this.selectedGridLayoutConfig[gridContainer].securityGroups ? this.selectedGridLayoutConfig[gridContainer].securityGroups.indexOf(this.userData.secGrpToGridConfig[i].securityGroup) : -1;
                let isEnabled = (index < 0) ? false : true;
                let securityGroup = this.userData.secGrpToGridConfig[i].securityGroup;
                this.securityGroups[gridContainer][securityGroup] = isEnabled;
            }
        }
        this.selectedGridLayoutConfig[gridContainer].hasSecGroups = !lodash.isEqual(this.securityGroups[gridContainer], {});
        //Get the grid config from map
        gridInstance.state(this.configListMap[gridContainer][selectedValue].ldata);
    }

    flashSelectedGridConfig(gridContainer, pageScope) {
        let self = pageScope;
        let newConfig = {
            "configName":   "",
            "configPk":     0,
            "canEdit":      true,
            "hasSecGroups": true
        };
        //Update the map with changed configuration
        delete self.configListMap[gridContainer][newConfig.configPk];
        self.configListMap[gridContainer][newConfig.configPk] = newConfig;
        self.selectedGridLayoutConfig[gridContainer] = lodash.cloneDeep(newConfig);

        self.gridConfigList[gridContainer] = self.gridConfigList[gridContainer].filter(function(x) {
            if (x.value !== newConfig.configPk) {
                return x;
            }
        });
        //Update the selectbox datasource
        self.selectBoxInstance[gridContainer].option("items", self.gridConfigList[gridContainer]);
        //Set current config as active in select box
        self.selectBoxInstance[gridContainer].option("value", self.selectedGridLayoutConfig[gridContainer].configPk);
    }

    // found no usage
    // saveTreeListConfigOkClick(confirm, gridContainer, genericConfigName, pageScope) {
    //     hideModal('#' + gridContainer + 'Config');
    //     hideModal('#' + gridContainer + 'SavePrompt');
    //     let self = pageScope;
    //     for (let config in self.configListMap[gridContainer]) {
    //         if (self.configListMap[gridContainer][config].configName === self.selectedGridLayoutConfig[gridContainer].configName) {
    //             if (!confirm) {
    //                 this.warningMessage = this.lang.CONFIG_OVERWRITE_WARN;
    //                 showModal('#' + gridContainer + 'SavePrompt');
    //                 return;
    //             } else {
    //                 if (!self.configListMap[gridContainer][config].canEdit) {
    //                     this.warningMessage = this.lang.CAN_NOT_CHANGE_WARN;
    //                     showModal('#' + gridContainer + 'Warn');
    //                     return;
    //                 }
    //             }
    //         }
    //     }

    //     // let gridSetting = getTreeListInstance(gridContainer).state();
    //     //Create list of security group in which grid config is set as public
    //     let securityGroups = [];
    //     for (var element in self.securityGroups[gridContainer]) {
    //         if (self.securityGroups[gridContainer][element]) {
    //             securityGroups.push(element);
    //         }
    //     }
    //     if (self.selectedGridLayoutConfig[gridContainer].isPublic && securityGroups.length == 0) {
    //         this.warningMessage = this.lang.SELECT_SECURITY_GROUP;
    //         showModal('#' + gridContainer + 'Warn');
    //         return;
    //     }
    //     //Save the settings in database
    //     self.angularDataService.updateGridLayoutCofig(self.getUser(), genericConfigName, self.selectedGridLayoutConfig[gridContainer].configPk, self.selectedGridLayoutConfig[gridContainer].configName, gridSetting, self.selectedGridLayoutConfig[gridContainer].isPublic, securityGroups).then(result => {
    //         if (!result.data.message && result.data.success) {
    //             let newConfig = {
    //                 "configName":      self.selectedGridLayoutConfig[gridContainer].configName,
    //                 "gUserSettingsPk": result.data.gUserSettingsPk,
    //                 "isPublic":        self.selectedGridLayoutConfig[gridContainer].isPublic,
    //                 "ldata":           gridSetting,
    //                 "canEdit":         self.selectedGridLayoutConfig[gridContainer].canEdit,
    //                 "securityGroups":  securityGroups
    //             };
    //             //Update the map with changed configuration
    //             delete self.configListMap[gridContainer][result.data.gUserSettingsPk];
    //             self.configListMap[gridContainer][result.data.gUserSettingsPk] = newConfig;
    //             self.selectedGridLayoutConfig[gridContainer].configPk = result.data.gUserSettingsPk;

    //             //If created config is new then add it in dropdown selection list
    //             let found = false;
    //             for (var elem in self.gridConfigList[gridContainer]) {
    //                 if (self.gridConfigList[gridContainer][elem].value === self.selectedGridLayoutConfig[gridContainer].configPk) {
    //                     found = true;
    //                 }
    //             }
    //             if (!found) {
    //                 self.gridConfigList[gridContainer].push({
    //                     "value": self.selectedGridLayoutConfig[gridContainer].configPk,
    //                     "text":  self.selectedGridLayoutConfig[gridContainer].configName
    //                 });
    //                 //Update the selectbox datasource
    //                 self.selectBoxInstance[gridContainer].option("items", self.gridConfigList[gridContainer]);
    //                 //Set current config as active in select box
    //                 self.selectBoxInstance[gridContainer].option("value", self.selectedGridLayoutConfig[gridContainer].configPk);
    //             }
    //         }
    //     });
    // }

    /* Grid stuff ends*/

    /** Return true when current loginId matches with assignedTo loginId or valid member of assigned to approval group*/
    isSameLoginIdOrValidApprGrpMember(loginId, approvalGrpOrLoginId, moduleName) {
        //See if current loginId is same as approvalGrpLoginId
        if (loginId == approvalGrpOrLoginId) {
            return true;
        } else {
            let isValid = this.userData.approvalGroups[moduleName].includes(approvalGrpOrLoginId);
            return isValid;
        }
    }

    setupAttachment(data, attachment, businessUnit) {
        let value = (data.hasOwnProperty(attachment.attachmentGrp)) ? data[attachment.attachmentGrp] : 0;
        attachment.attachmentSettings.attachmentGrp = value;
        attachment.attachmentSettings.businessUnit = businessUnit;
    }

    createGUserSettingsDTO(settingType, genericName, specificName) {
        let dto = {
            "loginId":      this.userData.loginId,
            "settingType":  settingType,
            "genericName":  genericName,
            "specificName": specificName
        };
        return dto;
    }

    /**
     *
     * @deprecated move to a util or own component
     */
    handleBarcode(barcode, partNumberFunc, serialNumberFunc) {
        let matches = barcode.match(/^(.*)\|(.*)$/);
        if (matches && matches.length === 3) {
            if (partNumberFunc) {
                partNumberFunc(matches[1]);
            }
            if (serialNumberFunc) {
                serialNumberFunc(matches[2]);
            }
        }
    }

    regexFromCommaList(str) {
        let safeStr: string = str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        let reg = new RegExp(safeStr.replace(/,/g, '|'));
        return reg;
    }

    getVariMessage(keyFori18nTranslation) {
        return getVariMessage(this.vari, keyFori18nTranslation)
    }

    IsJsonString(str) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    /** Convert C300000454 into 454 */
    /**
     *
     * @deprecated Use StringUtils.getSnFromNumber() instead.
     */
    getSnFromNumber( documentNumber ) {
        throw Error("This is a deprecated Method. Use StringUtils.getSnFromNumber() instead.");
    }

    parseValueFromBarcodeString(barCodeString) {
        let codeEntries = barCodeString.split(';');
        let keyValuePair = {};
        if (codeEntries && codeEntries.length > 0) {
            let i = 0;
            for (; i < codeEntries.length; i++) {
                let codeEntryKeyValuePair = codeEntries[i].split(':');
                keyValuePair[codeEntryKeyValuePair[0].trim()] = codeEntryKeyValuePair[1];
            }
        }

        return keyValuePair;
    }

    cleanHelpTimer(timer?: any) {
        // clearTimeout(timer);
        /**
         * this function was added here under TWJ-7891
         * the original definition was in components.controller.js
         * we are currently not sure where the "timer" is actually being initialized
         * commented the function call to avoid unwanted behavior
         */
    }
    openHelpInfo(helpId?: string, self_?: any) {
        /**
         * this function was originally defined in component.controller.js
         * but has been commented out three years ago.
         * currently we are not sure about its required functionality
         */
    }
    /**
     * Following function handles the DX-Check-Box events
     * and toggles to the appropriate value/state.
     ** this function was previously defined in component.controller.js
     * @param {*} e - value changed event
     */
    checkBoxToggled(e: any) { //ValueChangedEvent
        $log.info(e);
        if (e.value == undefined || !e.event) {
            /**
             * Return - in this case, else we get into a loop
             *  and go out of stack.
             */
            return;
        }
        if (e.previousValue) {
            /** Handles the case when the previous value is true */
            ($("#" + e.element.context.id) as any).dxCheckBox({
                "value": false
            });
        } else {
            if (e.previousValue === false) {
                /** Handles the case when the previous value is defined and is false */
                ($("#" + e.element.context.id) as any).dxCheckBox({
                    "value": undefined
                });
            } else {
                /** Handles the case when the previous value is undefined */
                ($("#" + e.element.context.id) as any).dxCheckBox({
                    "value": true
                });
            }
        }
    }

    performActionFromBarcode(id, isClickable) {
        setTimeout(() => {
            if (isClickable) {
                $('#' + id).trigger('click');
            } else {
                $('#' + id).focus();
            }
        }, 50);
    }

    //https://dev.to/alldanielscott/how-to-compare-numbers-correctly-in-javascript-1l4i
    compareDecimalEqual(a, b, delta = 0.000001) {
        return Math.abs(a - b) < delta;
    }

    /**
     * Returns TRUE only if a > b.
     * Accounts for 6 digit decimal tolerance
     * @param {*} a
     * @param {*} b
     * @param {*} delta
     * @returns
     */
    compareDecimalGreater(a, b, delta = 0.000001) {
        return Math.abs(a - b) > delta;
    }

    lastDotName(text) {
        let result;
        let idx = text.lastIndexOf('.');
        if (idx < 0) {
            result = text;
        } else {
            result = text.substr(idx + 1);
        }
        return result;
    }

    /**
     *  @deprecated
     * Instead use the util method
    */
    isNullOrUndefined(field) {
        return (field == null || field == undefined);
    }

    /**
     *  @deprecated
     * Instead use the util method
    */
    isNullOrEmpty(field) {
        return (field == null || field == '' || (field == 0 && typeof field !== "string"));
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name, helpPage, element?) {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }

    navigateToUnAuthorizedState(errorMsg) {
        let message = errorMsg ? this.getVariMessage(errorMsg) : this.vari[0].NOT_AUTHORIZED;
        this.navigate(['/error'], { "data": message } );
    }

    // Some screens are common in multiple module, e.g Operation Code, DM Task Plan Template,
    // if user visits the screen by url, then it is not possible to determine the exact menu item access
    // in this case, if user does not have access to none of the menu items, then the application will mark that as unauthorized
    // if the user has access to either of the menu, then user should still see the screen
    // Reference: TWJ-1047
    validateUnAuthorizedAccessForMultipleMenuItems(menuItems, errorMsg?: string) {
        let unAuthorizedMenus = menuItems.filter(key => lodash.get(this, `userData.menuAccessMap[${key}].accessType`, 'N') == 'N');
        if (unAuthorizedMenus.length == menuItems.length) {
            this.navigateToUnAuthorizedState(errorMsg);
            return false;
        }
        return true;
    }

    validateUnAuthorizedAccess(menuItem: string, errorMsg?: string) {
        let accessType = this.userData && this.userData.menuAccessMap[menuItem]
            ? this.userData.menuAccessMap[menuItem].accessType : "N";
        if (accessType == "N") {
            this.navigateToUnAuthorizedState(errorMsg);
            return false;
        }
        return true;
    }

    // Use this method when a menu item need to hide for Master Business Unit
    validateUnAuthorizedMBUAccess(menuItem, errorMsg) {
        let buIsMasterBu = this.userData.businessUnitObj.buIsMasterBu == 'T';
        if (buIsMasterBu) {
            this.navigateToUnAuthorizedState(errorMsg);
            return false;
        }
        return this.validateUnAuthorizedAccess(menuItem, errorMsg);
    }

    //https://spin.atomicobject.com/2016/01/04/javascript-math-precision-decimals/
    roundDecimal(num) {
        return Math.round(num * 1e9) / 1e9;
    }

    validateDateRange(dateFrom, dateTo) {
        if (!dateFrom || !dateTo) {
            return 1;
        }
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(dateFrom.getFullYear(), dateFrom.getMonth(), dateFrom.getDate());
        const utc2 = Date.UTC(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    getMenuAccessMatch(match: string): string {
        return this.getMenuAccess(match).accessType;
    }

    getMenuAccess (match) {
        if (this.userData && this.userData.menuAccessMap) {
            let key = Object.keys(this.userData.menuAccessMap).find(name => name.includes(match));
            if (key) {
                return this.userData.menuAccessMap[key];
            } else {
                return { "accessType": 'N' };
            }
        } else {
            return { "accessType": 'N' };
        }
    }

    isNewFilterOrSortApplied(previousFilter: any, newFilter: any, previousSortOption: any, newSortOption: any): boolean {
        if (!previousFilter && !newFilter) { // why? because, lodash says null != undefined
            newFilter = null;
            previousFilter = null;
        }
        if (!previousSortOption && !newSortOption) { // why? because, lodash says null != undefined
            newSortOption = null;
            previousSortOption = null;
        }
        let isFilterChanged = !lodash.isEqual(previousFilter, newFilter);
        let isSortChanged = !lodash.isEqual(previousSortOption, newSortOption);
        return isFilterChanged || isSortChanged;
    }

    doFocus(focusId) {
        if (focusId && document.getElementById(focusId)) {
            document.getElementById(focusId).focus();
        }
    }

    doFocusAndHighlight(elementId: string): void {
        $('#' + elementId).trigger('focus');
        $('#' + elementId).trigger('select');
    }

    /**
     *
     * @deprecated Use GridHelper.getAdditionalGridColumns() instead.
     */
    getAdditionalGridColumns(dataGrid, gridDataList, gridColumns, fieldsToIgnore, scope?) {
        throw Error("This is a deprecated Method. Use GridHelper.getAdditionalGridColumns() instead.");
    }

    /**
     *
     * @deprecated create an editor util and move these code there, once moved please mention the usage in this jsdoc
     */
    getJasperSupportedToolbarItems(toolbar) {
        let supportedItems = [];
        if (!this.isNullOrUndefined(toolbar)) {
            let allItems = toolbar.items;
            supportedItems = allItems.filter(item => this.isSupportedItem(item));
            supportedItems = this.removeConsecutiveDuplicateItems(supportedItems);
        }
        return supportedItems;
    }

    isSupportedItem(item) {
        return !NOT_SUPPORTED_FORMATS_FOR_JASPER.has(item) && item.name != "header";
    }

    removeConsecutiveDuplicateItems(supportedItems) {
        return supportedItems.filter((item, index, arr) => {
            return index === 0 || item !== arr[index - 1];
        });
    }

    /**
     *
     * @deprecated Should create a angular service and use that instead; after creating the memo service please update this comment with the new service and its usage
     */
    async getMemoText( mtsn: number, moduleName: MemoModuleName ) {
        if (mtsn && moduleName) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "moduleType":   moduleName,
                "rStatus":      'A',
                "mtsn":         mtsn
            };
            const result = await firstValueFrom(this.angularDataService.getMemoText( params ).pipe(map(response => response.body)));
            if(result) {
                return result
            }
        }
        return {};
    }

    /**
     *
     * @deprecated Should create a angular service and use that instead; after creating the attachment service please update this comment with the new service and its usage
     */
    async copyAttachmentFromSourceModuleToDestModule(srcModule?: AttachmentModuleName, srcBusinessUnit?: string, srcAttachmentGroup?: number, destModule?: AttachmentModuleName, destBusinessUnit?: string) {
        if ( srcModule && destModule && srcAttachmentGroup && srcBusinessUnit && destBusinessUnit ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {} as any,
                "copyToAttachmentDTO":   {} as any
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = srcModule;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = srcBusinessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = srcAttachmentGroup;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = destModule;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = destBusinessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;

            const result = await firstValueFrom(this.angularDataService.copyAttachments( copyAttachmentsDTO ));
            if(result) {
                return result
            }
        }
        return 0;
    }

    /**
     *
     * @deprecated Use htmlComponentUtils.unhideBackgroundTab
     */
    unhideBackgroundTab(tabElementId) {
        unhideBackgroundTab(tabElementId)
    }

    commonLogoutEventListener() {
        $log.info("tip:logout");

        // Prevent re-entry if already processing logout
        if (BaseComponentController.isProcessingLogout) {
            $log.info("Already processing logout - ignoring duplicate call");
            return;
        }

        // DM-specific fix: If we're in a DM state and this is NOT a DM component (e.g., app.component),
        // let the DM component handle the logout exclusively
        const currentState = this.navigationService.getCurrentState.name || '';
        const isDmState = currentState.includes('dmprocess') || currentState.includes('dm/');
        const isDmComponent = this.constructor.name.toLowerCase().includes('dm');

        if (isDmState && !isDmComponent) {
            $log.info("In DM state but not DM component - deferring to DM component for logout handling");
            return;
        }

        // Check for unsaved changes before logout
        const hasUnsaved = this.hasUnsavedChanges();
        $log.info("Logout - hasUnsavedChanges:", hasUnsaved);

        if (hasUnsaved) {
            // Remove listeners FIRST to prevent beforeunload from firing
            this.removeOrAddListeners(false);

            // Set flag as additional safety
            BaseComponentController.isProcessingLogout = true;
            $log.info("Set isProcessingLogout flag to true");

            // Get confirmation message
            const confirmationMessage = this.vari && this.vari[0] && this.vari[0].UNSAVED_CHANGES_EXIT_WARNING
                ? this.vari[0].UNSAVED_CHANGES_EXIT_WARNING
                : "You have unsaved changes. Are you sure you want to exit?";

            if (!confirm(confirmationMessage)) {
                $log.info("User cancelled logout due to unsaved changes");

                // Re-add listeners immediately
                this.removeOrAddListeners(true);

                // Reset angularDataService flag to allow future logout attempts
                this.angularDataService.setIsProcessingLogout(false);

                // Delay resetting the flag to prevent other components from showing their dialogs
                // This gives time for all pending event handlers to check the flag and skip
                setTimeout(() => {
                    BaseComponentController.isProcessingLogout = false;
                    $log.info("Reset isProcessingLogout flag to false after delay");
                }, 100);

                $log.info("Re-added listeners and scheduled flag reset");
                return;
            }

            $log.info("User confirmed logout despite unsaved changes - unlocking records");
            this.unlockRecordsOnExit();
        } else {
            // No unsaved changes, just remove listeners
            this.removeOrAddListeners(false);
        }
        let doLogout = this.cleanup("tip:logout");
        if (isNullOrUndefined(doLogout)) {
            doLogout = true;
        }
        if (doLogout) {
            this.logout(true);
        } else {
            this.springlogout();
        }
    }

    /**
     *
     * @param {EventListener | Function} listener the callback that will be called on logout, if null/undefined then this.commonLogoutEventListener will be called
     *
     */
    addLogoutEventListener(listener?) {
        this.subscribeToEventQueueService(this.appDomain, 'tip:logout', () => {
            if (listener) {
                listener();
            } else {
                this.commonLogoutEventListener();
            }
        });
    }

    /**
     *
     * @deprecated use tipElementUtils.fillUpFromToDatesIfNull
     */
    fillUpFromToDatesIfNull(record, fromField, toField) {
        fillUpFromToDatesIfNull(record, fromField, toField)
    }

    updateLanguageListener() {
        this.subscribeToEventQueueService(this.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    updateUserData(BU) {

        // let userDatas = this.angularDataService.getUser().getUserData();
        // userDatas.businessUnit = BU;
        // this.angularDataService.getDefaultVNumbers().then(data => {
        //     $log.info("vnumbers: " + data.data.vnumbers);
        //     userDatas.suppliers = data.data.vnumbers;
        // });
        // console.log("Updated User Data", this.angularDataService.getUser().getUserData());
        // MYSCOPE.get(this).$broadcast('CLEANGRID');
    }

    getSupplierRestrictionInformation(): SupplierRestrictionObj {
        this.supplierRestrictionObj = {};
        if (!this.userData) {
            return this.supplierRestrictionObj;
        }
        this.supplierRestrictionObj.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.supplierRestrictionObj.supplierRestricted = (!isNullOrEmptyZeroAsNotNull(this.userData.restrictSupplier) ? true : false);
        this.supplierRestrictionObj.hasMultipleSupplier = this.supplierRestrictionObj.supplierRestricted ? this.doesMultipleSupplierExist() : false;
        if (this.supplierRestrictionObj.supplierRestricted && !this.supplierRestrictionObj.hasMultipleSupplier) {
            this.supplierRestrictionObj.defaultSupplier = this.userData.suppliers[0];
            this.supplierRestrictionObj.defaultSiteCode = this.userData.supplierSiteCodeMap[this.userData.suppliers[0]][0];
            this.supplierRestrictionObj.supplierRestrictedWithSingleSupplier = true;
        }
        return this.supplierRestrictionObj;
    }

    doesMultipleSupplierExist() {
        if (!this.userData.suppliers || this.userData.suppliers.length == 0) {
            return false;
        }
        return this.userData.suppliers.length > 1 ? true :
            (this.userData.supplierSiteCodeMap[this.userData.suppliers[0]].length > 1 ? true : false);
    }

    getRestrictSupplierParamInfoObj(supplier: string, siteCode: string, supplierRestricted: boolean,
        includeInternalContact: boolean, forceCloseWhenNoData: boolean): SupplierRestrictOptions {
        return getRestrictSupplierParamInfoObj(supplier, siteCode, supplierRestricted, includeInternalContact, forceCloseWhenNoData)
    }

    isMessageTypeInfo(message, messageType) {
        if (messageType == "INFO") {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    /**
    * @deprecated The method should not be used
    * Use TipSfeIncompleteOperationComponent instead
    */
    getOpCodeFailiedDataGridConfig(gridId) {
        throw Error("This is a deprecated Method. Use TipSfeIncompleteOperationComponent instead.");
    }

    /**
    * @deprecated The method should not be used
    * Use the method with the same name from tipUtils instead.
    */
    buildfailedOpCode(recId) {
        throw Error("This is a deprecated Method. Use the method with the same name from tipUtils instead.");
    }
    /**
     * @deprecated The method should not be used.
     * Instead use the static method TipAdminUiDrawerComponent.handleAdminUIPaneOpenClose.
     */
    handleAdminUIPaneOpenClose(parentId: string, panShowHide: boolean) {
        throw Error("The method should not be used. Instead use the static method TipAdminUiDrawerComponent.handleAdminUIPaneOpenClose.");
    }
    /**
     * @deprecated The method should not be used.
     * Instead use setFocusOnAParticularCellOfGrid api of GridComponent.
     */
    setFocusOnAParticularCellOfGrid() {
        throw Error("The method should not be used. Instead use setFocusOnAParticularCellOfGrid api of GridComponent.")
    }

    getCollapsiblePanelState(collapsibleDivId: string, genericName: string) {
        this.tipSharedService.angularDataService.getCollapsiblePanelStateSettings(this.userData.loginId, genericName).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let ldata = JSON.parse(data.ldata);
                if (ldata && ldata.panelState == this.enums.COLLAPSIBLE_PANEL_STATE.EXPANDED) {
                    ($(collapsibleDivId) as any).collapse('show');
                } else {
                    ($(collapsibleDivId) as any).collapse('hide');
                }
            }
        });
    }

    collapsiblePanelStateChanged(collapsibleDivId: string, genericName: string) {
        let panelLastStateWasExpanded = ($(collapsibleDivId) as any).is(":visible");
        if ( panelLastStateWasExpanded ) {
            this.tipSharedService.angularDataService.setCollapsiblePanelStateSettings(this.userData.loginId, genericName, { "panelState": this.enums.COLLAPSIBLE_PANEL_STATE.COLLAPSED });
        } else {
            this.tipSharedService.angularDataService.setCollapsiblePanelStateSettings(this.userData.loginId, genericName, { "panelState": this.enums.COLLAPSIBLE_PANEL_STATE.EXPANDED });
        }
    }

    carriageReturnPressed(validateSupervisor, id: string) {
        switch (id) {
            case "loginIdInput":
                $("#passwordInput").trigger("focus");
                break;
            case "passwordInput":
            case "authenticateSupervisor":
                if (validateSupervisor) {
                    validateSupervisor();
                }
                break;
            default:
                $("#loginIdInput").trigger("focus");
                break;
        }
    }

    tabPressed(validateSupervisor, id: string) {
        switch (id) {
            case "passwordInput":
                break;
            case "authenticateSupervisor":
                if (validateSupervisor) {
                    validateSupervisor();
                }
                break;
            default:
                break;
        }
    }

    convertToProperDecimalValue(value: number, precision: number) {
        /**
             Sometimes Decimal Sum produces invalid result in JavaScript.
             For Example : .1 + .2 = .300000000000004.
             To Avoid this type of problem this function will shape the Decimal value.
         */
        if (isNullOrEmptyZeroAsNotNull(value)) {
            return 0;
        }
        value = Number(value);
        return Number(value.toFixed(precision));
    }

    removeHeadAndBodyTagsFromHTML(memoText: string) {
        if (memoText) {
            let htmlText = memoText;
            $log.info( 'Original text :' + htmlText );
            let wrapped = $( "<div>" + htmlText + "</div>" );
            wrapped.find( "meta" ).remove();
            wrapped.find( "title" ).remove();
            memoText = wrapped.html();
            $log.info( 'Modified text with Head and Body removed :' + memoText );
            return memoText;
        } else {
            return memoText;
        }
    }

    async isValidUserForSupplierSite(supplier?: string, siteCode?: string, siteCodeEnabled?: string, whoResp?: string, businessUnit?: string, moduleName?: string, loginId?: string) {
        if (!this.isSameLoginIdOrValidApprGrpMember(loginId, whoResp, moduleName)) {
            let params = {
                "loginId":      whoResp,
                "businessUnit": businessUnit
            };
            const result = await firstValueFrom(this.angularDataService.checkWhoRespInternal(params));
            if (result) {
                let isValid = this.userData.suppliers.indexOf(supplier) > -1;
                if (isValid && siteCodeEnabled == 'T') {
                    isValid = this.userData.supplierSiteCodeMap[supplier].indexOf(siteCode) > -1;
                }
                return isValid;
            } else {
                return false;
            }
        } else {
            return true;
        }
    }

    validateOperationStepsList(opStepsList) {
        opStepsList.sort((a, b)=> {
            if (a.stepOrder < b.stepOrder) {
                return -1;
            } else if (a.stepOrder > b.stepOrder) {
                return 1;
            } else {
                return a.stepOrderSub - b.stepOrderSub;
            }
        });
        let warningMessages = [];
        for (let opStepIndex = 0; opStepIndex < opStepsList.length; opStepIndex++) {
            if (opStepsList[opStepIndex].stepOrderSub === 1 && opStepsList[opStepIndex].launchExternalType === 'P') {
                let currentStepOrder = opStepsList[opStepIndex].stepOrder;
                opStepIndex++;
                while (opStepIndex < opStepsList.length && currentStepOrder === opStepsList[opStepIndex].stepOrder) {
                    if (opStepsList[opStepIndex].stepOrderSub > 1 && opStepsList[opStepIndex].fromHost === 'T') {
                        let warningMessage = this.vari[0].VALIDATE_OPERATION_STEP_RELATION_FOR_PARENT_OPERATION;
                        warningMessage = warningMessage.replace(/%1%/g, currentStepOrder)
                            .replace(/%2%/g, opStepsList[opStepIndex].stepOrderSub);
                        warningMessages.push(warningMessage);
                    }
                    opStepIndex++;
                }
                opStepIndex--;
            }
        }
        if (warningMessages.length) {
            this.showWarningForOpStepList(warningMessages);
            return false;
        }
        return true;
    }

    showWarningForOpStepList(warningMessages: string[]) {
        let warningMessage = warningMessages[0];
        for (let warningMessageIndex = 1; warningMessageIndex < warningMessages.length; warningMessageIndex++) {
            warningMessage = warningMessage.concat("\n" + warningMessages[warningMessageIndex]);
        }
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    checkWorkOrderNotOpen(workOrder) {
        return objectIsEmpty(workOrder) || this.checkWorkOrderStatusNotOpen(workOrder.workOrderStatus);
    }

    checkWorkOrderStatusNotOpen(workOrderStatus: string) {
        let notEmptyStates = [ "CLS", "CMP" ];
        return isNullOrEmpty(workOrderStatus) || notEmptyStates.includes(workOrderStatus);
    }

    getBUIntegratedInterfaceInfoFromDBPromise(): Observable<InterfaceProfileListResponseDTO> {
        let params: InterfaceProfileRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return  this.tipSharedService.angularDataService.getInterFaceProfile(params).pipe(
            map(response => response.body)
        );
    }

    getBUIntegratedInterfaceInfo(mrpType: string): Promise<boolean> {

        if (!this.userData.interfaceProfileListForCurrentBU) {
            let response = this.getBUIntegratedInterfaceInfoFromDBPromise();
            return  firstValueFrom(response).then(data => {
                if (data) {
                    this.userData.interfaceProfileListForCurrentBU = lodash.cloneDeep(data.interfaceProfileToBuDTO);
                    return  this.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false;
                }
            });
        } else {
            return Promise.resolve(this.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false);

        }
    }

    /** Set the screen in view only mode */
    setScreenViewOnly(allSections) {
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].savedReadOnly = temp[i].isReadOnly ? true : false;
                        temp[i].isReadOnly = true;
                        if (temp[i].attachmentSettings) {
                            temp[i].attachmentSettings.isViewOnly = true;
                        }
                    }
                }
            }
        }
    }

    removeDeleteButtonFromSpecInst(memoText) {
        if (!this.isNullOrEmpty(memoText)) {
            while (memoText.includes("glyphicon-remove")) {
                let idx = memoText.indexOf("glyphicon-remove");
                let firstPart = memoText.substring(0, idx);
                let secondPart = memoText.substring(idx + 1);
                //Remove the whole placeholder row span
                let startingIndex = firstPart.lastIndexOf('<span class="row">');
                let endingIdx = firstPart.length + secondPart.indexOf('<span class="row">') + 1;
                memoText = memoText.replace(memoText.substring(startingIndex, endingIdx), "");
            }
        }
        return memoText;
    }

    createAndLoadLookUpMap(allSections) {
        this.lookUpMap = {};
        this.tempLayoutArray = allSections;
        for (let j = 0; j < this.tempLayoutArray.length; j++) {
            if (this.tempLayoutArray[j]) {
                for (let i = 0, temp = this.tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        this.lookUpMap[temp[i].id] = temp[i];
                    }
                }
            }
        }
        return this.lookUpMap;
    }

    assignUILayoutDataSources(view) {
        if (view && lodash.isArray(view)) {
            view.forEach(element => {
                if (element.dataSourceName) {
                    this.assignUILayoutDataBindSource(element);
                }
                if (element.attachmentSettingsName) {
                    this.assignUILayoutAttachmentBarSettings(element);
                }
                if (element.attachmentSaveEventName) {
                    element.attachmentSaveEvent = (attachmentGrp) => {
                        this[element.attachmentSaveEventName](attachmentGrp);
                    };
                }
                // if (element.elementType != 'tristatecheckbox') {
                if (element.ngChangeEventName) {
                    element.ngChangeEvent = (bindValue, id) => {
                        this[element.ngChangeEventName](bindValue, id);
                    };
                }
                // } else {
                //     if (element.ngChangeEventName) {
                //         element.ngChangeEvent = (e) => {
                //             this.triStateCheckBoxToggled(e);
                //             this[element.ngChangeEventName](element.bindValue, element.id);
                //         };
                //     } else {
                //         element.ngChangeEvent = this.triStateCheckBoxToggled;
                //     }
                // }
                if (element.ngDownloadEventName) {
                    element.ngDownloadEvent = (bindValue, id) => {
                        this[element.ngDownloadEventName](bindValue, id);
                    };
                }
                if (element.ngBlurEventName) {
                    element.ngBlurEvent = (id) => {
                        this[element.ngBlurEventName](id);
                    };
                }
                if (element.ngClickEventName) {
                    element.ngClickEvent = (id) => {
                        this[element.ngClickEventName](id);
                    };
                }
                if (element.externalLinkEventName) {
                    element.externalLinkEvent = (id) => {
                        this[element.externalLinkEventName](id);
                    };
                }
                if (element.ngClickEvent2Name) {
                    element.ngClickEvent2 = (id) => {
                        this[element.ngClickEvent2Name](id);
                    };
                }
                if (element.addClickEventName) {
                    element.addClickEvent = (id) => {
                        this[element.addClickEventName](id);
                    };
                }
                if (element.deleteClickEventName) {
                    element.deleteClickEvent = (id) => {
                        this[element.deleteClickEventName](id);
                    };
                }
                if (element.startStampClickEventName) {
                    element.startStampClickEvent = (id) => {
                        this[element.startStampClickEventName](id);
                    };
                }
                if (element.stopStampClickEventName) {
                    element.stopStampClickEvent = (id) => {
                        this[element.stopStampClickEventName](id);
                    };
                }
                if (element.zoomMemoEventName) {
                    element.zoomMemoEvent = (id) => {
                        this[element.zoomMemoEventName](id);
                    };
                }
                if (element.drilldownClickEventName) {
                    element.drilldownClickEvent = (id) => {
                        this[element.drilldownClickEventName](id);
                    };
                }
                if (element.searchClickEventName) {
                    element.searchClickEvent = (id) => {
                        this[element.searchClickEventName](id);
                    };
                }
                if (element.ngEnterEventName) {
                    element.ngEnterEvent = (id) => {
                        this[element.ngEnterEventName](id);
                    };
                }
                if (element.removeEventName) {
                    element.removeEvent = (id) => {
                        this[element.removeEventName](id);
                    };
                }
                if (element.startSessionEventName) {
                    element.startSessionEvent = (id) => {
                        this[element.startSessionEventName](id);
                    };
                }
                if (element.viewPastResultsEventName) {
                    element.viewPastResultsEvent = (id) => {
                        this[element.viewPastResultsEventName](id);
                    };
                }
                if (element.allOpenEventName) {
                    element.allOpenEvent = (id) => {
                        this[element.allOpenEventName](id);
                    };
                }
                if (element.clearEventName) {
                    element.clearEvent = (id) => {
                        this[element.clearEventName](id);
                    };
                }
                if (element.machineEventName) {
                    element.machineEvent = (id) => {
                        this[element.machineEventName](id);
                    };
                }
                if (element.acceptPolingValueEventName) {
                    element.acceptPolingValueEvent = (id) => {
                        this[element.acceptPolingValueEventName](id);
                    };
                }
                if (element.ngfocusEventName) {
                    element.ngFocusEvent = (id) => {
                        this[element.ngfocusEventName](id);
                    };
                }
                if (element.startDateFieldChangeEventName) {
                    element.startDateFieldChangeEvent = (id, fromCalenderTool) => {
                        this[element.startDateFieldChangeEventName](id, null, fromCalenderTool);
                    };
                }
                if (element.stopDateFieldChangeEventName) {
                    element.stopDateFieldChangeEvent = (id, fromCalenderTool) => {
                        this[element.stopDateFieldChangeEventName](id, fromCalenderTool);
                    };
                }
                if (element.localizationServiceName) {
                    element.localizationService = lodash.get(this, element.localizationServiceName);
                }
                if (element.helpName) {
                    /*element.labelMouseEnterEvent = (id) => {
                        this.openHelpInfo(element.helpName, this);
                    };
                    element.labelMouseLeaveEvent = (id) => {
                        this.cleanHelpTimer(this.timer);
                    };*/
                    element.labelMouseEnterEvent = (id) => {};
                    element.labelMouseLeaveEvent = (id) => {};
                } else {
                    element.labelMouseEnterEvent = (id) => {};
                    element.labelMouseLeaveEvent = (id) => {};
                }
            });
        }
    }

    assignUILayoutDataBindSource(element) {
        let dataSource = this.getMultiPartObjectFromThis(element.dataSourceName);
        if (dataSource) {
            element.dataSource = dataSource;
            if (element.defaultValue) {
                element.dataSource[element.bindValue] = element.defaultValue;
            }
        } else if (element.elementType === 'QBinput') {
            if (element.defaultValue) {
                if (!element.dataSource) {
                    element.dataSource = {};
                }
                if (!element.dataSource[element.bindValue]) {
                    element.dataSource[element.bindValue] = element.defaultValue;
                }
            }
        } else {
            $log.info('assignUILayoutDataBindSource has missing dataSource. ', element);
        }
    }

    assignUILayoutAttachmentBarSettings(element) {
        let attachmentSettings = this.getMultiPartObjectFromThis(element.attachmentSettingsName);
        if (attachmentSettings) {
            element.attachmentSettings = attachmentSettings;
        } else {
            $log.info('assignUILayoutAttachmentBarSettings has missing attachmentSettings. ', element);
        }
    }

    getMultiPartObjectFromThis(referenceString) {
        let obj = this;
        if (referenceString) {
            let names = referenceString.split(".");
            names.forEach(name => {
                obj = obj[name];
            });
        } else {
            $log.warn('getMultiPartObjectFromThis: referenceString is not valid. value is "' + referenceString + '"');
        }
        return obj;
    }

    getServerIpAddress() {
        if (!isNullOrEmpty(this.tipSharedService.angularDataService.getServerIpAddress())) {
            return Promise.resolve(this.tipSharedService.angularDataService.getServerIpAddress());
        } else {
            return firstValueFrom( this.tipSharedService.angularDataService.getServerIpInfo().pipe(
                map(response => response.body)
              )).then(data => {
                let protocol = window.location.href.startsWith("https://") ? "https://" : "http://";
                let address = protocol + data.name + ":" + data.port;
                this.tipSharedService.angularDataService.setServerIpAddress(address);
                return address;
            });
        }
    }

    setMegaColor(color) {
        $(':root').css('--mega-color', color);
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number, { //TODO: Can be removed by replacing existing use cases in future
        updateMethod,
        messageDialogBoxService
    }): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.tipSharedService.angularDataService.updateRecordLockWithNewSession(params).pipe(map(response => response.body))).then(data => {
            if (data) {
                if (data.message && messageDialogBoxService) {
                    messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    //sends the whole data object to the parent, the parent will fetch necessary info from data
                    updateMethod(data);
                }
            }
        });
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            dataGrid.beginUpdate();
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            dataGrid.pageIndex(pageIndex);
            dataGrid.endUpdate();
        }
    }

    makeValidFloatingPointData (argValue, left, right) {
        if (left && right && argValue) {
            let originalData = argValue;
            let negative = false;
            if (originalData.startsWith('-')) {
                negative = true;
                originalData = originalData.slice(1);
            }
            let integerVal = "", partialVal = "";
            let indexOfPoint = originalData.indexOf(".");
            let list = originalData.split(".");
            if (indexOfPoint != 0) {
                integerVal = list[0].substr(0, Math.min(left, list[0].length));
            }
            if (indexOfPoint != -1 && (indexOfPoint + 1) != originalData.length) {
                partialVal = list[1].substr(0, Math.min(right, list[1].length));
            }
            let finalData = (indexOfPoint != -1 && right > 0) ? integerVal + "." + partialVal : integerVal;
            if (negative) {
                finalData = "-" + finalData;
            }
            argValue = finalData;
        }
        return argValue;
    }

    initializeWorkOrderStatuseLists() {
        this.workOrderStatusList = [
            {
                "key":     "REL",
                "display": this.vari[0].RELEASED
            },
            {
                "key":     "WIP",
                "display": this.vari[0].STARTED
            },
            {
                "key":     "CLS",
                "display": this.vari[0].CANCELLED
            },
            {
                "key":     "CMP",
                "display": this.vari[0].COMPLETE
            }
        ];

        this.workOrderStatusListWithEmptyString = [
            {
                "key":     "",
                "display": ""
            },
            {
                "key":     "REL",
                "display": this.vari[0].RELEASED
            },
            {
                "key":     "WIP",
                "display": this.vari[0].STARTED
            },
            {
                "key":     "CLS",
                "display": this.vari[0].CANCELLED
            },
            {
                "key":     "CMP",
                "display": this.vari[0].COMPLETE
            }
        ];
    }

    getSFEUrlFromSFEMenuItem(menuItem) {
        let sfeLoadUrl = "";
        for (let item of menuItem) {
            if (item.menuName != this.vari[0].SET_UP) {
                sfeLoadUrl = this.findAndSetSFELoadURL(item.ul, null);
                if (!isNullOrEmpty(sfeLoadUrl)) {
                    break;
                }
            }
        }
        return sfeLoadUrl;
    }

        // Finding the first accessible shop floor menu item to redirect
        findAndSetSFELoadURL(list, sfeLoadUrl) {
            if (list) {
                list.forEach(item => {
                    if (isNullOrEmpty(sfeLoadUrl)) {
                        if (item.li) {
                            sfeLoadUrl = this.findAndSetSFELoadURL(item.li, sfeLoadUrl);
                        } else if (item.ul) { // we may not need this
                            sfeLoadUrl = this.findAndSetSFELoadURL(item.ul, sfeLoadUrl);
                        } else if (item.url && item.isVisible) {
                            sfeLoadUrl = item.url;
                        }
                    }
                });
            }
            return sfeLoadUrl;
        }

        navigateToModuleWhileLogInOrChangeBU(workFlowTab, sfeLoadUrl) {
            if ( (this.vari[0].DEMO_ENVIRONMENT == 'TRUE' || workFlowTab != this.enums.MODULE_NAME.SFE) && this.userData.showDashboard ) {
                document.title = "TIPQA";
                this.navigate(['/app/dashboard'], {});
                return;
            }
            if ( workFlowTab == this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SFEfrmSfeProcess822 && this.userData.licenseInfo.sfe) {
                document.title = "TIPSFE - " + this.vari[0].SHOP_FLOOR_EXECUTION;
                this.navigate(['/app/shopfloorexecution/sfelist'], {});
                return;
            }
            if ( this.userData.licenseInfo.am && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.AMfrmAMAudit384 ) {
                this.navigate(['/app/auditprocess/auditlist']);
                return;
            }
            if ( this.userData.licenseInfo.ca && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.CAfrmCaProcess1 ) {
                this.navigate(['/app/correctiveaction/calist']);
                return;
            }
            if ( this.userData.licenseInfo.ch && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.CHfrmChProcess502 ) {
                this.navigate(['/app/complainthandling/chlist']);
                return;
            }
            if ( this.userData.licenseInfo.dm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.DMfrmDmProcess646 ) {
                this.navigate(['/app/documentmanagement/dmprocess/dmlist']);
                return;
            }
            if ( this.userData.licenseInfo.ip && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.IPfrmIpInspect4 ) {
                this.navigate(['/app/ipinspect/ipinspectlist']);
                return;
            }
            if ( this.userData.licenseInfo.nc && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.NCfrmNcProcess65 ) {
                this.navigate(['/app/nonconformance/nclist']);
                return;
            }
            if ( this.userData.licenseInfo.ri && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.RIfrmRIInspect2 ) {
                this.navigate(['/app/receivinginspection/receivinginspectionlist']);
                return;
            }
            if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSupplier3 ) {
                this.navigate(['/app/suppliermaster/supplierquery']);
                return;
            }
            if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSRMonthlyLetter35 ) {
                this.navigate(['app/suppliermanagement/letterdistribution']);
                return;
            }
            if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmCalcRating3 ) {
                this.navigate(['/app/processmonthlyresults/receivingdelivery']);
                return;
            }
            if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmRiPoLineItem3 ) {
                this.navigate(['/app/suppliermanagement/purchasingdetail/gridview']);
                return;
            }
            if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSrSupplierRecovery3 ) {
                this.navigate(['/app/suppliermanagement/supplierrecovery']);
                return;
            }
            if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmViewMonthly3 ) {
                this.navigate(['/app/suppliermanagement/viewmonthlyresults/suppliergridview']);
                return;
            }
            if ( this.userData.licenseInfo.tm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.TMfrmTMClassSchedule571 ) {
                this.navigate(['/app/trainingmanagement/tmpersonnelmaster/tmpersonnelmasterlist']);
                return;
            }
            if ( this.userData.licenseInfo.tcm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.TCMfrmInventoryMaster998 ) {
                this.navigate(['/app/inventorymaster/inventorymasterlist']);
                return;
            }
            if ( this.userData.licenseInfo.rsk && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.RSKfrmRskProcess1114 ) {
                this.navigate(['/app/riskmanagement/risklist']);
                return;
            }
            if (workFlowTab == this.enums.MODULE_NAME.SFE) {
                if (!isNullOrEmpty(sfeLoadUrl)) {
                    this.navigate([sfeLoadUrl]);
                } else {
                    this.navigate(['/app/shopfloorexecution/sfelist'], { "data": this.vari[0].NOT_AUTHORIZED_ANY_PAGE } );
                }
            } else {
                this.navigate(['/app/dashboard'], { "data": this.vari[0].NOT_AUTHORIZED_ANY_PAGE } );
            }
        }

    canEditRelationRecordBasedOnBu(recordBu: string): boolean {
        let canEdit: boolean = true;
        if(recordBu != this.userData.businessUnit) {
            canEdit = this.userData.masterBusinessUnit == recordBu;
        }
        return canEdit;
    }

    validateUnAuthorizedAccessByAccessType(accessType: string, errorMsg?: string) {
        if (accessType == "N") {
            this.navigateToUnAuthorizedState(errorMsg);
            return false;
        }
        return true;
    }

    canIgnoreLowerLevel(componentType: string): boolean {
        let filteredComponentTypes = ['S', 'B'];
        return isValueInList(componentType, filteredComponentTypes) && this.doesBuHaveCostpointInterfaceProfile();
    }

    doesBuHaveCostpointInterfaceProfile(): boolean {
        return this.userData.interfaceProfileListForCurrentBU.find(item => item.mrpType === 'DELTEK') != null;
    }

    isBuHostTransactionProject(): boolean {
        return this.userData.businessUnitObj.materialTransaction == 'T' && this.userData.businessUnitObj.gBusinessUnitExt.hostMatConsumption == 'P';
    }

   /**
    * The method add selected item to dropdown list if selected item is deleted.
    * E.g: If we create a NCR with a process code (say A) from Discrepancy tab. And then delete this process code(A). Then go back to NC to see the process code.
    * @param  objName  parent object of dropdown list. E.g: ncLineItem
    * @param  listName  dropdown list name. E.g.: ncProcessCodes (ncLineItem.ncProcessCodes)
    * @param  itemName  selected item that is deleted. E.g: processCode (ncLineItem.processCode)
    * @param  listProp  property of dropdown new added item. E.g: {"processCode": ncLineItem.processCode}
    */
    addDeletedItemToListIfSelected(objName: any, listName: string, itemName: string, listProp: string[]): void {
        if (objName[itemName]) {
            let hasDisCode = objName[listName].some(element => element[listProp[0]] === objName[itemName]);
            if (!hasDisCode) {
                let newItem = {isItemDeleted: true};
                for (let i = 0; i < listProp.length; i++) {
                    newItem[listProp[i]] = objName[itemName];
                }
                objName[listName].push(newItem);
            }
        }
    }

    /**
     * Update DM_WHERE_USED data when no attachments are updated, but some associated fields are updated. E.g: partAssetNum (rskRecord.rskPn)
     */
    async applyDmWhereUsedChanges(businessUnit: string, moduleType: string, seqSuppNum: string | number,
        prevSeqSuppNum: string | number, partAssetNum: string): Promise<void> {
        let params : DmWhereUsedChangeRequestDTO = {
            businessUnit:   businessUnit,
            moduleType:     moduleType,
            prevSeqSuppNum: prevSeqSuppNum?.toString(),
            seqSuppNum:     seqSuppNum?.toString(),
            partAssetNum:   partAssetNum,
        };
        const data = await firstValueFrom(this.angularDataService.applyDmWhereUsedChanges(params));
        if (data.message) {
            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
        }
   }

   showMessageBox(message: string, modalMode: string): Promise<string> {
       return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), modalMode);
   }

   manageSubscription(topic: string , scope: any, topicSubscribers: any[], notificationService: NotificationService) {
        if (notificationService) {
            let index = topicSubscribers.findIndex(item => item.topic === topic);
            if (index != -1) {
                notificationService.unsubscribe(topicSubscribers[index].topic, topicSubscribers[index].scope);
                topicSubscribers.splice(index,1);
            }
            topicSubscribers.push({topic, scope});
            notificationService.subscribe(topic, scope);
        }
    }

    suppressDuplicateSerials(sourceSerialList: string[], originalSerialGridData: TraceableElementDTO[]): void {
        let supressedSerialList: string[] = [];
        let validSerialList: Set<string> = new Set();

        for (let i = 0; i < sourceSerialList.length; i++) {
            if(originalSerialGridData.some(item => item.serialNumber === sourceSerialList[i])
            || validSerialList.has(sourceSerialList[i])) {
                supressedSerialList.push(sourceSerialList[i]);
            } else {
                validSerialList.add(sourceSerialList[i]);
            }
        }

        sourceSerialList.splice(0, sourceSerialList.length, ...validSerialList);

        if (supressedSerialList.length > 0 ) {
            let suppressMessage: string = this.vari[0].THE_FOLLOWING_DUPLICATE_SERIALS_WERE_SUPPRESSED;
            let suppressedSerials: string = supressedSerialList.join(", ");

            suppressMessage = suppressMessage.replace("%1%", suppressedSerials);
            this.tipSharedService.messageDialogBoxService.show(suppressMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    isSamlUserWithSuppressSsoApprovalTurnedOff(): boolean {
        return window.localStorage.getItem('ssoapproverlogin') == "true" && this.userData.setupObj && this.userData.setupObj.suppressSsoApproval != 'T'
    }

    /*Record Lock Start*/
    //Lock Record
    lockRecord(sn: number, domain: any): void {
        if (domain.lockedSn != sn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            this.doLock(sn, domain).then(()=>{
                this.recordLockIsProcessing = false;
            });
        }
    }

    doLock(sn: number, domain: any): Promise<RecordLockStatusDTO> {
        if (sn) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       sn,
                "moduleCode":   domain.recordLockModuleCode
            };

            return firstValueFrom(this.angularDataService.lockRecord(params).pipe(map(result => result.body))).then( data => {
                if (data && data.lockStatus) {
                    if (data.lockStatus.lockedBy == this.userData.loginId) {
                        domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data.lockStatus);
                        if (data.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSessionByDomain(sn, domain).then(() => {
                                        return data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true, domain);
                                }
                                return data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(sn, false, domain);
                        }
                    } else {
                        domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data.lockStatus);
                        this.updateLockStatus(0, true, domain);
                    }
                    return data.lockStatus;
                }

                return null;
            });
        }
    }

    updateRecordLockWithNewSessionByDomain(lockSn: number, domain: any): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   domain.recordLockModuleCode
        };

        return firstValueFrom(this.angularDataService.updateRecordLockWithNewSession(params).pipe(map(result => result.body))).then(data => {
            if (data) {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false, domain);
                }
            }
        });
    }

    unlockRecord(sn: number, domain: any, cleanup?: boolean, hideLoadPanel?: boolean) {
        if (sn != 0) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       sn,
                "moduleCode":   domain.recordLockModuleCode
            };

            this.angularDataService.unLockRecord(params, cleanup).pipe(map(result => result.body)).subscribe();
            domain.lockedSn = 0;
        }
    }

    /**
     * Handle lock notifications sent via recordNotify with lockSn: 0
     * Returns true if the notification was handled (lockSn: 0 notification for current record)
     * Returns false if notification should be processed normally (not a lockSn: 0 or for different record)
     */
    handleDeleteNotification(data: any, currentRecordSn: number, domain: any): boolean {
        console.log("called handleDeleteNotification");
        // Check if this is a lockSn: 0 notification (record removed/deleted)
        if (data && data.lockSn === 0) {
            // Only process if notification is for the current record
            if (data.lockValue && data.lockValue == currentRecordSn) {
                // Lock the UI to prevent editing removed record
                domain.lockedByOther = true;
                domain.screenIsViewOnly = true;

                // Show warning message
                const message = 'This record has been deleted by ' + (data.lockedBy || 'another user');
                domain.recordLockStatusMessage = message;
                this.tipSharedService.messageDialogBoxService.show(
                    message,
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );

                return true; // Notification handled
            } else {
                return true; // Still handled (don't process as normal lock)
            }
        }

        return false; // Not a lockSn: 0 notification, process normally
    }

    //Notification
    onNotificationArrived(data, topic, domain) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenReadOnly(domain);
            let message = generateRecordLockInfoMessage(this.vari, data);
            domain.recordLockStatusMessage = lodash.cloneDeep(message);
            domain.lockedByOther = true;
            domain.lockedSn = 0;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.handleRecordLockForSameUserOnNotificationArrived(data, domain.recordLockModuleCode, {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.tipSharedService.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenReadOnly(domain);
                    this.updateLockStatus(0, true, domain);
                },
                "onClickOkInPrompt": () => this.resetEditFlags(domain)
            }, true);
        }
    }

    handleRecordLockForSameUserOnNotificationArrived(data, moduleCode, {
        showPromptIfLockedInOtherSession,
        handleLockInOtherSession,
        onClickOkInPrompt,
        messageDialogBoxService
    } = {
        "showPromptIfLockedInOtherSession": true,
        handleLockInOtherSession: null,
        onClickOkInPrompt: null,
        messageDialogBoxService: null,
    }, hideLoadPanel?: boolean) {
        return this.fetchRecordLockStatus(data.lockSn, moduleCode, hideLoadPanel)
            .then(data => {
                if (data.message) {
                    if (messageDialogBoxService) {
                        messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.isLockedByLoggedInUserButInDifferentSession({
                        "isLocked":             data.isLocked,
                        "lockedBy":             data.lockedBy,
                        "lockedInOtherSession": data.lockedInOtherSession
                    })) {
                        if (messageDialogBoxService && showPromptIfLockedInOtherSession) {
                            messageDialogBoxService.show(this.getVariMessage("LOCKED_BY_SAME_USER_IN_OTHER_SESSION"), this.enums.MESSAGE_DIALOG_BOX.OK)
                                .then(() => onClickOkInPrompt && onClickOkInPrompt());
                        }
                        if (handleLockInOtherSession) {
                            handleLockInOtherSession();
                        }
                    }
                }
            });
    }

    fetchRecordLockStatus(sn, moduleCode, hideLoadPanel?: boolean) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       sn,
            "moduleCode":   moduleCode
        };
        return firstValueFrom(this.angularDataService.recordLockStatus(params, hideLoadPanel).pipe(map(response => response.body)));
    }

    isLockedByLoggedInUserButInDifferentSession({ isLocked, lockedBy, lockedInOtherSession } = {isLocked: false, lockedBy: null, lockedInOtherSession: null}) {
        return isLocked && lockedBy == this.userData.loginId && lockedInOtherSession === 'T';
    }

    //Status check
    lockStatusCheck(sn: number, notificationService: NotificationService, domain: any): void {
        this.checkRecordLockStatusbyDomain(sn, domain).then( data => {
            if (!objectIsEmpty(data)) {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.setScreenReadOnly(domain);
                    let warningMessage = generateRecordLockInfoMessage(this.vari, data);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.manageSubscription(domain.recordLockModuleCode + sn + this.userData.businessUnit, this, domain.topicSubscribers, notificationService);
                }
            }
        });
    }

    subscribeRecordToCustomTopic(topic: string, notificationService: NotificationService, self: any): void {
        this.manageSubscription(topic, self, self.topicSubscribers, notificationService);
    }

    unsubscribeRecord(sn: number, notificationService: NotificationService, domain: any): void {
        notificationService.unsubscribe(domain.recordLockModuleCode + sn + this.userData.businessUnit, this);
    }

    resetRecordSubscription(prevSn: number, sn: number, notificationService: NotificationService, domain: any): void {
        if (prevSn > 0 && sn > 0) {
            this.unlockRecord(prevSn, domain);
            this.unsubscribeRecord(prevSn, notificationService , domain);
            this.manageSubscription(domain.recordLockModuleCode + sn + this.userData.businessUnit, this, domain.topicSubscribers, notificationService);
        }
    }

    checkRecordLockStatusbyDomain(sn: number, domain: any): Promise<RecordLockStatusDTO> {
        let previouslock = lodash.cloneDeep(domain.lockedByOther);
        domain.lockedByOther = false;
        domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       sn,
            "moduleCode":   domain.recordLockModuleCode
        };
        return firstValueFrom(this.angularDataService.recordLockStatus(params).pipe(map(result => result.body))).then( data => {
            if (data) {
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data);
                    this.updateLockStatus(0, true, domain);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSessionByDomain(sn, domain).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true, domain);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(sn, false, domain);
                    }
                } else {
                    this.updateLockStatus(0, false, domain);
                    if(previouslock) {
                        this.refreshSelectedRecord(domain);
                    }
                }
                return data;
            }

            return null;
        });
    }

    getRecordLockStatusbyDomain(sn: number, recordLockModuleCode: string): Promise<boolean> {
        const params: RecordLockingRequestDTO = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            lockSN: sn,
            moduleCode: recordLockModuleCode
        };

        return firstValueFrom(
            this.angularDataService.recordLockStatus(params).pipe(
                map(result => {
                    const data = result.body;
                    return !!(data?.isLocked && data.lockedBy != this.userData.loginId);
                })
            )
        );
    }

    updateLockStatus(lockSn: number, lockByOther: boolean, domain: any) {
        domain.lockedSn = lockSn;
        domain.lockedByOther = lockByOther;
    }

    setScreenReadOnly(domain: any) {
        domain.setScreenReadOnly();
    }

    resetEditFlags(domain: any) {
        domain.resetEditFlags();
    }

    refreshSelectedRecord(domain: any): void {
        domain.refreshSelectedRecord();
    }

    generateRecordLockInfoMessage(recordLockInfoObj) {
        let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? this.getVariMessage(recordLockInfoObj.recordLockMessage) : this.vari[0].RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

        return message;
    }
    /* Record Lock End */

    /**
     * Schedule component for reload on next navigation
     * Uses NavigationService for enterprise-level component reload management
     * @param url Current URL for component path extraction
     */
    protected navigateWithReload(urlOrState?: string | { name: string; url: string; params?: any }, queryParams?: any, inherit: boolean = true): Promise<boolean> {
        let currentUrl = this.getURLFromState(urlOrState);
        return this.navigationService.navigateWithReload(currentUrl, queryParams, inherit);
    }

    protected navigate(urlOrState?: any[] | { name: string; url: string; params?: any }, queryParams?: any, inherit: boolean = true): Promise<boolean> {
        if (Array.isArray(urlOrState) && urlOrState.length > 0) {
            return this.navigationService.navigate(urlOrState, queryParams, inherit);
        } else if (urlOrState && typeof urlOrState === 'object' && !Array.isArray(urlOrState)) {
            const url = urlOrState.url;
            return this.navigationService.navigate([url], queryParams, inherit);
        }
    }

    protected getURLFromState(urlOrState?: string | { name: string; url: string; params?: any }) {
        if (urlOrState && typeof urlOrState === 'string') {
            return urlOrState;
        } else if (urlOrState && typeof urlOrState === 'object') {
            return urlOrState.url || this.router.url;
        } else {
            return this.router.url;
        }
    }

    /**
     * Converts UI-Router state names to Angular routes
     * Uses NavigationService for comprehensive mapping
     * @param stateName UI-Router state name (e.g., 'app.shopfloorexecution.sfelist')
     * @returns Angular route path (e.g., '/app/shopfloorexecution/sfelist')
     */
    protected convertStateToRoute(stateName: string): string {
        return this.navigationService.getRouteForState(stateName);
    }
}

export default BaseComponentController;

export function registerEventToFocusBackModalOnceFrontModalHide(modalSelector) {
    $(modalSelector).on('hide.bs.modal', () => {
        $(modalSelector).off('hide.bs.modal');
        setTimeout(() => {
            if ($('.modal').hasClass('in')) {
                $('body').addClass('modal-open');
            }
        }, 100);
    });
}
