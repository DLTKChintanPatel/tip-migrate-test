'use strict';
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
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'record-lock-query',
    templateUrl: './recordLockQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})

export class RecordLockQuery extends RecordLockCommonController implements OnInit, OnDestroy {
    recordLockQueryService: RecordLockQueryService;
    angularDataService: AngularDataService;
    domain: RecordLockDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(recordLockQueryService: RecordLockQueryService, angularDataService: AngularDataService, recordLockDomain: RecordLockDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super('recordLockQuery', angularDataService, navigationService, recordLockDomain, tipSharedService, router);
        
        this.recordLockQueryService = recordLockQueryService;
        this.angularDataService = angularDataService;
        this.domain = recordLockDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('/app/codemaintenance/recordlock')) {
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
        this.domain.queryData = {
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

        let lockDateTo = lodash.cloneDeep(this.domain.queryData.lockDateTo);
        let lockDateFrom = lodash.cloneDeep(this.domain.queryData.lockDateFrom);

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
            lockSn:           this.domain.queryData.lockSn,
            lockValue:        this.domain.queryData.lockValue,
            lockBy:           this.domain.queryData.lockBy,
            lockDateFrom:     lockDateFrom ? dateToFrmtDate(lockDateFrom) : null,
            lockDateTo:       lockDateTo ? dateToFrmtDate(lockDateTo) : null,
            moduleCode:       this.domain.queryData.moduleCode,
            recordLocked:     this.domain.queryData.recordLocked == undefined ? undefined : (this.domain.queryData.recordLocked ? 'T' : 'F'),
            lockedForOffline: this.domain.queryData.lockedForOffline == undefined ? undefined : (this.domain.queryData.lockedForOffline ? 'T' : 'F'),
            businessUnit:     this.userData.businessUnit,
            includeChildBU:   this.domain.queryData.includeChild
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
                this.navigate(['/app/codemaintenance/recordlock/recordlocklist']);
            }
        } );
    }

    dateChanged(dateField) {
        if (this.domain.queryData.lockDateFrom  && this.domain.queryData.lockDateTo && this.domain.queryData.lockDateFrom  > this.domain.queryData.lockDateTo) {
            this.domain.queryData[dateField] = null;
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }
}

