// LINT_TAG 2256FB04A5B9FCB7FFD43786E2A206D94B850277021C8AB9FF458C5D16DF2191
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { TmPersonnelTypeCommonController } from '../tmPersonnelTypeCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmPersonnelTypeFormViewService } from './tmPersonnelTypeFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmPersonnelTypeDomain } from '../tmPersonnelType.domain';
import { dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateDetailed } from '../../../../../../utils/dateUtils';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { TmPersonnelType } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelType.model';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';

@Component({
	selector: 'tm-personnel-type-form-view',
	templateUrl: './tmPersonnelTypeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})

export class TmPersonnelTypeFormView extends TmPersonnelTypeCommonController implements OnInit, OnDestroy {
   
    tmPersonnelTypeFormViewService: TmPersonnelTypeFormViewService;
    domain: TmPersonnelTypeDomain;
    record: TmPersonnelType;
    messageDialogBoxService: MessageDialogBoxService;
   
    constructor(tmPersonnelTypeFormViewService: TmPersonnelTypeFormViewService, tmPersonnelTypeDomain: TmPersonnelTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super('tmPersonnelTypeFormView', navigationService, tmPersonnelTypeDomain, tipSharedService);
      
        this.tmPersonnelTypeFormViewService = tmPersonnelTypeFormViewService;
        this.domain = tmPersonnelTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }
        else if(this.domain.newRecord && !this.record) {
            this.changeRecordTo(this.getNewTmPersonnelTypeRecord());
        }

    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.personnelType && this.record.personnelType != "") {
                this.saveData(this.record);
            } else {
                this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_PERSONNEL_TYPE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#tmPersonnelType').focus();
                });
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);

        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.changeRecordTo(this.getNewTmPersonnelTypeRecord());

        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);

        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    getNewTmPersonnelTypeRecord() {
        return {
            businessUnit: this.userData.businessUnit,
            RStatus: 'A',
            personnelType: "",
            personnelTypeDesc: ""
        }
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
        if (this.userData.menuAccessMap.TMfrmTMPersonnelType575 &&  this.userData.menuAccessMap.TMfrmTMPersonnelType575.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
            this.domain.viewOnly = false;
        } 
         else {
            this.domain.viewOnly = true;
        }

    }

    saveData(record) {
        record = lodash.cloneDeep(record);
        record.dateRevised = dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":         this.domain.newRecord,
            "personnelType": record,
            "businessUnit":  this.userData.businessUnit
        };

        this.tmPersonnelTypeFormViewService.saveUpdateTmPersonnelType( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateTmPersonnelType: ', data );
                if ( data.message ) {
                    let message = this.getVariMessage(data.message);
                    message = message.replace("%1%", this.vari[0].PERSONNEL_TYPE);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = data.personnelType;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.personnelType );
                        this.domain.currentGridResults.push(data.personnelType);
                        this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex])] = data.personnelType;
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.personnelType;
                    }
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

}

