// LINT_TAG AC76573BB8A116D90B436394ABF94B102D7A14B3DA85D6D7DCDED36706D4E671
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import Enums from '../enums';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class RiTraceSelectController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'riTraceSelect';
        this.dataService = dataService;
        this.enums = new Enums();
        this.riTraceListGridContainer = this.enums.RI_TRACE_SELECT_GRID_CONTAINER;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        controller = this;

        this.initialize();
    }

    initialize() {
        $('#riTraceSelect').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#riTraceSelect').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#riTraceSelect').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        this.riTraceListGridConfig = this.getRiTraceListGridConfig();
        this.riTraceListGridData = [];
        this.receiverNum = null;
    }

    open (partNumber, receiverNum, field, value) {
        this.receiverNum = receiverNum;
        let params = {
            "receiverNumber": receiverNum,
            "businessUnit":   this.userData.businessUnit
        };
        this.dataService.getRiRecord(params).then(result => result.data).then(data => {
            if (data.riRecord && data.riRecord.partNumber == partNumber) {
                let params1 = {
                    "receiverNum":  receiverNum,
                    "businessUnit": this.userData.businessUnit
                };
                this.dataService.getRiTransactList(params1).then(result => result.data).then(data => {
                    let rows = data.riTransactList.filter(row => row[field] == value);
                    rows.forEach(row => {
                        if (row.inventoryItemNumber) {
                            row.container = row.inventoryItemNumber.split("/")[1];
                        } else {
                            row.container = null;
                        }
                    });
                    if (rows.length == 1) {
                        parentScope.riTraceSelectGridClickOK(rows[0]);
                    } else if (rows.length == 0) {
                        parentScope.riTraceSelectGridClickOK(null);
                    } else {
                        this.riTraceListGridData.splice(0, this.riTraceListGridData.length, ...rows);
                        angular.element('#riTraceSelect').modal('show');
                    }
                });
            } else {
                this.riTraceGridClickCancel();
            }
        });
    }

    getRiTraceListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getRiTraceListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.riTraceListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.riTraceGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getRiTraceListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "dataType":  'string',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'beginningSn',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "dataType":  'string',
                "caption":   lang.TRACE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "dataType":  'string',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "dataType":  'string',
                "caption":   lang.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpire',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_EXPIRATION,
            },
            {
                "alignment": 'center',
                "dataField": 'qtySn',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
            },
        ];

        return this.columns;
    }

    riTraceGridClickOK() {
        let rows = getGridInstance(this.riTraceListGridContainer).getSelectedRowsData();
        this.clearFields();
        if (rows.length > 0) {
            parentScope.riTraceSelectGridClickOK(rows[0]);
            angular.element('#riTraceSelect').modal('hide');
        } else {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_SELECT_A_ROW_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    riTraceGridClickCancel() {
        this.clearFields();
        if (parentScope.riTraceSelectGridClickCancel) {
            parentScope.riTraceSelectGridClickCancel();
        }
    }

    clearFields() {
        this.riTraceListGridData = [];
    }
}

export function openRiTraceSelect(pageScope, partNumber, receiverNum, field, value) {
    parentScope = pageScope;
    controller.open(partNumber, receiverNum, field, value);
}

export default RiTraceSelectController;
