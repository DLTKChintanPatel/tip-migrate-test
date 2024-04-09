'use strict';
import lodash from 'lodash';
import $log from 'hlog';
import { TipAttachmentBarComponent } from './../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { DefaultCalibrationDomain } from './defaultCalibration.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DefaultCalibrationService } from './defaultCalibration.service';
import { DefaultCalibrationCommonController } from './defaultCalibrationCommon.controller';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';
import { isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'default-calibration',
    templateUrl: './defaultCalibration.html'
  })
export class DefaultCalibration extends DefaultCalibrationCommonController implements OnInit, OnDestroy {
    saveFunc: any;
    validData: boolean;
    lookupObj: any;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;

    constructor(domain: DefaultCalibrationDomain, public tipSharedService: TipSharedService, defaultCalibrationService: DefaultCalibrationService) {
        super("defaultCalibration", domain, tipSharedService, defaultCalibrationService);
        this.domain.allAttachmentBarSettings = [];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    isReviewApprovalEnabled () {
        return this.domain.ipSetup && this.domain.ipSetup.reqCritApproval === 'T';
    }

    setRecord ( record: GtCalCriteria ) {
        this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.recordCreationInProcess = false;
        this.domain.deleteDisable = false;
        this.domain.createNewDisable = false;
        this.updateButtons();
        this.updateHeaderInfo( record );
        this.updateTextRevision();
        this.domain.dispatchEvent( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    updateTextRevision () {
        if ( this.domain.selectedListRow ) {
            this.domain.selectedListRow.isReviewTextRevised = 'F';
            this.domain.selectedListRow.isInstTextRevised = 'F';
        }
    }

    dataChangedParentClass () {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.updateButtons();
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {  
        if (isNullOrEmptyZeroAsNotNull(memoText)) {
            return null;
        }    
        let htmlText = memoText;
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    checkIfUnsavedDataAvailable () {
        this.domain.dispatchEvent( 'UPDATE_DOMAIN_OBJ' );
        if ( this.domain.modifiedCritRecord && Object.keys( this.domain.modifiedCritRecord ).length > 0 ) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.preventWarningMessageClickOk();
            });
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentCritRecordIndex > 0 ) {
                this.domain.currentCritRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex] );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentCritRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentCritRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex] );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentCritRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex] );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentCritRecordIndex] );
            }
        }
    }

    createNewCrit () {
        this.domain.doCreateNew = true;
        this.domain.dispatchEvent( 'CREATE_NEW_CRIT' );
        this.uiRouter.stateService.go('app.specificcalibration.specificcalibrationdetail');
    }

    cancelRecordChanges () {      
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.updateButtons();
            this.updateTextRevision();
            this.domain.dispatchEvent('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        });
    }

    copyCommonCriterion ( commonCriterion ) {
        let newCommonCriterion = {};
        for ( let key in commonCriterion ) {
            newCommonCriterion[key] = commonCriterion[key];
        }
        return newCommonCriterion;
    }

    saveRecord () {   
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dispatchEvent( 'UPDATE_DOMAIN_OBJ' );
            if ( this.domain.modifiedCritRecord ) {
                this.domain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.instText );
                this.domain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML( this.domain.modifiedCritRecord.reviewText );
                if ( this.domain.recordCreationInProcess ) {
                    this.mergeHeaderInfoToDataToBeSaved( this.domain.headerData, this.domain.modifiedCritRecord );
                    if ( !this.domain.modifiedCritRecord.critCode || this.domain.modifiedCritRecord.critCode.trim() == '' ) {
                        this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.preventWarningMessageClickOk();
                        });
                        return;
                    }
                }
                this.domain.userAcceptedWarnings = [];
                this.saveDataToDb();
            }
        });
    }

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged, objToBeMergedWith ) {    
        $log.info( "mergeHeaderInfoToDataToBeSaved" );
        Object.keys( objToBeMerged ).forEach( function ( key ) {
            if (key != "critCode") {
                objToBeMergedWith[key] = objToBeMerged[key];
            }
        } );
        return objToBeMergedWith;
    }

    saveDataToDb () {
        $log.info( "saveDataToDb" );
        let params: GtCalCriteriaSpecificCalibrationRequestDTO = lodash.cloneDeep(this.domain.modifiedCritRecord);
        if (params.critSn == 0) {
            params.isNew = true;
        } else {
            params.isNew = false;
        }
        this.defaultCalibrationService.saveOrUpdateDefaultCalibration( this.domain.modifiedCritRecord ).subscribe( data =>{
            $log.info( "saveDataToDb result: ", data );
            if ( data.message ) {
                if ( data.message == "DUPLICATE_CRITERIA_RECORD" ) {
                    this.warningMessage = this.vari[0][data.message];
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.message == "IP_CRIT_NOT_FOUND" ) {
                    this.warningMessage = this.vari[0][data.message];
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.saveFunc = this.saveDataToDb;
                    this.handleValidationErrors( data.message );
                }
            } else {
                this.updateDmWhereUsedList();
                if ( !params.isNew ) {
                    let index = this.domain.criteriaGridData.indexOf( this.domain.selectedListRow );
                    if ( index != -1 ) {
                        this.domain.criteriaGridData[index] = data.gtCalCriteria;
                    }
                    this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.gtCalCriteria;
                } else {
                    this.domain.currentGridResults.push( data.gtCalCriteria );
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                }
                this.setRecord( data.gtCalCriteria );
            }
        } );
    }

    preventWarningMessageClickOk () {  
        switch ( this.warningMessage ) {
            case this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING:
                setTimeout( "$( '#critCode' ).focus()", 10 );
                break;
            default:
                break;
        }
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.warningMessage = this.getVariMessage( message );
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.preventWarningMessageClickOk();
            });
        } else {
            this.warningMessage = '' ;
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    this.validData = false;
                    ekey = errors[key][1];
                    str = this.vari[0][ekey];
                    dkey = this.lookupObj[key]; 
                    errorMsg += ( str.replace( "%1%", this.vari[0][dkey] ) + '\n' );
                    if ( this.domain.focusId == "" ) {
                        this.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.domain.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.preventWarningMessageClickOk();
                });
            }
        }
    }

    doFocus () {
        if ( this.domain.focusId ) { 
            $( '#' + this.domain.focusId ).focus();
            this.domain.focusId = "";
        }
    }

    checkIfHeaderValuesEmpty () {
        $log.info( "checkIfHeaderValuesEmpty" );
        if ( !this.domain.headerData || this.isEmptyOrNull( this.domain.headerData.critCode ) ) {
            return true;
        }
        return false;
    }

    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    updateDmWhereUsedList(): void {
        this.domain.dmTemplateAttachmentBar.settings.prevAttachGrp = this.domain.dmTemplateAttachmentBar.settings.attachmentGrp;
        this.domain.dmTemplateAttachmentBar.settings.attachmentGrp = this.domain.modifiedCritRecord.attachmentGrpTemplate;
        this.domain.dmTemplateAttachmentBar.settings.dmWhereUsedDTOList = [];
        this.domain.dmTemplateAttachmentBar.settings.dmWhereUsedDTOList.push({
            attachmentGrp:    this.domain.dmTemplateAttachmentBar.settings.attachmentGrp ?? 0,
            prevAttachGrp:    this.domain.dmTemplateAttachmentBar.settings.prevAttachGrp ?? 0,
            whereUsedModule: this.domain.dmTemplateAttachmentBar.settings.moduleType,
            moduleType:       "GT",
            businessUnit:     this.domain.dmTemplateAttachmentBar.settings.businessUnit,
            critTaskSerial:   this.domain.modifiedCritRecord.critCode,
            attachBarName:    "DM Template Toolbar",
        });
        TipAttachmentBarComponent.updateDmWhereUsedList([this.domain.dmTemplateAttachmentBar]);
    }
}
