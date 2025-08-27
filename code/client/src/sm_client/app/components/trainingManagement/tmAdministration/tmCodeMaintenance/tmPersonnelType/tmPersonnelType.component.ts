// LINT_TAG AD928D1554D123B47F4B7A715CADD6955A20E7E2E14BB1C5CF42B9CFD5050706
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// TODO: Fix hlog import - import $log from "hlog";
import { TmPersonnelTypeCommonController } from './tmPersonnelTypeCommon.controller'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import  { TmPersonnelTypeService } from './tmPersonnelType.service'
import  { TmPersonnelTypeDomain } from './tmPersonnelType.domain'
import { dateToFrmtDateDetailed } from '../../../../../utils/dateUtils';
import * as lodash from 'lodash';

@Component({
	selector: 'tm-personnel-type',
    templateUrl: './tmPersonnelType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
  
  export class TmPersonnelType extends TmPersonnelTypeCommonController implements OnInit, OnDestroy  {
   
    tmPersonnelTypeService: TmPersonnelTypeService;
    messageDialogBoxService: MessageDialogBoxService;
   
    constructor(tmPersonnelTypeService: TmPersonnelTypeService, tmPersonnelTypeDomain: TmPersonnelTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('tmPersonnelType', navigationService, tmPersonnelTypeDomain, tipSharedService);
        this.domain = tmPersonnelTypeDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.tmPersonnelTypeService = tmPersonnelTypeService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        super.activate();
        super.setAccess();
       
        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
			if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
				this.deleteOrReactivateSegment("I");
			}            
        });
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PERSONNEL_TYPE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
			if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
				this.deleteOrReactivateSegment("A");
			}            
        });
    }

    deleteOrReactivateSegment(rStatus: string) {
        let record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        record.dateRevised = dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":         false,
            "personnelType": record,
            "businessUnit":  this.userData.businessUnit
        };
        params.personnelType.RStatus = rStatus;

        this.tmPersonnelTypeService.deleteOrReactivateTmPersonnelType( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateTmPersonnelType: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.currentGridResults.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.domain.dispatchEvent('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    isRecordInactive() {
        return (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.RStatus == 'I');
    }

}

