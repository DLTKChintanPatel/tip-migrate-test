// LINT_TAG 9228BBB1F949CB6A2C0043988B000FDA8B3187F956DF7135C1A67A7BBA848532
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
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
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("tmJobTypeFormView",tmJobTypeFormViewService, dataService, messageDialogBoxService,uiRouter, tmJobTypeDomain, tipSharedService);
        this.tmJobTypeFormViewService = tmJobTypeFormViewService;
        this.dataService = dataService;
        this.domain = tmJobTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.setAccess();
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.tipSharedService.rootScope.$on('LANGUAGE_READY', () => {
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
