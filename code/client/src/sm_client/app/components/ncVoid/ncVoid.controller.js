'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NcVoidController extends ComponentController {
    constructor(name, dataService, ncvoiddomain, ncvoidservice, $state, $stateParams, $q, $scope, $compile, $timeout) {
        super(name, dataService, $state, $q, $scope);
        $log.info("NcVoidController");
        this.domain = ncvoiddomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();

        this.userData = this.dataService.getUser().getUserData();
        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.NCfrmNcVoid199) {
            let access = this.userData.menuAccessMap.NCfrmNcVoid199.accessType;
            if (access == 'E') {
                this.domain.readOnly = false;
            } else if (access = 'V') {
                this.domain.readOnly = true;
            } else {
                // access state error, you shouldn't have gotten here
                this.domain.readOnly = true;
                this.warningMessage = "You are not authorized to access NC Void";
                this.$state.go('error', { data: this.warningMessage });
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.readOnly = true;
            this.warningMessage = "You are not authorized to access NC Void";
            this.$state.go('error', { data: this.warningMessage });
        }

        $scope.$on('tip:logout', (event) => {
            $log.info("NcVoidControllerr tip:logout", event);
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
        let pagePath = this.$state.current.name;
        pagePath = 'app.ncvoid.' + pageName;
        if (reloadPage) {
            this.$state.go(pagePath, params, { "reload": true });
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
