import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import BaseComponentController from '../../baseComponent.controller';
import { RiSpecificCriteriaDomain } from './riSpecificCriteria.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import * as lodash from 'lodash';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { RiCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { SaveMultipleRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveMultipleRiSpecCritRequestDTO.model';
import { SaveDeleteRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiSpecCritRequestDTO.model';
import { frmtDateToDate } from '../../../utils/dateUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
 
export class RiSpecificCriteriaCommonController extends BaseComponentController {
    domain: RiSpecificCriteriaDomain;
    messageDialogBoxService: MessageDialogBoxService;
    dateTypes: string[];
    riSpecificCriteriaService: any;
    displayToleranceWarning: boolean;
    validData: boolean;
    lookupObj: { partNumber: string; operationCode: string; processCode: string; supplier: string; manufacturer: string; };
    readOnly: boolean;
    inspectionLevelDisable: boolean;

    constructor(name: string, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService, riSpecificCriteriaService: any, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, riSpecificCriteriaDomain, tipSharedService, router);
        this.domain = riSpecificCriteriaDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.riSpecificCriteriaService = riSpecificCriteriaService;
        this.dateTypes = ['dateRevisedFrom', 'dateRevisedTo', 'dateApproved', 'dateCompleted', 'critDate', 'dateExpires'];
        this.lookupObj = {
            partNumber:    "PART_NUMBER",
            operationCode: "OPERATION_CODE",
            processCode:   "PROCESS_CODE",
            supplier:      "SUPPLIER",
            manufacturer:  "MANUFACTURER"
        };
        this.domain.disableCopyHeader.set(true);
    }

    convertDataForServer(record: any) {
        for (let dateType of this.dateTypes) {
            record[dateType] = record[dateType] ? dateToFrmtDate(record[dateType]) : null;
        }
    }

    convertDataForUI(record: any) {
        for (let dateType of this.dateTypes) {
            if (dateType == 'dateExpires') {
                record[dateType] = record[dateType] ? dateToFrmtDateYyyyMmDd(frmtDateToDate(record[dateType])) : null;
            } else {
                record[dateType] = record[dateType] ? new Date(dateToFrmtDateDetailed(record[dateType])) : null;
            }
        }
    }

    getRequiredToolsGridList(record: RiCriteria) {
        if (!isNullOrEmpty(record.businessUnit)) {
            let params: RiCriteriaReqToolListRequestDTO = {
                "critSn":       record.critSn,
                "critCode":     record.critCode,
                "critRev":      record.critRev,
                "businessUnit": record.businessUnit
            };
            this.riSpecificCriteriaService.getRiCriteriaReqToolList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.requiredToolsList.set(data.riCritRequiredToolsList ?? []);
                }
            });
        }
    }

    saveRecord () {
        if ( this.domain.record() ) {
            const record = lodash.cloneDeep(this.domain.record());
            record.instText = this.removeHeadAndBodyTagsFromHTML( record.instText );
            this.domain.record.set(record);

            if (!this.inspectionLevelDisable && isNullOrEmpty(this.domain.record().inspectionLevel)) {
                this.showMessageBox("ENTER_VALID_INSPECTION_LEVEL", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus('inspectionLevel');
                }); 
                return;
            }
            if ( !this.domain.record().critCode || this.domain.record().critCode.trim() == '' ) {
                let warningMessage = this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
                return;
            }
            
            if (this.checkIfInspectionTypesSelected()) {
                let warningMessage = this.lang().NONE_OF_INSPECTION_TYPES_SELECTED;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.handleFocus(warningMessage);
                    }
                });
                return;
            }
            if (this.checkIfNoMethodSpecified()) {
                let warningMessage = this.lang().PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
                return;
            }
            if (this.checkIfNoQuantityOrPercentageSpecified()) {
                let warningMessage = "";
                if (this.domain.record().planCode == 'F') {
                    warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_QUANTITY;
                } else {
                    warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                }
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
                return;
            }
            if (this.domain.record().preloadQtyType == 'S' && (!this.domain.record().numberRowsPerPiece || this.domain.record().numberRowsPerPiece < 1)) {
                let warningMessage = this.lang().PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
                return;
            }

            if ( this.domain.isNewRecord() ) {
                const mergedRecord = this.mergeHeaderInfoToDataToBeSaved( this.domain.record(), this.domain.record() );
                this.domain.record.set(mergedRecord);
                if ( this.checkIfHeaderValuesEmpty() ) {
                    let warningMessage = this.lang().NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveDataToDb();
                        } else {
                            this.handleFocus(warningMessage);
                        }
                    });
                    return;
                }
            } 
            this.domain.userAcceptedWarnings = [];
            this.checkCustomTolerance(true);
        }
    }

    checkIfInspectionTypesSelected() {
        // TODO: Fix hlog usage - $log.info("checkIfInspectionTypesSelected");
        let result = false;
        if ("F" == this.domain.record().firstarticle && "F" == this.domain.record().lotByLot &&
            "F" == this.domain.record().periodicInsp && "F" == this.domain.record().engineering &&
            "F" == this.domain.record().sourceInsp) {
            result = true;
        }
        return result;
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

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged: RiCriteria, objToBeMergedWith: RiCriteria ) {
        // TODO: Fix hlog usage - $log.info( "mergeHeaderInfoToDataToBeSaved" );
        Object.keys( objToBeMerged ).forEach( function ( key ) {
            objToBeMergedWith[key] = objToBeMerged[key];
        } );
        return objToBeMergedWith;
    }

    checkIfNoMethodSpecified () {
        return !this.domain.record().planCode;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.domain.record().planCode == 'F' || this.domain.record().planCode == '%') && (!this.domain.record().percentQty || this.domain.record().percentQty < 1 || Math.ceil(this.domain.record().percentQty) != this.domain.record().percentQty);
    }

    checkIfHeaderValuesEmpty() {
        // TODO: Fix hlog usage - $log.info("checkIfHeaderValuesEmpty");
        if (!this.domain.record() || (isNullOrEmpty(this.domain.record().partNumber) && isNullOrEmpty(this.domain.record().poNumber)
            && isNullOrEmpty(this.domain.record().customerNumber) && isNullOrEmpty(this.domain.record().partRevision)
            && isNullOrEmpty(this.domain.record().supplier) && isNullOrEmpty(this.domain.record().manufacturer)
            && isNullOrEmpty(this.domain.record().siteCode))) {
            return true;
        }
        return false;
    }

    checkCustomTolerance(saveToDb: boolean) {
        let record: RiCriteria = {};
        if (saveToDb == true || (this.domain.record() && this.domain.record().toleranceType)) {
            record = this.domain.record();
        } else {
            record = this.domain.getCurrentSelectedRecord();
        }
        if (!record) {
            return;
        }
        if (record.toleranceType == "C") {
            if (!this.domain.customDataEdited()) {
                let params: CustomElementGetRequestDTO = {
                    moduleFk:   record.riCriteriaPk,
                    moduleRev:  record.critRev,
                    moduleName: "RIS",
                };
                if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                    return this.riSpecificCriteriaService.getAllCustomElements(params).subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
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

    customToleranceWarning(saveToDb: boolean, hasElement: boolean, record: RiCriteria) {
        if (hasElement) {
            if (saveToDb) {
                this.saveDataToDb();
            }
            this.displayToleranceWarning = false;
        } else {
            this.displayToleranceWarning = true;
            if (saveToDb && record.isApprovedByModified && record.isApprovedByModified == 'T') {
                let warningMessage = this.lang().NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA_APPROVAL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (saveToDb) {
                let warningMessage = this.lang().NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveDataToDb();
                        }
                    });
            }
        }
    }

    saveDataToDb () {
        if (this.domain.charDimPropertiesChanged()) {
            this.prepareCharDimPropertiesForDB();
        }
        // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
        if (this.domain.record().riCriteriaPk == 0 && this.domain.record().partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.record().partNumber);
        }
        if (this.domain.record().riCriteriaPk == 0 && this.domain.record().customerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.record().customerNumber);
        }
        if ((!this.domain.record().riCriteriaPk || this.domain.record().riCriteriaPk == 0) && this.domain.record().supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.record().supplier);
        }
        let recordCopy: RiCriteria = lodash.cloneDeep(this.domain.record());
        recordCopy.instText = this.domain.memoText();
        this.convertDataForServer(recordCopy);
        let params: SaveDeleteRiSpecCritRequestDTO = {
            critRecord:           recordCopy,
            requiredToolsList:    this.domain.requiredToolsList(),
            businessUnit:         this.userData.businessUnit,
            isCreating:           this.domain.isNewRecord(),
            isUpdating:           recordCopy.riCriteriaPk > 0,
            userAcceptedWarnings: this.domain.userAcceptedWarnings,
            customElement:        this.domain.customDataEdited() && recordCopy.toleranceType == 'C' ? this.domain.segmentRecord : null
        };
        this.riSpecificCriteriaService.saveRiCriteriaRecord(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateExportLicense: ', data);
                let messages = ['RI_CRIT_EXIST', 'RI_CRIT_NOT_FOUND'];
                if (data.message) {
                    if (messages.includes(data.message)) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.handleFocus(warningMessage);
                        });
                    } else {
                        this.handleValidationErrors( data.message );
                    }
                } else {
                    this.updateDmWhereUsedList();
                    this.convertDataForUI(data.critRecord);
                    this.domain.setCurrentSelectedRecord(data.critRecord);
                    this.domain.copycurrentSelectedRecord.set(lodash.cloneDeep(data.critRecord));
                    this.updateRecordInGrid(data.critRecord, this.filterBy.bind(this));
                    this.changeRecordTo(data.critRecord);
                    this.domain.clearFlags();
                    this.domain.customDataEdited.set(false);
                }
            });
    }

    filterBy(record: RiCriteria, item: RiCriteria) {
        return item.riCriteriaPk == record.riCriteriaPk;
    }

    prepareCharDimPropertiesForDB() {
        this.domain.charDimPropertiesChanged.set(false);
        const record = this.domain.record();
        let charDimProperties: { dimXMax?: any; dimXMin?: any; dimYMax?: any; dimYMin?: any; };
        if (isNullOrEmpty(record.charDimensionProperties)) {
            charDimProperties = {};
        } else {
            charDimProperties = JSON.parse(record.charDimensionProperties);
        }
        if (record.toleranceType == "P") {
            const charDims = lodash.cloneDeep(this.domain.charDimProperties());
            charDimProperties.dimXMax = charDims.dimXMax;
            charDimProperties.dimXMin = charDims.dimXMin;
            charDimProperties.dimYMax = charDims.dimYMax;
            charDimProperties.dimYMin = charDims.dimYMin;
        }
        record.charDimensionProperties = JSON.stringify(charDimProperties);
        this.domain.record.set(record);
    }

    handleValidationErrors (message: string) {
        let errors;
        let isJson = true;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            let warningMessage = this.lang()[message] ? this.lang()[message] : message;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.handleFocus(warningMessage);
            });
        } else {
            this.warningMessage = '' ;
            this.domain.focusId.set("");
            this.validData = true;
            this.domain.savedDataWarningMsgs.set([]);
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
                    str = this.lang()[ekey];
                    dkey = this.lookupObj[key];
                    errorMsg += ( str.replace( "%1%", this.lang()[dkey] ) + '\n' );
                    if ( this.domain.focusId() == "" ) {
                        this.domain.focusId.set(key);
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.domain.savedDataWarningMsgs.update(msgs => [...msgs, pair]);
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs.set([]);
                let warningMessage = this.lang()[errorMsg] ? this.lang()[errorMsg] : errorMsg;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.domain.savedDataWarningMsgs().length == 0 ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        const warnings = this.domain.savedDataWarningMsgs();
        if ( warnings.length ) {
            let key = warnings[0][0];
            let ekey = warnings[0][1];
            let dkey = this.lookupObj[key];

            this.domain.focusId.set(key);
            let warningMessage = this.lang()[ekey];
            warningMessage = warningMessage.replace("%1%", this.lang()[dkey]);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.handleFocus(warningMessage);
            });
            return false;
        } else {
            this.saveDataToDb();
            return true;
        }
    }

    handleFocus(warningMessage: string, yesNo: boolean=false) {
        switch ( warningMessage ) {
            case this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING:
                this.doFocus('critCode');
                break;
            case this.lang().IP_CRIT_EXIST:
                this.doFocus('operationCode');
                break;
            case this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE'):
                this.doFocus('numberRowsPerPiece');
                break;
            case this.lang().NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                this.domain.userAcceptedWarnings = [];
                break;
            case this.lang().DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA:
                this.createCritFromWizard();
                break;
            case this.lang().ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA:
                hideModal('#copyWizardModal');
                break;
            default:
                if (yesNo) {
                    const warnings = lodash.cloneDeep(this.domain.savedDataWarningMsgs());
                    let index = warnings.findIndex( element => {
                        return element[0] == this.domain.focusId();
                    } );
                    if ( index > -1 ) {
                        warnings.splice( index, 1 );
                        this.domain.savedDataWarningMsgs.set(warnings);
                        this.domain.userAcceptedWarnings.push( this.domain.focusId() );
                    }
                    this.showNextWarningMessage();
                    break;
                }
        }
    }

    createCritFromWizard() {
        let params: SaveMultipleRiSpecCritRequestDTO = {
            riCritList:   this.domain.newSpecCritList(),
            businessUnit: this.userData.businessUnit
        };
        this.riSpecificCriteriaService.createMultipleRiCriteriaFromCopyWiz(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                this.domain.isCritCreated.set(true);
            }
        });
    }

    changeRecordTo(record: RiCriteria) {
        this.domain.record.set(record ? lodash.cloneDeep(record) : {});
        this.recordChanged(this.domain.record());
    }

    recordChanged(record: RiCriteria) {
        this.domain.record.set(record);
        this.domain.viewOnly.set(this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()));
    }

    updateRecordInGrid(record: any, filterBy: Function) {
        this.domain.setCurrentSelectedRecord(record);

        let originalGridData = lodash.cloneDeep(this.domain.getOriginalGridData());
        let index = originalGridData.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            originalGridData[index] = record;
        } else {
            originalGridData.push(record);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = lodash.cloneDeep(this.domain.getCurrentGridResults());
        index = currentGridResults.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            currentGridResults[index] = record;
        } else {
            currentGridResults.push(record);
            this.domain.setCurrentRecordIndex(currentGridResults.length-1);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }

    updateDmWhereUsedList(): void {
        if (lodash.size(this.domain.allAttachmentBarComponents)) {
            // First update all attachment bars with prevAttachGrp
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp
                };
            });

            // Then update specific bars with attachmentGrp and additionalDmWhereUsedData
            const record = lodash.cloneDeep(this.domain.record());
            const instructionIdx = this.domain.allAttachmentBarComponents.indexOf(this.domain.instructionAttachmentBarCommon);
            if (instructionIdx !== -1) {
                this.domain.allAttachmentBarSettings[instructionIdx] = {
                    ...this.domain.allAttachmentBarSettings[instructionIdx],
                    attachmentGrp: record.attachmentGrp,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                        record.critCode, "Criteria Instructions", null)
                };
            }

            const dmTemplateIdx = this.domain.allAttachmentBarComponents.indexOf(this.domain.dmTemplateAttachmentBarCommon);
            if (dmTemplateIdx !== -1) {
                this.domain.allAttachmentBarSettings[dmTemplateIdx] = {
                    ...this.domain.allAttachmentBarSettings[dmTemplateIdx],
                    attachmentGrp: record.attachmentGrpTemplate,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                        record.critCode, "DM Template Toolbar", null)
                };
            }

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentBarSettings,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }

}
