// LINT_TAG B6EB27D500E56D4C890F2C2129A101A81F86E3E75A630592C031ED7191B5D6B1
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class SubscriptionIdentifierFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'subscriptionIdentifierFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.subscriptionIdentifierFindFormGridContainer = 'subscriptionIdentifierFindFormGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#subscriptionIdentifierFind').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#subscriptionIdentifierFind').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#subscriptionIdentifierFind').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#subscriptionIdentifierFind').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.subscriptionIdentifierFindFormGridConfig = this.getSubscriptionIdentifierFindFormGridConfig();
        this.subscriptionIdentifierFindFormGridData = [];
        this.findForm = {};
    }

    findSubscriptionIdentifierList() {
        angular.element('#subscriptionIdentifierResult').trigger('click');
        this.subscriptionIdentifierFindFormGridData = [];
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "subscriptionIdent": this.findForm.subscriptionIdent,
            "subscriptionDesc":  this.findForm.subscriptionDesc
        };

        this.dataService.findSubscriptionIdentifierList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.subscriptionIdentifierFindFormGridData = data.data.subscriptionIdentList;
            }
        });
    }

    getSubscriptionIdentifierFindFormGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getSubscriptionIdentifierGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.subscriptionIdentifierFindFormGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.subscriptionIdentifierGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getSubscriptionIdentifierGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang.SUBSCRIPTION_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'tipDefault',
                "caption":            lang.TIP_DEFAULT,
                "calculateCellValue": function (data) {
                    return data.tipDefault == 'T' ? true : false;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    subscriptionIdentifierGridClickOK() {
        let dataGrid = getGridInstance(this.subscriptionIdentifierFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.subscriptionIdentifierFindFormGridClickOK(selectedRows);
    }

    subscriptionIdentifierGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openSubscriptionIdentifierFindForm(pageScope) {
    angular.element('#subscriptionIdentifierQuery').trigger('click');
    parentScope = pageScope;
}

export default SubscriptionIdentifierFindFormController;