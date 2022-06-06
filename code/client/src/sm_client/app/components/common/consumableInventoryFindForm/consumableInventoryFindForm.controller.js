// LINT_TAG 53148252A13F1E15AF73200E616718667F5BC47E9A0BBFDA744A3D2437ABB013
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import Enums from '../enums';

var parentScope = {};
var currentScope = {};

class ConsumableInventoryFindFormController {
    constructor($state, $timeout, dataService, messageDialogBoxService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.enums = new Enums();
        this.dataService = dataService;
        this.name = 'consumableInventoryFindForm';
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.consumableInventoryListGridContainer = 'consumableInventoryListGridContainer';
        this.initialize();
        this.qtyOnHandGreaterThanZero = false;
        this.multiSelect = false;
        currentScope = this;
    }

    initialize() {
        $('#consumableInventoryQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#consumableInventoryQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#consumableInventoryQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#consumableInventoryQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.consumableInventoryListGridConfig = this.getConsumableInventoryListGridConfig();
        this.consumableInventoryListGridData = [];
        this.findForm = {};
        this.MRUList = this.dataService.getMRUList("consumableInventoryMRU");
    }

    findConsumableInventory() {
        this.consumableInventoryListGridData = [];
        if (this.findForm.itemNumber) {
            this.dataService.addMRUEntry("consumableInventoryMRU", this.findForm.itemNumber);
        }
        let params = {
            ...this.findForm,
            "rStatus":                  "A",
            "qtyOnHandGreaterThanZero": this.qtyOnHandGreaterThanZero,
            "businessUnit":             this.userData.businessUnit
        };
        this.dataService.getConsumableInventoryList(params).then(data => data.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.consumableInventoryListGridData = data.consumableInventoryList;
                document.getElementById('findConsumableInventoryQueryResultTab').click();
            }
        });
    }

    getConsumableInventoryListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getConsumableInventoryListGridColumns(this.vari[0]);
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
            if (this.multiSelect) {
                getGridInstance(this.consumableInventoryListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.consumableInventoryListGridContainer).option('selection.mode', 'single');
            }
            let dataGrid = getGridInstance(this.consumableInventoryListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.consumableInventoryGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getConsumableInventoryListGridColumns(lang) {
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
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'reorder',
                "caption":   lang.REORDER_POINT
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOnHand',
                "caption":   lang.QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'lastActivity',
                "format":    'MM/dd/yyyy',
                "caption":   lang.DATE_LAST_ACTIVE
            }
        ];

        return this.columns;
    }

    consumableInventoryGridClickOK() {
        let rows = getGridInstance(this.consumableInventoryListGridContainer).getSelectedRowsData();
        if (this.multiSelect) {
            parentScope.consumableInventoryFindFormGridClickOK(rows);
        } else {
            parentScope.consumableInventoryFindFormGridClickOK(rows[0]);
        }
        angular.element('#consumableInventoryQuery').modal('hide');
    }

    consumableInventoryGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }

    getVariMessage(message) {
        return this.vari[0][message] ? this.vari[0][message] : message;
    }
}

export function openConsumableInventoryFindForm(pageScope, selectMultiple, qtyOnHand) {
    currentScope.multiSelect = selectMultiple;
    currentScope.qtyOnHandGreaterThanZero = qtyOnHand;
    angular.element('#consumableInventoryQuery').modal('show');
    angular.element('#consumableInventoryQueryTab').trigger('click');
    parentScope = pageScope;
    currentScope.initialize();
}

export default ConsumableInventoryFindFormController;