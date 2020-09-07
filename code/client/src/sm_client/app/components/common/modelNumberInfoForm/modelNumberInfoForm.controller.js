// LINT_TAG 5B8E4A2DF54DB4D7E7B6700179E89954789AFD1CC94326F3D30E4353FD7E5FE6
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
        $('#modelNumberInfoModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#modelNumberInfoModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#modelNumberInfoModal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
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