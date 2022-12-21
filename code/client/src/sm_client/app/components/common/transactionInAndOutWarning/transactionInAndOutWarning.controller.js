// LINT_TAG 693C6AA45B4B49A7383E5C5506E99A77DB2AA54BE5CE79C7EF3FB331BA46A9
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';

let parentScope = null;
let thisScope = null;

class TransactionInAndOutWarningController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        this.transactionInAndOutWarningListGridContainer = 'transactionInAndOutWarningListGridContainer';
        thisScope = this;
        this.initialize();
    }

    initialize() {
        $('#transactionInAndOutWarningId').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#transactionInAndOutWarningId').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#transactionInAndOutWarningId').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#transactionInAndOutWarningId').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.allowContinue = false;
        this.transactionInAndOutWarningListGridConfig = this.getTransactionInAndOutWarningListGridConfig();
        this.transactionInAndOutWarningListGridData = [];
    }

    getTransactionInAndOutWarningListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getTransactionInAndOutWarningGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          "cell",
            "allowUpdating": true
        };
        gridConfig.selection = {
            "mode": "none"
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (!e.data.takeConfirmation) {
                e.cancel = true;
            }
            //check all rows for allowing continue. Ok button will be disabled if not all rows are marked continue
            let uncheckedrows = this.transactionInAndOutWarningListGridData.filter(row => row.continue == false);
            uncheckedrows.length > 0 ? this.allowContinue = false : this.allowContinue = true;
        };
        return gridConfig;
    }

    getTransactionInAndOutWarningGridColumns(lang) {
        let columns = [
            {
                'alignment':    'center',
                'dataField':    'inventoryItemNumber',
                'caption':      lang.INVENTORY_ITEM_NUMBER,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang.PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'message',
                "caption":      lang.WARN_MESSAGE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'continue',
                "caption":      lang.CONTINUE_QUESTION_MARK,
                "allowEditing": true,
                "dataType":     'boolean'
            }
        ];
        return columns;
    }

    okClicked() {
        let allowedRecordList = [];
        let recordsToOverride = [];
        let isCurrentInventoryAllowed = true;
        let override = false;
        this.transactionInAndOutWarningListGridData.forEach(row => {
            isCurrentInventoryAllowed = (row.continue && isCurrentInventoryAllowed);
            override = (row.isMaterialExpired || override);
            if (!row.dependsOnNextWarning) {
                if (isCurrentInventoryAllowed && override) {
                    recordsToOverride.push(row.inventoryRecord);
                } else if (isCurrentInventoryAllowed) {
                    allowedRecordList.push(row.inventoryRecord);
                }
                isCurrentInventoryAllowed = true;
                override = false;
            }
        });
        parentScope.transactionInAndOutWarningModalClickOk(allowedRecordList, recordsToOverride);
    }
}

export function openTransactionInAndOutWarningModal(pageScope, invalidInventoryList) {
    parentScope = pageScope;
    if (thisScope) {
        thisScope.transactionInAndOutWarningListGridData = invalidInventoryList ? invalidInventoryList : [];
        thisScope.allowContinue = false;
    }
    angular.element('#transactionInAndOutWarningId').modal('show');
}

export default TransactionInAndOutWarningController;
