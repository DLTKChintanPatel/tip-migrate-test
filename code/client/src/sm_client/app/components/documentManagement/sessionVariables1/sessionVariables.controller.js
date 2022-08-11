// LINT_TAG 786B7286CB28FEF8424FE4935C2D41754DCD503A749708E2D33F60806E2B244D
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import { openDmTypeFindForm } from '../../common/dmTypeFindForm/dmTypeFindForm.controller.js';

class SessionVariablesController extends documentManagementController {
    constructor(sessionVariablesService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout, dmprocessdomain) {
        super('sessionVariables', dataService, documentManagementdomain, sessionVariablesService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.scope = $scope;
        this.domain = dmprocessdomain;
        this.location = $location;
        this.$state = $state;
        this.sessionVariablesService = sessionVariablesService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.validateUnAuthorizedAccess("DMfrmDMSessionVars646", "NOT_AUTHORIZED");

        if (this.domain.getSessionVariables()) {
            this.sessionVar = angular.copy(this.domain.getSessionVariables());
        } else {
            this.defaultVars();
        }

        this.canEdit = this.userData.menuAccessMap.DMfrmDMSessionVars646.accessType == "E" ? true : false;

        $scope.$on('tip:logout', (event) => {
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

    updateSessionVars() {
        if (this.sessionVar.enableRev === 'T') {
            if (this.validateRevision()) {
                if (this.sessionVar.dmType) {
                    this.validateType();
                } else {
                    this.sessionVar.time = new Date().toLocaleString();
                    this.domain.setSessionVariables(this.sessionVar);
                }
            } else {
                this.warningMessage = this.vari[0].DM_REVISION_NOT_FORMATTED_CORRECTLY;
                angular.element('#sessionVariable').modal('show');
            }
        }
        if (this.sessionVar.dmType) {
            this.validateType();
        } else {
            this.sessionVar.time = new Date().toLocaleString();
            this.domain.setSessionVariables(this.sessionVar);
        }
    }

    validateType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "dmType":       this.sessionVar.dmType,
        };
        this.dataService.getDmType(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#sessionVariable").modal("show");
            } else {
                if (data.data.dmType) {
                    this.sessionVar.time = new Date().toLocaleString();
                    this.sessionVar.type = data.data.dmType;
                    this.domain.setSessionVariables(this.sessionVar);
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_DM_TYPE;
                    angular.element("#sessionVariable").modal("show");
                }
            }
        });
    }

    validateRevision() {
        var validRevision = false;
        if (this.sessionVar.initalRev) {
            var fst = this.sessionVar.initalRev.slice(0, 1);
            if (!isNaN(fst)) {
                if (this.sessionVar.initalRev.match(/[a-z]/i)) {
                    validRevision = true;
                }
            } else {
                validRevision = false;
            }
        }

        return validRevision;
    }

    defaultVars() {
        this.sessionVar = {
            "enable":    'F',
            "dmType":    null,
            "enableRev": 'F',
            "initalRev": null,
            "time":      null
        };
    }

    dmTypeFindFormGridClickOK(data) {
        this.sessionVar.dmType = data[0].dmTypeCode;
        angular.element('#dmTypeFormQuery').modal('hide');
    }

    openDmTypeFindForm() {
        openDmTypeFindForm(this);
        angular.element('#dmTypeFormQuery').modal('show');
    }
}

export default SessionVariablesController;