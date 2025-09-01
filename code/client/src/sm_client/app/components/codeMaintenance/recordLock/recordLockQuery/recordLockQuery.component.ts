// LINT_TAG 1DAC036F2D0ABA5CD9071FE22AB8432644C2E033EE2B9AE1DD22B6C94099B0CF
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import moment from 'moment';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, Inject } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RecordLockCommonController } from '../recordLockCommon.controller';
import { RecordLockQueryService } from './recordLockQuery.service';
import { RecordLockDomain } from '../recordLock.domain';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { RecordLockQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockQueryRequestDTO.model';
import { dateToFrmtDate, dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'record-lock-query',
    templateUrl: './recordLockQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,        DxCheckBoxModule,        FormsModule
    ]
})

export class RecordLockQuery extends RecordLockCommonController implements OnInit, OnDestroy {
    recordLockQueryService: RecordLockQueryService;
    angularDataService: AngularDataService;
    domain: RecordLockDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(recordLockQueryService: RecordLockQueryService, angularDataService: AngularDataService, recordLockDomain: RecordLockDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router){
        super('recordLockQuery', angularDataService, navigationService, recordLockDomain, tipSharedService);
        
        this.recordLockQueryService = recordLockQueryService;
        this.angularDataService = angularDataService;
        this.domain = recordLockDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('app.codemaintenance.recordlock')) {
            this.domain.clear();
        }
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.userData = {
            recordLocked: true,
            includeChild: false,
            lockDateTo: null,
            lockDateFrom: null,
            lockSn: null,
            lockValue: null,
            lockBy: null,
            moduleCode: null,
            lockedForOffline: null,
        };
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );

        let lockDateTo = lodash.cloneDeep(this.domain.userData.lockDateTo);
        let lockDateFrom = lodash.cloneDeep(this.domain.userData.lockDateFrom);

        if (lockDateFrom && !lockDateTo) {
            lockDateTo = lockDateFrom;
        } else if (!lockDateFrom && lockDateTo) {
            lockDateFrom = lockDateTo;
        } else if (lockDateFrom && lockDateTo && this.validateDateRange(lockDateFrom, lockDateTo) < 0) {
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        
        lockDateFrom = lockDateFrom ? new Date(lockDateFrom) : null;
        lockDateTo = lockDateTo ? (moment(new Date(lockDateTo)).add(1, 'days').subtract(1, 'second').toDate()) : null;

        let params : RecordLockQueryRequestDTO  = {
            lockSn:           this.domain.userData.lockSn,
            lockValue:        this.domain.userData.lockValue,
            lockBy:           this.domain.userData.lockBy,
            lockDateFrom:     lockDateFrom ? dateToFrmtDate(lockDateFrom) : null,
            lockDateTo:       lockDateTo ? dateToFrmtDate(lockDateTo) : null,
            moduleCode:       this.domain.userData.moduleCode,
            recordLocked:     this.domain.userData.recordLocked == undefined ? undefined : (this.domain.userData.recordLocked ? 'T' : 'F'),
            lockedForOffline: this.domain.userData.lockedForOffline == undefined ? undefined : (this.domain.userData.lockedForOffline ? 'T' : 'F'),
            businessUnit:     this.userData.businessUnit,
            includeChildBU:   this.domain.userData.includeChild
        };

        this.recordLockQueryService.getRecordLockQueryResult( params ).subscribe( data => {
            // TODO: Fix hlog usage - $log.info( 'recordLockList: ', data );
            if ( data?.message ) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                let modifiedData = data.recordLockList.map(row => {
                    row.lockDateValue = dateToFrmtDateDetailed(row.lockDate);
                    row.lockedForOfflineValue = row.lockedForOffline == 'T' ? true : false;
                    return row;
                });
                this.domain.originalGridData = modifiedData;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.recordlock.recordlocklist')]));
            }
        } );
    }

    dateChanged(dateField) {
        if (this.domain.userData.lockDateFrom  && this.domain.userData.lockDateTo && this.domain.userData.lockDateFrom  > this.domain.userData.lockDateTo) {
            this.domain.userData[dateField] = null;
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }
}

