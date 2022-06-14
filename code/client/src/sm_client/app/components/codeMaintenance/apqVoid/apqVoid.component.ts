// LINT_TAG 506CDD127BD4BF0E4A97BA82EBC0B025210DDCE37D0F39933AEEB28306A17058
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import DataService from '../../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { TmJobTypeDomain } from './tmJobType.domain';
import {TmJobTypeService} from './tmJobType.service';
import { TmJobTypeCommonController } from './tmJobTypeCommon.controller';
import $log from 'hlog';
import { dateToFrmtDateDetailed } from '../../../../../utils/dateUtils';


@Component({
	selector: 'tm-job-type',
    templateUrl: './tmJobType.html'
  })

  export class TmJobType extends TmJobTypeCommonController implements OnInit, OnDestroy {
    tmJobTypeService: TmJobTypeService;
    dataService: DataService;
    vari: any[];
    domain: TmJobTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    readOnly: boolean;
    constructor(tmJobTypeService: TmJobTypeService, dataService: DataService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tmJobType", tmJobTypeService,dataService,messageDialogBoxService, uiRouter, tmJobTypeDomain, rootScope);
        this.domain = tmJobTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmJobTypeService = tmJobTypeService;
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

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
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