// LINT_TAG 9D508429D4166DB55B58B45C4616AC4E69522A2FCA76CCD229912CDA18389843
'use strict';
import $log from 'hlog';
import DmTypeController from '../dmType.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class DmTypeActivationController extends DmTypeController {
    constructor(dmTypeActivationService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('dmTypeActivation', dataService, dmtypedomain, dmTypeActivationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.scope = $scope;
        this.dmTypeActivationService = dmTypeActivationService;
        this.frequencyNumberStatus = true;
        this.messageDialogBoxService = messageDialogBoxService;
        //this.manageScreenAccess();
        this.loadHeaderList();
        this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.allowTypeList = [ "", "N", "P", "M" ];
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

    loadHeaderList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dmTypeActivationService.getDmProcessHeaderList(params).then( data => {
            $log.info("getDmProcessHeaderList result: ", data);
            if (data.message) {
                let warnMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.rptHeaderList = data.list;
            }
        });
    }

    loadData() {
        if (this.domain.dmType) {
            this.revisionDate = this.frmtDateToDate(this.domain.dmType.revisionDate);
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
            this.gridCanEdit = !this.screenIsViewOnly;
        }
    }
}

export default DmTypeActivationController;

