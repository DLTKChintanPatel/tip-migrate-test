// LINT_TAG F2F4A22EC1BB2F22FC52BCFF7C0B4095DE41EC195EC18090B6F387B5F84BFCAA
'use strict';
import $log from 'hlog';
import KeywordController from '../keyword.controller';

class KeywordQueryController extends KeywordController {
    constructor(dataService, $state, $stateParams, $q, $scope, //For Component
        keywordDomain, keywordService, $timeout, messageDialogBoxService, //For Base
        keywordQueryService) {
        super('keywordQuery', dataService, $state, $stateParams, $q, $scope, //For component
            keywordDomain, keywordService, $timeout, messageDialogBoxService /*For Base*/);

        //Default properties
        this.keywordQueryService = keywordQueryService;
        this.domain = keywordDomain;
        this.$state = $state;
        let that = this;

        //Default Events
        $scope.$on('LANGUAGE_READY', function () {
            that.vari = that.dataService.returnLanguage();
        });

        this.domain.setQueryModeBtnState();
    }

    clearQuery() {
        this.domain.resetQueryModel();
    }

    queryData() {
        let params = {
            "keyword":      this.domain.queryModel.keyword,
            "rStatus":      this.domain.queryModel.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryModel.usingChildren
        };

        this.domain.isActiveQuery = this.domain.queryModel.active;

        this.keywordQueryService.getKeywordList(params)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //Fresh Query, reset domain data
                    this.domain.gridData = [];
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;

                    //Assign domain data
                    if (data.gKeywordList != null) {
                        this.domain.gridData = data.gKeywordList;

                        //Initial, this will get changes when grid rendered
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }

                    //Move to list
                    this.domain.formMode = this.enums.FROM_MODE_BROWSE;
                    this.$state.go('app.keyword.keywordlist');
                }
            });
    }
}

export default KeywordQueryController;
