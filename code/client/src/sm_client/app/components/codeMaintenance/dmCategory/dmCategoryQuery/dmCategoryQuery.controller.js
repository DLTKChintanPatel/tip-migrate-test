// LINT_TAG 6B7BD6E0BE5242E89D9AC1A596C37030F12F3957ED717331C94B8691948010EB
'use strict';
import DMCategoryController from './../dmCategory.controller';

class DMCategoryQueryController extends DMCategoryController {
    constructor(dataService, $state, $stateParams, $q, $scope, //For Component
        dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService, //For Base
        dmCategoryQueryService /*For DM category query */) {
        super('dmCategoryQuery', dataService, $state, $stateParams, $q, $scope, //For component
            dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService /*For Base*/);

        //Default properties
        this.dmCategoryQueryService = dmCategoryQueryService;
        this.domain = dmcategorydomain;
        this.$state = $state;
        let that = this;
        this.domain.isActiveQuery = true;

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
            "dmCategory":     this.domain.queryModel.dmCategory,
            "dmCategoryDesc": this.domain.queryModel.dmCategoryDesc,
            "rstatus":        this.domain.queryModel.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "queryLbu":       this.domain.queryModel.usingChildren
        };

        this.domain.isActiveQuery = this.domain.queryModel.active;

        this.dmCategoryQueryService.getDmCategoryList(params)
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
                    if (data.dmCategoryList != null) {
                        this.domain.gridData = data.dmCategoryList;

                        //Initial, this will get changes when grid rendered
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }

                    //Move to list
                    this.domain.formMode = this.enums.FROM_MODE_BROWSE;
                    this.$state.go('app.dmcategory.dmcategorylist');
                }
            });
    }
}

export default DMCategoryQueryController;
