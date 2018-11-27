// LINT_TAG ADA5525A80836FD10A2937C63404A5D41A205B766925BB4703EA21F352EB906C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';

class DMVoidDocumentController extends ComponentController {
    constructor(name, dataService, dmvoiddocumentdomain, dmvoiddocumentservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = dmvoiddocumentdomain;
        this.$state = $state;
        this.dmvoiddocumentservice = dmvoiddocumentservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        // if (this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.DMfrmDMVoidDocument199) {
        //     let access = this.userData.menuAccessMap.DMfrmDMVoidDocument199.accessType;
        //     if (access == 'E') {
        //         this.domain.readOnly = false;
        //     } else if (access = 'V') {
        //         this.domain.readOnly = true;
        //     } else {
        //         // access state error, you shouldn't have gotten here
        //         this.domain.readOnly = true;
        //         this.warningMessage = "You are not authorized to access DM Void";
        //         this.$state.go('error', { data: this.warningMessage });
        //     }
        // } else {
        //     // access state error, you shouldn't have gotten here
        //     this.domain.readOnly = true;
        //     this.warningMessage = "You are not authorized to access DM Void";
        //     this.$state.go('error', { data: this.warningMessage });
        // }

        $scope.$on('tip:logout', (event) => {
            $log.info("DMVoidDocumentController tip:logout", event);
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
        let pagePath = 'app.dmvoiddocument.' + pageName;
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
export default DMVoidDocumentController;