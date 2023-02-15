import { TipAttachmentBarComponent } from './../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RiCommonCriteriaDomain } from './riCommonCriteria.domain';
import { RiCommonCriteriaCommonController } from './riCommonCriteriaCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiCommonCriteriaService } from './riCommonCriteria.service';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import lodash from 'lodash';
import { removeHeadAndBodyTagsFromHTML } from 'src/sm_client/app/utils/stringUtils';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { SaveDeleteRiCommonCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiCommonCritRequestDTO.model';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { RiCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import $log from 'hlog';


@Component({
	selector: 'ri-common-criteria',
	templateUrl: './riCommonCriteria.html'
  })
export class RiCommonCriteria extends RiCommonCriteriaCommonController implements OnInit, OnDestroy {
	gridCanEdit: boolean;
	isCritCreated: boolean;
	displayToleranceWarning: boolean;
	
    constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService, 
		public riCommonCriteriaService: RiCommonCriteriaService) {
		super("riCommonCriteria", domain, tipSharedService);
    }
	ngOnInit(): void {
		super.onInit();
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage();
        }
        this.domain.requiredToolsList = [];
		this.tipSharedService.rootScope.$on('LANGUAGE_READY',() => {
            this.vari = this.dataService.returnLanguage();
        });
        this.getRiSetup();
        this.gridCanEdit = false;
        this.isCritCreated = false;
        this.domain.allAttachmentBarSettings = [];
        super.activate();
        this.validateUnAuthorizedAccess("RIfrmRICommCrit70");
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}

    getRiSetup(): void {
        if ( !this.domain.riSetup ||  !this.domain.riSetup.risetupSn ) {
            let params: BusinessUnitOnlyRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.riCommonCriteriaService.getRiSetup( params ).subscribe( data => {
                if ( data.message ) {
                    // angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );  //! what is this modal?
					this.showOkWarningMessage(data.message);
                } else {
                    this.domain.riSetup = data.riSetup;
                }
            } );
        }
    }

    setRecord(record: RiCommCrit): void {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.recordModfied = false;
        this.domain.deleteDisable = this.domain.accessType != "E" ? true : false;
        this.domain.createNewDisable = this.domain.accessType != "E" ? true : false;
        this.domain.headerDisable = this.domain.accessType != "E" ? true : false;
        this.domain.customDataEdited = false;
        this.checkCustomTolerance(false);
        this.domain.dispatchEvent( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    checkIfUnsavedDataAvailable(): boolean {
        if (this.domain.recordModfied) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.showOkWarningMessage(this.warningMessage);
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord(): void {
        $log.info('prevRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1
				&& this.domain.currentCritRecordIndex > 0) {
                this.domain.currentCritRecordIndex--;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
            }
        }
    }

    nextRecord(): void {
        $log.info('nextRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1
				&& this.domain.currentCritRecordIndex < this.domain.currentGridResults.length - 1) {
                this.domain.currentCritRecordIndex++;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
            }
        }
    }

    firstRecord(): void {
        $log.info('firstRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
                this.domain.currentCritRecordIndex = 0;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
            }
        }
    }

    lastRecord(): void {
        $log.info('lastRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
            }
        }
    }

    allowPrev(): boolean {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentCritRecordIndex > 0;
    }

    allowNext(): boolean {
        return this.domain.currentGridResults && this.domain.currentGridResults.length 
				&& this.domain.currentCritRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    saveRecord(): void {
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.instText = removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.instText);
            if (this.domain.recordCreationInProcess) {
                if (!this.domain.selectedListRow.critCode || this.domain.selectedListRow.critCode.trim() == '') {
                    this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                    this.showOkWarningMessage(this.warningMessage).then(() => {
						this.doFocus('#critCode');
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
            focusId = '#classification';
        } else if (this.domain.selectedListRow.planCode == '1916' && !this.domain.selectedListRow.inspectionLevel) {
            isValid = false;
            this.warningMessage = this.vari[0].ENTER_INSPECTION_LEVEL;
            focusId = '#inspectionLevel';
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
			focusId = '#numberRowsPerPiece';
            isValid = false;
        }
		this.showOkWarningMessage(this.warningMessage).then(() => {
			this.doFocus(focusId);
		})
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

    cancelEdit(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.domain.headerDisable = false;
            this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.dispatchEvent('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        });
    }

    createNewCrit(): void {
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.domain.selectedListRow = null;
        this.domain.recordCreationInProcess = true;
        this.uiRouter.stateService.go("app.ricommoncriteria.ricommoncriteriadetail", {}, { "reload": 'app.ricommoncriteria.ricommoncriteriadetail' });
    }

    reactivateClickNo() {
        this.saveDataToDb(false, true, false);
    }

    reactivateClickYes() {
        this.saveDataToDb(false, true, true);
    }

    deleteWarning(): void {
		let validateDeleteParams = {
			"loginId":            this.userData.loginId,
			"businessUnit":       this.userData.businessUnit,
			"moduleName":         null,
			"validApprovalGroup": this.domain.riSetup.approvalGroup
		};
		this.riCommonCriteriaService.validatePermissionToDelete(validateDeleteParams).subscribe(data => {
			if (data.message) {
				this.showOkWarningMessage(data.message);
			} else if (this.domain.riSetup.reqCritApproval != 'T' || data.isValid === true) {
				let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
				this.messageDialogBoxService.show(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.YESNO)
					.then(response => {
						if (response == MESSAGE_DIALOG_BOX.YES) {
							this.saveDataToDb(true, false, false);
						}
					});
			} else {
				let warningMessage = this.vari[0].USER_NOT_ALLOWED_TO_DELETE_CRITERIA;
				this.showOkWarningMessage(this.getVariMessage(warningMessage).replace("%1%", this.domain.riSetup.approvalGroup));
			}
		});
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
                "isReactivating":    isReactivating ? true : false,
                "useHistory":        useHistory ? true : false,
                "customElement":     this.domain.customDataEdited ? this.domain.segmentRecord : null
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

    getRequiredToolsGridList(record): void {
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

	doFocus(focusId: string): void {
        if (focusId) { //set focus for validation.
            setTimeout(() => {
                $('#' + focusId).focus();
            }, 10);
        }
    }

    dataChangedParentClass(): void {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    checkSaveDataFlag(): boolean {
        return this.domain.saveDataDisable;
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
}
