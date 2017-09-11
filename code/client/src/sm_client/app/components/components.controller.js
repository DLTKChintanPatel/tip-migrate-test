/**
 * Base controller class
 */
'use strict';
import $log from 'hlog';

/** Contains the USER information */
const USER = new WeakMap();
const MYSCOPE = new WeakMap();
class ComponentController {

    constructor(name, dataService, $state, $q, $scope) {
        USER.set(this, dataService.getUser());
        MYSCOPE.set(this, $scope);
        
        this.result={};        
        this.$q = $q;
        this.name = name;
        this.$state = $state;
		this.dataService = dataService;
        this.initialize();
        this.leavingState;
        this.goingToState;
        this.stateTransitionList = ["app.ipinspection.ipinspectiondetail","app.nonconformance.nccreate","app.nonconformance.ncclosure", "app.nonconformance.ncdispositionmanager", "app.nonconformance.nctaskplan","app.traceableconfiguration.tcdetail"];
        this.stateToList = ["app.wolist", "app.auditprocessing", "app.nonconformance.nclist","app.auditprocess.auditlist","app.ipinspection.ipinspectionlist","app.wostatus","app.processmonthlyresults","app.suppliermaster.supplierquery"];

        

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            console.log("STATECHANGE",fromState.name,toState.name);
            $log.info("CAPTURED StateChange.");
            this.leavingState = fromState.name;
            this.goingToState = toState.name;
            this.removeOrAddListeners(false);
            this.cleanup("stateChange");
        });

        this.messageHandler = (event) => {
            if(event.data === 'iframe_close'){
                $log.info("CAPTURED iframe_close.");
                this.cleanup("messageHandler");
                this.logout(false);
            }            
        };
        
        //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
        this.unloadHandler = () => {
            $log.info("CAPTURED unload via unload event.");
            if (this.cleanup("unloadHandler")) {  //JPC 5/27/16 ID#32765 Don't logout in some cases of this event. Let decendent decide. 
                this.logout(true);    //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            }
        };

        this.beforeunloadHandler = () => {
            $log.info("CAPTURED unload via beforeUnload event.")
            if (this.cleanup("unloadHandler")) {  //JPC 5/27/16 ID#32765 Don't logout in some cases of this event. Let decendent decide. 
                this.logout(true);    //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            }
        }
    
    }

    changes(data) {
            console.log("CHANGES");
            this.result = data;
            MYSCOPE.get(this).$broadcast('CHANGE',this.result);
    }


    updateUserData(BU)
    {
        
        let userDatas = this.dataService.getUser().getUserData();
        userDatas.businessUnit = BU;
        console.log("Updated User Data",this.dataService.getUser().getUserData());
        MYSCOPE.get(this).$broadcast('CLEANGRID');
    }

    updateLang(){
        MYSCOPE.get(this).$broadcast('UPDATE_LANG');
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
                    "right": "right",
                    "left": "left",
                    "center": "center",
                    "undefined": undefined
                },
                "dataType": {
                    "string": "string",
                    "number": "number",
                    "date": "date",
                    "boolean": "boolean"
                },
                "format": {
                    "currency": "currency",
                    "fixedPoint": "fixedPoint",
                    "percent": "percent",
                    "decimal": "decimal",
                    "exponential": "exponential",
                    "largeNumber": "largeNumber",
                    "thousands": "thousands",
                    "millions": "millions",
                    "billions": "billions",
                    "trillions": "trillions",
                    "longDate": "longDate",
                    "longTime": "longTime",
                    "monthAndDay": "monthAndDay",
                    "monthAndYear": "monthAndYear",
                    "quarterAndYear": "quarterAndYear",
                    "shortDate": "shortDate",
                    "shortTime": "shortTime",
                    "millisecond": "millisecond",
                    "day": "day",
                    "month": "month",
                    "quarter": "quarter",
                    "year": "year"
                }
            },
            "summaryType": {
                "sum": "sum",
                "min": "min",
                "max": "max",
                "avg": "avg",
                "count": "count",
                "custom": "custom"
            }
        };
    }

    

    /**
     * This is the function that validates the grid information returns from the server and
     * returns true if there are more than 1 row returned and false otherwise
     */
    hasMoreThanOneRow(data){
        let result = false;
        $log.info('ComponentController::hasMoreThanOneRow() ',data);

        //angular.isArray(value)

        if(angular.isObject(data)){
            //$log.info("isObject(true)!");
            if(angular.isUndefined(data.message) || data.message == null || !~data.message.indexOf('error')){
                $log.info('data.message is not defined or it does not contain the word error');
                if(data.length > 1){
                    $log.info('data.length > 1!!');
                    result = true;
                }else{
                    $log.info('data.length is <= 1!!');
                }
            }else{
                $log.info('data.message isDefined or message has the word error in it');
                $log.info('MESSAGE> ',data.message);
            }
        }

        return (result);
    }

    //JPC 5/3/16 ID#32401 Disable the Up/Down Keys in text edit cells like IP Variable Criteria (measurement) entry.
    // https://www.devexpress.com/Support/Center/Question/Details/T275412 
    disableUpDownKeysInGrid(e){
        if (e.parentType !== 'dataRow') {
            return;
        }

        e.editorElement[e.editorName]('instance').on('keyDown', function (arg) {
            var gridComponent = e.component;
            var event = arg.jQueryEvent;
            if (event.keyCode === 38) {
                if (e.editorName == "dxNumberBox" ) {
                    event.stopPropagation();
                event.preventDefault();
                }
            } else if (event.keyCode === 40) {
                if (e.editorName == "dxNumberBox" ) {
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
        settings.businessUnit = userData.businessUnit;
    }
    /**
     * Simple getter method for the USER instance
     */
    getUser(){
        return USER.get(this);
    }
    
    removeOrAddListeners(add) {
        
        removeEventListener("message", this.messageHandler);
        removeEventListener("beforeunload", this.beforeunloadHandler);
        //removeEventListener("unload", this.unloadHandler);
        
        if (add) {
            if (window.addEventListener) {
                window.addEventListener("message", this.messageHandler, false);
                window.addEventListener("beforeunload", this.beforeunloadHandler, false);
                //window.addEventListener("unload", this.unloadHandler, false);  //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
            }
            else {
                attachEvent("onmessage", this.messageHandler);
                attachEvent("onbeforeunload", this.beforeunloadHandler);
                //attachEvent("onunload", this.unloadHandler);
            }
        }
    }
    getGoingToState(){
        return this.goingToState;
    }
    checkStates(){

        if(this.stateTransitionList.includes(this.leavingState) && this.stateToList.includes(this.goingToState))
        {
            console.log("CONTAINS TRUE");
            return true;
        }
        return false;

    }
    
    logout(sync) {
        $log.info("Logout");
        let user = this.getUser();
        this.dataService.logout(user.getLoginId(), user.getBusinessUnit(), user.getLoginSessionID(), sync);
        //this.dataService.springLogout(sync);
    }
    
    cleanup(eventType) {
        $log.info("Component CleanUp");
        this.removeOrAddListeners(false);   
        return true;      
    }
    
    activate() {
        this.removeOrAddListeners(true);
    }

    /** Set the screen in view only mode */
    setScreenViewOnly(allSections){
        let lookUpMap = {};
        let tempLayoutArray  = allSections;
        for(let j = 0 ; j < tempLayoutArray.length; j++){
            for  (let  i  =  0, temp = tempLayoutArray[j], len  =  temp.length;  i  <  len;  i++) {
                temp[i].isReadOnly = true;
            } 
		}
	}

    /** createAndLoadLookUpMap allows lookup by "id" of UI Layout element so properties can be directly modified. For example the isReadOnly property. */
    createAndLoadLookUpMap(allSections){
        this.lookUpMap = {};
        this.tempLayoutArray  = allSections;
        for(let j = 0 ; j < this.tempLayoutArray.length; j++){
            for  (let  i  =  0, temp = this.tempLayoutArray[j], len  =  temp.length;  i  <  len;  i++) {
                this.lookUpMap[ temp[i].id] =  temp[i];
            } 
		}
        return this.lookUpMap;
	}

    /** Create ui layout string to store into database */
    generateUiLayoutString(allSections) {
        let uiLayout = {};
        for(let j = 0 ; j < allSections.length; j++){
            uiLayout[allSections[j]] =  this.getViewWithoutDataSources(allSections[j]);
        }
        // let criticalView = this.getViewWithoutDataSources(this.criticalView);
        // let quantityView = this.getViewWithoutDataSources(this.quantityView);
        // let standardView = this.getViewWithoutDataSources(this.standardView);
        // let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        // let uiLayout = {criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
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
            for (let i = 0; i < view.length; i++) {  //must maintain order
                viewWithoutDataSources.push(this.getViewElementWithoutDataSources(view[i]));
            };
        }
        return viewWithoutDataSources
    }
    /** getViewElementWithoutDataSources removes object references from a view array element. */
    getViewElementWithoutDataSources(element) {
        //Linter may say dataSource & attachmentSettings & the rest are unused variables.  That is ok here as we are deleting the keys in a way.
        const { dataSource, attachmentSettings, attachmentSaveEvent, ngChangeEvent, ngBlurEvent, ngClickEvent, ...elementWithoutDataSources } = element;
        return elementWithoutDataSources;
    }   

    loadUILayout(params) {
        return this.dataService.loadUILayout(params).then(result => result.data);
    } 

    saveUILayout(params) {
        return this.dataService.saveUILayout(params).then(result => result.data);
    }    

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
                    element.attachmentSaveEvent = (attachmentGrp) => {this[element.attachmentSaveEventName](attachmentGrp)};
                }
                if (element.ngChangeEventName) {
                    element.ngChangeEvent = (bindValue,id) => {this[element.ngChangeEventName](bindValue,id)};
                }
                if (element.ngBlurEventName) {
                    element.ngBlurEvent = () => {this[element.ngBlurEventName]()};
                }
                if (element.ngClickEventName) {
                    element.ngClickEvent = (id) => {this[element.ngClickEventName](id)};
                }
            });
        }
    }   
    /** assignUILayoutDataBindSource connects the object reference in this from dataSourceName to be used by the bindValue. 
     * This allows the "data" of the field to be seen and edited (bound).
     */
    assignUILayoutDataBindSource(element) {
        let dataSource = this.getMultiPartObjectFromThis(element.dataSourceName);
        if(dataSource) {
            element.dataSource = dataSource;
        } else {
            $log.info('assignUILayoutDataBindSource has missing dataSource. ',element);
        }
    }
    assignUILayoutAttachmentBarSettings(element) {
        let attachmentSettings = this.getMultiPartObjectFromThis(element.attachmentSettingsName);
        if(attachmentSettings) {
            element.attachmentSettings = attachmentSettings;
        } else {
            $log.info('assignUILayoutAttachmentBarSettings has missing attachmentSettings. ',element);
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
            $log.warn('getMultiPartObjectFromThis: referenceString is not valid. value is "'+referenceString+'"');
        }
        return obj;
    }
}

export default ComponentController;
