import MessageDialogBoxService from './../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller"
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { ExtendedRiCommCrit, RiCommonCriteriaDomain } from './riCommonCriteria.domain';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { RiCommonCriteriaService } from './riCommonCriteria.service';
import { RiCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model';
import { removeHeadAndBodyTagsFromHTML } from 'src/sm_client/app/utils/stringUtils';
import lodash from 'lodash';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { SaveDeleteRiCommonCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiCommonCritRequestDTO.model';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import $log from 'hlog';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { BaseCommonCriteriaController } from '../../baseControllers/baseCommonCriteria.controller';
import { RiCommonCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { RiCommonCritListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/riCommonCritListResponseDTO.model';

export class RiCommonCriteriaCommonController extends BaseCommonCriteriaController {

    messageDialogBoxService: MessageDialogBoxService
    displayToleranceWarning: boolean;

    constructor(public name: string, public domain: RiCommonCriteriaDomain, 
        public tipSharedService: TipSharedService, public riCommonCriteriaService: RiCommonCriteriaService) {
		
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

	}

    showOkWarningMessage(message: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    fixDecimalPrecision(data: RiCommCrit): RiCommCrit {
        if (data.minimumDecimalPrecision != null) {
            data.target = data.target ? parseFloat(data.target.toFixed(data.minimumDecimalPrecision)) : data.target;
            data.specMin = data.specMin ? parseFloat(data.specMin.toFixed(data.minimumDecimalPrecision)) : data.specMin;
            data.specMax = data.specMax ? parseFloat(data.specMax.toFixed(data.minimumDecimalPrecision)) : data.specMax;
            data.positiveTolerance = data.positiveTolerance ? parseFloat(data.positiveTolerance.toFixed(data.minimumDecimalPrecision)) : data.positiveTolerance;
            data.negativeTolerance = data.negativeTolerance ? parseFloat(data.negativeTolerance.toFixed(data.minimumDecimalPrecision)) : data.negativeTolerance;
            data.bilateralTolerance = data.bilateralTolerance ? parseFloat(data.bilateralTolerance.toFixed(data.minimumDecimalPrecision)) : data.bilateralTolerance;
        }
        return data;
    }

    getRequiredToolsGridList(record: ExtendedRiCommCrit): void {
        let params: RiCriteriaReqToolListRequestDTO = {
            "critSn":       record.critSn,
            "critCode":     record.critCode,
            "critRev":      record.critRev,
            "businessUnit": record.businessUnit
        };
        this.riCommonCriteriaService.getRiCriteriaReqToolList(params).subscribe(data => {
            if (data.message) {
                this.showOkWarningMessage(data.message);
            } else {
                this.domain.requiredToolsList = data.riCritRequiredToolsList ? data.riCritRequiredToolsList : [];
            }
        });
    }

    dataChangedParentClass(): void {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    saveRecord(): void {
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.instText = removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.instText);
            if (this.domain.recordCreationInProcess) {
                if (!this.domain.selectedListRow.critCode || this.domain.selectedListRow.critCode.trim() == '') {
                    this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                    this.showOkWarningMessage(this.warningMessage).then(() => {
						this.doFocus('critCode');
					})
                    return;
                }
            }
            if (!this.validateCriteriaBeforeSaving()) {
                return;
            }
            this.checkCustomTolerance(true);
        }
    }

    validateCriteriaBeforeSaving(): boolean {
        let isValid: boolean = true;
		let focusId: string = null;
        if (this.domain.selectedListRow.planCode == '1916' && !this.domain.selectedListRow.classification) {
            isValid = false;
            this.warningMessage = this.vari[0].ENTER_CLASSIFICATION_CODE;
            focusId = 'classification';
        } else if (this.domain.selectedListRow.planCode == '1916' && !this.domain.selectedListRow.inspectionLevel) {
            isValid = false;
            this.warningMessage = this.vari[0].ENTER_INSPECTION_LEVEL;
            focusId = 'inspectionLevel';
        } else if (this.checkIfNoApplies()) {
			this.warningMessage = this.vari[0].SPECIFY_APPLIES_TO_INSPECTION_TYPE;
            isValid = false;
        } else if (this.checkIfNoMethodSpecified()) {
			this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
            isValid = false;
        } else if (this.checkIfNoQuantityOrPercentageSpecified()) {
			if (this.domain.selectedListRow.planCode == 'F') {
				this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
            } else {
				this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
            }
            isValid = false;
        } else if (this.domain.selectedListRow.preloadQtyType == 'S' && (!this.domain.selectedListRow.numberRowsPerPiece 
					|| this.domain.selectedListRow.numberRowsPerPiece < 1)) {
			this.warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
			focusId = 'numberRowsPerPiece';
            isValid = false;
        }
        if(!isValid) {
            this.showOkWarningMessage(this.warningMessage).then(() => {
                if(focusId) {
                    this.doFocus(focusId);
                }
            })
        }
        return isValid;
    }

    checkIfNoApplies(): boolean {
        return (this.domain.selectedListRow.firstarticle != 'T' && this.domain.selectedListRow.lotByLot != 'T' 
			/*&& this.domain.selectedListRow.rework != 'T'*/ && this.domain.selectedListRow.engineering != 'T' 
			&& this.domain.selectedListRow.sourceInsp != 'T' && this.domain.selectedListRow.appliesToCertify != 'T');
    }

    checkIfNoMethodSpecified(): boolean {
        return !this.domain.selectedListRow.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified(): boolean {
        return (this.domain.selectedListRow.planCode == 'F' || this.domain.selectedListRow.planCode == '%') 
				&& (!this.domain.selectedListRow.percentQty || this.domain.selectedListRow.percentQty < 1 
					|| Math.ceil(this.domain.selectedListRow.percentQty) != this.domain.selectedListRow.percentQty);
    }

    checkCustomTolerance(saveToDb: boolean): void {
        let record = this.domain.selectedListRow;
        if (!record) {
            return;
        }
        if (record.toleranceType == "C") {
            if (!this.domain.customDataEdited) {
                let params: CustomElementGetRequestDTO = {
                    "moduleFk":   record.riCommCritPk,
                    "moduleRev":  record.critRev,
                    "moduleName": "RIC",
                };
                if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                    this.riCommonCriteriaService.getAllCustomElements(params).subscribe(data => {
                        if (data.message) {
                            this.showOkWarningMessage(data.message)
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

    customToleranceWarning(saveToDb: boolean, hasElement: boolean, record: RiCommCrit) {
        if (hasElement) {
            if (saveToDb) {
                this.saveDataToDb();
            }
            this.displayToleranceWarning = false;
        } else {
            this.displayToleranceWarning = true;
            if (saveToDb && record.isApprovedByModified && record.isApprovedByModified == 'T') {
                let warningMessage = this.vari[0].NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA_APPROVAL;
                this.showOkWarningMessage(warningMessage)
            } else if (saveToDb) {
                let warningMessage = this.vari[0].NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA;
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.YESNO)
					.then(response => {
						if (response == MESSAGE_DIALOG_BOX.YES) {
							this.saveDataToDb();
						}
					});
            }
        }
    }

    
    saveDataToDb(isDeleting?: boolean, isReactivating?: boolean, useHistory?: boolean) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            $log.info("saveDataToDb");
            let params: SaveDeleteRiCommonCritRequestDTO = {
                "critRecord":        this.domain.selectedListRow,
                "requiredToolsList": this.domain.requiredToolsList,
                "businessUnit":      this.userData.businessUnit,
                "isCreating":        ( this.domain.selectedListRow.riCommCritPk != 0 && this.domain.selectedListRow.riCommCritPk > 0 ) ? false : true,
                "isUpdating":        !isDeleting && this.domain.selectedListRow.riCommCritPk > 0 ? true : false,
                "isDeleting":        isDeleting ? true : false,
                "useHistory":        useHistory ? true : false,
                "isReactivating":    this.domain.isReactivatingRecord,
                "customElement":     ( this.domain.customDataEdited && this.domain.selectedListRow.toleranceType == 'C' ) ? this.domain.segmentRecord : null
            };
            return this.riCommonCriteriaService.saveUpdateDeleteRiCommonCriteriaRecord( params ).subscribe( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.message ) {
					let warningMessage = this.getVariMessage(data.message);
					if(data.message == "DEACTIVE_RI_COMM_CRIT_EXIST") {
						this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNOCANCEL)
							.then( response => {
								if(response == MESSAGE_DIALOG_BOX.YES) {
									this.saveDataToDb(false, true, true);
								} else if(response == MESSAGE_DIALOG_BOX.NO) {
									this.saveDataToDb(false, true, false);
								}
							})
					} else {
						this.showOkWarningMessage(warningMessage);
					}
                } else {
                    this.updateDmWhereUsedList();
                    this.fixDecimalPrecision(data.critRecord);
                    let index = this.domain.criteriaGridData.findIndex(row => row.critCode == this.domain.selectedListRow.critCode 
											&& row.businessUnit == this.domain.selectedListRow.businessUnit);
                    if (params.isUpdating) {
                        if (index != -1) {
                            this.domain.criteriaGridData[index] = data.critRecord;
                        }
                        this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.critRecord;
                    } else if (params.isCreating) {
                        this.domain.criteriaGridData.push(data.critRecord);
                        this.domain.currentGridResults.push(data.critRecord);
                        this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                    } else if (params.isDeleting) {
                        if (index != -1) {
                            this.domain.criteriaGridData.splice(index, 1);
                        }
                        if (this.domain.currentGridResults.length > 0) {
                            this.domain.currentGridResults.splice(this.domain.currentCritRecordIndex, 1);
                            if (this.domain.currentCritRecordIndex > 0) {
                                this.domain.currentCritRecordIndex--;
                            }
                        }

                        if (this.domain.criteriaGridData.length == 0) {
                            this.domain.selectedListRow = null;
                            this.domain.originalRecord = null;
                            this.uiRouter.stateService.go("app.ricommoncriteria.ricommoncriteriaquery");
                        }

                        this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
                        this.domain.dispatchEvent('DATA_DELETED');

                        return;
                    }

                    this.setRecord(data.critRecord);
                }
            });
        });
    }

    setRecord(record: RiCommCrit): void {
        this.domain.selectedListRow = lodash.cloneDeep(record);
        this.domain.originalRecord = lodash.cloneDeep(record);
        this.domain.recordCreationInProcess = false;
        this.domain.isReactivatingRecord = false;
        this.domain.recordModfied = false;
        this.domain.deleteDisable = this.domain.accessType != "E" ? true : false;
        this.domain.createNewDisable = this.domain.accessType != "E" ? true : false;
        this.domain.headerDisable = this.domain.accessType != "E" ? true : false;
        this.domain.customDataEdited = false;
        this.checkCustomTolerance(false);
        this.domain.dispatchEvent( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    updateDmWhereUsedList(): void {
        if (lodash.size(this.domain.allAttachmentBarComponents)) {
            this.domain.allAttachmentBarComponents.forEach(att => {
                att.settings.prevAttachGrp = att.settings.attachmentGrp;
            });
            this.domain.instructionAttachmentBar.settings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.domain.dmTemplateAttachmentBar.settings.attachmentGrp = this.domain.selectedListRow.attachmentGrpTemplate;
            this.domain.instructionAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, null,
                this.domain.selectedListRow.critCode, "Criteria Instructions", null);
            this.domain.dmTemplateAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, null,
                    this.domain.selectedListRow.critCode,  "DM Template Toolbar", null);
            TipAttachmentBarComponent.updateDmWhereUsedList(this.domain.allAttachmentBarComponents);    
        }
    }

    queryAndPopulateListGrid(): void {
        let params = this.getQueryParams();
        this.queryData(params).then(data => {
            this.populateListGridData(data.riCommCritList);
            this.navigateToListTab();
        })
    }

    getCriteriaCodeDetails(critCode: string): Promise<RiCommonCritListResponseDTO> {
        let params = this.getCritCodeOnlyQueryParams(critCode);
        return this.queryData(params);
    }

    getQueryParams(): RiCommonCritQueryRequestDTO {
        return {
            "critCode":            this.domain.queryObject.critCode,
            "critDesc":            this.domain.queryObject.critDesc,
            "classification":      this.domain.queryObject.classification,
            "revisedBy":           this.domain.queryObject.revisedBy,
            "skillLevel":          this.domain.queryObject.skillLevel,
            "accountabilityType":  this.domain.queryObject.accountabilityType,
            "revisedDateFrom":     this.domain.queryObject.revisedDateFrom ? dateToFrmtDate(this.domain.queryObject.revisedDateFrom) : this.domain.queryObject.revisedDateFrom,
            "revisedDateTo":       this.domain.queryObject.revisedDateTo ?  dateToFrmtDate(this.domain.queryObject.revisedDateTo) : this.domain.queryObject.revisedDateTo,
            "includeChildBu":      this.domain.includeChildBu,
            "businessUnit":        this.userData.businessUnit,
            "machineDataDeviceId": this.domain.queryObject.machineDataDeviceId
        };
    }

    getCritCodeOnlyQueryParams(critCode: string): RiCommonCritQueryRequestDTO {
        return {
            "critCode":               critCode,
            "businessUnit":           this.userData.businessUnit,
            "includeChildBu":         true,
            "queryRecordFromHistory": 'T',
        }
    }

    queryData(params: RiCommonCritQueryRequestDTO): Promise<RiCommonCritListResponseDTO> {
        return firstValueFrom(this.riCommonCriteriaService.getRiCommonCriteriaList(params)).then(data => {
            if (data.message) {
                this.showOkWarningMessage(data.message);
                return null;
            } else {               
                return data;
            }
        });
    }

    populateListGridData(data: ExtendedRiCommCrit[]) {
        this.domain.clear();
        this.domain.criteriaGridData = data;
        this.domain.criteriaGridData = this.domain.criteriaGridData.map((data) => {
            return this.fixDecimalPrecision(data);
        });
        this.domain.newQueryExecuted = true;
        this.domain.modifiedCritRecord = null;
    }

    navigateToListTab(): void {
        this.uiRouter.stateService.go( 'app.ricommoncriteria.ricommoncriterialist' );
    }
}