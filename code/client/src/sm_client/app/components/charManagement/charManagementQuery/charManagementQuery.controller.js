// LINT_TAG 4D19C71AF2EA380B6BCE18DB60A6934F833C4C4EC8D9E746E47EE236926BC569
'use strict';
import $log from 'hlog';
import CharManagementController from '../CharManagement.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

class CharManagementQueryController extends CharManagementController {
    constructor(charManagementQueryService, dataService, $state, charManagementDomain, $q, $scope, $timeout, charManagementService, messageDialogBoxService) {
        super("charManagementQuery", charManagementService, dataService, $state, charManagementDomain, $q, $scope, $timeout, messageDialogBoxService);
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
            if (data.message) {
                self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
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
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partNumber = rowData[0].partNumber;
        }
    }
}

export default CharManagementQueryController;
