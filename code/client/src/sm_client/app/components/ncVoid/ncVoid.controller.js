'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openLoginIdFindForm } from '../common/loginIdFindForm/loginIdFindForm.controller';
import { runClockOn } from '../common/sfeClock/sfeClock.controller';
import { hideFirstPane, showFirstPane } from '../splitter/splitter'
import { openDataSegmentFindForm } from './../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import * as dx from 'DevExpress';

class NcVoidController extends ComponentController {
    constructor(name, dataService, ncvoiddomain, ncvoidservice, $state, $stateParams, $q, $scope, $compile, $timeout) {
        super(name, dataService, $state, $q, $scope);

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
