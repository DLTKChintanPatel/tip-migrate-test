'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

var parentScope = {};
var infoDrilldownData = {};
var formCaption = '';
var warningMessage = '';

class InfoDrilldownFormController extends ComponentController {
	constructor($stateParams, $state, $q, $scope, dataService){
        super('InfoDrilldownFormController', dataService, $state, $q, $scope);
        $log.info("InfoDrilldownFormController");
        this.name = 'infoDrilldownForm';
        this.dataService = dataService
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.lang = this.vari[0];
        this.clearData();
    }

    clearData() {
        $log.info("clearData");
        infoDrilldownData = {};
        this.infoDrilldownData = {};
    }

    getDisabled() {
        $log.info("getDisabled");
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
        if (this.lang.hasOwnProperty(key)) {
            return this.lang[key];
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


        if(data.data.message){
            warningMessage = data.data.message;
            angular.element('#warningMessage').modal('show');
            return result;
        } else {
            infoDrilldownData = data.data.items;
            angular.element("#infoDrilldownModal").modal("show");

            return result;
        }
    });
}

export default InfoDrilldownFormController;