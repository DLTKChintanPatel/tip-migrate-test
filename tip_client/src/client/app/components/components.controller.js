/**
 * Base controller class
 */
'use strict';
import $log from '../../hiram-logger.js';

/** Contains the USER information */
const USER = new WeakMap();

class ComponentController {

    constructor(name, dataService, $state, $q, $scope) {
        USER.set(this, dataService.getUser());
        this.$q = $q;
        this.name = name;
        this.$state = $state;
		this.dataService = dataService;
        this.initialize();
        

        $scope.$on('$stateChangeStart', () => {
            $log.info("CAPTURED StateChange.");
            this.removeOrAddListeners(false);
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
        removeEventListener("unload", this.unloadHandler);
        
        if (add) {
            if (window.addEventListener) {
                window.addEventListener("message", this.messageHandler, false);
                window.addEventListener("beforeunload", this.beforeunloadHandler, false);
                window.addEventListener("unload", this.unloadHandler, false);  //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
            }
            else {
                attachEvent("onmessage", this.messageHandler);
                attachEvent("onunload", this.unloadHandler);
                attachEvent("onbeforeunload", this.beforeunloadHandler);
            }
        }
    }
    
    logout(sync) {
        let user = this.getUser();
        $log.info("Logout");
        this.dataService.logout(user.getLoginId(), user.getBusinessUnit(), user.getLoginSessionID(), sync);
    }
    
    cleanup(eventType) {
        this.removeOrAddListeners(false);   
        return true;      
    }
    
    activate() {
        this.removeOrAddListeners(true);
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
            return frmtDate;
        } else {
            return null;
        }
    }
    
}

export default ComponentController;
