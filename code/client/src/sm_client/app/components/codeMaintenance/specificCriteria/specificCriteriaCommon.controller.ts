import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import BaseComponentController from '../../baseComponent.controller';
import { SpecificCriteriaDomain } from './specificCriteria.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SaveIpCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveIpCriteriaRequestDTO.model';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/ipCriteria.model';
import * as lodash from 'lodash';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { IpCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaReqToolListRequestDTO.model';
import { SaveMultipleIpSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveMultipleIpSpecCritRequestDTO.model';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { SpecificCriteriaService } from './specificCriteria.service';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
 
export class SpecificCriteriaCommonController extends BaseComponentController {
    domain: SpecificCriteriaDomain;
    messageDialogBoxService: MessageDialogBoxService;
    dateTypes: string[];
    specificCriteriaService: SpecificCriteriaService;
    instructionAttachmentBar: TipAttachmentBarComponent;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;
    visibleAttachmentBar: TipAttachmentBarComponent;
    displayToleranceWarning: boolean;
    validData: boolean;
    lookupObj: { partNumber: string; operationCode: string; processCode: string; };
    inspectionLevelDisable: boolean;
    readOnly: boolean;

    constructor(name: string, specificCriteriaDomain: SpecificCriteriaDomain, tipSharedService: TipSharedService, specificCriteriaService: any, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
        this.domain = specificCriteriaDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.specificCriteriaService = specificCriteriaService;
        this.dateTypes = ['dateRevised', 'dateApproved', 'dateCompleted', 'critDate', 'dateExpires'];
        this.lookupObj = {
            partNumber:    "PART_NUMBER",
            operationCode: "OPERATION_CODE",
            processCode:   "PROCESS_CODE"
        };
        this.domain.disableCopyHeader = true;
    }

    setAttachmentBarsInCommon(instructionAttachmentBar: TipAttachmentBarComponent, dmTemplateAttachmentBar: TipAttachmentBarComponent, visibleAttachmentBar: TipAttachmentBarComponent) {
        this.instructionAttachmentBar = instructionAttachmentBar;
        this.dmTemplateAttachmentBar = dmTemplateAttachmentBar;
        this.visibleAttachmentBar = visibleAttachmentBar;
    }

    convertDataForServer(record: any) {
        for (let dateType of this.dateTypes) {
            record[dateType] = record[dateType] ? dateToFrmtDate(record[dateType]) : null;
        }
    }

    getRequiredToolsGridList(record: IpCriteria) {
        if (!isNullOrEmpty(record.businessUnit)) {
            let params: IpCriteriaReqToolListRequestDTO = {
                "critSn":       record.critSn,
                "critCode":     record.critCode,
                "critRev":      record.critRev,
                "businessUnit": record.businessUnit
            };
            this.specificCriteriaService.getIpCriteriaReqToolList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.requiredToolsList = data.ipCritRequiredToolsList ? data.ipCritRequiredToolsList : [];
                }
            });
        }
    }

    saveRecord () {
        if ( this.domain.record ) {
            this.domain.record.instText = this.removeHeadAndBodyTagsFromHTML( this.domain.record.instText );
            this.domain.record.reviewText = this.removeHeadAndBodyTagsFromHTML( this.domain.record.reviewText );
            if (!this.inspectionLevelDisable && isNullOrEmpty(this.domain.record.inspectionLevel)) {
                this.showMessageBox("ENTER_VALID_INSPECTION_LEVEL", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus('inspectionLevel');
                }); 
                return;
            }
            if ( this.domain.isNewRecord() ) {
                this.mergeHeaderInfoToDataToBeSaved( this.domain.record, this.domain.record );
                if ( !this.domain.record.critCode || this.domain.record.critCode.trim() == '' ) {
                    let warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                    return;
                } else if (this.checkIfNoMethodSpecified()) {
                    let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                    return;
                } else if (this.checkIfNoQuantityOrPercentageSpecified()) {
                    let warningMessage = "";
                    if (this.domain.record.planCode == 'F') {
                        warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
                    } else {
                        warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                    }
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage, true);
                    });
                    return;
                } else if ( this.checkIfHeaderValuesEmpty() ) {
                    let warningMessage = this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveDataToDb();
                        } else {
                            this.handleFocus(warningMessage);
                        }
                    });
                    return;
                }
            } else {
                if (this.checkIfNoMethodSpecified()) {
                    let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                    return;
                }
                if (this.checkIfNoQuantityOrPercentageSpecified()) {
                    let warningMessage = "";
                    if (this.domain.record.planCode == 'F') {
                        warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
                    } else {
                        warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                    }
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleFocus(warningMessage);
                    });
                    return;
                }
            }
            if (this.domain.record.preloadQtyType == 'S' && (!this.domain.record.numberRowsPerPiece || this.domain.record.numberRowsPerPiece < 1)) {
                let warningMessage = this.vari[0].PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
                return;
            }
            this.domain.userAcceptedWarnings = [];
            this.checkCustomTolerance(true);
        }
    }

    removeHeadAndBodyTagsFromHTML ( memoText: string ) {
        let htmlText = memoText;
        // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged: IpCriteria, objToBeMergedWith: IpCriteria ) {
        // TODO: Fix hlog usage - $log.info( "mergeHeaderInfoToDataToBeSaved" );
        Object.keys( objToBeMerged ).forEach( function ( key ) {
            objToBeMergedWith[key] = objToBeMerged[key];
        } );
        return objToBeMergedWith;
    }

    checkIfNoMethodSpecified () {
        return !this.domain.record.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.domain.record.planCode == 'F' || this.domain.record.planCode == '%') && (!this.domain.record.percentQty || this.domain.record.percentQty < 1 || Math.ceil(this.domain.record.percentQty) != this.domain.record.percentQty);
    }

    checkIfHeaderValuesEmpty () {
        if ( !this.domain.record || ( isNullOrEmpty( this.domain.record.partNumber ) && isNullOrEmpty( this.domain.record.operationCode )
            && isNullOrEmpty( this.domain.record.customerNumber ) && isNullOrEmpty( this.domain.record.partRevision ) &&
            isNullOrEmpty( this.domain.record.processCode ) && isNullOrEmpty( this.domain.record.stepOrder ) &&
            isNullOrEmpty( this.domain.record.stepOrderSub ) ) ) {
            return true;
        }
        return false;
    }

    checkCustomTolerance(saveToDb: boolean) {
        let record: IpCriteria = {};
        if (saveToDb == true || (this.domain.record && this.domain.record.toleranceType)) {
            record = this.domain.record;
        } else {
            record = this.domain.getCurrentSelectedRecord();
        }
        if (!record) {
            return;
        }
        if (record.toleranceType == "C") {
            if (!this.domain.customDataEdited) {
                let params: CustomElementGetRequestDTO = {
                    "moduleFk":   record.ipCriteriaPk,
                    "moduleRev":  record.critRev,
                    "moduleName": "IPS",
                };
                if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                    return this.specificCriteriaService.getAllCustomElements(params).subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    customToleranceWarning(saveToDb: boolean, hasElement: boolean, record: IpCriteria) {
        if (hasElement) {
            if (saveToDb) {
                this.saveDataToDb();
            }
            this.displayToleranceWarning = false;
        } else {
            this.displayToleranceWarning = true;
            if (saveToDb && record.isApprovedByModified && record.isApprovedByModified == 'T') {
                let warningMessage = this.vari[0].NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA_APPROVAL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (saveToDb) {
                let warningMessage = this.vari[0].NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveDataToDb();
                        }
                    });
            }
        }
    }

    saveAttachmentAndDataToDb() {
        TipAttachmentBarComponent.saveAttachmentBars([this.instructionAttachmentBar, this.dmTemplateAttachmentBar, this.visibleAttachmentBar])
            .then(() => {
                this.saveDataToDb();
            });
    }

    saveDataToDb () {
        if (this.domain.charDimPropertiesChanged) {
            this.prepareCharDimPropertiesForDB();
        }
        // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
        if (this.domain.record.ipCriteriaPk == 0 && this.domain.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.record.partNumber);
        }
        if (this.domain.record.ipCriteriaPk == 0 && this.domain.record.customerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.record.customerNumber);
        }
        let recordCopy: IpCriteria = lodash.cloneDeep(this.domain.record);
        recordCopy.requiredToolsList = this.domain.requiredToolsList;
        recordCopy.instText = this.domain.memoText;
        this.convertDataForServer(recordCopy);
		this.saveData(recordCopy, false);
    }

	saveData(record: IpCriteria, isReactivating?: boolean): Promise<boolean> {
		let params: SaveIpCriteriaRequestDTO = {
            "critRecord":           record,
            "businessUnit":         this.userData.businessUnit,
            "isCreating":           this.domain.isNewRecord(),
            "isUpdating":           record.ipCriteriaPk > 0 ? true : false,
            "userAcceptedWarnings": this.domain.userAcceptedWarnings,
            "customElement":        this.domain.customDataEdited ? this.domain.segmentRecord : null,
			"isReactivating":		isReactivating
        };
        return firstValueFrom(this.specificCriteriaService.saveIpCriteriaRecord(params)).then(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateExportLicense: ', data);
                let messages = ['IP_CRIT_EXIST', 'IP_CRIT_NOT_FOUND'];
                if (data.message) {
                    if (messages.includes(data.message)) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.handleFocus(warningMessage);
                        });
                    } else {
                        this.handleValidationErrors( data.message, this.saveDataToDb);
                    }

					return false;
                } else if (!isReactivating) {
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                    this.domain.currentSelectedRecord = data.critRecord;
                    this.domain.copycurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.updateRecordInGrid(data.critRecord, this.filterBy.bind(this));
                    this.domain.clearFlags();
                    this.changeRecordTo(data.critRecord);
                    this.domain.customDataEdited = false
                }

				return true;
            });
	}

    filterBy(record: IpCriteria, item: IpCriteria) {
        return item.ipCriteriaPk == record.ipCriteriaPk;
    }

    prepareCharDimPropertiesForDB() {
        this.domain.charDimPropertiesChanged = false;
        let charDimProperties: { dimXMax?: any; dimXMin?: any; dimYMax?: any; dimYMin?: any; };
        if (isNullOrEmpty(this.domain.record.charDimensionProperties)) {
            charDimProperties = {};
        } else {
            charDimProperties = JSON.parse(this.domain.record.charDimensionProperties);
        }
        if (this.domain.record.toleranceType == "P") {
            charDimProperties.dimXMax = this.domain.charDimProperties.dimXMax;
            charDimProperties.dimXMin = this.domain.charDimProperties.dimXMin;
            charDimProperties.dimYMax = this.domain.charDimProperties.dimYMax;
            charDimProperties.dimYMin = this.domain.charDimProperties.dimYMin;
        }
        this.domain.record.charDimensionProperties = JSON.stringify(charDimProperties);
    }

    handleValidationErrors (message: string, callbackFunc: Function) {
        let errors;
        let isJson = true;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.handleFocus(warningMessage);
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
                if ( valType == 'V' || valType == 'N') {
                    this.validData = false;
                    //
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
                let warningMessage = this.vari[0][errorMsg] ? this.vari[0][errorMsg] : errorMsg;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                // If there are Warnings, user must accept them to continue
                this.showNextWarningMessage(callbackFunc);
            }
        }
    }

    showNextWarningMessage (callbackFunc: Function) {
        if (this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.lookupObj[key];

            this.domain.focusId = key;
            let warningMessage = this.vari[0][ekey];
            warningMessage = warningMessage.replace("%1%", this.vari[0][dkey]);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.handleFocus(warningMessage);
                    } else {
                        this.domain.savedDataWarningMsgs.shift();
                        this.domain.userAcceptedWarnings.push( this.domain.focusId );
                        this.showNextWarningMessage(callbackFunc);
                    }
                });
            return false;
        } else {
            if(callbackFunc != null) {
                callbackFunc.call(this);
            } else {
                this.saveDataToDb();
            }
            return true;
        }
    }

    handleFocus(warningMessage: string, yesNo: boolean=false, callbackFunc: Function = null) {
        switch ( warningMessage ) {
            case this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING:
                this.doFocus('critCode');
                break;
            case this.vari[0].IP_CRIT_EXIST:
                this.doFocus('operationCode');
                break;
            case this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE'):
                this.doFocus('numberRowsPerPiece');
                break;
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                this.domain.userAcceptedWarnings = [];
                break;
            case this.vari[0].DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA:
                if (yesNo) {
                    // User clicked YES - save criteria and reinitialize wizard
                    this.createCritFromWizard();
                }
                // If user clicked NO, do nothing - the component will handle reinitialization
                break;
            case this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA:
                if (yesNo) {
                    // User clicked YES - close wizard without saving
                    hideModal('#copyWizardModal');
                }
                // If user clicked NO, do nothing - stay on the wizard
                break;
            default:
                if (yesNo) {
                    let index = this.domain.savedDataWarningMsgs.findIndex( element => {
                        return element[0] == this.domain.focusId;
                    } );
                    if ( index > -1 ) {
                        this.domain.savedDataWarningMsgs.splice( index, 1 );
                        this.domain.userAcceptedWarnings.push( this.domain.focusId );
                    }
                    this.showNextWarningMessage(callbackFunc);
                    break;
                }
        }
    }

    createCritFromWizard() {
        let params: SaveMultipleIpSpecCritRequestDTO = {
            "ipCritList":   this.domain.newSpecCritList,
            "businessUnit": this.userData.businessUnit
        };
        this.specificCriteriaService.createMultipleIpCriteriaFromCopyWiz(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                this.domain.isCritCreated = true;
            }
        });
    }

    changeRecordTo(record: IpCriteria) {
        this.domain.record = record ? lodash.cloneDeep(record) : {};
        this.recordChanged(this.domain.record);
    }

    recordChanged(record: IpCriteria) {
        this.domain.record = record;
        this.domain.viewOnly = this.domain.isViewOnly() || (this.objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    updateRecordInGrid(record: any, filterBy: Function) {
        this.domain.setCurrentSelectedRecord(record);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            originalGridData[index] = record;
        } else {
            originalGridData.push(record);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            currentGridResults[index] = record;
        } else {
            currentGridResults.push(record);
            this.domain.setCurrentRecordIndex(currentGridResults.length-1);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }
    
    copyHeaderFromCurrentRecord(prevRecord: IpCriteria) {
        this.domain.record.operationCode = prevRecord.operationCode;
        this.domain.record.partNumber = prevRecord.partNumber;
        this.domain.record.processCode = prevRecord.processCode;
        this.domain.record.stepOrder = prevRecord.stepOrder;
        this.domain.record.stepOrderSub = prevRecord.stepOrderSub;
        this.domain.record.partRevision = prevRecord.partRevision;
        this.domain.record.customerNumber = prevRecord.customerNumber;
    }
}
