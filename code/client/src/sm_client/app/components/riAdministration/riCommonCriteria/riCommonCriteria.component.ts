import { Router, RouterModule } from '@angular/router';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RiCommonCriteriaDomain, ExtendedRiCommCrit } from './riCommonCriteria.domain';
import { RiCommonCriteriaCommonController } from './riCommonCriteriaCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiCommonCriteriaService } from './riCommonCriteria.service';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import * as lodash from 'lodash';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

@Component({
	selector: 'ri-common-criteria',
	templateUrl: './riCommonCriteria.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class RiCommonCriteria extends RiCommonCriteriaCommonController implements OnInit, OnDestroy {
    constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService, public riCommonCriteriaService: RiCommonCriteriaService, router: Router) {
		super("riCommonCriteria", domain, tipSharedService, riCommonCriteriaService, router);

		// Add effect() for reactive logic - will react to domain signal changes
		effect(() => {
			// React to selectedListRow changes
			const selectedRow = this.domain.selectedListRow();
			if (selectedRow) {
				// Components can react to selection changes here
				// This replaces the old EventQueueService pattern
			}
		});
    }
	ngOnInit(): void {
		super.onInit();
        this.domain.selectedListRow.set({} as ExtendedRiCommCrit);
        this.userData = this.angularDataService.getUser().getUserData();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.requiredToolsList = [];
        this.getRiSetup();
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
        if (this.domain.recordModified()) {
            this.warningMessage = this.lang().SAVE_DATA_WARNING;
            this.showOkWarningMessage(this.warningMessage);
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord(): void {
        if (!this.checkIfUnsavedDataAvailable()) {
            const currentResults = this.domain.currentGridResults();
            const currentIndex = this.domain.currentCritRecordIndex();
            if (currentResults && currentResults.length > 1 && currentIndex > 0) {
                this.domain.currentCritRecordIndex.update(idx => idx - 1);
                this.setRecord(currentResults[currentIndex - 1]);
            }
        }
    }

    nextRecord(): void {
        if (!this.checkIfUnsavedDataAvailable()) {
            const currentResults = this.domain.currentGridResults();
            const currentIndex = this.domain.currentCritRecordIndex();
            if (currentResults && currentResults.length > 1
				&& currentIndex < currentResults.length - 1) {
                this.domain.currentCritRecordIndex.update(idx => idx + 1);
                this.setRecord(currentResults[currentIndex + 1]);
            }
        }
    }

    firstRecord(): void {
        // TODO: Fix hlog usage - $log.info('firstRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            const currentResults = this.domain.currentGridResults();
            if (currentResults && currentResults.length > 1) {
                this.domain.currentCritRecordIndex.set(0);
                this.setRecord(currentResults[0]);
            }
        }
    }

    lastRecord(): void {
        // TODO: Fix hlog usage - $log.info('lastRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            const currentResults = this.domain.currentGridResults();
            if (currentResults && currentResults.length > 1) {
                const lastIndex = currentResults.length - 1;
                this.domain.currentCritRecordIndex.set(lastIndex);
                this.setRecord(currentResults[lastIndex]);
            }
        }
    }

    // Computed signal for save button state (used in template)
    checkSaveDataFlag = computed(() => this.domain.saveDataDisable());

    // Computed signals for navigation button states (memoized, better performance)
    allowPrev = computed(() => {
        const currentResults = this.domain.currentGridResults();
        const currentIndex = this.domain.currentCritRecordIndex();
        return this.checkSaveDataFlag() && currentResults && currentResults.length && currentIndex > 0;
    });

    allowNext = computed(() => {
        const currentResults = this.domain.currentGridResults();
        const currentIndex = this.domain.currentCritRecordIndex();
        return this.checkSaveDataFlag() && currentResults && currentResults.length
				&& currentIndex < (currentResults.length - 1);
    });

    cancelEdit(): void {
        // Set flag to prevent validation during cancel
        this.domain.isCanceling.set(true);

        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable.set(true);
            this.domain.createNewDisable.set(false);
            this.domain.deleteDisable.set(false);
            this.domain.recordCreationInProcess.set(false);
            this.domain.headerDisable.set(false);
            this.domain.selectedListRow.set(lodash.cloneDeep(this.domain.originalRecord()));
            // Reset recordModified to trigger effect in child components
            this.domain.recordModified.set(false);
            // Note: Removed dispatchEvent - components react via effect() to signal changes
            this.domain.customDataEdited.set(false);
            this.domain.isReactivatingRecord.set(false);

            // Clear the canceling flag after a short delay to ensure blur event completes
            setTimeout(() => {
                this.domain.isCanceling.set(false);
            }, 100);
        });
    }

    createNewCrit(): void {
        this.domain.originalRecord.set(lodash.cloneDeep(this.domain.selectedListRow()));
        this.domain.selectedListRow.set({} as ExtendedRiCommCrit);
        this.domain.recordCreationInProcess.set(true);
        this.domain.isReactivatingRecord.set(false);
        this.navigate(['/app/ricommoncriteria/ricommoncriteriadetail'], {});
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
				let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
				this.messageDialogBoxService.show(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.YESNO)
					.then(response => {
						if (response == MESSAGE_DIALOG_BOX.YES) {
							this.saveDataToDb(true);
						}
					});
			} else {
				let warningMessage = this.lang().USER_NOT_ALLOWED_TO_DELETE_CRITERIA;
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

	logTabClick(tabName: string): void {
		// Tab click logging removed
	}
}
