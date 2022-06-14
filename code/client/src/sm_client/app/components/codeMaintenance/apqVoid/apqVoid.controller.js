// LINT_TAG C6EAFC85ADE9E769190903DE90F090DBA9C0E81F053949C1909849DE4D408665
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class APQVoidController extends ComponentController {
    constructor(name, dataService, apqvoiddomain, apqvoidservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = apqvoiddomain;
        this.$state = $state;
        this.apqvoidservice = apqvoidservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.APQfrmApqVoid1079
            && this.userData.menuAccessMap.APQfrmApqVoid1079.accessType != 'N') {
            let access = this.userData.menuAccessMap.APQfrmApqVoid1079.accessType;
            if (access == 'E') {
                this.domain.readOnly = false;
            } else if (access == 'V') {
                this.domain.readOnly = true;
            }
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.readOnly = true;
            this.warningMessage = "You are not authorized to access APQ Void";
            this.$state.go('error', { "data": this.warningMessage });
        }

        if (!this.$state.previousState.name.includes("app.apqvoid")) {
            this.domain.clear();
        }

        super.activate();

        $scope.$on('tip:logout', (event) => {
            $log.info("APQVoidController tip:logout", event);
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
        let pagePath = 'app.apqvoid.' + pageName;
        if (reloadPage) {
            this.$state.go(pagePath, params, { "reload": pagePath });
        } else {
            this.$state.go(pagePath, params);
        }
    }

    allowPrev() {
        return (this.domain.originalGridData && this.domain.originalGridData.length > 0
            && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.originalGridData  && this.domain.originalGridData.length > 0
             && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.scope.$broadcast('APQ_VOID_CHANGED');
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.scope.$broadcast('APQ_VOID_CHANGED');
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.scope.$broadcast('APQ_VOID_CHANGED');
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.scope.$broadcast('APQ_VOID_CHANGED');
    }
}
export default APQVoidController;