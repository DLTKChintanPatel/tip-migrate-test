// LINT_TAG D9654274E40177285C6B02E897F56097514008B4D166E4D71B4701F63DB3323
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { TmJobTypeFormViewService } from './tmJobTypeFormView.service';
import { TmJobTypeDomain } from '../tmJobType.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import lodash from 'lodash';
import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../../../utils/dateUtils';

@Component({
	selector: 'tm-job-type-form-view',
	templateUrl: './tmJobTypeFormView.html'
  })
  export class TmJobTypeFormView extends TmJobTypeCommonController implements OnInit, OnDestroy {
    tmJobTypeFormViewService: TmJobTypeFormViewService;
    dataService: DataService;
    domain: TmJobTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: any;
    vari: any[];
    readOnly: boolean;
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;
    constructor(tmJobTypeFormViewService: TmJobTypeFormViewService, dataService: DataService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tmJobTypeFormView",tmJobTypeFormViewService, dataService, messageDialogBoxService,uiRouter, tmJobTypeDomain, rootScope);
        this.tmJobTypeFormViewService = tmJobTypeFormViewService;
        this.dataService = dataService;
        this.domain = tmJobTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.personnelClass && self.record.personnelClass != "") {
                self.saveData(self.record);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_VALID_PERSONNEL_CLASS);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.rootScope.$on('LANGUAGE_READY', () => {
            this.vari = this.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.jobCode && this.record.jobCode != "") {
                this.saveData(this.record);
            } else {
                let warnningMessage = this.getVariMessage("ENTER_VALID_JOB_CODE");
                this.messageDialogBoxService.show(warnningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.record = [];
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
    }
    dateToFrmtDateDetailedWithoutAmPmValue(dateValue?: Date) {
        return dateToFrmtDateDetailedWithoutAmPm(dateValue);
    }
}
