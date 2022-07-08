// LINT_TAG 2B8F44AE96C149BDF79A986A4D46BBFB9D88463D60B81DB66D595D9028E0B7DB
'use strict';

import ViewConsumableTransactionsController from '../viewConsumableTransactions.controller';
import { openConsumableInventoryFindForm } from '../../../../common/consumableInventoryFindForm/consumableInventoryFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';

class ViewConsumableTransactionsQueryController extends ViewConsumableTransactionsController {
    constructor(dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsQueryService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("viewconsumabletransactionsquery", dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsQueryService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.viewConsumableTransactionsQueryService = viewConsumableTransactionsQueryService;
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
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
        if (this.domain.queryData.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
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