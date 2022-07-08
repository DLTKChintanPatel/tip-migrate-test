// LINT_TAG D8FCAB298905FFD6EC353EB27167DA7EDD10B795BF7E67D1D6069964B69059AD
'use strict';

import ViewConsumableTransactionsController from '../viewConsumableTransactions.controller';

class ViewConsumableTransactionsFormViewController extends ViewConsumableTransactionsController {
    constructor(dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("viewconsumabletransactionsformview", dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService);
        let self = this;
        this.viewConsumableTransactionsFormViewService = viewConsumableTransactionsFormViewService;
        if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.record = null;
        }
        $scope.$on('RECORD_CHANGED', (event, arg) => {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.loadComments();
        });
        this.loadComments();
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.comments',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadComments() {
        this.domain.comments = "";
        if (this.record && !this.isNullOrEmpty(this.record.commentsMtsn)) {
            let params = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         this.record.commentsMtsn,
                "businessUnit": this.record.businessUnit
            };
            this.viewConsumableTransactionsFormViewService.getMemoText(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.comments = data.memoHtml;
                }
            });
        }
    }
}

export default ViewConsumableTransactionsFormViewController;