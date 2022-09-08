// LINT_TAG EA135E446DF49CD7E37296969A4F3E9674F4705AF60B82ECB6AB962F7CEC71E5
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
        $('#modelNumberInfoModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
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