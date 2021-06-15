// LINT_TAG 506CDD127BD4BF0E4A97BA82EBC0B025210DDCE37D0F39933AEEB28306A17058
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class RSKVoidController extends ComponentController {
    constructor(name, dataService, rskvoiddomain, rskvoidservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = rskvoiddomain;
        this.$state = $state;
        this.rskvoidservice = rskvoidservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.RSKfrmRskVoid1121
            && this.userData.menuAccessMap.RSKfrmRskVoid1121.accessType != 'N') {
            let access = this.userData.menuAccessMap.RSKfrmRskVoid1121.accessType;
            if (access == 'E') {
                this.domain.readOnly = false;
            } else if (access == 'V') {
                this.domain.readOnly = true;
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.readOnly = true;
            this.warningMessage = "You are not authorized to access RSK Void";
            this.$state.go('error', { "data": this.warningMessage });
        }

        if (!this.$state.previousState.name.includes("app.rskvoid")) {
            this.domain.clear();
        }

        super.activate();

        $scope.$on('tip:logout', (event) => {
            $log.info("RSKVoidController tip:logout", event);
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
        let pagePath = 'app.rskvoid.' + pageName;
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
        this.scope.$broadcast('RSK_VOID_CHANGED');
    }

    prevRecord() {
        this.domain.currentVoidIndex--;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('RSK_VOID_CHANGED');
    }

    nextRecord() {
        this.domain.currentVoidIndex++;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('RSK_VOID_CHANGED');
    }

    lastRecord() {
        this.domain.currentVoidIndex = this.domain.currentGridResults.length - 1;
        this.domain.currentVoidRecord = this.domain.currentGridResults[this.domain.currentVoidIndex];
        this.scope.$broadcast('RSK_VOID_CHANGED');
    }
}
export default RSKVoidController;