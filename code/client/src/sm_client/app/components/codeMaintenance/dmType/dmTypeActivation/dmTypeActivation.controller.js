// LINT_TAG 8202332B7C63DA8CE15F12021055ED01E8F6B6627B30120BAEE106646ED6E887
'use strict';
import $log from 'hlog';
import DmTypeController from '../dmType.controller'
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class DmTypeActivationController extends DmTypeController {
    constructor(dmTypeActivationService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('dmTypeActivation', dataService, dmtypedomain, dmTypeActivationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeActivationService = dmTypeActivationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.frequencyNumberStatus = true;
        //this.manageScreenAccess();
        this.frequencyTypeList = ["", "D", "W", "M", "Y"];
        let self = this;

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('RECORD_CHANGED', function (event, arg) {
            self.manageScreenAccess();
        });

        $scope.$on('CANCEL_DATA', function (event, arg) {
            self.manageScreenAccess();
        });

        $scope.$on('SAVE_DATA', function (event, arg) {
            self.manageScreenAccess();
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmTypeIntegration tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.loadData();
    }
    lookupAssignedTo() {
        $log.info("lookupAssignedTo");
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.domain.dmType.autoAssignDocOwner = rows[0].loginId;
    }

    loadData() {
        if (this.domain.dmType) {
            this.domain.dmType.revisionDate = this.dateToFrmtDate(this.domain.dmType.revisionDate);
        }
    }

    dataChanged() {
        console.log("changed");
    }

    frequencyNumberDisable() {

    }


    manageScreenAccess() {
        this.screenIsViewOnly = this.domain.screenIsViewOnly;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.screenIsViewOnly = true;
            this.gridCanEdit = !this.screenIsViewOnly
        }
    }
}


export default DmTypeActivationController;


