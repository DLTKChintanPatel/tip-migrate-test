import { TipAttachmentBarComponent } from './../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RiCommonCriteriaDomain, ExtendedRiCommCrit } from './riCommonCriteria.domain';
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
		super("riCommonCriteria", domain, tipSharedService, riCommonCriteriaService);
    }
	ngOnInit(): void {
		super.onInit();
        this.domain.selectedListRow = {} as ExtendedRiCommCrit;
        this.userData = this.angularDataService.getUser().getUserData();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.vari = this.angularDataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage();
        }
        this.domain.requiredToolsList = [];
		this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
        this.getRiSetup();
        this.gridCanEdit = false;
        this.isCritCreated = false;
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
        return this.checkSaveDataFlag() && this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentCritRecordIndex > 0;
    }

    allowNext(): boolean {
        return this.checkSaveDataFlag() && this.domain.currentGridResults && this.domain.currentGridResults.length 
				&& this.domain.currentCritRecordIndex < (this.domain.currentGridResults.length - 1);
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
            this.domain.customDataEdited = false;
            this.domain.isReactivatingRecord = false;
        });
    }

    createNewCrit(): void {
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.domain.selectedListRow = {};
        this.domain.recordCreationInProcess = true;
        this.domain.isReactivatingRecord = false;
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

	doFocus(focusId: string): void {
        if (focusId) { //set focus for validation.
            setTimeout(() => {
                $('#' + focusId).focus();
            }, 10);
        }
    }

    checkSaveDataFlag(): boolean {
        return this.domain.saveDataDisable;
    }
}
