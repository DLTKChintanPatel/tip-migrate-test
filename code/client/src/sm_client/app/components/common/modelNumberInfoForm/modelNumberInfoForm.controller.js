// LINT_TAG 5D01AAF1D0C68579A6132EDD6DA2B1F231DAEE91A97EFB198212F245D6A6108B
'use strict';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

var globalThis;

class ModelNumberInfoFormController {
    constructor($scope, dataService) {
        this.name = 'modelNumberInfoForm';
        this.scope = $scope;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.loginIdListGridContainer = "loginIdListGridContainer";
        this.loginIdListGridConfig = this.getLoginIdListGridConfig(this.vari);
        this.modelNumberInfo = {};
        globalThis = this;
    }

    getLoginIdListGridConfig(vari) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getLoginIdListGridColumns(vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 300;
        return gridConfig;
    }

    getLoginIdListGridColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": "center",
                "dataField": 'firstname',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": "center",
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": "center",
                "dataField": 'email',
                "caption":   lang.EMAIL_ADDRESS
            },
            {
                "alignment": "center",
                "dataField": 'phone',
                "caption":   lang.PHONE_NUMBER
            }
        ];
    }
}

export function showModelNumberInfoForm(data) {
    globalThis.modelNumberInfo = angular.copy(data);
    angular.element("#modelNumberInfoModal").modal("show");
}

export default ModelNumberInfoFormController;