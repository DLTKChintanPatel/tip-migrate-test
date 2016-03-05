/**
 * Base controller class
 */
'use strict';
import $log from 'hlog';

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
            $log.info("CAPTURED StateChange.")
            this.removeOrAddListeners(false);
            //this.logout();
        });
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
        removeEventListener("beforeunload", this.unloadHandler);
        
        if (add) {
            if (window.addEventListener) {
                window.addEventListener("message", this.messageHandler, false);
                window.addEventListener("beforeunload", this.unloadHandler, false);
            }
            else {
                attachEvent("onmessage", this.messageHandler);
                attachEvent("onunload", this.unloadHandler);
            }
        }
    }
    
    messageHandler(event){
            if(event.data === 'iframe_close'){
                $log.info("CAPTURED iframe_close.");
               this.cleanup();
               this.logout();
            }            
        }
        unloadHandler(event) {
            $log.info("CAPTURED unload.");
            this.cleanup();
        }
    
    logout() {
        //Call logout service function
         let user = this.getUser();
        let userData = user.getUserData();
        /**
         * TODO ! Added for MOB
         */
        this.dataService.login(
            userData.getLoginId(), 
            userData.getBusinessUnit());

        
    }
    
    cleanup() {
        this.removeOrAddListeners(false);
        
    }
    
    activate() {
        this.removeOrAddListeners(true);
    }
    
}

export default ComponentController;
