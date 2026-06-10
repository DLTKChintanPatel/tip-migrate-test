'use strict';
import { Router, RouterModule } from '@angular/router';
import {Component,OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {InternalCustSerialNumRelDomain} from "./internalCustSerialNumRel.domain";
import {InternalCustSerialNumRelService} from "./internalCustSerialNumRel.service";
import * as lodash from 'lodash';
import {InternalCustSerialNumRelCommonController} from "./internalCustSerialNumRelCommonController";
import {firstValueFrom} from "../../../../utils/observableUtils";
import {TipAttachmentBarComponent} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { MODULE_NAME } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'internal-cust-serial-num-rel',
    templateUrl: './internalCustSerialNumRel.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class InternalCustSerialNumRel extends InternalCustSerialNumRelCommonController implements OnInit, OnDestroy {
    domain: InternalCustSerialNumRelDomain;
    internalcustserialnumrelservice: InternalCustSerialNumRelService;
    constructor ( internalcustserialnumreldomain: InternalCustSerialNumRelDomain, internalcustserialnumrelservice: InternalCustSerialNumRelService, public tipSharedService: TipSharedService, protected router: Router ) {
        super( 'InternalCustSerialNumRel', internalcustserialnumreldomain, tipSharedService, router );
        this.domain = internalcustserialnumreldomain;
        this.internalcustserialnumrelservice = internalcustserialnumrelservice;
        super.activate();
    }

    ngOnInit(): void {
       super.onInit();
        this.getPwadmin();
        this.domain.allAttachmentBarSettings = [];
        this.userData = this.angularDataService.getUser().getUserData();
        this.validateUnAuthorizedAccess('SNfrmSNInternal5');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getPwadmin () {
        if (!this.domain.snPwadmin || !this.domain.snPwadmin.businessUnit) {
            let params  = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.internalcustserialnumrelservice.getSnPwAdmin( params ).subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'getSnPwAdmin: ', data );
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.snPwadmin = data.snPwadmin;
                    }
                } );
        }
    }
    saveDataToDb () {
        TipAttachmentBarComponent.saveAttachmentBars([this.domain.internalCustRelAttachmentBarComponent]).then(() => {
            // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
            if (this.domain.selectedListRow) {
                if (this.domain.selectedListRow.customerNumber) {
                    this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.selectedListRow.customerNumber);
                }
                this.domain.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.commentsText);
                let params = {
                    "gSerialAssignRecord": this.domain.selectedListRow,
                    "businessUnit":        this.domain.selectedListRow.businessUnit,
                    "isUpdating":          this.domain.selectedListRow.gserialAssignPk > 0 ? true : false,
                    "isCreating":          false,
                    "isDeleting":          false,
                    "fromScreen":          "INTERNAL_CUST_SN_REL"
                };
                this.internalcustserialnumrelservice.updateInternalCustSerialNumRel( params ).subscribe( data =>{
                    // TODO: Fix hlog usage - $log.info( "saveDataToDb result: ", data );
                    if ( data.message ) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList();
                        if ( params.isUpdating) {
                            let rowIndex = this.domain.internalCustSerialNumRelGridData.findIndex(row => row.GSerialAssignPk == this.domain.selectedListRow.GSerialAssignPk );
                            if ( rowIndex > -1 ) {
                                this.domain.internalCustSerialNumRelGridData[rowIndex] = data.gSerialAssignRecord;
                            }
                            this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex] = data.gSerialAssignRecord;
                        }
                        this.setRecord( data.gSerialAssignRecord);
                    }
                });
            }
        });
    }

    cancelEdit () {
        TipAttachmentBarComponent.cancelAttachmentBars([this.domain.internalCustRelAttachmentBarComponent]).then(() => {
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.dataChanged = false;
            this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.selectedListRow.isCustSnAttachmentRevised = "F";
            this.domain.selectedListRow.isCustSnTextRevised = "F";
            this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord (record, doBroadcast = true) {
        this.domain.selectedListRow = lodash.cloneDeep(record);
        this.domain.originalRecord = lodash.cloneDeep(record);
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        if (doBroadcast) {
            this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        }
    }
    // Navigation

    prevRecord () {
        // TODO: Fix hlog usage - $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentInternalCustSerialNumRelRecordIndex > 0 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex]);
            }
        }
    }

    nextRecord () {
        // TODO: Fix hlog usage - $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentInternalCustSerialNumRelRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex] );
            }
        }
    }

    firstRecord () {
        // TODO: Fix hlog usage - $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex] );
            }
        }
    }

    lastRecord () {
        // TODO: Fix hlog usage - $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex] );
            }
        }
    }

    allowPrev() {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentInternalCustSerialNumRelRecordIndex > 0);
    }

    allowNext() {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentInternalCustSerialNumRelRecordIndex < (this.domain.currentGridResults.length - 1));
    }

    updateDmWhereUsedList(): void {
        const settings = this.domain.internalCustRelAttachmentBarComponent.settings();
        this.domain.internalCustRelAttachSettings = {
            ...settings,
            prevAttachGrp: settings.attachmentGrp,
            attachmentGrp: this.domain.selectedListRow.custSnAttachmentGrp,
            whereUsedModule: MODULE_NAME.SN,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.selectedListRow.partNumber,
                this.domain.selectedListRow.serialnum, "Internal/Customer SN Comments", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.domain.internalCustRelAttachSettings],
            this.domain.internalCustRelAttachmentBarComponent.attachmentService,
            this.domain.internalCustRelAttachmentBarComponent.lang()
        );
    }
}
