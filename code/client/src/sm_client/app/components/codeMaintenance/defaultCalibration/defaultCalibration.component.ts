'use strict';
import { RouterModule, Router } from '@angular/router';
import * as lodash from 'lodash';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DefaultCalibrationDomain } from './defaultCalibration.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DefaultCalibrationService } from './defaultCalibration.service';
import { DefaultCalibrationCommonController } from './defaultCalibrationCommon.controller';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';
import { isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
	selector: 'default-calibration',
    templateUrl: './defaultCalibration.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class DefaultCalibration extends DefaultCalibrationCommonController implements OnInit, OnDestroy {
    validData: boolean;
    lookupObj: any;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;

    constructor(domain: DefaultCalibrationDomain, public tipSharedService: TipSharedService, defaultCalibrationService: DefaultCalibrationService, router: Router) {
        super("defaultCalibration", domain, tipSharedService, defaultCalibrationService, router);
        this.domain.allAttachmentBarSettings = [];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setRecord ( record: GtCalCriteria ) {
        this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.updateButtons();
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
        this.updateButtons();
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {  
        if (isNullOrEmptyZeroAsNotNull(memoText)) {
            return null;
        }    
        let htmlText = memoText;
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        return memoText;
    }

    checkIfUnsavedDataAvailable () {
        this.domain.dispatchEvent( 'UPDATE_DOMAIN_OBJ' );
        if ( this.domain.modifiedCritRecord && Object.keys( this.domain.modifiedCritRecord ).length > 0 ) {
            this.warningMessage = this.lang().SAVE_DATA_WARNING;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.preventWarningMessageClickOk();
            });
            return true;
        }
        return false;
    }

    cancelRecordChanges () {      
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable = true;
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
                this.saveDataToDb();
            }
        });
    }

    saveDataToDb () {
        let params: GtCalCriteriaSpecificCalibrationRequestDTO = lodash.cloneDeep(this.domain.modifiedCritRecord);
        if (params.critSn == 0) {
            params.isNew = true;
        } else {
            params.isNew = false;
        }
        this.defaultCalibrationService.saveOrUpdateDefaultCalibration( this.domain.modifiedCritRecord ).subscribe( data =>{
            if ( data.message ) {
                if ( data.message == "DUPLICATE_CRITERIA_RECORD" || data.message == "IP_CRIT_NOT_FOUND" ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.saveDataToDb;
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
            case this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING:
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

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    this.validData = false;
                    ekey = errors[key][1];
                    str = this.lang()[ekey];
                    dkey = this.lookupObj[key]; 
                    errorMsg += ( str.replace( "%1%", this.lang()[dkey] ) + '\n' );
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

    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.domain.dmTemplateAttachmentBar.settings();
        this.domain.dmTemplateAttachmentSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.domain.modifiedCritRecord.attachmentGrpTemplate,
            whereUsedModule: "GT",
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.modifiedCritRecord.critCode,
                null, "DM Template Toolbar", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.domain.dmTemplateAttachmentSettings],
            this.domain.dmTemplateAttachmentBar.attachmentService,
            this.domain.dmTemplateAttachmentBar.lang()
        );
    }
}
