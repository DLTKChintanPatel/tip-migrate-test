import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import { RiSpecificCriteriaDomain } from './riSpecificCriteria.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import $log from 'hlog';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import lodash from 'lodash';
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
    instructionAttachmentBar: TipAttachmentBarComponent;
    dmTemplateAttachmentBar: TipAttachmentBarComponent;
    visibleAttachmentBar: TipAttachmentBarComponent;
    displayToleranceWarning: boolean;
    validData: boolean;
    lookupObj: { partNumber: string; operationCode: string; processCode: string; supplier: string; manufacturer: string; };
    readOnly: boolean;
    inspectionLevelDisable: boolean;

    constructor(name: string, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService, riSpecificCriteriaService: any) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, riSpecificCriteriaDomain, tipSharedService);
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

    convertDataForUI(record: any) {
        for (let dateType of this.dateTypes) {
            if (dateType == 'dateExpires') {
                record[dateType] = record[dateType] ? dateToFrmtDateYyyyMmDd(frmtDateToDate(record[dateType])) : null;
            } else {
                record[dateType] = record[dateType] ? new Date(dateToFrmtDateYyyyMmDd(record[dateType])) : null;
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
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.requiredToolsList = data.riCritRequiredToolsList ?? [];
                }
            });
        }
    }

    saveRecord () {
        if ( this.domain.record ) {
            this.domain.record.instText = this.removeHeadAndBodyTagsFromHTML( this.domain.record.instText );
            
            if (!this.inspectionLevelDisable && isNullOrEmpty(this.domain.record.inspectionLevel)) {
                this.showMessageBox("ENTER_VALID_INSPECTION_LEVEL", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus('inspectionLevel');
                }); 
                return;
            }
            if ( !this.domain.record.critCode || this.domain.record.critCode.trim() == '' ) {
                let warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
                return;
            }
            
            if (this.checkIfInspectionTypesSelected()) {
                let warningMessage = this.vari[0].NONE_OF_INSPECTION_TYPES_SELECTED;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.handleFocus(warningMessage);
                    }
                });
                return;
            }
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
            if (this.domain.record.preloadQtyType == 'S' && (!this.domain.record.numberRowsPerPiece || this.domain.record.numberRowsPerPiece < 1)) {
                let warningMessage = this.vari[0].PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
                return;
            }

            if ( this.domain.isNewRecord() ) {
                this.mergeHeaderInfoToDataToBeSaved( this.domain.record, this.domain.record );
                if ( this.checkIfHeaderValuesEmpty() ) {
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
            } 
            this.domain.userAcceptedWarnings = [];
            this.checkCustomTolerance(true);
        }
    }

    checkIfInspectionTypesSelected() {
        $log.info("checkIfInspectionTypesSelected");
        let result = false;
        if ("F" == this.domain.record.firstarticle && "F" == this.domain.record.lotByLot &&
            "F" == this.domain.record.periodicInsp && "F" == this.domain.record.engineering &&
            "F" == this.domain.record.sourceInsp) {
            result = true;
        }
        return result;
    }

    removeHeadAndBodyTagsFromHTML ( memoText: string ) {
        let htmlText = memoText;
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

    mergeHeaderInfoToDataToBeSaved ( objToBeMerged: RiCriteria, objToBeMergedWith: RiCriteria ) {
        $log.info( "mergeHeaderInfoToDataToBeSaved" );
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

    checkIfHeaderValuesEmpty() {
        $log.info("checkIfHeaderValuesEmpty");
        if (!this.domain.record || (isNullOrEmpty(this.domain.record.partNumber) && isNullOrEmpty(this.domain.record.poNumber)
            && isNullOrEmpty(this.domain.record.customerNumber) && isNullOrEmpty(this.domain.record.partRevision)
            && isNullOrEmpty(this.domain.record.supplier) && isNullOrEmpty(this.domain.record.manufacturer)
            && isNullOrEmpty(this.domain.record.siteCode))) {
            return true;
        }
        return false;
    }

    checkCustomTolerance(saveToDb: boolean) {
        let record: RiCriteria = {};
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
                    moduleFk:   record.riCriteriaPk,
                    moduleRev:  record.critRev,
                    moduleName: "RIS",
                };
                if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                    return this.riSpecificCriteriaService.getAllCustomElements(params).subscribe(data => {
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
                    this.customToleranceWarning(saveToDb, false, record);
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
        $log.info( "saveDataToDb" );
        if (this.domain.record.riCriteriaPk == 0 && this.domain.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.record.partNumber);
        }
        if (this.domain.record.riCriteriaPk == 0 && this.domain.record.customerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.record.customerNumber);
        }
        if ((!this.domain.record.riCriteriaPk || this.domain.record.riCriteriaPk == 0) && this.domain.record.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.record.supplier);
        }
        let recordCopy: RiCriteria = lodash.cloneDeep(this.domain.record);
        recordCopy.instText = this.domain.memoText;
        this.convertDataForServer(recordCopy);
        let params: SaveDeleteRiSpecCritRequestDTO = {
            critRecord:           recordCopy,
            requiredToolsList:    this.domain.requiredToolsList,
            businessUnit:         this.userData.businessUnit,
            isCreating:           this.domain.isNewRecord(),
            isUpdating:           recordCopy.riCriteriaPk > 0 ? true : false,
            userAcceptedWarnings: this.domain.userAcceptedWarnings,
            customElement:        this.domain.customDataEdited && recordCopy.toleranceType == 'C' ? this.domain.segmentRecord : null
        };
        this.riSpecificCriteriaService.saveRiCriteriaRecord(params)
            .subscribe(data => {
                $log.info('saveUpdateExportLicense: ', data);
                let messages = ['RI_CRIT_EXIST', 'RI_CRIT_NOT_FOUND'];
                if (data.message) {
                    if (messages.includes(data.message)) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.handleFocus(warningMessage);
                        });
                    } else {
                        this.handleValidationErrors( data.message );
                    }
                } else {
                    this.updateDmWhereUsedList();
                    this.convertDataForUI(data.critRecord);
                    this.domain.currentSelectedRecord = data.critRecord;
                    this.domain.copycurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.updateRecordInGrid(data.critRecord, this.filterBy.bind(this));
                    this.changeRecordTo(data.critRecord);
                    this.domain.clearFlags();
                    this.domain.customDataEdited = false;
                }
            });
    }

    filterBy(record: RiCriteria, item: RiCriteria) {
        return item.riCriteriaPk == record.riCriteriaPk;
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

    handleValidationErrors (message: string) {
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
                if ( this.domain.savedDataWarningMsgs.length == 0 ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.lookupObj[key];

            this.domain.focusId = key;
            let warningMessage = this.vari[0][ekey];
            warningMessage = warningMessage.replace("%1%", this.vari[0][dkey]);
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
                this.createCritFromWizard();
                break;
            case this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA:
                hideModal('#copyWizardModal');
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
                    this.showNextWarningMessage();
                    break;
                }
        }
    }

    createCritFromWizard() {
        let params: SaveMultipleRiSpecCritRequestDTO = {
            riCritList:   this.domain.newSpecCritList,
            businessUnit: this.userData.businessUnit
        };
        this.riSpecificCriteriaService.createMultipleRiCriteriaFromCopyWiz(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleFocus(warningMessage);
                });
            } else {
                this.domain.isCritCreated = true;
                hideModal('#copyWizardModal');
            }
        });
    }

    changeRecordTo(record: RiCriteria) {
        this.domain.record = record ? lodash.cloneDeep(record) : {};
        this.recordChanged(this.domain.record);
    }

    recordChanged(record: RiCriteria) {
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

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents = [this.instructionAttachmentBar, this.dmTemplateAttachmentBar];
        dmAttachmentBarComponents.forEach(att => {
            att.settings.prevAttachGrp = att.settings.attachmentGrp;
        });
        this.instructionAttachmentBar.settings.attachmentGrp = this.domain.record.attachmentGrp;
        this.dmTemplateAttachmentBar.settings.attachmentGrp = this.domain.record.attachmentGrpTemplate;
        this.instructionAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, null,
            this.domain.record.critCode, "Criteria Instructions", null);
        this.dmTemplateAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, null,
                this.domain.record.critCode, "DM Template Toolbar", null);
        TipAttachmentBarComponent.updateDmWhereUsedList(dmAttachmentBarComponents);
    }
}
