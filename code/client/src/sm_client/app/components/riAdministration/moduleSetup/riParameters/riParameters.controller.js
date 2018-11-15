// LINT_TAG E77900B58272E2CA2006DCD7CA08B68A14D8E3D80C426A2C72943E6A8185BF29
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class RiParametersController extends ComponentController {
    constructor(name, riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope,$timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = riParametersDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.riParametersService = riParametersService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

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

        this.domain.isScreenReadOnly = true;
        if (this.userData && this.userData.menuAccessMap["RIfrmRiSetup480"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }
    }

    riSetupData() {
        let params = {
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSIConfig(params)
            .then(result => {
                if (result.data.message) {
                    this.$state.go('error', {
                        data: result.data.message
                    });
                } else {
                    this.domain.setRiSetup(result.data.riSetup);
                }
            });
    }


    getPwAdmin() {
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }

        this.dataService.getSiPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.$state.go('error', {
                        data: data.message
                    });
                } else {
                    this.domain.setRiPwAdmin(data.data.riPwAdmin);
                    this.domain.setPsPwAdmin(data.data.psPwAdmin);
                }
            });
    }

    checkNavigationValidity() {
        // TODO:
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        // TODO: show warning modal
    }

    valueChanged() {
        this.domain.recordIsEdited = true;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    // TODO: show warning modal
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            $('#' + this.domain.focusId).focus();
            this.domain.focusId = "";
        }
    }

    isFieldDisabled() {
        // TODO:
        return false;
    }

    isFieldReadOnly() {
        // TODO:
        return false;
    }

}

export default RiParametersController;
