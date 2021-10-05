// LINT_TAG 46D765FB2E64939B80BEE0F1FA4F29EBFD2361EAF987900FE7AD0EFAC3FBE6B5
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class CmVoidController extends ComponentController {
    constructor(name, dataService, cmVoidDomain, cmVoidService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = cmVoidDomain;
        this.$state = $state;
        this.cmVoidService = cmVoidService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();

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
            this.domain.readOnly = true;
            this.warningMessage = "You are not authorized to access Cm Void";
            this.$state.go('error', { "data": this.warningMessage });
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
        return (this.domain.voidGridData && this.domain.voidGridData.length > 0
            && this.domain.currentVoidIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.voidGridData  && this.domain.voidGridData.length > 0
             && this.domain.currentVoidIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    firstRecord() {
        this.domain.currentVoidIndex = 0;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('Cm_VOID_CHANGED');
    }

    prevRecord() {
        this.domain.currentVoidIndex--;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('Cm_VOID_CHANGED');
    }

    nextRecord() {
        this.domain.currentVoidIndex++;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('Cm_VOID_CHANGED');
    }

    lastRecord() {
        this.domain.currentVoidIndex = this.domain.currentGridResults.length - 1;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('Cm_VOID_CHANGED');
    }
}
export default CmVoidController;