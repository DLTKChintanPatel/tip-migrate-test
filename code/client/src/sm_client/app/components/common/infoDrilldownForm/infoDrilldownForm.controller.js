// LINT_TAG A8DE1F7A5AC20274A582A28D5DCCA34100C6C75C7CBBFC3DDA948BC3A60ADE6C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

var parentScope = {};
var infoDrilldownData = {};
var formCaption = '';
var warningMessage = '';
var lang = {};

class InfoDrilldownFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        //super('InfoDrilldownFormController', dataService, $state, $q, $scope);
        $log.info("InfoDrilldownFormController");
        this.name = 'infoDrilldownForm';
        this.dataService = dataService;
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

export function showInfoDrilldown(pageScope, caption, params, id) {
    $log.info("showInfoDrilldown");
    parentScope = pageScope;
    infoDrilldownData = {};
    formCaption = caption;

    let actualId = id ? id : 'infoDrilldownModal';

    $(actualId).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
    $(actualId).find('.modal-dialog').draggable({ "handle": '.modal-header' });
    $(actualId).off('show.bs.modal');
    $(actualId).on('show.bs.modal', function () {
        $(this).find('.modal-body').css({
            'max-height': '100%'
        });
    });
    $(actualId).on('shown.bs.modal', function () {
        $(document).off('focusin.modal');
    });
    $(actualId).on('shown.bs.modal', function () {
        $(document).off('focusin.modal');
    });

    return pageScope.dataService.getInfoDrilldownData(params).then(data =>{
        let result = [];

        if (data.data.message) {
            warningMessage = data.data.message;
            angular.element('#drilldownWarningMessage').modal('show');
            return result;
        } else {
            infoDrilldownData = data.data.items;
            lang = pageScope.vari[0];
            if (id) {
                angular.element("#" + id).modal("show");
            } else {
                angular.element("#infoDrilldownModal").modal("show");
            }

            return result;
        }
    }, data => {
    });
}

export default InfoDrilldownFormController;