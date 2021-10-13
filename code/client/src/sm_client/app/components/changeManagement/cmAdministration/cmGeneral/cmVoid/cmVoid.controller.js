// LINT_TAG 5EEAD12A8A5B54E50F9910E26313824DA5A341EF80A45083CC179FBBDCC86F13
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class CmVoidController extends ComponentController {
    constructor(name, dataService, cmVoidDomain, cmVoidService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = cmVoidDomain;
        this.$state = $state;
        this.cmVoidService = cmVoidService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.CMfrmVoidCm1134
            && this.userData.menuAccessMap.CMfrmVoidCm1134.accessType != 'N') {
            let access = this.userData.menuAccessMap.CMfrmVoidCm1134.accessType;
            if (access == 'E') {
                this.domain.readOnly = false;
            } else if (access == 'V') {
                this.domain.readOnly = true;
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.$state.go('error', { "data": this.getVariMessage('UNAUTHORIZED_CM_VOID_ACCESS') });
        }

        if (!this.$state.previousState.name.includes("app.cmvoid")) {
            this.domain.clear();
        }

        super.activate();

        $scope.$on('tip:logout', (event) => {
            $log.info("CmVoidController tip:logout", event);
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = 'app.cmvoid.' + pageName;
        if (reloadPage) {
            this.$state.go(pagePath, params, { "reload": pagePath });
        } else {
            this.$state.go(pagePath, params);
        }
    }

    allowPrev() {
        return (this.domain.currentGridResults && this.domain.currentGridResults.length > 0
            && this.domain.currentVoidIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.currentGridResults  && this.domain.currentGridResults.length > 0
             && this.domain.currentVoidIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    firstRecord() {
        this.domain.currentVoidIndex = 0;
        this.setCurrentVoidRecord();
    }

    prevRecord() {
        this.domain.currentVoidIndex--;
        this.setCurrentVoidRecord();
    }

    nextRecord() {
        this.domain.currentVoidIndex++;
        this.setCurrentVoidRecord();
    }

    lastRecord() {
        this.domain.currentVoidIndex = this.domain.currentGridResults.length - 1;
        this.setCurrentVoidRecord();
    }

    setCurrentVoidRecord() {
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('CM_VOID_CHANGED');
    }
}
export default CmVoidController;