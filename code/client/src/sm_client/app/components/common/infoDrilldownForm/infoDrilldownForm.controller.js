'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

var parentScope = {};
var infoDrilldownData = {};
var formCaption = '';
var warningMessage = '';
var lang = {};

class InfoDrilldownFormController {
	constructor($stateParams, $state, $q, $scope, dataService){
        //super('InfoDrilldownFormController', dataService, $state, $q, $scope);
        $log.info("InfoDrilldownFormController");
        this.name = 'infoDrilldownForm';
        this.dataService = dataService
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.clearData();
    }

    clearData() {
        infoDrilldownData = {};
        this.infoDrilldownData = {};
    }

    getDisabled() {
        if (infoDrilldownData == null || Object.keys(infoDrilldownData).length == 0) {
            this.clearData();
            return true;
        } else {
            if (Object.keys(this.infoDrilldownData).length == 0) {
                this.updateViews();
            }
            return false;
        }
    }

    updateViews() {
        this.formCaption = formCaption;
        this.infoDrilldownData = infoDrilldownData;
    }

    getLangTrans(key) {
        // do not display untranslatable values, this may be a number like the row, used to simulate a blank "name"
        if (lang.hasOwnProperty(key)) {
            return lang[key];
        } else {
            return '';
        }
    }

    getWarning() {
        return warningMessage;
    }
}

export function showInfoDrilldown(pageScope, caption, params){
    $log.info("showInfoDrilldown");
    parentScope = pageScope;
    infoDrilldownData = {};
    formCaption = caption;

    return pageScope.dataService.getInfoDrilldownData(params).then(data =>{
        let result = [];
        console.log(`DRILLDOWN SUCCESS: ${JSON.stringify(data)}`);

        if(data.data.message){
            warningMessage = data.data.message;
            angular.element('#drilldownWarningMessage').modal('show');
            return result;
        } else {
            infoDrilldownData = data.data.items;
            lang = pageScope.vari[0];
            angular.element("#infoDrilldownModal").modal("show");

            return result;
        }
    }, data => {
        console.log(`DRILLDOWN ERROR: ${JSON.stringify(data)}`);
    });
}

export default InfoDrilldownFormController;