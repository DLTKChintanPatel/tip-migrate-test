// LINT_TAG 5245D93928C54578FAF750BDA0EAEB6967916BC1E1C272A17C97F99B2C5C0295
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

    querySkipLotList() {
        let params = {
            "rStatus":       this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit,
            "drawing":       this.domain.queryData.drawing,
            "drawingNumber": this.domain.queryData.drawingNumber,
            "partNumber":    this.domain.queryData.partNumber
        };

        //Query at endpoint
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
