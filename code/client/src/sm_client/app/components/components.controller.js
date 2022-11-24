// LINT_TAG 5A49A78DDAC54A474630421EFE05DF91EEA8D81E9AED94A85EF27F142337019F
/**
 * Base controller class
 */
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { getGridInstance, initGridStateStoring } from './grid/grid.controller';
import { getTreeListInstance } from './treeList/treeList.controller';
import GridController from './grid/grid.controller';
import Enums from './common/enums';
import { showInfoDrilldown } from './common/infoDrilldownForm/infoDrilldownForm.controller';
import { showHelpForm } from './common/modalHelpDoc/helpForm.controller';

/** Contains the USER information */
const USER = new WeakMap();
const MYSCOPE = new WeakMap();
var currentElement = "";      //Used in helpModalListener() to hold the current listener. Used to check with a local var, so only one will listen runs at once.
const NOT_SUPPORTED_FORMATS_FOR_JASPER = new Set([ "alignCenter", "alignRight", "alignJustify", "codeBlock", "blockquote" ]);
class ComponentController {
    constructor(name, dataService, $state, $q, $scope, domain) {
        USER.set(this, dataService.getUser());
        MYSCOPE.set(this, $scope);
        this.result = {};
        this.$q = $q;
        this.name = name;
        this.$state = $state;
        this.dataService = dataService;
        this.vari;
        this.initialize();
        this.leavingState;
        this.goingToState;
        this.stateTransitionList = [ "app.ipinspection.ipinspectiondetail", "app.nonconformance.nccreate", "app.nonconformance.ncclosure", "app.nonconformance.ncdispositionmanager", "app.nonconformance.nctaskplan", "app.traceableconfiguration.tcdetail" ];
        this.stateToList = [ "app.transfer", "app.dashboard", /*"app.auditscheduling",*/ "app.auditprocessing", "app.correctiveaction", "app.nonconformance.nclist", "app.auditprocess.auditlist", "app.ipinspection.ipinspectionlist", "app.wostatus", "app.processmonthlyresults", "app.suppliermaster.supplierquery" ];
        this.selectBoxInstance = {}; //dropdown menu of config list
        this.selectedGridLayoutConfig = {};
        this.gridConfigList = {};
        this.configListMap = {};
        this.securityGroups = {};
        this.enums = new Enums();
        this.auditTrailModule = "";
        this.auditCustomElementListByAuditIndex = [];
        this.selectedGridColumnsWithOriginalOrder = null;
        //Added to clear domain on business Unit change
        if (domain) {
            this.userData = dataService.getUser().getUserData();
            if (this.userData) {
                if (!domain.businessUnit || (domain.businessUnit && domain.businessUnit != this.userData.businessUnit)) {
                    let callConstructor = true;
                    if (!domain.businessUnit) {
                        //Most likely a class like MessageBoxDialogService
                        callConstructor = false;
                    }
                    domain.businessUnit = this.userData.businessUnit;
                    if (callConstructor && domain.constructor.length == 0) {
                        domain.constructor();
                    }
                }
            }
        }
        var self = this;
        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            console.log("STATECHANGE", fromState.name, toState.name);
            $log.info("CAPTURED StateChange.");
            self.leavingState = fromState.name;
            self.goingToState = toState.name;
            self.goingToStateParams = toParams;
            self.buChanged = true;
            var api = fromState.name !== "" ? "" : "login";
            this.dataService.updateLoggedInUsers(api);
            this.cleanup("stateChange", event);
        });

        //sets warning message
        $scope.$on('SET_WARNING_MESS', function (event, data) {
            self.warningMessage = data;
        });

        /**
         * Following function handles the DX-Check-Box events
         * and toggles to the appropriate value/state.
         *
         * @param {*} e - value changed event
         */
        $scope.checkBoxToggled = function (e) {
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
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };

        // this.triStateCheckBoxToggled = $scope.checkBoxToggled;

        this.messageHandler = (event) => {
            if (event.data === 'iframe_close') {
                $log.info("CAPTURED iframe_close.");
                if (this.cleanup("unloadHandler")) {
                    this.logout(true);
                } else {
                    this.logout(false);
                }
            }
        };

        //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
        this.unloadHandler = () => {
            $log.info("CAPTURED unload via unload event.");
            if (this.cleanup("unloadHandler")) { //JPC 5/27/16 ID#32765 Don't logout in some cases of this event. Let decendent decide.
                this.logout(true); //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            }
        };

        this.beforeunloadHandler = () => {
            $log.info("CAPTURED beforeUnload event.");
            if (this.dataService.deleteOnUnload) {
                this.dataService.deleteFilesFromDirectory();
            }
            this.cleanup("tip:download");
            // if (this.cleanup("unloadHandler")) {  //JPC 5/27/16 ID#32765 Don't logout in some cases of this event. Let decendent decide.
            //     this.logout(true);    //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            // }
        };

        this.moduleAuditTablesMapper = {
            "NC": [ "NonconformHist", "NclineHist", "NclineDHist", "NclineCHist", "NclineClsHist" ]
        };

        this.initModal();
    }

    initModal() {
        $('div.modal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('div.modal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('div.modal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('div.modal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });

        $('div.modal2').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('div.modal2').find('.modal-dialog').draggable({ "handle": '.modal-header, .modal-footer' });
        $('div.modal2').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('div.modal2').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });

        $('div.modal3').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('div.modal3').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('div.modal3').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('div.modal3').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    initLanguage($timeout) {
        $log.info("$timeout component", $timeout);
        if (!this.dataService.returnLanguage()) {
            let hasLangObj = this.dataService.getUser() ?  this.dataService.getUser().getUserData().hasLangObj : false;
            if (!hasLangObj || (!this.dataService.getUser() && !this.hasLanguageLoadedForUnAuthenticated)) {
                let loginId = this.dataService.getUser() ? this.dataService.getUser().getUserData().loginId : null;
                let loginIdObj = { "loginId": loginId, "authenticated": !!this.dataService.getUser() };
                this.dataService.getLanguagePreferanceFromDB(loginIdObj).then(result => {
                    let tempLData = null;
                    let availablelanguages = result.data.langList;
                    let selectedLanguage = null;
                    for (var i = 0; i < result.data.langList.length; i++) {
                        if (result.data.langList[i].isEnabled == true) {
                            selectedLanguage = result.data.langList[i].langLocale;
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
                    this.dataService.getLanguage(langObj).then(resultLang => {
                        this.language = resultLang.data;
                        this.dataService.setLanguage(this.language); //alert("usersvc",this.language);
                        if (this.dataService.getUser()) {
                            this.dataService.getUser().getUserData().hasLangObj = true;
                        } else {
                            this.hasLanguageLoadedForUnAuthenticated = true;
                        }
                        this.setLanguage();
                        this.waitForLanguage($timeout, 1);
                    });
                    //this.dataService.setMRUToDataService(tempLData);
                });
            } else {
                this.setLanguage();
            }
        }
    }

    waitForLanguage($timeout, loop) {
        $log.info("waitForLanguage", loop);
        if (!this.dataService.returnLanguage() && loop < 20) {
            $timeout(() => {
                this.waitForLanguage($timeout, ++loop);
            }, 100);
        } else {
            this.languageReady();
        }
    }

    setLanguage() {
        this.vari = this.dataService.returnLanguage();
        this.wostatus = [
            { "status": "", "code": "", "index": "0" },
            { "status": this.vari[0].REL, "code": "REL", "index": "1" },
            { "status": this.vari[0].WIP, "code": "WIP", "index": "2" },
            { "status": this.vari[0].CLS, "code": "CLS", "index": "3" },
            { "status": this.vari[0].REL_AND_WIP, "code": "Both", "index": "4" }
        ];
    }

    setMegaColor(color) {
        let root = document.querySelector(':root');
        root.style.setProperty('--mega-color', color);
    }

    changes(data) {
        console.log("CHANGES");
        this.result = data;
        MYSCOPE.get(this).$broadcast('CHANGE', this.result);
    }

    updateUserData(BU) {

        // let userDatas = this.dataService.getUser().getUserData();
        // userDatas.businessUnit = BU;
        // this.dataService.getDefaultVNumbers().then(data => {
        //     $log.info("vnumbers: " + data.data.vnumbers);
        //     userDatas.suppliers = data.data.vnumbers;
        // });
        // console.log("Updated User Data", this.dataService.getUser().getUserData());
        // MYSCOPE.get(this).$broadcast('CLEANGRID');
    }

    updateLang() {
        MYSCOPE.get(this).$broadcast('UPDATE_LANG');
    }
    languageReady() {
        MYSCOPE.get(this).$broadcast('LANGUAGE_READY');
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
     * This is the function that validates the grid information returns from the server and
     * returns true if there are more than 1 row returned and false otherwise
     */
    hasMoreThanOneRow(data) {
        let result = false;
        $log.info('ComponentController::hasMoreThanOneRow() ', data);

        //angular.isArray(value)

        if (angular.isObject(data)) {
            //$log.info("isObject(true)!");
            if (angular.isUndefined(data.message) || data.message == null || !~data.message.indexOf('error')) {
                $log.info('data.message is not defined or it does not contain the word error');
                if (data.length > 1) {
                    $log.info('data.length > 1!!');
                    result = true;
                } else {
                    $log.info('data.length is <= 1!!');
                }
            } else {
                $log.info('data.message isDefined or message has the word error in it');
                $log.info('MESSAGE> ', data.message);
            }
        }

        return (result);
    }

    //JPC 5/3/16 ID#32401 Disable the Up/Down Keys in text edit cells like IP Variable Criteria (measurement) entry.
    // https://www.devexpress.com/Support/Center/Question/Details/T275412
    disableUpDownKeysInGrid(e) {
        if (e.parentType !== 'dataRow') {
            return;
        }

        e.editorElement[e.editorName]('instance').on('keyDown', function (arg) {
            var gridComponent = e.component;
            var event = arg.jQueryEvent;
            if (event.keyCode === 38) {
                if (e.editorName == "dxNumberBox") {
                    event.stopPropagation();
                    event.preventDefault();
                }
            } else if (event.keyCode === 40) {
                if (e.editorName == "dxNumberBox") {
                    event.stopPropagation();
                    event.preventDefault();
                }
            }
        });
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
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

    removeOrAddListeners(add) {
        if (window.addEventListener) {
            $log.info("removeOrAddListeners remove: " + "window");
            window.removeEventListener("message", this.messageHandler, false);
            window.removeEventListener("beforeunload", this.beforeunloadHandler, false);
            window.removeEventListener("unload", this.unloadHandler, false);
        } else {
            $log.info("removeOrAddListeners remove: " + "no window");
            detachEvent("onmessage", this.messageHandler);
            detachEvent("onunload", this.unloadHandler);
            detachEvent("onbeforeunload", this.beforeunloadHandler);
        }

        if (add) {
            if (window.addEventListener) {
                $log.info("removeOrAddListeners add: " + "window");
                window.addEventListener("message", this.messageHandler, false);
                window.addEventListener("beforeunload", this.beforeunloadHandler, false);
                window.addEventListener("unload", this.unloadHandler, false); //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
            } else {
                $log.info("removeOrAddListeners add: " + "no window");
                attachEvent("onmessage", this.messageHandler);
                attachEvent("onunload", this.unloadHandler);
                attachEvent("onbeforeunload", this.beforeunloadHandler);
            }
        }
    }
    getGoingToState() {
        return this.goingToState;
    }

    getGoingToStateParams() {
        return this.goingToStateParams;
    }

    checkStates() {
        if (this.stateTransitionList.includes(this.leavingState) && this.stateToList.includes(this.goingToState)) {
            console.log("CONTAINS TRUE");
            return true;
        }
        return false;
    }

    springlogout() {
        this.dataService.springLogout().then(() => {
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
        });
    }

    logout(dologout) {
        $log.info("Component Logout");
        let user = this.getUser();
        if (dologout) {
            // delete logged in users was moved to logout service
            //this.dataService.deleteLoggedInUsers(user.getLoginId(), user.getBusinessUnit(), true);
            this.dataService.logout(user.getLoginId(), user.getBusinessUnit(), user.getLoginSessionID(), true);
            if (this && this.userData && this.userData.samlUser) {
                this.samlUserLogout();
            }
        }
        this.springlogout();
    }

    samlUserLogout() {
        $log.info("Saml Logout");
        this.clearLocalStorage();
        window.location.replace("../saml/logout");
    }

    clearLocalStorage() {
        window.localStorage.removeItem('ssoapproverlogin');
        window.localStorage.removeItem('moduleSn');
        window.localStorage.removeItem('ncType');
        window.localStorage.removeItem('businessUnit');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('responsibleForAppr');
        window.localStorage.removeItem('ncApprPk');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('revision');
        window.localStorage.removeItem('markNoNaAppr');
        window.localStorage.removeItem('apprGroup');
        window.localStorage.removeItem('dmApprPk');
        window.localStorage.removeItem('docRev');
        window.localStorage.removeItem('approvedBy');
        window.localStorage.removeItem('presp');
        window.localStorage.removeItem('asmntOrder');
        window.localStorage.removeItem('approvalStatus');
        window.localStorage.removeItem('isNew');
        window.localStorage.removeItem('groupId');
        window.localStorage.removeItem('caType');
        window.localStorage.removeItem('caWhoResp');
        window.localStorage.removeItem('caApprPk');
        window.localStorage.removeItem('isInsert');
        window.localStorage.removeItem('chsn');
        window.localStorage.removeItem('chType');
        window.localStorage.removeItem('chWhoResp');
        window.localStorage.removeItem('chApprPk');
        window.localStorage.removeItem('password');
        window.localStorage.removeItem('newpassword');
        window.localStorage.removeItem('confirmpassword');
        window.localStorage.removeItem('chgPwNextLogin');
        window.localStorage.removeItem('loginIdToChangePassword');
        window.localStorage.removeItem('loginIdModify');
        window.localStorage.removeItem('ncNumber');
        window.localStorage.removeItem('siteCode');
        window.localStorage.removeItem('supplierNumber');
        window.localStorage.removeItem('securityGroups');
        window.localStorage.removeItem('modLinkFrom');
        window.localStorage.removeItem('modLinkPk');
        window.localStorage.removeItem('supervisorLoginId');
        window.localStorage.removeItem('validateSuperviseOverride');
        window.localStorage.removeItem('overConsumptionAuthorizationFromTransactionModal');
        window.localStorage.removeItem('overConsumptionWarningDetail');
    }

    cleanup(eventType) {
        $log.info("Component CleanUp");
        switch (eventType) {
            case "tip:download":
                break;
            case "tip:logout":
            case "unloadHandler":
                this.removeOrAddListeners(false);
                break;
        }
        return true;
    }

    activate() {
        this.removeOrAddListeners(true);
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

    /** Restore screen readability */
    restoreScreenViewable(allSections) {
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        if (temp[i].savedReadOnly !== null && temp[i].savedReadOnly !== undefined) {
                            temp[i].isReadOnly = temp[i].savedReadOnly;
                        }
                    }
                }
            }
        }
    }

    /** Set the typeCodeSetup to true*/
    activateTypeCodeSetup(allSections) {
        let tempLayoutArray = allSections;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].typeCodeSetup = true;
                    }
                }
            }
        }
    }

    /** Check if UI item is required before sending it to drawer */
    checkValidationType(view, receiving, updateType, self) {
        if (receiving) {
            view.map(function (i) {
                if (i.validationType == 'L' || i.validationType == 'V') {
                    i.validationType = 'O';
                    updateType(self);
                }
                if (i.forceRequired) {
                    i.forceRequired = false;
                    updateType(self);
                }
                if (i.isLocked) {
                    i.isLocked = false;
                    updateType(self);
                }
                if (i.canFlowOver) {
                    i.canFlowOver = false;
                    updateType(self);
                }
            });
            receiving = false;
        }
        return receiving;
    }

    /** Set the typeCodeChage event*/
    assignTypeCodeChangeEvent(combinedArrayOfAllSection, typeCodeValueChangeEvent) {
        let tempLayoutArray = combinedArrayOfAllSection;
        for (let j = 0; j < tempLayoutArray.length; j++) {
            if (tempLayoutArray[j]) {
                for (let i = 0, temp = tempLayoutArray[j], len = temp.length; i < len; i++) {
                    if (temp[i]) {
                        temp[i].typeCodeChangeEvent = () => {
                            typeCodeValueChangeEvent(this);
                        };
                    }
                }
            }
        }
    }

    /** Set the screen in view only mode */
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

    /** Create ui layout string to store into database */
    generateUiLayoutString(allSections) {
        let uiLayout = {};
        for (let j = 0; j < allSections.length; j++) {
            uiLayout[allSections[j]] = this.getViewWithoutDataSources(allSections[j]);
        }
        // let criticalView = this.getViewWithoutDataSources(this.criticalView);
        // let quantityView = this.getViewWithoutDataSources(this.quantityView);
        // let standardView = this.getViewWithoutDataSources(this.standardView);
        // let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        // let uiLayout = {criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.
        return uiLayoutString;
    }
    /*
    * loadUILayout and saveUILayout load and save non-grid tipqaUI html field components - critical, standard, and adminDrawer for a particular screen, type, and BU.
    * If these two methods get more complex than a few lines, please refactor into their own service.
    */
    /** getViewElementWithoutDataSources removes object references from the view array so these object instances are not stored on the server. */
    getViewWithoutDataSources(view) {
        let viewWithoutDataSources = [];
        if (view && angular.isArray(view)) {
            for (let i = 0; i < view.length; i++) { //must maintain order
                if (view[i]) {
                    viewWithoutDataSources.push(this.getViewElementWithoutDataSources(view[i]));
                }
            }
        }
        return viewWithoutDataSources;
    }
    /** getViewElementWithoutDataSources removes object references from a view array element. */
    getViewElementWithoutDataSources(element) {
        //Linter may say dataSource & attachmentSettings & the rest are unused variables.  That is ok here as we are deleting the keys in a way.
        //rjw 5/25/2018 : need to disable lint, it gives error  Parsing error: Unexpected token on "...elementWithoutDataSources but this is necessary
        /* eslint-disable */
        const { dataSource, isGridDisabled, isGridCanEdit, gridContainer, gridConfig, genericName, results, attachmentSettings, attachmentSaveEvent, ngChangeEvent, ngBlurEvent, ngClickEvent, addClickEvent, addClickEventName, deleteClickEvent, deleteClickEventName, startStampClickEvent, stopStampClickEvent, startStampClickEventName, stopStampClickEventName, zoomMemoEvent, drilldownClickEvent, searchClickEvent, startSessionEvent, submitDataEvent, ngEnterEvent, currentSessionSn, measure, elementType, displayLabelID, isVisible, isImportant, isReadOnly, isRequired, drawRedBorder, width, maxlength, dataSourceName, bindValue, bindValue2, ngBlurEventName, ngChangeEventName, ngDownloadEventName, externalLinkEventName, zoomMemoEventName, ngClickEventName, dropdownselection, attachmentSettingsName, attachmentSaveEventName, displayButtonID, guiCustomRecordsFk, guiElementsPk, elementId, mruCapable, moduleName, moduleFk, moduleRev, loginId, label, canDelete, numMaxValue, numMinValue, defaultSelectedOption, radioGroupOptions, attributes, groupName, message, messageType, revision, whoModified, dateModified, businessUnit, $$hashKey, duration, isLockIconVisible, isRequiredIconVisible, isFlowOverIconVisible, isLookupIconVisible, isNullIconVisible, isSummaryElement, isValidationIconVisible, validationType, isLocked, isAddEnabled, isDeleteEnabled, isGridEnabled, forceRequired, typeCodeSetup, isDrilldown, drilldownClickEventName, inputBindValue, ngClickEvent2Name, isAddButtonEnable, cssClass, minimum, ngEnterEventName, showSearch, helpName, localizationService, labelEditEnabled, ...elementWithoutDataSources } = element;
        /* eslint-enable */
        return elementWithoutDataSources;
    }

    loadUILayout(params, disableCache) {
        // let key = JSON.stringify(params);
        // if (this.dataService.uiLayoutCache[key] && !disableCache) {
        //     return new Promise((resolve, reject) => {
        //         resolve(angular.copy(this.dataService.uiLayoutCache[key]));
        //     });
        // } else {
        return this.dataService.loadUILayout(params).then(result => {
            // if (!result.data.message) {
            //     this.dataService.uiLayoutCache[key] = angular.copy(result.data);
            // }
            return result.data;
        });
        // }
    }

    saveUILayout(params) {
        return this.dataService.saveUILayout(params).then(result => result.data);
    }

    // triStateCheckBoxToggled (e) {
    //     $log.info(e);
    //     if (e.value == undefined) {
    //         /**
    //          * Return - in this case, else we get into a loop
    //          *  and go out of stack.
    //          */
    //         return;
    //     }
    //     if (e.previousValue) {
    //         /** Handles the case when the previous value is true */
    //         $("#" + e.element.context.id).dxCheckBox({
    //             "value": false
    //         });
    //     } else {
    //         if (e.previousValue === false) {
    //             /** Handles the case when the previous value is defined and is false */
    //             $("#" + e.element.context.id).dxCheckBox({
    //                 "value": undefined
    //             });
    //         } else {
    //             /** Handles the case when the previous value is undefined */
    //             $("#" + e.element.context.id).dxCheckBox({
    //                 "value": true
    //             });
    //         }
    //     }
    // }

    /** assignUILayoutDataSources takes the ui layout data stored from the server and re-attaches data source objects
     * by using the name properties.
     */
    assignUILayoutDataSources(view) {
        if (view && angular.isArray(view)) {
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
    /** assignUILayoutDataBindSource connects the object reference in this from dataSourceName to be used by the bindValue.
     * This allows the "data" of the field to be seen and edited (bound).
     */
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
    /** getMultiPartObjectFromThis dynamically references an object with multiple levels. ex.  this['auditIdentification']['amRecord'] */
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

    /**Merge default and saved layout into one. In saved layout we only care about order of element so we need need only id.**/
    mergeUiLayout(savedLayout, defaultLayout, allSavedElements, allDefaultElements) {
        /**Need to handle following cases:
        1) User should be able to see newly added element in default layout which is not present in saved layout
        2) If we remove element from default layout, we don't need to display it in screen even though saved layout has that element
        3) Element is moved from other section in saved layout.
        4) Element is moved to other section in saved layout.
        **/

        let mergedLayout = angular.copy(defaultLayout);

        //Case 1
        let savedLayoutIds = savedLayout.map(element => element.id);
        let defaultLayoutTemp = defaultLayout.map(element => element.id);
        let missingElementInSavedLayout = new Array();
        for (let i = 0; i < defaultLayoutTemp.length; i++) {
            //Before adding into missing array, need to check if element is present in other sections
            if (savedLayoutIds.indexOf(defaultLayoutTemp[i]) == -1 && !allSavedElements[defaultLayoutTemp[i]]) {
                //It means element is newly added in current section which is not available in saved layout
                missingElementInSavedLayout.push(defaultLayoutTemp[i]);
            }
        }
        //Case 2 - This case is handled automaticaly
        //Case 3
        for (let i = 0; i < savedLayoutIds.length; i++) {
            if (defaultLayoutTemp.indexOf(savedLayoutIds[i]) == -1 && allSavedElements[savedLayoutIds[i]] && allDefaultElements[savedLayoutIds[i]]) {
                //It means element is moved from other section to current section
                mergedLayout.push(angular.copy(allDefaultElements[savedLayoutIds[i]]));
            }
        }
        //Case 4
        for (let i = 0; i < defaultLayoutTemp.length; i++) {
            if (savedLayoutIds.indexOf(defaultLayoutTemp[i]) == -1 && allSavedElements[defaultLayoutTemp[i]]) {
                //It means element is moved to other section
                for (let j = 0; j < mergedLayout.length; j++) {
                    if (defaultLayoutTemp[i] == mergedLayout[j].id) {
                        mergedLayout.splice(j, 1);
                        break;
                    }
                }
            }
        }
        //Add newly added missing elements found in case 1
        savedLayoutIds = savedLayoutIds.concat(missingElementInSavedLayout);

        //Sort the final layout using the order of saved layout "savedLayoutIds"
        mergedLayout.sort(function (x, y) {
            var xkey = savedLayoutIds.indexOf(x.id);
            var ykey = savedLayoutIds.indexOf(y.id);
            return xkey - ykey;
        });
        return mergedLayout;
    }

    // //ClickOkSupplierFindFormGrid
    // ClickOkSupplierFindFormGrid(pageScope, supplierValue){
    //     getMultiPartObjectFromThis(supplierValue)

    // }

    //Grid stuff
    onGridConfigDeleteClick(gridContainer, confirm, pageScope, gridColumns) {
        let self = pageScope;
        angular.element('#' + gridContainer + 'DeletePrompt').modal('hide');
        if (!confirm &&  self.gridConfigList[gridContainer].length > 0 && self.selectedGridLayoutConfig[gridContainer] && self.selectedGridLayoutConfig[gridContainer].configPk) {
            this.warningMessage = this.vari[0].DELETE_CONFIG_WARN;
            angular.element('#' + gridContainer + 'DeletePrompt').modal('show');
            this.selectedGridColumnsWithOriginalOrder = gridColumns;
            return;
        }
        if (self.selectedGridLayoutConfig[gridContainer] && self.selectedGridLayoutConfig[gridContainer].configPk && !self.selectedGridLayoutConfig[gridContainer].canEdit && self.gridConfigList[gridContainer].length > 0) {
            $log.warn('You can not delete this public config.');
            this.warningMessage = this.lang.CAN_NOT_DELETE_WARN;
            angular.element('#' + gridContainer + 'Warn').modal('show');
            return;
        }
        if (self.selectedGridLayoutConfig[gridContainer] && self.selectedGridLayoutConfig[gridContainer].configPk) {
            self.dataService.deleteGridLayoutCofig(self.selectedGridLayoutConfig[gridContainer].configPk).then(result => {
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

    restoreOriginalGridConfig(gridContainer) {
        let dataGrid = getGridInstance(gridContainer);
        if (!dataGrid) {
            return;
        }

        let columns = [];
        if (this.selectedGridColumnsWithOriginalOrder && this.selectedGridColumnsWithOriginalOrder.length > 0) {
            columns = this.selectedGridColumnsWithOriginalOrder;
        } else {
            columns = dataGrid.option("columns");
        }

        dataGrid.beginUpdate();
        dataGrid.clearGrouping();
        dataGrid.clearSorting();
        dataGrid.clearFilter();

        let columnSize = columns.length;
        for (let columnIndex = 0; columnIndex < columnSize; columnIndex++) {
            dataGrid.columnOption(columns[columnIndex].dataField, "visibleIndex", columnIndex);
            dataGrid.columnOption(columns[columnIndex].dataField, "visible", true);
        }
        let visibleColumns = dataGrid.getVisibleColumns();
        dataGrid.option().customizeColumns(visibleColumns);
        dataGrid.option("columns", visibleColumns);

        dataGrid.endUpdate();
        dataGrid.refresh();
    }

    onInitializedGridConfigList(gridContainer, genericConfigName, configList, instance) {
        this.gridConfigList[gridContainer] = configList;
        this.configListMap[gridContainer] = {};
        this.dataService.getGridLayoutConfigList(this.getUser(), genericConfigName).then(data => {
            if (data) {
                this.userData = this.dataService.getUser().getUserData();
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
        this.selectedGridLayoutConfig[gridContainer].hasSecGroups = !angular.equals(this.securityGroups[gridContainer], {});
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
        this.selectedGridLayoutConfig[gridContainer].hasSecGroups = !angular.equals(this.securityGroups[gridContainer], {});
        //Get the grid config from map
        gridInstance.state(this.configListMap[gridContainer][selectedValue].ldata);
    }

    removeDuplicates(supp) {
        var x,
            out = [],
            obj = {};

        for (x = 0; x < supp.length; x++) {
            obj[supp[x]] = 0;
        }
        for (x in obj) {
            out.push(x);
        }
        return out;
    }

    saveGridConfigOkClick(confirm, gridContainer, genericConfigName, pageScope, pivot) {
        angular.element('#' + gridContainer + 'Config').modal('hide');
        angular.element('#' + gridContainer + 'SavePrompt').modal('hide');
        let self = pageScope;
        let overWriteConfigPk = null;
        for (let config in self.configListMap[gridContainer]) {
            if (self.configListMap[gridContainer][config].configName === self.selectedGridLayoutConfig[gridContainer].configName) {
                if (!confirm) {
                    this.warningMessage = this.lang.CONFIG_OVERWRITE_WARN;
                    angular.element('#' + gridContainer + 'SavePrompt').modal('show');
                    return;
                } else {
                    if (!self.configListMap[gridContainer][config].canEdit) {
                        this.warningMessage = this.lang.CAN_NOT_CHANGE_WARN;
                        angular.element('#' + gridContainer + 'Warn').modal('show');
                        return;
                    } else {
                        overWriteConfigPk = config;
                    }
                }
            }
        }
        let gridSetting = {};
        if (pivot) {
            gridSetting = pivot.pivotgridfieldchooser.dataSource.state();
        } else {
            gridSetting = getGridInstance(gridContainer).state();
        }
        //Create list of security group in which grid config is set as public
        let securityGroups = [];
        for (var element in self.securityGroups[gridContainer]) {
            if (self.securityGroups[gridContainer][element]) {
                securityGroups.push(element);
            }
        }
        if (self.selectedGridLayoutConfig[gridContainer].isPublic && securityGroups.length == 0) {
            this.warningMessage = this.lang.SELECT_SECURITY_GROUP;
            angular.element('#' + gridContainer + 'Warn').modal('show');
            return;
        }
        let configPk = self.selectedGridLayoutConfig[gridContainer].configPk || overWriteConfigPk;
        //Save the settings in database
        self.dataService.updateGridLayoutCofig(self.getUser(), genericConfigName, configPk, self.selectedGridLayoutConfig[gridContainer].configName, gridSetting, self.selectedGridLayoutConfig[gridContainer].isPublic, securityGroups).then(result => {
            if (!result.data.message && result.data.success) {
                let newConfig = {
                    "configName":      self.selectedGridLayoutConfig[gridContainer].configName,
                    "gUserSettingsPk": result.data.gUserSettingsPk,
                    "isPublic":        self.selectedGridLayoutConfig[gridContainer].isPublic,
                    "ldata":           gridSetting,
                    "canEdit":         self.selectedGridLayoutConfig[gridContainer].canEdit,
                    "securityGroups":  securityGroups
                };
                //Update the map with changed configuration
                delete self.configListMap[gridContainer][result.data.gUserSettingsPk];
                self.configListMap[gridContainer][result.data.gUserSettingsPk] = newConfig;
                self.selectedGridLayoutConfig[gridContainer].configPk = result.data.gUserSettingsPk;

                //If created config is new then add it in dropdown selection list
                let found = false;
                for (var elem in self.gridConfigList[gridContainer]) {
                    if (self.gridConfigList[gridContainer][elem].value === self.selectedGridLayoutConfig[gridContainer].configPk) {
                        found = true;
                    }
                }
                if (!found) {
                    self.gridConfigList[gridContainer].push({
                        "value": self.selectedGridLayoutConfig[gridContainer].configPk,
                        "text":  self.selectedGridLayoutConfig[gridContainer].configName
                    });
                }
                if (!found || confirm) {
                    //Update the selectbox datasource
                    self.selectBoxInstance[gridContainer].option("items", self.gridConfigList[gridContainer]);
                    //Set current config as active in select box
                    self.selectBoxInstance[gridContainer].option("value", self.selectedGridLayoutConfig[gridContainer].configPk);
                }
            }
        });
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
        self.selectedGridLayoutConfig[gridContainer] = angular.copy(newConfig);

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

    saveTreeListConfigOkClick(confirm, gridContainer, genericConfigName, pageScope) {
        angular.element('#' + gridContainer + 'Config').modal('hide');
        angular.element('#' + gridContainer + 'SavePrompt').modal('hide');
        let self = pageScope;
        for (let config in self.configListMap[gridContainer]) {
            if (self.configListMap[gridContainer][config].configName === self.selectedGridLayoutConfig[gridContainer].configName) {
                if (!confirm) {
                    this.warningMessage = this.lang.CONFIG_OVERWRITE_WARN;
                    angular.element('#' + gridContainer + 'SavePrompt').modal('show');
                    return;
                } else {
                    if (!self.configListMap[gridContainer][config].canEdit) {
                        this.warningMessage = this.lang.CAN_NOT_CHANGE_WARN;
                        angular.element('#' + gridContainer + 'Warn').modal('show');
                        return;
                    }
                }
            }
        }

        let gridSetting = getTreeListInstance(gridContainer).state();
        //Create list of security group in which grid config is set as public
        let securityGroups = [];
        for (var element in self.securityGroups[gridContainer]) {
            if (self.securityGroups[gridContainer][element]) {
                securityGroups.push(element);
            }
        }
        if (self.selectedGridLayoutConfig[gridContainer].isPublic && securityGroups.length == 0) {
            this.warningMessage = this.lang.SELECT_SECURITY_GROUP;
            angular.element('#' + gridContainer + 'Warn').modal('show');
            return;
        }
        //Save the settings in database
        self.dataService.updateGridLayoutCofig(self.getUser(), genericConfigName, self.selectedGridLayoutConfig[gridContainer].configPk, self.selectedGridLayoutConfig[gridContainer].configName, gridSetting, self.selectedGridLayoutConfig[gridContainer].isPublic, securityGroups).then(result => {
            if (!result.data.message && result.data.success) {
                let newConfig = {
                    "configName":      self.selectedGridLayoutConfig[gridContainer].configName,
                    "gUserSettingsPk": result.data.gUserSettingsPk,
                    "isPublic":        self.selectedGridLayoutConfig[gridContainer].isPublic,
                    "ldata":           gridSetting,
                    "canEdit":         self.selectedGridLayoutConfig[gridContainer].canEdit,
                    "securityGroups":  securityGroups
                };
                //Update the map with changed configuration
                delete self.configListMap[gridContainer][result.data.gUserSettingsPk];
                self.configListMap[gridContainer][result.data.gUserSettingsPk] = newConfig;
                self.selectedGridLayoutConfig[gridContainer].configPk = result.data.gUserSettingsPk;

                //If created config is new then add it in dropdown selection list
                let found = false;
                for (var elem in self.gridConfigList[gridContainer]) {
                    if (self.gridConfigList[gridContainer][elem].value === self.selectedGridLayoutConfig[gridContainer].configPk) {
                        found = true;
                    }
                }
                if (!found) {
                    self.gridConfigList[gridContainer].push({
                        "value": self.selectedGridLayoutConfig[gridContainer].configPk,
                        "text":  self.selectedGridLayoutConfig[gridContainer].configName
                    });
                    //Update the selectbox datasource
                    self.selectBoxInstance[gridContainer].option("items", self.gridConfigList[gridContainer]);
                    //Set current config as active in select box
                    self.selectBoxInstance[gridContainer].option("value", self.selectedGridLayoutConfig[gridContainer].configPk);
                }
            }
        });
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate, ignoreSeconds) {
        if (strDate) {
            let date = new Date(strDate);
            if (ignoreSeconds) {
                date.setSeconds(0);
            }
            return date;
        } else {
            return null;
        }
    }

    /** Convert string date into javascript object without time*/
    frmtDateToDateWithoutTime(strDate) {
        if (strDate) {
            let date = new Date(strDate);
            date.setHours(0, 0, 0, 0);
            return date;
        } else {
            return null;
        }
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' + year);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    //Convert date object into yyyy-mm-dd
    dateToFrmtDateYyyyMmDd(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = "" + date.getDate();
            if (day.length < 2) {
                day = '0' + day;
            }
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (year + '-' + month + '-' + day);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    //Convert date object into detailed date string (mm/dd/yyy hh:mm:ss am/pm)
    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';
            if (hours > 12) {
                hours = hours - 12;
            }

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    //Convert date object into detailed date string (mm/dd/yyy hh:mm:ss am/pm) with no milliseconds and a correct 12 hour date
    dateToFrmtDateDetailedCorrectHours(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            let initHours = date.getHours();
            let adjustedHours = initHours == 0 ? 12 : (initHours > 12 ? initHours - 12 : initHours);
            str = "" + adjustedHours;
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = initHours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    //Convert date object into detailed date string (mm/dd/yyy HH:mm:ss)
    dateToFrmtDateDetailedWithoutAmPm(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds );
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }
    //Convert date object/string into detailedDate string for DB saving (MM/dd/yyyy HH:mm:ss.SSS)
    frmtDateDetailedToDate(dateObj, ignoreMilliSeconds) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMilliseconds();
            pad = "000";
            let milliseconds = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds);
            if (!ignoreMilliSeconds) {
                frmtDate = frmtDate.concat("." + milliseconds);
            }
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    isNullOrEmpty(field) {
        return (field == null || field == '' || (field == 0 && typeof field !== "string"));
    }

    isNullOrEmptyString(field) {
        return field == null || field == "";
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isNullOrEmptyZeroAsNotNull(field) {
        return field == undefined || field == null || field === "";
    }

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

    async isValidUserForSupplierSite(supplier, siteCode, siteCodeEnabled, whoResp, businessUnit, moduleName, loginId) {
        if (!this.isSameLoginIdOrValidApprGrpMember(loginId, whoResp, moduleName)) {
            let params = {
                "loginId":      whoResp,
                "businessUnit": businessUnit
            };
            const result = await this.dataService.checkWhoRespInternal(params);
            let data = result.data;
            if (data) {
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

    addToArray(arr, val, limit) {
        let idx = lodash.indexOf(arr, val);
        if (idx >= 0) {
            arr.splice(idx, 1);
        }
        arr.unshift(val);
        if (limit && limit > 0) {
            while (arr.length > limit) {
                arr.pop();
            }
        }
    }

    showAuditTrail(moduleName, moduleParam, businessUnit) {
        $log.info('showAuditTrail clicked');
        if (!moduleName || !moduleParam) {
            $log.error('Select record to view audit trail.');
            return;
        }
        if (typeof moduleParam === 'number') {
            moduleParam.toString();
        }

        this.allAuditTrails = [];
        this.getAllAuditTrails(moduleName, moduleParam, businessUnit).then(data => {
            this.auditTrailModule = (moduleName == "GT_CAL_RESULT") ? "GT" : moduleName;
            this.initAuditTrailGridHeader();
            this.initAuditTrailGridContainers();
            this.initAuditTrailGridConfigs(moduleName);
            this.initAuditTrailGridData();
            this.initAuditTrailMemoAttach();
            this.currentResultRemarkMemoText = "";
            this.auditCustomElementListByAuditIndex = [];
            setTimeout(() => {
                for (let i = 0; i < this.allAuditTrails.length; i++) {
                    let gridInstanceTmp = getGridInstance(this.auditTrailGridContainers[i]);
                    if (gridInstanceTmp !== undefined) {
                        getGridInstance(this.auditTrailGridContainers[i]).updateDimensions();
                    }
                    this.auditCustomElementListByAuditIndex.push([]);
                }
                MYSCOPE.get(this).$apply();
            }, 0);
        });
    }

    closeAuditTrail() {
        if (this.auditTrailGridContainers) {
            this.auditTrailGridContainers.forEach(gridContainer => {
                let gridInstance = getGridInstance(gridContainer);
                if (gridInstance) {
                    gridInstance.hideColumnChooser();
                }
            });
        }
    }

    getAllAuditTrails(moduleName, moduleParam, businessUnit) {
        if (!businessUnit) {
            businessUnit = this.userData.businessUnit;
        }
        let params = {
            "businessUnit": businessUnit,
            "moduleName":   moduleName,
            "moduleParam":  moduleParam
        };
        return this.dataService.getAuditTrail(params).then(data => {
            $log.info("showAllAuditTrails data: ", data);
            let response = data.data;
            let message = response.message;
            if (message) {
                if (this.vari[0][message]) {
                    this.auditTrailWarningMessage = this.vari[0][message];
                } else {
                    this.auditTrailWarningMessage = message;
                }
            } else {
                this.auditTrailWarningMessage = "";
            }
            angular.element('#auditTrailGrid').modal('show');
            this.allAuditTrails = response.auditTrailRecords;

            if (this.allAuditTrails && moduleName === 'CA') {
                for (let tableIndex = 0; tableIndex < this.allAuditTrails.length; ++tableIndex) {
                    if (this.allAuditTrails[tableIndex].tableName === 'CorrectHist') {
                        for (let columnIndex = 0; columnIndex < this.allAuditTrails[tableIndex].columnNames.length; ++columnIndex) {
                            if (this.allAuditTrails[tableIndex].columnNames[columnIndex].dataField === 'canumber') {
                                this.allAuditTrails[tableIndex].columnNames[columnIndex].dataField = 'caNumber';
                                break;
                            }
                        }
                        this.allAuditTrails[tableIndex].rowData.forEach((row, rowIndex) => {
                            this.allAuditTrails[tableIndex].rowData[rowIndex].caNumber = row.canumber;
                        });
                        break;
                    }
                }
            }

            //Grids doesn't show up properly in audit trail modal. To display it properly, we need to refresh the grid on panel collapse
            $('#auditTrailGrid').on('shown.bs.collapse', '.panel', (e) => {
                this.refreshGrids();
            });
        });
    }

    initAuditTrailGridHeader() {
        this.auditTrailGridHeaders = [];
        this.auditTrailGridHeaderStrings = {};
        for (let i = 0; i < this.allAuditTrails.length; i++) {
            this.auditTrailGridHeaders[i] = this.allAuditTrails[i].tableName.toUpperCase();
        }
    }

    initAuditTrailGridContainers() {
        this.auditTrailGridContainers = [];
        for (let i = 0; i < this.allAuditTrails.length; i++) {
            this.auditTrailGridContainers[i] = 'auditContainer' + this.allAuditTrails[i].tableName; // rjw : need tablename for loaAuditGridMemos'auditTrailContainer'+ i;
        }
    }

    initAuditTrailGridConfigs(moduleName) {
        this.auditTrailGridConfigs = [];
        for (let i = 0; i < this.allAuditTrails.length; i++) {
            this.auditTrailGridConfigs[i] = this.getAuditTrailGridConfig(i, moduleName);
        }
    }

    initAuditTrailGridData() {
        this.auditTrailGridData = [];
        for (let i = 0; i < this.allAuditTrails.length; i++) {
            this.auditTrailGridData[i] = this.getAuditTrailGridData(i);
        }
    }

    initAuditTrailMemoAttach() {
        let self = this;
        self.auditTrailMemoAttach = [];

        for (let i = 0; i < self.allAuditTrails.length; i++) {
            self.auditTrailMemoAttach[i] = self.allAuditTrails[i].memoAttachments;
            for (let x = 0; x < self.auditTrailMemoAttach[i].length; x++) {
                self.auditTrailMemoAttach[i][x].memoText = "";
                self.auditTrailMemoAttach[i][x].attachmentSettings = {
                    "isViewOnly":          true,
                    "moduleType":          self.auditTrailModule,
                    "canInsertAttachment": false,
                    "maxAttachmentSize":   0,
                    "allowProprietary":    false,
                    "canShowProprietary":  false,
                    "businessUnit":        "",
                    "attachmentGrp":       0,
                    "viewingDoc":          false
                };
            }
        }
    }

    refreshGrids() {
        let self = this;
        if (self.allAuditTrails) {
            for (let i = 0; i < self.allAuditTrails.length; i++) {
                self.auditTrailGridContainers[i] = 'auditContainer' + this.allAuditTrails[i].tableName;
                let gridInstance = getGridInstance(self.auditTrailGridContainers[i]);
                gridInstance.refresh();
            }
            setTimeout(() => {
                for (let i = 0; i < self.allAuditTrails.length; i++) {
                    let gridInstance = getGridInstance('auditContainer' + this.allAuditTrails[i].tableName);
                    gridInstance.updateDimensions();
                }
                MYSCOPE.get(this).$apply();
            }, 100);
        }
    }

    getAuditTrailGridConfig(index, moduleName) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getAuditTrailGridColumns(index, moduleName);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.loadAuditGridMemoAttach(e);
            this.loadAuditResultRemark(e.selectedRowsData[0]);
            this.loadAuditDataSegments(e);
        };

        return gridConfig;
    }

    loadAuditGridMemoAttach(e) {
        $log.info('loadAuditGridMemoAttach ', e);
        let self = this;
        let table = e.model.vm.gridcontainer.slice(14);
        let user = this.getUser();
        let data = e.selectedRowsData[0];

        for (let i = 0; i < self.allAuditTrails.length; i++) {
            if (self.allAuditTrails[i].tableName == table) {
                for (let x = 0; x < self.auditTrailMemoAttach[i].length; x++) {
                    self.loadMemoText(data, self.auditTrailMemoAttach[i][x], user.getBusinessUnit());
                    self.setupAttachment(data, self.auditTrailMemoAttach[i][x], user.getBusinessUnit());
                }
            }
        }
    }

    loadAuditDataSegments(e) {
        let table = e.model.vm.gridcontainer.slice(14);

        if (this.isNullOrUndefined(this.moduleAuditTablesMapper[this.auditTrailModule]) || !this.moduleAuditTablesMapper[this.auditTrailModule].includes(table)) {
            return;
        }

        let selectedAuditRecord = e.selectedRowsData[0];

        for (let i = 0; i < this.allAuditTrails.length; i++) {
            if (this.allAuditTrails[i].tableName == table) {
                let param = {
                    "auditTrailIndex":     i,
                    "tableName":           table,
                    "selectedAuditRecord": selectedAuditRecord,
                };
                MYSCOPE.get(this).$broadcast('LOAD_DATA_SEGMENT_FOR_AUDIT_REV', param);
                break;
            }
        }
    }

    setupAttachment(data, attachment, businessUnit) {
        let value = (data.hasOwnProperty(attachment.attachmentGrp)) ? data[attachment.attachmentGrp] : 0;
        attachment.attachmentSettings.attachmentGrp = value;
        attachment.attachmentSettings.businessUnit = businessUnit;
    }

    loadMemoText(data, attachment, businessUnit) {
        let value = (data.hasOwnProperty(attachment.memoMtsn)) ? data[attachment.memoMtsn] : 0;
        if (value == 0) {
            attachment.memoText = "";
        } else {
            let params = {
                "businessUnit": businessUnit,
                "moduleType":   this.auditTrailModule,
                // "rStatus":      'A',         //Do not use R_STATUS for audit trails otherwise instruction will not be pulled
                "mtsn":         value
            };
            this.dataService.getMemoText(params).then(res => {
                if (res.data.message) {
                    // this.warningMessage = data.data.message; //may need to change later
                    // angular.element( '#warningMessNcIdent' ).modal( 'show' );
                } else {
                    if (res.data) {
                        attachment.memoText = res.data.text;
                    }
                }
            });
        }
    }

    getAuditTrailGridColumns(index, moduleName) {
        let dataFromDb = this.allAuditTrails[index];
        return this.getAuditTrailCaptions(dataFromDb.columnNames, moduleName);
    }

    getAuditTrailCaptions(columnNames, moduleName) {
        columnNames = columnNames.map(nameObj => {
            let obj = { "dataField": nameObj.dataField, "alignment": 'center' };
            if (nameObj.dataField === 'rStatus') {
                obj.caption = "R Status";
            } else if (moduleName == "TCM" && nameObj.dataField == 'toolNum') {
                obj.caption = this.getVariMessage("STORAGE_LOCATION_ASSET_NUMBER");
            }
            return obj;
        });
        return columnNames;
    }

    getAuditTrailGridData(index) {
        let dataFromDb = this.allAuditTrails[index];
        return dataFromDb.rowData;
    }

    viewInfoDrilldown(value, caption, type, id) {
        //caption is the title for said drilldown
        if (!this.isNullOrEmpty(value) && type != null) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params, id);
        }
    }

    getDefaultHtmlEditorConfig() {
        let editorConfig = {
            "height":        500,
            "valueType":     'html',
            "mediaResizing": {
                "allowedTargets": [ 'images' ],
                "enabled":        true
            },
            "onFocusIn": (e) => {
                let instance = e.component;
                let quillInstane = instance.getQuillInstance();

                instance.getModule("keyboard").bindings.tab = [ {
                    "key":     'tab',
                    "handler": function(range) {
                        quillInstane.insertText(range.index, "\xA0\xA0\xA0\xA0", "user");
                        quillInstane.setSelection(range.index + 4, 0);
                    }
                } ];

                instance.getModule("keyboard").bindings.space = [ {
                    "key":     'space',
                    "handler": function(range) {
                        quillInstane.insertText(range.index, "\xA0", "user");
                        quillInstane.setSelection(range.index + 1, 0);
                    }
                } ];
            },
            "toolbar": {
                "multiline": false,
                "items":     [
                    "undo",
                    "redo",
                    "separator",
                    {
                        "name":           "size",
                        "acceptedValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ] },
                    {
                        "name":           "font",
                        "acceptedValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
                    },
                    "separator",
                    "bold",
                    "italic",
                    "strike",
                    "underline",
                    "separator",
                    "separator",
                    {
                        "name":           "header",
                        "acceptedValues": [ 1, 2, 3, 4, 5, false ]
                    },
                    "separator",
                    "orderedList",
                    "bulletList",
                    "separator",
                    "color",
                    "background",
                    "separator",
                    "link",
                    "image",
                    "separator",
                    "clear",
                ]
            }
        };
        return editorConfig;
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
        let reg = new RegExp(str.replace(/,/g, '|'));
        return reg;
    }

    getVariMessage(keyFori18nTranslation) {
        /** Trim the key first and then
         * if it exists in property file return value  else return key
         **/
        let translatedi18nPropertyValue = "";
        if (keyFori18nTranslation) {
            translatedi18nPropertyValue = keyFori18nTranslation.trim();
            if (this.vari[0][translatedi18nPropertyValue]) {
                translatedi18nPropertyValue = this.vari[0][translatedi18nPropertyValue];
            }
        }
        return translatedi18nPropertyValue;
    }

    getSplitterSettings(splitterGenericName) {
        return this.dataService.getSplitterSettings(this.getUser(), splitterGenericName)
            .then(data => data);
    }

    // Change size based on Admin UI Pan open/close
    handleAdminUIPaneOpenClose(parentId, panShowHide) {
        $("#openCloseAdminPaneAnchor").click(function () {
            if (panShowHide) {
                panShowHide = false;
                $("#" + parentId).css("width", "100%");
            } else {
                panShowHide = true;
                $("#" + parentId).css("width", "100%").css("width", "-=240px");
            }
        });
    }

    parentRecordChanged() {
        MYSCOPE.get(this).$broadcast('RECORD_CHANGED');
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
    getSnFromNumber( documentNumber ) {
        if (documentNumber) {
            //Remove the type
            var snWithoutType = documentNumber.substring(2);
            //Remove the zeros
            let documentSn = parseInt(snWithoutType);
            return documentSn;
        } else {
            return null;
        }
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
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

    stripTagsAndWhitespaceFromHTML ( memoText ) {
        if (memoText) {
            return memoText.replace(/<\/?[^>]+(>|$)/g, "").trim();
        } else {
            return memoText;
        }
    }

    getLetterFromNumber ( currentNumber ) {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

    generateRecordLockInfoMessage(recordLockInfoObj) {
        let message = !this.isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? this.getVariMessage(recordLockInfoObj.recordLockMessage) : this.vari[0].RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', this.dateToFrmtDateDetailedCorrectHours(this.frmtDateToDate(recordLockInfoObj.dateLocked)));

        return message;
    }

    fetchRecordLockStatus(sn, moduleCode) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       sn,
            "moduleCode":   moduleCode
        };
        return this.dataService.recordLockStatus(params);
    }

    handleRecordLockForSameUserOnNotificationArrived(data, moduleCode, {
        showPromptIfLockedInOtherSession,
        handleLockInOtherSession,
        onClickOkInPrompt,
        handleLockInSameSession,
        messageDialogBoxService
    } = {
        "showPromptIfLockedInOtherSession": true
    }) {
        return this.fetchRecordLockStatus(data.lockSn, moduleCode)
            .then(result => result.data)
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
                    } else if (handleLockInSameSession) {
                        handleLockInSameSession();
                    }
                }
            });
    }

    isLockedByLoggedInUserButInDifferentSession({ isLocked, lockedBy, lockedInOtherSession } = {}) {
        return isLocked && lockedBy == this.userData.loginId && lockedInOtherSession === 'T';
    }

    checkStockRoom(userData) {
        if (!userData) {
            userData = this.dataService.getUser().getUserData();
        }
        if (userData.gtData && !userData.gtData.gtAccessMap) {
            this.$state.go('app.dashboard');
        }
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

    getSerialsFromFile () {
        return this.$q((resolve, reject) => {
            let getSerialsFromFileElem = document.createElement("INPUT");
            getSerialsFromFileElem.setAttribute('type', 'file');
            getSerialsFromFileElem.setAttribute('accept', '.txt,.TXT');
            getSerialsFromFileElem.addEventListener('change', (evt) => {
                getSerialsFromFileElem.remove();
                let fileRef = evt.target.files[0];
                if (fileRef) {
                    if ((fileRef.name.indexOf('.txt') == fileRef.name.length - 4) || (fileRef.name.indexOf('.TXT') == fileRef.name.length - 4)) {
                        let reader = new FileReader();
                        reader.onload = (evt1) => {
                            resolve(evt1.target.result.match(/[^\r\n\t]+/g).map(line => line.trim()).filter(line => line.length > 0));
                        };
                        reader.readAsText(fileRef, 'utf-8');
                    } else {
                        reject(this.getVariMessage('PLEASE_SELECT_A_TXT_FILE'));
                    }
                } else {
                    resolve([]);
                }
            }, false);
            getSerialsFromFileElem.click();
        });
    }

    // FOR SFE
    buildfailedOpCode(currRec) {
        let rec = {
            "stepOrder":         currRec.stepOrder,
            "stepOrderDesc":     currRec.stepOrderDesc,
            "operationCode":     currRec.operationCode,
            "operationCodeDesc": currRec.operationCodeDesc,
            "stepOrderSub":      currRec.stepOrderSub,
            "serialList":        []
        };
        return rec;
    }

    getOpCodeFailiedDataGridConfig(gridId) {
        let self = this;
        var gridConfig = new GridController().getGridDefaultConfig();
        var customGridConfig = {
            "dataSource": {
                "store": {
                    "type": "array",
                    "key":  "operationCode",
                    "data": []
                }
            },
            "columnAutoWidth": false,
            "height":          250,
            "headerFilter":    { "visible": false },
            "wordWrapEnabled": false,
            // "onRowClick":      (info) => {
            //     if (info.isSelected) {
            //         self.updateBU(info.data.businessUnit);
            //         let detailGrids = $("#gridContainerBU").find(".internal-grid");
            //         for (let i = 0; i < detailGrids.length; i++) {
            //             let grid = $(detailGrids[i]).dxDataGrid('instance');
            //             grid.clearSelection();
            //         }
            //         console.log("CliCKED");
            //     }
            // },
            /*"onInitialized": function (e) {
                var parentKey = options.key;
                var parentGrid = options.component;
                if (parentGrid.isRowSelected(parentKey)) {
                    e.component.selectAll();
                }
            },*/
            "columns":         [ {
                "alignment": 'center',
                "dataField": "stepOrder",
                "caption":   this.vari[0].STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": "stepOrderSub",
                "caption":   this.vari[0].SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": "stepOrderDesc",
                "caption":   this.vari[0].STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": "operationCode",
                "caption":   this.vari[0].OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": "operationCodeDesc",
                "caption":   this.vari[0].OPERATION_CODE_DESC
            }
            ],
            "onContentReady": (e) => {
                $log.info("onContentReady up: ", e);
                // e.component.selectRows(self.userData.businessUnit);
            },
            "masterDetail": {
                "enabled":  true,
                "template": function (container, options) {
                    var ChildData = options.data;

                    container.addClass("internal-grid-container");

                    $("<div>")
                        .addClass("internal-grid")
                        .dxDataGrid({
                            "allowColumnReordering": true,
                            //allowColumnResizing: true,
                            "headerFilter":          {
                                "visible": false
                            },
                            "rowAlternationEnabled": true,
                            "selection":             {
                                "mode": 'single'
                            },
                            "wordWrapEnabled": false,
                            "columnAutoWidth": true,
                            "onRowClick":      (info) => {
                                // self.updateBU(info.data.childBU);
                                // console.log(" CHILD CliCKED");
                                // // this.isSelectedBU = true;
                                // $("#" + gridId).dxDataGrid('instance').clearSelection();
                                info.jQueryEvent.stopPropagation();
                            },
                            "onInitialized": (e) => {
                                $log.info("onInitialized in: ", e);
                                // e.component.selectRows(self.userData.businessUnit, false);
                            },
                            "columns": [ {
                                "alignment": 'center',
                                "dataField": "serialNumber",
                                "caption":   self.vari[0].SERIAL_NUMBER
                            }
                            ],
                            "dataSource": {
                                "store": {
                                    "type": "array",
                                    "key":  "serialNumber",
                                    "data": ChildData.serialList
                                }
                            }
                        }).appendTo(container);
                }
            }
        };
        let myConfig = angular.merge({}, gridConfig, customGridConfig);
        $("#" + gridId).dxDataGrid(myConfig);
    }

    // disable changing the validation Icon shown in UI configuration screen
    disableValidationIcons(elements) {
        elements.forEach(element => {
            element.isValidationIconDisabled = true;
        });
    }

    openHelpInfo(helpId, self_) {
        //    Syntax:
        //    FMCOpenHelp( id, skinName, searchQuery, firstPick )
        //
        //    id          - Identifier that was created in Flare. This can be either the identifier name or value. The topic and skin
        //                  that is associated with the id will be used. If no skin is associated with the id, skinName will be used.
        //                  Alternatively, id may contain a topic path. In this case, the specified topic will be loaded with the skin
        //                  that is specified in skinName. Specify null to use the help system's default starting topic.
        //    skinName    - This is a string indicating the name of the skin to use when opening the help system. Specify null to use
        //                  the default skin or to use the skin that is associated with id. If a skin is associated with id AND a skin
        //                  is specified in skinName, skinName will take precedence.
        //    searchQuery - This is a string indicating the search query used when opening the help system. If a search query is specified,
        //                  the help system will start with the search pane open and the search query executed. Specify null to open
        //                  the help system without a search query.
        //    firstPick   - This is a boolean indicating whether to automatically open the topic from the first search result that is
        //                  returned by the search query (see searchQuery parameter). Use null if no search query was specified.
        //
        /*let timer = setTimeout(function () {
            FMCOpenHelp( helpId, null, null, null );
        }, 5000);
        self_.timer = timer;*/
    }

    cleanHelpTimer(timer) {
        clearTimeout(timer);
    }

    upload(start, end, temp_end, content, uploading_file, defer) {
        var BYTES_PER_CHUNK = 1000 * 1024;
        let self = this;
        if (start < end) {
            //return new Promise(function (resolve, reject) {
            var chunk = uploading_file.slice(start, temp_end);
            var reader = new FileReader();
            reader.readAsArrayBuffer(chunk);
            reader.onload = function(e) {
                if (e.target.readyState == 2) {
                    //content += new TextDecoder("utf-8").decode(e.target.result);
                    var bytes = new Uint8Array( e.target.result );
                    var len = bytes.byteLength;
                    for ( var i = 0; i < len; i++ ) {
                        content += String.fromCharCode( bytes[i] );
                    }
                    start = temp_end;
                    temp_end = start + BYTES_PER_CHUNK;
                    if (temp_end > end) {
                        temp_end = end;
                    }
                    self.upload(start, end, temp_end, content, uploading_file, defer);
                }
            };
            //});
        } else {
            uploading_file = null;
            //return Promise.resolve(content); //All done
            defer.resolve(content);
            //return content;
        }
        return defer.promise();
    }

    loadAuditResultRemark(data) {
        if (data.resultMtsn != null && data.resultMtsn > 0) {
            let params = {
                "businessUnit": data.businessUnit,
                "moduleType":   this.auditTrailModule,
                "mtsn":         data.resultMtsn
            };
            this.dataService.getMemoText(params).then(res => {
                if (res.data) {
                    this.currentResultRemarkMemoText = res.data.text;
                }
            });
        }
    }

    getBUIntegratedInterfaceInfoFromDBPromise() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getInterFaceProfile(params);
    }

    getBUIntegratedInterfaceInfo(mrpType) {
        let self = this;
        if (!self.userData.interfaceProfileListForCurrentBU) {
            let response = self.getBUIntegratedInterfaceInfoFromDBPromise();
            return response.then(result => {
                if (result.data) {
                    this.userData.interfaceProfileListForCurrentBU = angular.copy(result.data.interfaceProfileToBuDTO);
                    return self.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false;
                }
            });
        } else {
            return self.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false;
        }
    }

    setVisibility(gridContainer, dataField, shouldDisplay) {
        let dataGrid = getGridInstance( gridContainer );
        dataGrid.columnOption(dataField, 'visible', shouldDisplay);
    }

    performActionFromBarcode(id, isClickable) {
        setTimeout(() => {
            if (isClickable) {
                angular.element('#' + id).trigger('click');
            } else {
                angular.element('#' + id).focus();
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

    isNullOrUndefined(field) {
        return (field == null || field == undefined);
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name, helpPage, element) {
        let scope = MYSCOPE.get(this);      //The current scope.
        var map = { "18": false, "112": false };    //The keys Alt (18) and F1 (112).

        function helpEventListener(e) {
            if (currentElement == element) {      //If false then the user clicked on more then one thing.
                if (e.keyCode in map) {
                    map[e.keyCode] = true;

                    if (map[18] && map[112]) {
                        map[18] = false;
                        map[112] = false;

                        var id = "";        //Holds the id of the html tag to regain focus after the modal closes, if one is present.

                        try {
                            if (e.target.id != null && e.target.id.trim() != "") {      //If an id exists. If not then no focus will be set.
                                if (e.target.id != "helpmodal") {       //This makes sure the modal id does not try to gain focus.
                                    id = e.target.id;
                                }
                            }
                        } catch (ex) {
                            //
                        }

                        showHelpForm(this, name, helpPage, scope, id);
                        scope.$apply();
                    }
                }
            } else {
                document.removeEventListener("keydown", helpEventListener);
            }
        }

        function helpEventListenerKeyup(e) {    //Resets the keys to false when they are not currently pussed down.
            map[18] = false;
            map[112] = false;
        }

        if (currentElement != element) {      //Used to check for multiple of the same listeners are trying to run. Like holding down keys to repeatedly run more of them.
            currentElement = element;         //The checker for only the last thing in focus and only one modal.

            document.addEventListener("keydown", helpEventListener);
            document.addEventListener("keyup", helpEventListenerKeyup);
        }

        if (scope) {
            scope.$on('$destroy', () => {       //Destroy any listeners when a new page is loaded.
                document.removeEventListener("keydown", helpEventListener);
                document.removeEventListener("keyup", helpEventListenerKeyup);
                map = null;
                currentElement = "";      //If this is not here when the user gets focus of something, leaves the page, and comes back, they will not be able to
            });                                                     //create a listiner right off the bat without gaining focus of something else before it.
        }
    }

    navigateToUnAuthorizedState(errorMsg) {
        let message = errorMsg ? this.getVariMessage(errorMsg) : this.vari[0].NOT_AUTHORIZED;
        this.$state.go('error', { "data": message });
    }

    // Some screens are common in multiple module, e.g Operation Code, DM Task Plan Template,
    // if user visits the screen by url, then it is not possible to determine the exact menu item access
    // in this case, if user does not have access to none of the menu items, then the application will mark that as unauthorized
    // if the user has access to either of the menu, then user should still see the screen
    // Reference: TWJ-1047
    validateUnAuthorizedAccessForMultipleMenuItems(menuItems, errorMsg) {
        let unAuthorizedMenus = menuItems.filter(key => lodash.get(this, `userData.menuAccessMap[${key}].accessType`, 'N') == 'N');
        if (unAuthorizedMenus.length == menuItems.length) {
            this.navigateToUnAuthorizedState(errorMsg);
            return false;
        }
        return true;
    }

    validateUnAuthorizedAccess(menuItem, errorMsg) {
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

    // If value is of floating type then rounds it to certain number of decimal places then removing trailing zeros
    getToFixedOrIntegerValue(value, place) {
        if (!this.isNullOrEmpty(value) && value.toString().includes('.')) {
            return parseFloat(value.toFixed(place));
        } else {
            return value;
        }
    }

    carriageReturnPressed(scope = this, id) {
        switch (id) {
            case "loginIdInput":
                $("#passwordInput").trigger("focus");
                break;
            case "passwordInput":
            case "authenticateSupervisor":
                scope.validateSupervisor();
                break;
            default:
                $("#loginIdInput").trigger("focus");
                break;
        }
    }

    tabPressed(scope = this, id) {
        switch (id) {
            case "passwordInput":
                break;
            case "authenticateSupervisor":
                scope.validateSupervisor();
                break;
            default:
                break;
        }
    }

    // Finds index of currentObj from a given sourceList based on the matchingKey and combinationKey (if needed)
    // Ideally combinationKey should be businessUnit to form a unique key combination with the matching key
    findIndexFromList(sourceList, currentObj, matchingKey, combinationKey) {
        return sourceList.findIndex(item => {
            if (combinationKey) {
                return item[matchingKey] == currentObj[matchingKey] && item[combinationKey] == currentObj[combinationKey];
            }
            return item[matchingKey] == currentObj[matchingKey];
        });
    }

    //This method will be used to prevent X button from saving to spec inst or from displaying to shop floor
    // Used by spec inst scrrens and sfe instruction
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

    // Get the letter of a letter/line
    letterOfLetterLine (letterLine) {
        let letter = '';
        for (let i = 0; i < letterLine.length; i++) {
            if (letterLine[i] >= 'A' && letterLine[i] <= 'Z') {
                letter = letter + letterLine[i];
            }
        }
        return letter;
    }

    // Get the line of a letter/line
    lineOfLetterLine (letterLine) {
        return letterLine.substring(this.letterOfLetterLine(letterLine).length, letterLine.length);
    }

    // Sort objects by letter, such that A-Z come before AA-ZZ
    sortByLetter (objects, func) {
        let compareLetterLines = (a, b) => {
            let letterA = this.letterOfLetterLine(func(a));
            let letterB = this.letterOfLetterLine(func(b));
            if (letterA < letterB) {
                return -1;
            } else if (letterA > letterB) {
                return 1;
            } else {
                let lineA = this.lineOfLetterLine(func(a));
                let lineB = this.lineOfLetterLine(func(b));
                if (lineA && lineB) {
                    if (parseInt(lineA, 10) < parseInt(lineB, 10)) {
                        return -1;
                    } else {
                        return 1;
                    }
                } else {
                    return 0;
                }
            }
        };
        let shortLetters = [];
        let longLetters = [];
        if (objects) {
            objects.forEach(item => {
                if (func(item) && this.letterOfLetterLine(func(item)).length > 1) {
                    longLetters.push(item);
                } else {
                    shortLetters.push(item);
                }
            });
        }
        shortLetters.sort(compareLetterLines);
        longLetters.sort(compareLetterLines);
        return shortLetters.concat(longLetters);
    }

    updateRecordLockWithNewSession(moduleCode, lockSn, {
        updateMethod,
        messageDialogBoxService
    }) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return this.dataService.updateRecordLockWithNewSession(params).then(data => {
            if (data && data.data) {
                if (data.data.message && messageDialogBoxService) {
                    messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.recordLock) {
                    //sends the whole data object to the parent, the parent will fetch necessary info from data
                    updateMethod(data.data);
                }
            }
        });
    }

    // Get SFE PwAdmin Data
    getSfePwadmin(messageDialogBoxService) {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.dataService.getSFEPwAdmin(params)
            .then(result => result.data)
            .then(data => {
                $log.info('get sfepwadmin: ', data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                return data;
            });
    }

    //Creates a general topic name for record lock subscription
    createRecordLockSubscriptionTopic(moduleName, uniqueIdentifier, busienssUnit) {
        return moduleName + uniqueIdentifier + busienssUnit;
    }

    processingSpecificOrCommonCriteriaDelete(parentScope, moduleName, reqCritApproval,
        validApprovalGroup, softWarningMessageClickYes, softWarningMessageClickNo) {
        let self = this;
        let validateDeleteParams = {
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "moduleName":         moduleName,
            "validApprovalGroup": validApprovalGroup
        };
        this.dataService.validatePermissionToDelete(validateDeleteParams).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                self.messageDialogBoxService
                    .show(self.getVariMessage(warningMessage), self.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (reqCritApproval != 'T' || data.data.isValid === true) {
                let warningMessage = self.vari[0].DELETE_RECORD_CONFIRM;
                self.messageDialogBoxService.show(self.getVariMessage(warningMessage), self.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                            softWarningMessageClickYes(parentScope);
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            softWarningMessageClickNo(parentScope);
                        }
                    });
            } else {
                let warningMessage = self.vari[0].USER_NOT_ALLOWED_TO_DELETE_CRITERIA;
                self.messageDialogBoxService
                    .show(self.getVariMessage(warningMessage).replace("%1%", validApprovalGroup), self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            dataGrid.beginUpdate();
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            dataGrid.pageIndex(pageIndex);
            dataGrid.endUpdate();
        }
    }

    extractReportFileNameFromHeader(contentDispositionHeader) {
        return contentDispositionHeader.split("filename=")[1].slice(1, -1);
    }

    isNewFilterOrSortApplied(previousFilter, newFilter, previousSortOption, newSortOption) {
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
        if (focusId) {
            document.getElementById(focusId).focus();
        }
    }

    getAdditionalGridColumns(dataGrid, gridDataList, gridColumns, fieldsToIgnore, scope) {
        if (!fieldsToIgnore) {
            fieldsToIgnore = [];
        }

        let addon;
        if (gridDataList && gridDataList[0] && gridDataList[0].additionalFields) {
            addon = gridDataList[0].additionalFields;
        }

        if (!addon) {
            return gridColumns;
        }

        let state = dataGrid.state();

        for (let i = 0; i < addon.length; i++) {
            if (fieldsToIgnore.includes(addon[i].displayName)) {
                continue;
            }
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            let display =  this && this.getVariMessage(addon[i].displayName) ? this.getVariMessage(addon[i].displayName) : self.getVariMessage(addon[i].displayName);
            let type = "string";
            if (addon[i].name.includes("DATE")) {
                type = "datetime";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }
            let column = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "dataType":  type,
                "caption":   display
            };
            gridColumns.push(column);
        }

        dataGrid.option("columns", gridColumns);

        dataGrid.state(state);

        for (let i = 0; i < addon.length; i++) {
            if (fieldsToIgnore.includes(addon[i].displayName)) {
                continue;
            }
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";

            let colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
            }
        }
        return gridColumns;
    }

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

    getMemoText( mtsn, moduleName ) {
        let deferred = this.$q.defer();
        if (mtsn && moduleName) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "moduleType":   moduleName,
                "rStatus":      'A',
                "mtsn":         mtsn
            };
            this.dataService.getMemoText( params ).then( data => {
                if ( data.data ) {
                    deferred.resolve(data.data);
                } else {
                    deferred.resolve({});
                }
            } );
        } else {
            deferred.resolve({});
        }
        return deferred.promise;
    }

    copyAttachmentFromSourceModuleToDestModule(srcModule, srcBusinessUnit, srcAttachmentGroup, destModule, destBusinessUnit) {
        let deferred = this.$q.defer();
        if ( srcModule && destModule && srcAttachmentGroup && srcBusinessUnit && destBusinessUnit ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = srcModule;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = srcBusinessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = srcAttachmentGroup;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = destModule;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = destBusinessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;

            this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    deferred.resolve(result.data);
                } );
        } else {
            return deferred.resolve(0);
        }
        return deferred.promise;
    }

    //This Method is used to generate ID
    generateHtmlElementIdName(id) {
        return '#' + id;
    }

    //When findform is open form such a screen where background tab is not implemented as Component.
    //Then tab of opened findform closes the tab of the background. So, to keep background tab opened we are displaying that particular element by using this method.
    unhideBackgroundTab(tabElementId) {
        let tabElement = angular.element(this.generateHtmlElementIdName(tabElementId));
        setTimeout(() => {
            tabElement.css({
                'display': 'block'
            });
        }, 0);
    }

    setFocusOnAParticularCellOfGrid(indexOfTheRow, gridContainer, cellName, timeout) {
        let dataGrid = getGridInstance(gridContainer);
        timeout(() => {
            dataGrid.editCell(indexOfTheRow, cellName);
        }, 0);
    }

    getCollapsiblePanelState(messageDialogBoxService, collapsibleDivId, genericName) {
        this.dataService.getCollapsiblePanelStateSettings(this.userData.loginId, genericName).then(data => {
            if (data.message) {
                messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let ldata = JSON.parse(data.ldata);
                if (ldata && ldata.panelState == this.enums.COLLAPSIBLE_PANEL_STATE.EXPANDED) {
                    $(collapsibleDivId).collapse('show');
                } else {
                    $(collapsibleDivId).collapse('hide');
                }
            }
        });
    }

    collapsiblePanelStateChanged(collapsibleDivId, genericName) {
        let panelLastStateWasExpanded = $(collapsibleDivId).is(":visible");
        if ( panelLastStateWasExpanded ) {
            this.dataService.setCollapsiblePanelStateSettings(this.userData.loginId, genericName, { "panelState": this.enums.COLLAPSIBLE_PANEL_STATE.COLLAPSED });
        } else {
            this.dataService.setCollapsiblePanelStateSettings(this.userData.loginId, genericName, { "panelState": this.enums.COLLAPSIBLE_PANEL_STATE.EXPANDED });
        }
    }

    commonLogoutEventListener() {
        $log.info("tip:logout");
        this.removeOrAddListeners(false);
        let doLogout = this.cleanup("tip:logout");
        if (angular.isUndefined(doLogout)) {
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
    addLogoutEventListener(listener) {
        MYSCOPE.get(this).$on('tip:logout', () => {
            if (listener) {
                listener();
            } else {
                this.commonLogoutEventListener();
            }
        });
    }

    fillUpFromToDatesIfNull(record, fromField, toField) {
        if (this.isNullOrEmpty(record[toField])) {
            record[toField] = new Date();
            record[toField] = !this.isNullOrEmpty(record[fromField]) && record[fromField] > record[toField] ? record[fromField] : record[toField];
        }
        if (this.isNullOrEmpty(record[fromField])) {
            record[fromField] = new Date();
            record[fromField] = !this.isNullOrEmpty(record[toField]) && record[toField] < record[fromField] ? record[toField] : record[fromField];
        }
    }

    isMessageTypeInfo(message, messageType, messageDialogBoxService) {
        if (messageType == "INFO") {
            messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    getTcmImSetup(e) {
        let params = {
            "securityGroup": this.userData.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    'TCM'
        };
        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                const moduleSetup = data.tcmPwadmin.conditionalFormattingAllowance;
                self.timeout(()=>{
                    e.component.option({
                        "disabled": !data.tcmPwadmin || !moduleSetup
                    });
                }, 0);
            }
        });
    }

    getSupplierRestrictionInformation(self) {
        if (!self) {
            self = this;
        }
        self.supplierRestrictionObj = {};
        if (!self.userData) {
            return self.supplierRestrictionObj;
        }
        self.supplierRestrictionObj.supplierSiteCodeMap = self.userData.supplierSiteCodeMap;
        self.supplierRestrictionObj.supplierRestricted = (!self.isNullOrEmptyZeroAsNotNull(self.userData.restrictSupplier) ? true : false);
        self.supplierRestrictionObj.hasMultipleSupplier = self.supplierRestrictionObj.supplierRestricted ? self.doesMultipleSupplierExist(self) : false;
        if (self.supplierRestrictionObj.supplierRestricted && !self.supplierRestrictionObj.hasMultipleSupplier) {
            self.supplierRestrictionObj.defaultSupplier = self.userData.suppliers[0];
            self.supplierRestrictionObj.defaultSiteCode = self.userData.supplierSiteCodeMap[self.userData.suppliers[0]][0];
            self.supplierRestrictionObj.supplierRestrictedWithSingleSupplier = true;
        }
        return self.supplierRestrictionObj;
    }

    doesMultipleSupplierExist(self) {
        if (!self.userData.suppliers || self.userData.suppliers.length == 0) {
            return false;
        }
        return self.userData.suppliers.length > 1 ? true :
            (self.userData.supplierSiteCodeMap[self.userData.suppliers[0]].length > 1 ? true : false);
    }

    getRestrictSupplierParamInfoObj(self, supplier, siteCode, useSupplier, includeInternalContact, forceCloseWhenNoData) {
        if (!self) {
            self = this;
        }
        let supplierParamObj = {};
        if (!useSupplier) {
            return supplierParamObj;
        }
        supplierParamObj.supplier = supplier;
        supplierParamObj.siteCode = siteCode;
        supplierParamObj.includeInternalContact = includeInternalContact;
        supplierParamObj.forceCloseOperationWhenNoData = forceCloseWhenNoData;
        return supplierParamObj;
    }

    compareNumericIgnoringNull(value1, value2) {
        if (value1 === null) {
            return 1;
        }

        if (value2 === null) {
            return -1;
        }

        if (value1 === value2) {
            return 0;
        }

        return value1 < value2 ? -1 : 1;
    }

    getSFEUrlFromSFEMenuItem(menuItem) {
        let sfeLoadUrl = "";
        for (let item of menuItem) {
            if (item.menuName != this.vari[0].SET_UP) {
                sfeLoadUrl = this.findAndSetSFELoadURL(item.ul, null);
                if (!this.isNullOrEmpty(sfeLoadUrl)) {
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
                if (this.isNullOrEmpty(sfeLoadUrl)) {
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
            this.$state.go('app.dashboard');
            return;
        }
        if ( workFlowTab == this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SFEfrmSfeProcess822 && this.userData.licenseInfo.sfe) {
            document.title = "TIPSFE - " + this.vari[0].SHOP_FLOOR_EXECUTION;
            this.$state.go('app.shopfloorexecution.sfelist',  {}, { "reload": true });
            return;
        }
        if ( this.userData.licenseInfo.am && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.AMfrmAMAudit384 ) {
            this.$state.go('app.auditprocess.auditlist');
            return;
        }
        if ( this.userData.licenseInfo.ca && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.CAfrmCaProcess1 ) {
            this.$state.go('app.correctiveaction.calist');
            return;
        }
        if ( this.userData.licenseInfo.ch && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.CHfrmChProcess502 ) {
            this.$state.go('app.complainthandling.chlist');
            return;
        }
        if ( this.userData.licenseInfo.dm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.DMfrmDmProcess646 ) {
            this.$state.go('app.documentmanagement.dmprocess.dmlist');
            return;
        }
        if ( this.userData.licenseInfo.ip && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.IPfrmIpInspect4 ) {
            this.$state.go('app.ipinspect.ipinspectlist');
            return;
        }
        if ( this.userData.licenseInfo.nc && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.NCfrmNcProcess65 ) {
            this.$state.go('app.nonconformance.nclist');
            return;
        }
        if ( this.userData.licenseInfo.ri && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.RIfrmRIInspect2 ) {
            this.$state.go('app.receivinginspection.receivinginspectionlist');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSupplier3 ) {
            this.$state.go('app.suppliermaster.supplierquery');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSRMonthlyLetter35 ) {
            this.$state.go('app.suppliermanagement.letterdistribution');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmCalcRating3 ) {
            this.$state.go('app.processmonthlyresults.receivingdelivery');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmRiPoLineItem3 ) {
            this.$state.go('app.suppliermanagement.purchasingdetail.gridview');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmSrSupplierRecovery3 ) {
            this.$state.go('app.suppliermanagement.supplierrecovery');
            return;
        }
        if ( this.userData.licenseInfo.sm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.SRfrmViewMonthly3 ) {
            this.$state.go('app.suppliermanagement.viewmonthlyresults.suppliergridview');
            return;
        }
        if ( this.userData.licenseInfo.tm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.TMfrmTMClassSchedule571 ) {
            this.$state.go('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist');
            return;
        }
        if ( this.userData.licenseInfo.tcm && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.TCMfrmInventoryMaster998 ) {
            this.$state.go('app.inventorymaster.inventorymasterlist');
            return;
        }
        if ( this.userData.licenseInfo.rsk && workFlowTab != this.enums.MODULE_NAME.SFE && this.userData.menuAccessMap.RSKfrmRskProcess1114 ) {
            this.$state.go('app.riskmanagement.rsklist');
            return;
        }
        if (workFlowTab == this.enums.MODULE_NAME.SFE) {
            if (!this.isNullOrEmpty(sfeLoadUrl)) {
                this.$state.go(sfeLoadUrl);
            } else {
                this.$state.go('app.shopfloorexecution.sfelist', { "data": this.vari[0].NOT_AUTHORIZED_ANY_PAGE });
            }
        } else {
            this.$state.go('app.dashboard', { "data": this.vari[0].NOT_AUTHORIZED_ANY_PAGE });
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

    showWarningForOpStepList(warningMessages) {
        let warningMessage = warningMessages[0];
        for (let warningMessageIndex = 1; warningMessageIndex < warningMessages.length; warningMessageIndex++) {
            warningMessage = warningMessage.concat("\n" + warningMessages[warningMessageIndex]);
        }
        this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getServerIpAddress() {
        if (this.dataService.getServerIpAddress() != "") {
            return Promise.resolve(this.dataService.getServerIpAddress());
        } else {
            return this.dataService.getServerIpInfo().then(data => {
                let protocol = window.location.href.startsWith("https://") ? "https://" : "http://";
                let address = protocol + data.data.ipAddress + ":" + data.data.port;
                this.dataService.setServerIpAddress(address);
                return address;
            });
        }
    }

    checkWorkOrderNotOpen(workOrder) {
        return this.objectIsEmpty(workOrder) || this.checkWorkOrderStatusNotOpen(workOrder.workOrderStatus);
    }

    checkWorkOrderStatusNotOpen(workOrderStatus) {
        let notEmptyStates = [ "CLS", "CMP" ];
        return this.isNullOrEmpty(workOrderStatus) || notEmptyStates.includes(workOrderStatus);
    }

    checkWorkOrderCancelled(workOrder) {
        return this.objectIsEmpty(workOrder) || workOrder.workOrderStatus == "CLS";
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

    convertToProperDecimalValue( value, precision) {
        /**
             Sometimes Decimal Sum produces invalid result in JavaScript.
             For Example : .1 + .2 = .300000000000004.
             To Avoid this type of problem this function will shape the Decimal value.
         */
        if (this.isNullOrEmptyZeroAsNotNull(value)) {
            return 0;
        }
        value = Number(value);
        return Number(value.toFixed(precision));
    }
}

export function getDefaultHtmlEditorConfig() {
    let editorConfig = {
        "height":        500,
        "valueType":     'html',
        "mediaResizing": {
            "allowedTargets": [ 'images' ],
            "enabled":        true
        },
        "onFocusIn": (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();

            instance.getModule("keyboard").bindings.tab = [ {
                "key":     'tab',
                "handler": function(range) {
                    quillInstane.insertText(range.index, "\xA0\xA0\xA0\xA0", "user");
                    quillInstane.setSelection(range.index + 4, 0);
                }
            } ];

            instance.getModule("keyboard").bindings.space = [ {
                "key":     'space',
                "handler": function(range) {
                    quillInstane.insertText(range.index, "\xA0", "user");
                    quillInstane.setSelection(range.index + 1, 0);
                }
            } ];
        },
        "toolbar": {
            "multiline": false,
            "items":     [
                "undo",
                "redo",
                "separator",
                {
                    "name":           "size",
                    "acceptedValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ] },
                {
                    "name":           "font",
                    "acceptedValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
                },
                "separator",
                "bold",
                "italic",
                "strike",
                "underline",
                "separator",
                "separator",
                {
                    "name":           "header",
                    "acceptedValues": [ 1, 2, 3, 4, 5, false ]
                },
                "separator",
                "orderedList",
                "bulletList",
                "separator",
                "color",
                "background",
                "separator",
                "link",
                "image",
                "separator",
                "clear"
            ]
        }
    };
    return editorConfig;
}

//ComponentController.controller.$inject = [$timeout];
export default ComponentController;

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
