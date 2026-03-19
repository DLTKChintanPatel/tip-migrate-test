import { Router } from '@angular/router';
import { signal } from '@angular/core';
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

    // Reactive property (used in template)
    readonly displayToleranceWarning = signal<boolean>(false);

    // Non-reactive controller properties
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

        this.ipCommonCriteriaDomain.setRequiredToolsList([]);
        this.ipCommonCriteriaDomain.setRequiredToolChanged(false);
        this.ipCommonCriteriaDomain.setAllAttachmentBarComponents([]);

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
        this.ipCommonCriteriaDomain.setModifiedCritRecord({});
        this.ipCommonCriteriaDomain.setSelectedListRow(record);
        this.ipCommonCriteriaDomain.setRecordCreationInProcess(false);
        this.ipCommonCriteriaDomain.setIsReactivating(false);
        this.setScreenDisables();
        this.updateButtons();
        this.updateHeaderInfo( record );
        this.updateTextRevision();
        this.checkCustomTolerance();
        this.ipCommonCriteriaDomain.dispatchEvent( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    setScreenDisables () {
        this.ipCommonCriteriaDomain.setDeleteDisable(this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E' || this.ipCommonCriteriaDomain.getSelectedListRow().businessUnit != this.userData.businessUnit);
        this.ipCommonCriteriaDomain.setCreateNewDisable(this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E');
    }

    updateTextRevision () {
        const selectedRow = this.ipCommonCriteriaDomain.getSelectedListRow();
        if ( selectedRow && Object.keys(selectedRow).length > 0 ) {
            selectedRow.isReviewTextRevised = 'F';
            selectedRow.isInstTextRevised = 'F';
            this.ipCommonCriteriaDomain.setSelectedListRow(selectedRow);
        }
    }

    dataChangedParentClass () {
        this.ipCommonCriteriaDomain.setSaveDataDisable(false);
        this.ipCommonCriteriaDomain.setCreateNewDisable(true);
        this.ipCommonCriteriaDomain.setDeleteDisable(true);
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
        this.ipCommonCriteriaDomain.setHeaderData({
            critCode: critRecord ? critRecord.critCode : "",
            critStatus: critRecord ? critRecord.critStatus : "",
            businessUnit: critRecord ? critRecord.businessUnit : ""
        });
    }

    isSaveDisabled () {
        return this.ipCommonCriteriaDomain.getSaveDataDisable() || this.ipCommonCriteriaDomain.getRequiredToolChanged();
    }

    checkIfUnsavedDataAvailable () {
        this.ipCommonCriteriaDomain.dispatchEvent( 'UPDATE_DOMAIN_OBJ' );
        const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
        if ( modifiedRecord && Object.keys( modifiedRecord ).length > 0 ) {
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
            const currentGridResults = this.ipCommonCriteriaDomain.getCurrentGridResults();
            const currentIndex = this.ipCommonCriteriaDomain.getCurrentCritRecordIndex();
            if ( currentGridResults && currentGridResults.length > 1 && currentIndex > 0 ) {
                this.ipCommonCriteriaDomain.setCurrentCritRecordIndex(currentIndex - 1);
                this.setRecord( currentGridResults[currentIndex - 1] );
            }
        }
    }

    nextRecord () {
        // TODO: Fix hlog usage - $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            const currentGridResults = this.ipCommonCriteriaDomain.getCurrentGridResults();
            const currentIndex = this.ipCommonCriteriaDomain.getCurrentCritRecordIndex();
            if ( currentGridResults && currentGridResults.length > 1 && currentIndex < currentGridResults.length - 1 ) {
                this.ipCommonCriteriaDomain.setCurrentCritRecordIndex(currentIndex + 1);
                this.setRecord( currentGridResults[currentIndex + 1] );
            }
        }
    }

    firstRecord () {
        // TODO: Fix hlog usage - $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            const currentGridResults = this.ipCommonCriteriaDomain.getCurrentGridResults();
            if ( currentGridResults && currentGridResults.length > 1 ) {
                this.ipCommonCriteriaDomain.setCurrentCritRecordIndex(0);
                this.setRecord( currentGridResults[0] );
            }
        }
    }

    lastRecord () {
        // TODO: Fix hlog usage - $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            const currentGridResults = this.ipCommonCriteriaDomain.getCurrentGridResults();
            if ( currentGridResults && currentGridResults.length > 1 ) {
                const lastIndex = currentGridResults.length - 1;
                this.ipCommonCriteriaDomain.setCurrentCritRecordIndex(lastIndex);
                this.setRecord( currentGridResults[lastIndex]);
            }
        }
    }

    createNewCrit () {
        this.ipCommonCriteriaDomain.setDoCreateNew(true);
        this.displayToleranceWarning.set(false);
        this.ipCommonCriteriaDomain.setIsReactivating(false);
        this.ipCommonCriteriaDomain.dispatchEvent( 'CREATE_NEW_CRIT' );
        this.navigate(['/app/ipcommoncriteria/ipcommoncriteriadetail'], {});
    }

    deleteRecord () {
        const selectedRow = this.ipCommonCriteriaDomain.getSelectedListRow();
        if ( !this.ipCommonCriteriaDomain.getDeleteDisable() && !this.ipCommonCriteriaDomain.getRecordCreationInProcess() && selectedRow && Object.keys(selectedRow).length > 0 ) {
             this.warningYesNoMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.processingSpecificOrCommonCriteriaDelete(this, 'IP', this.ipCommonCriteriaDomain.ipSetup.reqCritApproval, this.ipCommonCriteriaDomain.ipSetup.approvalGroup,
                this.softWarningMessageClickYes, this.softWarningMessageClickNo);
        }
    }

    deleteDataFromDb (self = this) {
        const selectedRow = self.ipCommonCriteriaDomain.getSelectedListRow();
        if ( !self.ipCommonCriteriaDomain.getDeleteDisable() && !self.ipCommonCriteriaDomain.getRecordCreationInProcess() && selectedRow && Object.keys(selectedRow).length > 0 ) {
            let params = {
                "critCode":     selectedRow.critCode,
                "businessUnit": selectedRow.businessUnit
            };
            self.ipCommonCriteriaService.deleteIpCommonCriteria( params ).subscribe( data => {
                if ( data.message ) {
                    let warningMessage = self.lang()[data.message] || data.message;
                    this.focusId = "";
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                } else {
                    const criteriaGridData = self.ipCommonCriteriaDomain.getCriteriaGridData();
                    if ( criteriaGridData && criteriaGridData.length > 0 ) {
                        let rowIndex = criteriaGridData.indexOf( selectedRow );
                        if ( rowIndex > -1 ) {
                            const newGridData = [...criteriaGridData];
                            newGridData.splice( rowIndex, 1 );
                            self.ipCommonCriteriaDomain.setCriteriaGridData(newGridData);
                        }
                    }
                    const currentGridResults = self.ipCommonCriteriaDomain.getCurrentGridResults();
                    if ( currentGridResults && currentGridResults.length > 0 ) {
                        let rowIndex = currentGridResults.indexOf( selectedRow );
                        if ( rowIndex > -1 ) {
                            const newCurrentResults = [...currentGridResults];
                            newCurrentResults.splice( rowIndex, 1 );
                            self.ipCommonCriteriaDomain.setCurrentGridResults(newCurrentResults);
                        }
                    }
                    self.ipCommonCriteriaDomain.setSelectedListRow({});
                    self.ipCommonCriteriaDomain.setModifiedCritRecord({});
                    self.updateHeaderInfo();
                    self.ipCommonCriteriaDomain.dispatchEvent( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
                    console.log( "GOING TO LIST!" );
                    this.navigate(['/app/ipcommoncriteria/ipcommoncriterialist'], {});
                }
            } );
        }
    }

    cancelRecordChanges () {
       TipAttachmentBarComponent.cancelAttachmentBars(this.ipCommonCriteriaDomain.getAllAttachmentBarComponents()).then(() => {
            this.ipCommonCriteriaDomain.setModifiedCritRecord({});
            this.ipCommonCriteriaDomain.setSaveDataDisable(true);
            this.ipCommonCriteriaDomain.setCreateNewDisable(false);
            this.ipCommonCriteriaDomain.setDeleteDisable(false);
            this.ipCommonCriteriaDomain.setRecordCreationInProcess(false);
            this.ipCommonCriteriaDomain.setIsReactivating(false);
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
        TipAttachmentBarComponent.saveAttachmentBars(this.ipCommonCriteriaDomain.getAllAttachmentBarComponents()).then(() => {
            this.ipCommonCriteriaDomain.dispatchEvent( 'UPDATE_DOMAIN_OBJ' );
            const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
            if ( modifiedRecord && Object.keys(modifiedRecord).length > 0 ) {
                modifiedRecord.instText = this.removeHeadAndBodyTagsFromHTML( modifiedRecord.instText );
                modifiedRecord.reviewText = this.removeHeadAndBodyTagsFromHTML( modifiedRecord.reviewText );
                this.ipCommonCriteriaDomain.setModifiedCritRecord(modifiedRecord);

                if ( this.ipCommonCriteriaDomain.getRecordCreationInProcess() ) {
                    this.mergeHeaderInfoToDataToBeSaved( this.ipCommonCriteriaDomain.getHeaderData(), modifiedRecord );
                    if ( !modifiedRecord.critCode || modifiedRecord.critCode.trim() == '' ) {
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
                    if (modifiedRecord.planCode == 'F') {
                        warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_QUANTITY;
                    } else {
                        warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                    }
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.preventWarningMessageClickOk(warningMessage);
                    });
                    return;
                }
                if (modifiedRecord.preloadQtyType == 'S' && (!modifiedRecord.numberRowsPerPiece || modifiedRecord.numberRowsPerPiece < 1)) {
                    let warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.preventWarningMessageClickOk(warningMessage);
                    })
                    return;
                }
                this.ipCommonCriteriaDomain.setUserAcceptedWarnings([]);
                this.checkCustomTolerance(true);
            }
        });
    }

    checkCustomTolerance(saveToDb?: boolean) {
        let record: any = {};
        const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
        if (saveToDb == true || (modifiedRecord && modifiedRecord.toleranceType)) {
            record = modifiedRecord;
        } else {
            record = this.ipCommonCriteriaDomain.getSelectedListRow();
        }
        if (!record || Object.keys(record).length === 0) {
            return;
        }
        if (record.toleranceType == "C") {
            if (!this.ipCommonCriteriaDomain.getCustomDataEdited()) {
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
            this.displayToleranceWarning.set(false);
        } else {
            this.displayToleranceWarning.set(true);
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
        const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
        return (modifiedRecord.firstarticle != 'T' && modifiedRecord.lotByLot != 'T' && modifiedRecord.rework != 'T' && modifiedRecord.engineering != 'T');
    }

    checkIfNoMethodSpecified () {
        const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
        return !modifiedRecord.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
        return (modifiedRecord.planCode == 'F' || modifiedRecord.planCode == '%') && (!modifiedRecord.percentQty || modifiedRecord.percentQty < 1 || Math.ceil(modifiedRecord.percentQty) != modifiedRecord.percentQty);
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
                this.ipCommonCriteriaDomain.setRequiredToolsList(res.ipCritRequiredToolsList ? res.ipCritRequiredToolsList : []);
            }
        });
    }

    saveDataToDb () {
        // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
        const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();

        // FIX: Convert any boolean T/F fields to "T"/"F" strings
        // Database expects 1-character strings, but tipTrueFalseValue directive sometimes leaves them as booleans
        const booleanFields = [
            'toolNumbersRequired',
            'measurementReq',
            'firstarticle',
            'lotByLot',
            'engineering',
            'rework',
            'allowAttributeSpecs',
            'requireRevision',
            'isReviewTextRevised',
            'prvntIfPriorCritIncmp',
            'machineCapable',
            'isInstTextRevised'
        ];

        booleanFields.forEach(fieldName => {
            if (modifiedRecord[fieldName] !== undefined && modifiedRecord[fieldName] !== null) {
                if (typeof modifiedRecord[fieldName] === 'boolean') {
                    modifiedRecord[fieldName] = modifiedRecord[fieldName] ? "T" : "F";
                }
            }
        });

        // FIX: accountability field cannot be empty string - must be a valid 1-char value
        // Default to 'P' (Product) if empty
        if (modifiedRecord.accountability === '' || modifiedRecord.accountability === null || modifiedRecord.accountability === undefined) {
            modifiedRecord.accountability = 'P';
        }

        let params : SaveIpCommonCriteriaRequestDTO = {
            "critRecord":           modifiedRecord,
            "businessUnit":         this.userData.businessUnit,
            "isCreating":           ( modifiedRecord.ipCommCritPk != 0 && modifiedRecord.ipCommCritPk > 0 ) ? false : true,
            "isUpdating":           modifiedRecord.ipCommCritPk > 0 ? true : false,
            "userAcceptedWarnings": this.ipCommonCriteriaDomain.getUserAcceptedWarnings(),
            "requiredToolsList":    this.ipCommonCriteriaDomain.getRequiredToolsList(),
            "customElement":        this.ipCommonCriteriaDomain.getCustomDataEdited() ? this.ipCommonCriteriaDomain.getSegmentRecord() : null,
            "isReactivating":       this.ipCommonCriteriaDomain.getIsReactivating()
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
                    const criteriaGridData = this.ipCommonCriteriaDomain.getCriteriaGridData();
                    const selectedRow = this.ipCommonCriteriaDomain.getSelectedListRow();
                    let index = criteriaGridData.indexOf( selectedRow );
                    if ( index != -1 ) {
                        const newGridData = [...criteriaGridData];
                        newGridData[index] = data.critRecord;
                        this.ipCommonCriteriaDomain.setCriteriaGridData(newGridData);
                    }
                    const currentGridResults = this.ipCommonCriteriaDomain.getCurrentGridResults();
                    const currentIndex = this.ipCommonCriteriaDomain.getCurrentCritRecordIndex();
                    const newCurrentResults = [...currentGridResults];
                    newCurrentResults[currentIndex] = data.critRecord;
                    this.ipCommonCriteriaDomain.setCurrentGridResults(newCurrentResults);
                } else {
                    const currentGridResults = this.ipCommonCriteriaDomain.getCurrentGridResults();
                    const newCurrentResults = [...currentGridResults, data.critRecord];
                    this.ipCommonCriteriaDomain.setCurrentGridResults(newCurrentResults);
                    this.ipCommonCriteriaDomain.setCurrentCritRecordIndex(newCurrentResults.length - 1);
                }
                this.setRecord( data.critRecord);

                this.ipCommonCriteriaDomain.setIsReactivating(false);
                this.ipCommonCriteriaDomain.setCustomDataEdited(false);
            }
            return isSuccess;
        }, error => {
            // Show error to user
            const errorMessage = error.error?.message || error.message || 'An error occurred while saving.';
            this.tipSharedService.messageDialogBoxService.show(errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        const headerData = this.ipCommonCriteriaDomain.getHeaderData();
        if ( !headerData || Object.keys(headerData).length === 0 || ( this.isEmptyOrNull( headerData.critCode ) ) ) {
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
            this.ipCommonCriteriaDomain.setSavedDataWarningMsgs([]);
            this.ipCommonCriteriaDomain.setUserAcceptedWarnings([]);

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";
            const tempWarningMsgs = [];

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
                    tempWarningMsgs.push( pair );
                }
            } );

            self.ipCommonCriteriaDomain.setSavedDataWarningMsgs(tempWarningMsgs);

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.ipCommonCriteriaDomain.setSavedDataWarningMsgs([]);
                let warningMessage = errorMsg;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.preventWarningMessageClickOk(warningMessage);
                })
              } else {
                // If there are Warnings, user must accept them to continue
                // if ( this.ipCommonCriteriaDomain.getSavedDataWarningMsgs().length > 0 ) {
                //     this.showNextWarningMessage();
                //     // will check later
                // }
            }
        }
    }

    showNextWarningMessage () {
        const savedWarnings = this.ipCommonCriteriaDomain.getSavedDataWarningMsgs();
        if ( savedWarnings.length ) {
            let key = savedWarnings[0][0];
            let ekey = savedWarnings[0][1];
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
                const savedWarnings = self.ipCommonCriteriaDomain.getSavedDataWarningMsgs();
                let index = savedWarnings.findIndex( function ( element ) {
                    return element[0] == scope.ipCommonCriteriaDomain.focusId;
                } );
                if ( index > -1 ) {
                    const newWarnings = [...savedWarnings];
                    newWarnings.splice( index, 1 );
                    self.ipCommonCriteriaDomain.setSavedDataWarningMsgs(newWarnings);

                    const acceptedWarnings = self.ipCommonCriteriaDomain.getUserAcceptedWarnings();
                    self.ipCommonCriteriaDomain.setUserAcceptedWarnings([...acceptedWarnings, self.ipCommonCriteriaDomain.focusId]);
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
        $( '#createNewCritButton' ).prop( 'disabled', this.ipCommonCriteriaDomain.getCreateNewDisable() );
        $( '#deleteRecordButton' ).prop( 'disabled', this.ipCommonCriteriaDomain.getDeleteDisable() );
        $( '#saveRecordButton' ).prop( 'disabled', this.ipCommonCriteriaDomain.getSaveDataDisable() );
        $( '#cancelRecordChangesButton' ).prop( 'disabled', this.ipCommonCriteriaDomain.getSaveDataDisable() );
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
        const allAttachmentBarComponents = this.ipCommonCriteriaDomain.getAllAttachmentBarComponents();
        if (lodash.size(allAttachmentBarComponents)) {
            // First update all attachment bars with prevAttachGrp
            const allAttachmentBarSettings = this.ipCommonCriteriaDomain.getAllAttachmentBarSettings();
            const newSettings = [...allAttachmentBarSettings];

            allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                newSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp
                };
            });

            // Update specific bars
            const instructionBar = this.ipCommonCriteriaDomain.getInstructionAttachmentBar();
            const instructionIdx = allAttachmentBarComponents.indexOf(instructionBar);
            const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
            if (instructionIdx !== -1) {
                newSettings[instructionIdx] = {
                    ...newSettings[instructionIdx],
                    attachmentGrp: modifiedRecord.attachmentGrp,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, modifiedRecord.critCode, "Criteria Instructions", null)
                };
            }

            const dmTemplateBar = this.ipCommonCriteriaDomain.getDmTemplateAttachmentBar();
            const dmTemplateIdx = allAttachmentBarComponents.indexOf(dmTemplateBar);
            if (dmTemplateIdx !== -1) {
                newSettings[dmTemplateIdx] = {
                    ...newSettings[dmTemplateIdx],
                    attachmentGrp: modifiedRecord.attachmentGrpTemplate,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, modifiedRecord.critCode, "DM Template Toolbar", null)
                };
            }

            this.ipCommonCriteriaDomain.setAllAttachmentBarSettings(newSettings);

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                newSettings,
                allAttachmentBarComponents[0].attachmentService,
                allAttachmentBarComponents[0].lang()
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
        const query = this.ipCommonCriteriaDomain.getQuery();
        return {
            "businessUnit":          this.userData.businessUnit,
            "critCode":              query.critCode,
            "skillLevel":            query.skillLevel,
            "accountabilityType":    query.accountabilityType,
            "defectLocation":        query.defectLocation,
            "referenceLocation":     query.referenceLocation,
            "critDate":              query.critDate ? dateToFrmtDate( query.critDate ) : null,
            "whoModified":           query.whoModified,
            "critStatus":            query.critStatus,
            "requireRevision":       query.revisionRequired,
            "approvedBy":            query.approvedBy,
            "completedBy":           query.completedBy,
            "critDesc":              query.critDesc,
            "classification":        query.classification,
            "prvntIfPriorCritIncmp": query.prvntIfPriorCritIncmp == true ? "T" : (query.prvntIfPriorCritIncmp == false ? 'F' : query.prvntIfPriorCritIncmp),
            "approved":              query.approved == true ? "T" : (query.approved == false ? 'F' : query.approved),
            "completed":             query.completed == true ? "T" : (query.completed == false ? 'F' : query.completed),
            "dateApproved":          query.dateApproved ? dateToFrmtDate( query.dateApproved ) : query.dateApproved,
            "dateCompleted":         query.dateCompleted ? dateToFrmtDate( query.dateCompleted ) : query.dateCompleted,
            "machineDataDeviceId":   query.deviceId,
            "queryLbu":              this.ipCommonCriteriaDomain.getUsingChildren()
        };
    }

    getValidationQueryParams(critCode): QueryIpCommonCriteriaRequestDTO {
        return {
            "businessUnit":         this.userData.businessUnit,
            "critCode":             critCode,
            "getInactiveRecord":    "T",
            "queryLbu":             this.ipCommonCriteriaDomain.getUsingChildren()

        }
    }
}
