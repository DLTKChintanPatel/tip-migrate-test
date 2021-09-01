// LINT_TAG C8E79A30B788556A7662B35926D864110DC1B96454FF8B4D5F1128F3D6463036
'use strict';
import $log from 'hlog';
import CharManagementController from '../CharManagement.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

class CharManagementQueryController extends CharManagementController {
    constructor(charManagementQueryService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, charManagementService, messageDialogBoxService) {
        super("charManagementQuery", charManagementService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.charManagementQueryService = charManagementQueryService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    queryCharManagementList() {
        let params = {
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "drawingNo":    this.domain.queryData.drawingNo,
            "drawingRev":   this.domain.queryData.drawingRev,
            "partNumber":   this.domain.queryData.partNumber
        };

        this.charManagementQueryService.queryCharManagement(params).then(data => {
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.charManagementList ? data.charManagementList : [];
                this.navigateToList();
            }
        });
    }

    clearQuery() {
        this.domain.active = true;
        this.domain.queryData = {};
    }

    openPartNumberFindForm() {
        this.domain.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partNumber = rowData[0].partNumber;
        }
    }
}

export default CharManagementQueryController;
