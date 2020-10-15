// LINT_TAG EB667E9F3F1C91017E76F9750D4CBAAAC7320AB399E66E9BDA3F2C8D4DE3AE1F
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';

class CaVoidController extends ComponentController {
    constructor(name, dataService, cavoiddomain, cavoidservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = cavoiddomain;
        this.$state = $state;
        this.cavoidservice = cavoidservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.CAfrmCaVoid160) {
            let access = this.userData.menuAccessMap.CAfrmCaVoid160.accessType;
            if (access == 'E') {
                this.domain.readOnly = false;
            } else if (access == 'V') {
                this.domain.readOnly = true;
            } else {
                // access state error, you shouldn't have gotten here
                this.domain.readOnly = true;
                this.warningMessage = "You are not authorized to access CA Void";
                this.$state.go('error', { "data": this.warningMessage });
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.readOnly = true;
            this.warningMessage = "You are not authorized to access CA Void";
            this.$state.go('error', { "data": this.warningMessage });
        }

        super.activate();

        $scope.$on('tip:logout', (event) => {
            $log.info("CaVoidController tip:logout", event);
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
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
        let pagePath = 'app.cavoid.' + pageName;
        if (reloadPage) {
            this.$state.go(pagePath, params, { "reload": pagePath });
        } else {
            this.$state.go(pagePath, params);
        }
    }

    allowPrev() {
        return (this.domain.currentGridResults && this.domain.currentVoidIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.currentGridResults && this.domain.currentVoidIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    firstRecord() {
        this.domain.currentVoidIndex = 0;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('CA_VOID_CHANGED');
    }

    prevRecord() {
        this.domain.currentVoidIndex--;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('CA_VOID_CHANGED');
    }

    nextRecord() {
        this.domain.currentVoidIndex++;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('CA_VOID_CHANGED');
    }

    lastRecord() {
        this.domain.currentVoidIndex = this.domain.currentGridResults.length - 1;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('CA_VOID_CHANGED');
    }
}
export default CaVoidController;