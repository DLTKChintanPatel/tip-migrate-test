// LINT_TAG 18714FDB8DDFA32E83D982F0B7A6BC68E79A4796A188928A80BFC241ACAE2422
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';

class NcVoidController extends ComponentController {
    constructor(name, dataService, ncvoiddomain, ncvoidservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = ncvoiddomain;
        this.$state = $state;
        this.ncvoidservice = ncvoidservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.NCfrmNcVoid199) {
            let access = this.userData.menuAccessMap.NCfrmNcVoid199.accessType;
            if (access == 'E') {
                this.domain.readOnly = false;
            } else if (access == 'V') {
                this.domain.readOnly = true;
            } else {
                // access state error, you shouldn't have gotten here
                this.domain.readOnly = true;
                this.warningMessage = "You are not authorized to access NC Void";
                this.$state.go('error', { "data": this.warningMessage });
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.readOnly = true;
            this.warningMessage = "You are not authorized to access NC Void";
            this.$state.go('error', { "data": this.warningMessage });
        }

        super.activate();

        $scope.$on('tip:logout', (event) => {
            $log.info("NcVoidController tip:logout", event);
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
        let pagePath = 'app.ncvoid.' + pageName;
        if (reloadPage) {
            this.$state.go(pagePath, params, { "reload": pagePath });
        } else {
            this.$state.go(pagePath, params);
        }
    }

    allowPrev() {
        return (this.domain.voidGridData && this.domain.currentVoidIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.voidGridData && this.domain.currentVoidIndex < (this.domain.voidGridData.length - 1)) ? true : false;
    }

    firstRecord() {
        this.domain.currentVoidIndex = 0;
        this.domain.currentVoidRecord = this.domain.voidGridData[this.domain.currentVoidIndex];
        this.scope.$broadcast('NC_VOID_CHANGED');
    }

    prevRecord() {
        this.domain.currentVoidIndex--;
        this.domain.currentVoidRecord = this.domain.voidGridData[this.domain.currentVoidIndex];
        this.scope.$broadcast('NC_VOID_CHANGED');
    }

    nextRecord() {
        this.domain.currentVoidIndex++;
        this.domain.currentVoidRecord = this.domain.voidGridData[this.domain.currentVoidIndex];
        this.scope.$broadcast('NC_VOID_CHANGED');
    }

    lastRecord() {
        this.domain.currentVoidIndex = this.domain.voidGridData.length - 1;
        this.domain.currentVoidRecord = this.domain.voidGridData[this.domain.currentVoidIndex];
        this.scope.$broadcast('NC_VOID_CHANGED');
    }
}
export default NcVoidController;