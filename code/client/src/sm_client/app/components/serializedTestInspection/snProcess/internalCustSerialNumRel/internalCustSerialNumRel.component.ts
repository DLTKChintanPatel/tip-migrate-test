// LINT_TAG 5F634F4F6CC63956A61ED0A36A332DD212D8223CA272E1CEF4A6C151E9A02ADC
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';
import BaseComponentController from "../../../baseComponent.controller";
import {Component,OnDestroy, OnInit} from "@angular/core";
import DevExpress from "devextreme";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {InternalCustSerialNumRelDomain} from "./internalCustSerialNumRel.domain";
import {InternalCustSerialNumRelService} from "./internalCustSerialNumRel.service";
import lodash from "lodash";
import {InternalCustSerialNumRelCommonController} from "./internalCustSerialNumRelCommonController";

@Component({
    selector: 'internal-cust-serial-num-rel',
    templateUrl: './internalCustSerialNumRel.html'
})
export class InternalCustSerialNumRel extends InternalCustSerialNumRelCommonController implements OnInit, OnDestroy {
    domain: InternalCustSerialNumRelDomain;
    internalcustserialnumrelservice: InternalCustSerialNumRelService;
    constructor ( internalcustserialnumreldomain: InternalCustSerialNumRelDomain, internalcustserialnumrelservice: InternalCustSerialNumRelService, public tipSharedService: TipSharedService ) {
        super( 'InternalCustSerialNumRel', tipSharedService.tipHelpModalService.dataService, tipSharedService.uiRouter, internalcustserialnumreldomain, tipSharedService );
        this.domain = internalcustserialnumreldomain;
        this.internalcustserialnumrelservice = internalcustserialnumrelservice;


        // $scope.$on( '$stateChangeStart', function ( event ) {
        //     if ( this.domain.dataModified && !this.domain.saveDataDisable) {
        //         event.preventDefault();
        //         this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        //         //angular.element('#warningMessassetRepairFormView').modal('show');
        //         this.tipSharedService.tipHelpModalService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // } );

        this.getPwadmin();

        super.activate();
    }

    ngOnInit(): void {
       super.onInit();
        this.domain.allAttachmentBarSettings = [];
        this.userData = this.dataService.getUser().getUserData();
        this.validateUnAuthorizedAccess('SNfrmSNInternal5');
    }

    ngOnDestroy(): void {
    }

    getPwadmin () {
        if (!this.domain.snPwadmin || !this.domain.snPwadmin.businessUnit) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getSnPwAdmin( params )
                .subscribe( data => {
                    $log.info( 'getSnPwAdmin: ', data.data );
                    if ( data.data.message ) {
                        this.warningMessage = data.data.message;
                        //angular.element( "#internalCustSerialNumRelParentWarningModal" ).modal( "show" );
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.snPwadmin = data.data.snPwadmin;
                    }
                } );
        }
    }
    saveDataToDb () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            $log.info( "saveDataToDb" );
            if (this.domain.selectedListRow) {
                if (this.domain.selectedListRow.customerNumber) {
                    this.dataService.addMRUEntry('customerNumberMRU', this.domain.selectedListRow.customerNumber);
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
                this.dataService.updateInternalCustSerialNumRel( params ).subscribe( data =>{
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.data.message ) {
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if ( params.isUpdating) {
                            let rowIndex = this.domain.internalCustSerialNumRelGridData.findIndex(row => row.GSerialAssignPk == this.domain.selectedListRow.GSerialAssignPk );
                            if ( rowIndex > -1 ) {
                                this.domain.internalCustSerialNumRelGridData[rowIndex] = data.data.gSerialAssignRecord;
                            }
                            this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex] = data.data.gSerialAssignRecord;
                        }
                        this.setRecord( data.data.gSerialAssignRecord);
                    }
                });
            }
        });
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord (record, doBroadcast = true) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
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
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentInternalCustSerialNumRelRecordIndex > 0 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex]);
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentInternalCustSerialNumRelRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex] );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentInternalCustSerialNumRelRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex] );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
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





}
