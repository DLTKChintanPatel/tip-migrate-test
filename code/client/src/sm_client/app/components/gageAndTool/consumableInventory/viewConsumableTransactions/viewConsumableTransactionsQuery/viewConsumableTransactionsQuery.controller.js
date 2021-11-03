// LINT_TAG 3264E83719DA2C50558F57FE16925F00312D310AE155A43E472A975AB7FCA5B9
'use strict';

import ViewConsumableTransactionsController from '../viewConsumableTransactions.controller';
import { openConsumableInventoryFindForm } from '../../../../common/consumableInventoryFindForm/consumableInventoryFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';

class ViewConsumableTransactionsQueryController extends ViewConsumableTransactionsController {
    constructor(dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsQueryService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("viewconsumabletransactionsquery", dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsQueryService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.viewConsumableTransactionsQueryService = viewConsumableTransactionsQueryService;
    }

    clearQuery() {
        this.domain.queryData = {};
    }

    openConsumableInventoryFindForm() {
        openConsumableInventoryFindForm(this);
    }

    consumableInventoryFindFormGridClickOK(row) {
        if (row) {
            this.domain.queryData.itemNumber = row.itemNumber;
        }
    }

    openWorkOrderFindForm() {
        openWorkOrderFindForm(this, null, null);
    }

    selectWorkOrderFind(row) {
        if (row) {
            this.domain.queryData.workOrder = row.workOrder;
        }
    }

    queryData() {
        let params = {
            ...this.domain.queryData,
            "businessUnit": this.userData.businessUnit,
        };
        this.viewConsumableTransactionsQueryService.getViewConsumableTransactionsList(params).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.viewConsumableTransactionsList ? data.viewConsumableTransactionsList : [];
                this.domain.currentSelectedRecord = null;
                this.domain.gridSettings = {};
                this.navToListTab();
            }
        });
    }
}

export default ViewConsumableTransactionsQueryController;