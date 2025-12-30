import { Router } from '@angular/router';
import BaseComponentController from "../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { IpCommonCriteriaService } from "./ipCommonCriteria.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { IpCommonCriteriaDomain } from "./ipCommonCriteria.domain";
import { SaveIpCommonCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveIpCommonCriteriaRequestDTO.model";
import * as lodash from 'lodash';
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { QueryIpCommonCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryIpCommonCriteriaRequestDTO.model";
import { FindFormIpCommonCriteriaResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormIpCommonCriteriaResponseDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { BaseCommonCriteriaController } from "../../baseControllers/baseCommonCriteria.controller";

export class IpCommonCriteriaController extends BaseCommonCriteriaController {

    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    ipCommonCriteriaService: IpCommonCriteriaService;
    displayToleranceWarning: boolean;
    focusId: string;
    saveFunc: any;
    validData: boolean;
    lookupObj: any[];
    warningYesNoMessage: string;
    yesAction: any;

    constructor(name, angularDataService: AngularDataService, navigationService: NavigationService, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService | null, router: Router) {
        super(name, angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, router);

        this.ipCommonCriteriaDomain = ipCommonCriteriaDomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;

        this.ipCommonCriteriaDomain.requiredToolsList = [];
        this.ipCommonCriteriaDomain.requiredToolChanged = false;
        this.ipCommonCriteriaDomain.allAttachmentBarComponents = [];

        this.getIpSetup();
        this.validateUnAuthorizedAccess("IPfrmIpCommCrit121");

        

   }

   getIpSetup () {
    if (  !this.ipCommonCriteriaDomain.ipSetup ||  !this.ipCommonCriteriaDomain.ipSetup.ipsetupSn ) {
        this.ipCommonCriteriaService.getIpSetup( {} ).subscribe( data => {
            if ( data.message ) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            } else {
                this.ipCommonCriteriaDomain.ipSetup = data.ipSetup;
            }
        } );
    }
}

    isReviewApprovalEnabled () {
        return this.ipCommonCriteriaDomain.ipSetup && this.ipCommonCriteriaDomain.ipSetup.reqCritApproval === 'T';
    }

    setRecord ( record) {
        this.ipCommonCriteriaDomain.modifiedCritRecord = {};
        this.ipCommonCriteriaDomain.selectedListRow = record;
        this.ipCommonCriteriaDomain.recordCreationInProcess = false;
        this.ipCommonCriteriaDomain.isReactivating = false;
        this.setScreenDisables();
        this.updateButtons();
        this.updateHeaderInfo( record );
        this.updateTextRevision();
        this.checkCustomTolerance();
        this.ipCommonCriteriaDomain.dispatchEvent( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    setScreenDisables () {
        this.ipCommonCriteriaDomain.deleteDisable = this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E' || this.ipCommonCriteriaDomain.selectedListRow.businessUnit != this.userData.businessUnit;
        this.ipCommonCriteriaDomain.createNewDisable = this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E';
    }

    updateTextRevision () {
        if ( this.ipCommonCriteriaDomain.selectedListRow ) {
            this.ipCommonCriteriaDomain.selectedListRow.isReviewTextRevised = 'F';
            this.ipCommonCriteriaDomain.selectedListRow.isInstTextRevised = 'F';
        }
    }

    dataChangedParentClass () {
        this.ipCommonCriteriaDomain.saveDataDisable = false;
        this.ipCommonCriteriaDomain.createNewDisable = true;
        this.ipCommonCriteriaDomain.deleteDisable = true;
        this.updateButtons();
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        let htmlText = memoText;
        // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    updateHeaderInfo ( critRecord?: any ) {
        this.ipCommonCriteriaDomain.headerData.critCode = critRecord ? critRecord.critCode : "";
        this.ipCommonCriteriaDomain.headerData.critStatus = critRecord ? critRecord.critStatus : "";
        this.ipCommonCriteriaDomain.headerData.businessUnit = critRecord ? critRecord.businessUnit : "";
    }

    isSaveDisabled () {
        return this.ipCommonCriteriaDomain.saveDataDisable || this.ipCommonCriteriaDomain.requiredToolChanged;
    }

    checkIfUnsavedDataAvailable () {
        this.ipCommonCriteriaDomain.dispatchEvent( 'UPDATE_DOMAIN_OBJ' );
        if ( this.ipCommonCriteriaDomain.modifiedCritRecord && Object.keys( this.ipCommonCriteriaDomain.modifiedCritRecord ).length > 0 ) {
            let warningMessage = this.lang().SAVE_DATA_WARNING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then((response) => {
                this.preventWarningMessageClickOk(warningMessage);
            })
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord () {
        // TODO: Fix hlog usage - $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.ipCommonCriteriaDomain.currentGridResults && this.ipCommonCriteriaDomain.currentGridResults.length > 1 && this.ipCommonCriteriaDomain.currentCritRecordIndex > 0 ) {
                this.ipCommonCriteriaDomain.currentCritRecordIndex--;
                this.setRecord( this.ipCommonCriteriaDomain.currentGridResults[this.ipCommonCriteriaDomain.currentCritRecordIndex] );
            }
        }
    }

    nextRecord () {
        // TODO: Fix hlog usage - $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.ipCommonCriteriaDomain.currentGridResults && this.ipCommonCriteriaDomain.currentGridResults.length > 1 && this.ipCommonCriteriaDomain.currentCritRecordIndex < this.ipCommonCriteriaDomain.currentGridResults.length - 1 ) {
                this.ipCommonCriteriaDomain.currentCritRecordIndex++;
                this.setRecord( this.ipCommonCriteriaDomain.currentGridResults[this.ipCommonCriteriaDomain.currentCritRecordIndex] );
            }
        }
    }

    firstRecord () {
        // TODO: Fix hlog usage - $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.ipCommonCriteriaDomain.currentGridResults && this.ipCommonCriteriaDomain.currentGridResults.length > 1 ) {
                this.ipCommonCriteriaDomain.currentCritRecordIndex = 0;
                this.setRecord( this.ipCommonCriteriaDomain.currentGridResults[this.ipCommonCriteriaDomain.currentCritRecordIndex] );
            }
        }
    }

    lastRecord () {
        // TODO: Fix hlog usage - $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.ipCommonCriteriaDomain.currentGridResults && this.ipCommonCriteriaDomain.currentGridResults.length > 1 ) {
                this.ipCommonCriteriaDomain.currentCritRecordIndex = this.ipCommonCriteriaDomain.currentGridResults.length - 1;
                this.setRecord( this.ipCommonCriteriaDomain.currentGridResults[this.ipCommonCriteriaDomain.currentCritRecordIndex]);
            }
        }
    }

    createNewCrit () {
        this.ipCommonCriteriaDomain.doCreateNew = true;
        this.displayToleranceWarning = false;
        this.ipCommonCriteriaDomain.isReactivating = false;
        this.ipCommonCriteriaDomain.dispatchEvent( 'CREATE_NEW_CRIT' );
        this.navigate(['/app/ipcommoncriteria/ipcommoncriteriadetail'], {});
    }

    deleteRecord () {
        if ( !this.ipCommonCriteriaDomain.deleteDisable && !this.ipCommonCriteriaDomain.recordCreationInProcess && this.ipCommonCriteriaDomain.selectedListRow ) {
             this.warningYesNoMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.processingSpecificOrCommonCriteriaDelete(this, 'IP', this.ipCommonCriteriaDomain.ipSetup.reqCritApproval, this.ipCommonCriteriaDomain.ipSetup.approvalGroup,
                this.softWarningMessageClickYes, this.softWarningMessageClickNo);
        }
    }

    deleteDataFromDb (self = this) {
        if ( !self.ipCommonCriteriaDomain.deleteDisable && !self.ipCommonCriteriaDomain.recordCreationInProcess && self.ipCommonCriteriaDomain.selectedListRow ) {
            let params = {
                "critCode":     self.ipCommonCriteriaDomain.selectedListRow.critCode,
                "businessUnit": self.ipCommonCriteriaDomain.selectedListRow.businessUnit
            };
            self.ipCommonCriteriaService.deleteIpCommonCriteria( params ).subscribe( data => {
                if ( data.message ) {
                    let warningMessage = self.lang()[data.message] || data.message;
                    this.focusId = "";
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                } else {
                    if ( self.ipCommonCriteriaDomain.criteriaGridData && self.ipCommonCriteriaDomain.criteriaGridData.length > 0 ) {
                        let rowIndex = self.ipCommonCriteriaDomain.criteriaGridData.indexOf( self.ipCommonCriteriaDomain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            self.ipCommonCriteriaDomain.criteriaGridData.splice( rowIndex, 1 );
                        }
                    }
                    if ( self.ipCommonCriteriaDomain.currentGridResults && self.ipCommonCriteriaDomain.currentGridResults.length > 0 ) {
                        let rowIndex = self.ipCommonCriteriaDomain.currentGridResults.indexOf( self.ipCommonCriteriaDomain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            self.ipCommonCriteriaDomain.currentGridResults.splice( rowIndex, 1 );
                        }
                    }
                    self.ipCommonCriteriaDomain.selectedListRow = {};
                    self.ipCommonCriteriaDomain.modifiedCritRecord = {};
                    self.updateHeaderInfo();
                    console.log( "GOING TO LIST!" );
                    this.navigate(['/app/ipcommoncriteria/ipcommoncriterialist'], {});
                }
            } );
        }
    }

    cancelRecordChanges () {
       TipAttachmentBarComponent.cancelAttachmentBars(this.ipCommonCriteriaDomain.allAttachmentBarComponents).then(() => {
            this.ipCommonCriteriaDomain.modifiedCritRecord = {};
            this.ipCommonCriteriaDomain.saveDataDisable = true;
            this.ipCommonCriteriaDomain.createNewDisable = false;
            this.ipCommonCriteriaDomain.deleteDisable = false;
            this.ipCommonCriteriaDomain.recordCreationInProcess = false;
            this.ipCommonCriteriaDomain.isReactivating = false;
            this.updateButtons();
            this.updateTextRevision();
            this.ipCommonCriteriaDomain.dispatchEvent( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    copyCommonCriterion ( commonCriterion ) {
        let newCommonCriterion = {};
        for ( let key in commonCriterion ) {
            newCommonCriterion[key] = commonCriterion[key];
        }
        return newCommonCriterion;
    }

    clickWarningOk () {
        if ( this.focusId ) {
            this.doFocus(this.focusId);
            this.focusId = "";
        }
    }

    clickWarningYes () {
        if ( this.yesAction ) {
            let yesAction = this.yesAction;
            this.yesAction = null;
            yesAction();
        }
    }

    clickWarningNo () {
        this.yesAction = null;
    }

    saveRecord () {
        TipAttachmentBarComponent.saveAttachmentBars(this.ipCommonCriteriaDomain.allAttachmentBarComponents).then(() => {
            this.ipCommonCriteriaDomain.dispatchEvent( 'UPDATE_DOMAIN_OBJ' );
            if ( this.ipCommonCriteriaDomain.modifiedCritRecord ) {
                this.ipCommonCriteriaDomain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML( this.ipCommonCriteriaDomain.modifiedCritRecord.instText );
                this.ipCommonCriteriaDomain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML( this.ipCommonCriteriaDomain.modifiedCritRecord.reviewText );
                if ( this.ipCommonCriteriaDomain.recordCreationInProcess ) {
                    this.mergeHeaderInfoToDataToBeSaved( this.ipCommonCriteriaDomain.headerData, this.ipCommonCriteriaDomain.modifiedCritRecord );
                    if ( !this.ipCommonCriteriaDomain.modifiedCritRecord.critCode || this.ipCommonCriteriaDomain.modifiedCritRecord.critCode.trim() == '' ) {
                        let warningMessage = this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.preventWarningMessageClickOk(warningMessage);
                        })
                        return;
                    }
                }
                if (this.checkIfNoApplies()) {
                    let warningMessage = this.lang().SPECIFY_APPLIES_TO_INSPECTION_TYPE;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.preventWarningMessageClickOk(warningMessage);
                    })
                    return;
                }
                if (this.checkIfNoMethodSpecified()) {
                    let warningMessage = this.lang().PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.preventWarningMessageClickOk(warningMessage);
                    })
                    return;
                }
                if (this.checkIfNoQuantityOrPercentageSpecified()) {
                    let warningMessage = "";
                    if (this.ipCommonCriteriaDomain.modifiedCritRecord.planCode == 'F') {
                        warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_QUANTITY;
                    } else {
                        warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                    }
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.preventWarningMessageClickOk(warningMessage);
                    });
                    return;
                }
                if (this.ipCommonCriteriaDomain.modifiedCritRecord.preloadQtyType == 'S' && (!this.ipCommonCriteriaDomain.modifiedCritRecord.numberRowsPerPiece || this.ipCommonCriteriaDomain.modifiedCritRecord.numberRowsPerPiece < 1)) {
                    let warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.preventWarningMessageClickOk(warningMessage);
                    })
                    return;
                }
                this.ipCommonCriteriaDomain.userAcceptedWarnings = [];
                this.checkCustomTolerance(true);
            }
        });
    }

    checkCustomTolerance(saveToDb?: boolean) {
        let record: any = {};
        if (saveToDb == true || (this.ipCommonCriteriaDomain.modifiedCritRecord && this.ipCommonCriteriaDomain.modifiedCritRecord.toleranceType)) {
            record = this.ipCommonCriteriaDomain.modifiedCritRecord;
        } else {
            record = this.ipCommonCriteriaDomain.selectedListRow;
        }
        if (!record) {
            return;
        }
        if (record.toleranceType == "C") {
            if (!this.ipCommonCriteriaDomain.customDataEdited) {
                let params = {
                    "moduleFk":   record.ipCommCritPk,
                    "moduleRev":  record.critRev,
                    "moduleName": "IPC",
                };
                if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                    return this.ipCommonCriteriaService.getAllCustomElements(params).subscribe(data => {
                        let message = data.message;
                        if (message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (!data.elements || data.elements.length == 0) {
                                this.customToleranceWarning(saveToDb, false, record);
                            } else {
                                this.customToleranceWarning(saveToDb, true, record);
                            }
                        }
                    });
                } else {
                    this.customToleranceWarning(saveToDb, true, record);
                }
            } else {
                this.customToleranceWarning(saveToDb, true, record);
            }
        } else {
            this.customToleranceWarning(saveToDb, true, record);
        }
    }

    customToleranceWarning(saveToDb, hasElement, record) {
        if (hasElement) {
            if (saveToDb) {
                this.saveDataToDb();
            }
            this.displayToleranceWarning = false;
        } else {
            this.displayToleranceWarning = true;
            if (saveToDb && record.isApprovedByModified && record.isApprovedByModified == 'T') {
                let warningMessage = this.lang().NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA_APPROVAL;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (saveToDb) {
                let warningMessage = this.lang().NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveDataToDb();
                        }
                    });
            }
        }
    }

    checkIfNoApplies () {
        return (this.ipCommonCriteriaDomain.modifiedCritRecord.firstarticle != 'T' && this.ipCommonCriteriaDomain.modifiedCritRecord.lotByLot != 'T' && this.ipCommonCriteriaDomain.modifiedCritRecord.rework != 'T' && this.ipCommonCriteriaDomain.modifiedCritRecord.engineering != 'T');
    }

    checkIfNoMethodSpecified () {
        return !this.ipCommonCriteriaDomain.modifiedCritRecord.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.ipCommonCriteriaDomain.modifiedCritRecord.planCode == 'F' || this.ipCommonCriteriaDomain.modifiedCritRecord.planCode == '%') && (!this.ipCommonCriteriaDomain.modifiedCritRecord.percentQty || this.ipCommonCriteriaDomain.modifiedCritRecord.percentQty < 1 || Math.ceil(this.ipCommonCriteriaDomain.modifiedCritRecord.percentQty) != this.ipCommonCriteriaDomain.modifiedCritRecord.percentQty);
    }

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged, objToBeMergedWith ) {
        // TODO: Fix hlog usage - $log.info( "mergeHeaderInfoToDataToBeSaved" );
        Object.keys( objToBeMerged ).forEach( function ( key ) {
            if (key != "critCode") {
                objToBeMergedWith[key] = objToBeMerged[key];
            }
        } );
        return objToBeMergedWith;
    }

    getRequiredToolsGridList(record) {
        let params = {
            "critSn":       0,
            "critCode":     record.critCode,
            "critRev":      record.critRev,
            "businessUnit": record.businessUnit
        };
        this.ipCommonCriteriaService.getRequiredToolsGridList(params).subscribe(res => {
            if (res.message) {
                this.tipSharedService.messageDialogBoxService.show(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ipCommonCriteriaDomain.requiredToolsList = res.ipCritRequiredToolsList ? res.ipCritRequiredToolsList : [];
            }
        });
    }

    saveDataToDb () {
        // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
        let params : SaveIpCommonCriteriaRequestDTO = {
            "critRecord":           this.ipCommonCriteriaDomain.modifiedCritRecord,
            "businessUnit":         this.userData.businessUnit,
            "isCreating":           ( this.ipCommonCriteriaDomain.modifiedCritRecord.ipCommCritPk != 0 && this.ipCommonCriteriaDomain.modifiedCritRecord.ipCommCritPk > 0 ) ? false : true,
            "isUpdating":           this.ipCommonCriteriaDomain.modifiedCritRecord.ipCommCritPk > 0 ? true : false,
            "userAcceptedWarnings": this.ipCommonCriteriaDomain.userAcceptedWarnings,
            "requiredToolsList":    this.ipCommonCriteriaDomain.requiredToolsList,
            "customElement":        this.ipCommonCriteriaDomain.customDataEdited ? this.ipCommonCriteriaDomain.segmentRecord : null,
            "isReactivating":       this.ipCommonCriteriaDomain.isReactivating
        };
        return this.ipCommonCriteriaService.saveIpCommonCriteria( params ).subscribe( data =>{
            // TODO: Fix hlog usage - $log.info( "saveDataToDb result: ", data );
            let isSuccess = false;
            if ( data.message ) {
                if ( data.message == "DUPLICATE_CRITERIA_RECORD" ) {
                    let warningMessage = this.lang()[data.message];
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.preventWarningMessageClickOk(warningMessage);
                    })
                } else if ( data.message == "IP_CRIT_NOT_FOUND" ) {
                    let warningMessage = this.lang()[data.message];
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.preventWarningMessageClickOk(warningMessage);
                    })
                } else {
                    this.saveFunc = this.saveDataToDb;
                    this.handleValidationErrors( data.message );
                }
            } else {
                this.updateDmWhereUsedList();
                isSuccess = true;
                if ( params.isUpdating ) {
                    let index = this.ipCommonCriteriaDomain.criteriaGridData.indexOf( this.ipCommonCriteriaDomain.selectedListRow );
                    if ( index != -1 ) {
                        this.ipCommonCriteriaDomain.criteriaGridData[index] = data.critRecord;
                    }
                    this.ipCommonCriteriaDomain.currentGridResults[this.ipCommonCriteriaDomain.currentCritRecordIndex] = data.critRecord;
                } else {
                    this.ipCommonCriteriaDomain.currentGridResults.push( data.critRecord );
                    this.ipCommonCriteriaDomain.currentCritRecordIndex = this.ipCommonCriteriaDomain.currentGridResults.length - 1;
                }
                this.setRecord( data.critRecord);

                this.ipCommonCriteriaDomain.isReactivating = false;
                this.ipCommonCriteriaDomain.customDataEdited = false;
            }
            return isSuccess;
        } );
    }

    preventWarningMessageClickOk (warningMessage: string) {
        switch ( warningMessage ) {
            case this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING:
                setTimeout(() => this.doFocus("#critCode"), 10 );
                break;
            case this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE'):
                setTimeout(() => this.doFocus("#numberRowsPerPiece"), 10);
                break;
            default:
                break;
        }
    }
   
    softWarningMessageClickNo (self = this) {
        switch ( self.warningMessage ) {
            case self.lang().NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                break;
            default:
                this.doFocus(this.focusId);
                break;
        }
    }

    checkIfHeaderValuesEmpty () {
        if ( !this.ipCommonCriteriaDomain.headerData || ( this.isEmptyOrNull( this.ipCommonCriteriaDomain.headerData.critCode ) ) ) {
            return true;
        }
        return false;
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            let warningMessage = this.getVariMessage( message );
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.preventWarningMessageClickOk(warningMessage);
            })
        } else {
            this.warningMessage = '' ;
            // this.ipCommonCriteriaDomain.focusId = "";
            this.validData = true;
            this.ipCommonCriteriaDomain.savedDataWarningMsgs = [];
            this.ipCommonCriteriaDomain.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    self.validData = false;
                    //
                    ekey = errors[key][1];
                    str = self.lang()[ekey];
                    dkey = self.lookupObj[key];
                    errorMsg += ( str.replace( "%1%", self.lang()[dkey] ) + '\n' );
                    // if ( self.ipCommonCriteriaDomain.focusId == "" ) {
                    //     self.ipCommonCriteriaDomain.focusId = key;
                    // }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.ipCommonCriteriaDomain.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.ipCommonCriteriaDomain.savedDataWarningMsgs = [];
                let warningMessage = errorMsg;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.preventWarningMessageClickOk(warningMessage);
                })
              } else {
                // If there are Warnings, user must accept them to continue
                // if ( this.ipCommonCriteriaDomain.savedDataWarningMsgs != [] ) {
                //     this.showNextWarningMessage();
                //     // will check later
                // }
            }
        }
    }

    showNextWarningMessage () {
        if ( this.ipCommonCriteriaDomain.savedDataWarningMsgs.length ) {
            let key = this.ipCommonCriteriaDomain.savedDataWarningMsgs[0][0];
            let ekey = this.ipCommonCriteriaDomain.savedDataWarningMsgs[0][1];
            let dkey = this.lookupObj[key];

            this.ipCommonCriteriaDomain.focusId = key;
            let createWarningMessage = this.lang()[ekey];
            let warningYesNoMessage = createWarningMessage.replace( "%1%", this.lang()[dkey] );
            // angular.element( '#ipCommonCriteriaYesNoParentWarningModal' ).modal( 'show' );
            this.tipSharedService.messageDialogBoxService.show(warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if(res === this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.softWarningMessageClickNo();
                } else {
                    this.softWarningMessageClickYes();
                }
            })

            return false;
        } else {
            // $log.info( "showNextWarn-save: ", this.ipCommonCriteriaDomain.ipDto );
            this.saveFunc();
            return true;
        }
    }

    softWarningMessageClickYes (self = this) {
        switch ( self.warningYesNoMessage ) {
            case self.lang().NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                self.saveDataToDb();
                break;
            case self.lang().DELETE_RECORD_CONFIRM:
                self.deleteDataFromDb(self);
                break;
            default:
                let scope = self;
                let index = self.ipCommonCriteriaDomain.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] == scope.ipCommonCriteriaDomain.focusId;
                } );
                if ( index > -1 ) {
                    self.ipCommonCriteriaDomain.savedDataWarningMsgs.splice( index, 1 );
                    self.ipCommonCriteriaDomain.userAcceptedWarnings.push( self.ipCommonCriteriaDomain.focusId );
                }
                self.showNextWarningMessage();
                break;
        }
    }
    /*eslint-enable*/

    isEmptyOrNull ( fieldValue ) {
        if ( !fieldValue || fieldValue.trim() == "" ) {
            return true;
        }
    }

    updateButtons () {
        $( '#createNewCritButton' ).prop( 'disabled', this.ipCommonCriteriaDomain.createNewDisable );
        $( '#deleteRecordButton' ).prop( 'disabled', this.ipCommonCriteriaDomain.deleteDisable );
        $( '#saveRecordButton' ).prop( 'disabled', this.ipCommonCriteriaDomain.saveDataDisable );
        $( '#cancelRecordChangesButton' ).prop( 'disabled', this.ipCommonCriteriaDomain.saveDataDisable );
    }

    processingSpecificOrCommonCriteriaDelete(parentScope, moduleName, reqCritApproval,
        validApprovalGroup, softWarningMessageClickYes, softWarningMessageClickNo) {
        let self = this;
        let validateDeleteParams = {
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "moduleName":         moduleName,
            "validApprovalGroup": validApprovalGroup
        };
        this.ipCommonCriteriaService.validatePermissionToDelete(validateDeleteParams).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                self.tipSharedService.messageDialogBoxService
                    .show(self.getVariMessage(warningMessage), self.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (reqCritApproval != 'T' || data.isValid === true) {
                let warningMessage = self.lang().DELETE_RECORD_CONFIRM;
                self.tipSharedService.messageDialogBoxService.show(self.getVariMessage(warningMessage), self.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                            softWarningMessageClickYes(parentScope);
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            softWarningMessageClickNo(parentScope);
                        }
                    });
            } else {
                let warningMessage = self.lang().USER_NOT_ALLOWED_TO_DELETE_CRITERIA;
                self.tipSharedService.messageDialogBoxService
                    .show(self.getVariMessage(warningMessage).replace("%1%", validApprovalGroup), self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateDmWhereUsedList(): void {
        if (lodash.size(this.ipCommonCriteriaDomain.allAttachmentBarComponents)) {
            // First update all attachment bars with prevAttachGrp
            this.ipCommonCriteriaDomain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.ipCommonCriteriaDomain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp
                };
            });

            // Update specific bars
            const instructionIdx = this.ipCommonCriteriaDomain.allAttachmentBarComponents.indexOf(this.ipCommonCriteriaDomain.instructionAttachmentBar);
            if (instructionIdx !== -1) {
                this.ipCommonCriteriaDomain.allAttachmentBarSettings[instructionIdx] = {
                    ...this.ipCommonCriteriaDomain.allAttachmentBarSettings[instructionIdx],
                    attachmentGrp: this.ipCommonCriteriaDomain.modifiedCritRecord.attachmentGrp,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, this.ipCommonCriteriaDomain.modifiedCritRecord.critCode, "Criteria Instructions", null)
                };
            }

            const dmTemplateIdx = this.ipCommonCriteriaDomain.allAttachmentBarComponents.indexOf(this.ipCommonCriteriaDomain.dmTemplateAttachmentBar);
            if (dmTemplateIdx !== -1) {
                this.ipCommonCriteriaDomain.allAttachmentBarSettings[dmTemplateIdx] = {
                    ...this.ipCommonCriteriaDomain.allAttachmentBarSettings[dmTemplateIdx],
                    attachmentGrp: this.ipCommonCriteriaDomain.modifiedCritRecord.attachmentGrpTemplate,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, this.ipCommonCriteriaDomain.modifiedCritRecord.critCode, "DM Template Toolbar", null)
                };
            }

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.ipCommonCriteriaDomain.allAttachmentBarSettings,
                this.ipCommonCriteriaDomain.allAttachmentBarComponents[0].attachmentService,
                this.ipCommonCriteriaDomain.allAttachmentBarComponents[0].lang()
            );
        }
    }

    performCritValidationQuery(critCode: string): Promise<FindFormIpCommonCriteriaResponseDTO> {
        let params = this.getValidationQueryParams(critCode);
        return this.queryRecords(params);
    }

    queryRecordsForListTab(): Promise<FindFormIpCommonCriteriaResponseDTO> {
        let params = this.getQueryParams();
        return this.queryRecords(params);
    }

    queryRecords(params: QueryIpCommonCriteriaRequestDTO): Promise<FindFormIpCommonCriteriaResponseDTO> {
        return firstValueFrom(this.ipCommonCriteriaService.queryIpCommonCriteria( params )).then( data => {
            if ( data.message ) {
                let warningMessage = this.lang()[data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                return null;
            } else {
                return data;
            }
        } );
    }

    getQueryParams(): QueryIpCommonCriteriaRequestDTO {
        return {
            "businessUnit":          this.userData.businessUnit,
            "critCode":              this.ipCommonCriteriaDomain.query.critCode,
            "skillLevel":            this.ipCommonCriteriaDomain.query.skillLevel,
            "accountabilityType":    this.ipCommonCriteriaDomain.query.accountabilityType,
            "defectLocation":        this.ipCommonCriteriaDomain.query.defectLocation,
            "referenceLocation":     this.ipCommonCriteriaDomain.query.referenceLocation,
            "critDate":              this.ipCommonCriteriaDomain.query.critDate ? dateToFrmtDate( this.ipCommonCriteriaDomain.query.critDate ) : null,
            "whoModified":           this.ipCommonCriteriaDomain.query.whoModified,
            "critStatus":            this.ipCommonCriteriaDomain.query.critStatus,
            "requireRevision":       this.ipCommonCriteriaDomain.query.revisionRequired,
            "approvedBy":            this.ipCommonCriteriaDomain.query.approvedBy,
            "completedBy":           this.ipCommonCriteriaDomain.query.completedBy,
            "critDesc":              this.ipCommonCriteriaDomain.query.critDesc,
            "classification":        this.ipCommonCriteriaDomain.query.classification,
            "prvntIfPriorCritIncmp": this.ipCommonCriteriaDomain.query.prvntIfPriorCritIncmp == true ? "T" : (this.ipCommonCriteriaDomain.query.prvntIfPriorCritIncmp == false ? 'F' : this.ipCommonCriteriaDomain.query.prvntIfPriorCritIncmp),
            "approved":              this.ipCommonCriteriaDomain.query.approved == true ? "T" : (this.ipCommonCriteriaDomain.query.approved == false ? 'F' : this.ipCommonCriteriaDomain.query.approved),
            "completed":             this.ipCommonCriteriaDomain.query.completed == true ? "T" : (this.ipCommonCriteriaDomain.query.completed == false ? 'F' : this.ipCommonCriteriaDomain.query.completed),
            "dateApproved":          this.ipCommonCriteriaDomain.query.dateApproved ? dateToFrmtDate( this.ipCommonCriteriaDomain.query.dateApproved ) : this.ipCommonCriteriaDomain.query.dateApproved,
            "dateCompleted":         this.ipCommonCriteriaDomain.query.dateCompleted ? dateToFrmtDate( this.ipCommonCriteriaDomain.query.dateCompleted ) : this.ipCommonCriteriaDomain.query.dateCompleted,
            "machineDataDeviceId":   this.ipCommonCriteriaDomain.query.deviceId,
            "queryLbu":              this.ipCommonCriteriaDomain.usingChildren
        };
    }

    getValidationQueryParams(critCode): QueryIpCommonCriteriaRequestDTO {
        return {
            "businessUnit":         this.userData.businessUnit,
            "critCode":             critCode,
            "getInactiveRecord":    "T",
            "queryLbu":             this.ipCommonCriteriaDomain.usingChildren

        }
    }
}
