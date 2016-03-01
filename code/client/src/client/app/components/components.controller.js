/**
 * Created by cmorton on 12/7/15.
 */
'use strict';
import $log from 'hlog';

const USER = new WeakMap();

class ComponentController {

    constructor(name, dataService, $state, $q){
        USER.set(this,dataService.getUser());
        this.$q = $q;
        this.name = name;
        this.$state = $state;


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

    getUser(){
        return USER.get(this);
    }

    //TODO: Clean this up..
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

    //this used to be called from this constructor. but.. since we can't
    //set stuff in child constructors before super, we have to have each child activate itself..
    //we could maybe have the router do it?? via onEnter
    activate(){}

    setupAttachBars(settings) {
        let user = this.getUser();
        let userData = user.getUserData()
        //settings.isViewOnly = false;
        //settings.moduleType = "IP";
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
        //settings.attachmentGrp = 0;
    }
    
    //mob: Add logout
    handleFrameClosing(){
        this.save();
        this.logout();
    };       
    save() {};
    logout() {
        $log.info('Do Logout.');
        dataservice.logout();  //pass user.loginId?
    };

}

export default ComponentController;
