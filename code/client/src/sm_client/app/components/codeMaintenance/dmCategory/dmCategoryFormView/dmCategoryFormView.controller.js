// LINT_TAG 1E2328A89F7A1C2349E0AAF02F8C46422ED2F696A74684E559CAE6913C75D06B
'use strict';
import $log from 'hlog';
import DMCategoryController from './../dmCategory.controller';
import GridController from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class DMCategoryFormViewController extends DMCategoryController {

    constructor(
        //For Component
        dataService, $state, $q, $scope,
        //For Base
        dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService,
        /*For DM category form */
        dmCategoryFormViewService) {

        super(
            //For component
            'dmCategoryFormView', dataService, $state, $q, $scope,
            //For Base
            dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService);

        //Default params
        this.scope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = dmcategorydomain;

        this.dmCategoryFormViewService = dmCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;
        let accsessTypeObj = this.userData.menuAccessMap["DMfrmDmCategoryCode649"];
        this.accessType = accsessTypeObj ? accsessTypeObj.accessType : "N"

        this.readOnly = this.accessType != 'E'

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        //Setup record
        this.record = {
            dmCategory: '',
            dmCategoryDesc: '',
            businessUnit: '',
            appliesToDmViewer: false
        }

        this.disabledState = {
            dmCategory: true,
            dmCategoryDesc: true,
            businessUnit: true,
            appliesToDmViewer: true
        }


        //BROWSE MODE
        if (this.domain.formMode != this.enums.FROM_MODE_NEW) {
            this.setFormBrowseMode();
        }
        $scope.$on('DM_CATEGORY_RECORD_CHANGED', function (event, arg) {
            self.setFormBrowseMode();
        });


        //EDIT MODE/NEW MODE
        $scope.$on('DM_CATEGORY_ACCEPT', function (event, arg) {
            self.saveChanges();
        });
        $scope.$on('DM_CATEGORY_CANCEL', function (event, arg) {
            self.cancelEditChanges();
        });


        //NEW MODE
        if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
            self.setFormNewMode();
        }
        $scope.$on('DM_CATEGORY_ADD', function (event, arg) {
            self.setFormNewMode();
        });


        //DELETE MODE
        $scope.$on('DM_CATEGORY_DELETED', function (event, arg) {
            self.setFormBrowseMode();
        });
    }

    checkBoxToggled() {
        this.valueChanged();
    }

    valueChanged() {

        if (this.domain.formMode == this.enums.FROM_MODE_BROWSE) {
            this.setFormEditMode()
        }
        else if (this.domain.formMode == this.enums.FROM_MODE_EDIT) {
            //Not doing anyting

        } else if (this.domain.formMode == this.enums.FROM_MODE_NEW) {
            //Not doing anyting
        }
    }

    setFormBrowseMode() {

        let record = this.domain.currentSelectedRecord;
        record.appliesToDmViewer =
            record.appliesToDmViewer == 'T' ? true : false;

        //Set enable/disable state
        this.disabledState.dmCategory = true;
        this.disabledState.dmCategoryDesc = this.readOnly
            || record == null || record == {}
            || this.domain.currentRecordIndex == -1
            || record.rstatus == 'I'
            || record.businessUnit != this.userData.businessUnit;

        this.disabledState.appliesToDmViewer
            = this.disabledState.dmCategoryDesc;

        this.disabledState.businessUnit = true;


        this.timeout(() => {
            this.record = angular.copy(record);
            this.domain.setBrowseModeBtnState();
        }, 0);

        this.domain.formMode = this.enums.FROM_MODE_BROWSE;
    }

    setFormEditMode() {
        this.domain.setEditModeBtnState();
        this.domain.formMode = this.enums.FROM_MODE_EDIT;
        //@TODO:ARIF Disable Tabs
    }

    setFormNewMode() {
        //Set enable/disable state
        this.disabledState.dmCategory = false;
        this.disabledState.dmCategoryDesc = false;
        this.disabledState.businessUnit = true;


        //Update model
        this.timeout(() => {
            this.record = {
                dmCategory: '',
                dmCategoryDesc: '',
                businessUnit: this.userData.businessUnit,
                appliesToDmViewer: false
            }
        }, 0);
    }

    cancelEditChanges() {
        this.setFormBrowseMode();
    }

    saveChanges() {


        let saveParam = {
            dmCategory: this.record,
            rStatus: this.record.rstatus,
            businessUnit: this.userData.businessUnit,
            isNew: this.domain.formMode == this.enums.FROM_MODE_NEW
        }
        saveParam.dmCategory.appliesToDmViewer =
            saveParam.dmCategory.appliesToDmViewer == true ? 'T' : 'F';

        if (this.domain.formMode == this.enums.FROM_MODE_EDIT
            && !this.validateEditedRecord()) {
            return;

        } else if (this.domain.formMode == this.enums.FROM_MODE_NEW
            && !this.validateNewRecord()) {
            return;
        }

        this.dmCategoryFormViewService.updateSaveDmCategory(saveParam)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(response => {
                            //@TODO:ARIF Set Focus on code 
                        });
                }
                else {

                    if (this.domain.formMode == this.enums.FROM_MODE_NEW) {

                        this.domain.recordInserted(data.dmCategory);
                    }
                    else {
                        this.domain.recordUpdated(data.dmCategory);
                    }

                    //Browse State
                    this.domain.formMode == this.enums.FROM_MODE_BROWSE
                    this.domain.setBrowseModeBtnState();
                    this.setFormBrowseMode();

                }
            });
    }

    validateEditedRecord() {
        return true;
    }

    validateNewRecord() {

        if (!this.record.dmCategory) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_DM_CATEGORY_CODE_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    //@TODO:ARIF Set focus on code
                });

            return false;
        }
        return true;
    }
}

export default DMCategoryFormViewController;
