// LINT_TAG BEBCEF4BD614CB403A78E675AC19A66685569FB3AE6E2DAE95B45650B5AE0441
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import Enums from '../enums';

var parentScope = {};
var currentScope = {};

class ConsumableItemFindFormController {
    constructor($state, $timeout, dataService, messageDialogBoxService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.enums = new Enums();
        this.dataService = dataService;
        this.name = 'consumableItemFindForm';
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.consumableItemListGridContainer = 'consumableItemListGridContainer';
        this.initialize();
        currentScope = this;
    }

    initialize() {
        $('#consumableItemQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#consumableItemQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#consumableItemQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        this.consumableItemListGridConfig = this.getConsumableItemListGridConfig();
        this.consumableItemListGridData = [];
        this.findForm = {};
        this.consumableItemRowData = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findConsumableItem() {
        this.consumableItemListGridData = [];
        let params = {
            ...this.findForm,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getConsumableItemList(params).then(data => data.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.consumableItemListGridData = data.consumableItemList;
                document.getElementById('findConsumableItemQueryResultTab').click();
            }
        });
    }

    getConsumableItemListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getConsumableItemListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.consumableItemListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.consumableItemRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.consumableItemRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.consumableItemGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getConsumableItemListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'itemNumber',
                "caption":   lang.CONSUMABLE_ITEM
            },
            {
                "alignment": 'center',
                "dataField": 'itemDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'cost',
                "caption":   lang.COST
            }
        ];

        return this.columns;
    }

    consumableItemGridClickOK() {
        parentScope.consumableItemFindFormGridClickOK(this.consumableItemRowData);
        angular.element('#consumableItemQuery').modal('hide');
    }

    consumableItemGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.consumableItemRowData = {};
    }

    getVariMessage(message) {
        return this.vari[0][message] ? this.vari[0][message] : message;
    }
}

export function openConsumableItemFindForm(pageScope) {
    angular.element('#consumableItemQuery').modal('show');
    angular.element('#consumableItemQueryTab').trigger('click');
    parentScope = pageScope;
    currentScope.initialize();
}

export default ConsumableItemFindFormController;