import { OnInit, OnDestroy, Component, ChangeDetectionStrategy, effect, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RiCommonCriteriaCommonController } from '../riCommonCriteriaCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiCommonCriteriaDomain } from '../riCommonCriteria.domain';
import { RiCommonCriteriaUsageService } from '../riCommonCriteriaUsage/riCommonCriteriaUsage.service';
import { RiCommonCriteriaService } from '../riCommonCriteria.service';

@Component({
	selector: 'ri-common-criteria-review',
	templateUrl: './riCommonCriteriaReview.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]})
export class RiCommonCriteriaReview extends  RiCommonCriteriaCommonController implements OnInit, OnDestroy {
	// MIGRATION: Converted reactive properties to signals
	readonly componentInitialized = signal<boolean>(false);
	readonly isDataModified = signal<boolean>(false);
	readonly dataLoading = signal<boolean>(false);
	dateApproved: string;
	readonly isScreenReadOnly = signal<boolean>(false);

	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService,
		public riCommonCriteriaUsageService: RiCommonCriteriaUsageService, public riCommonCriteriaService: RiCommonCriteriaService, protected router: Router) {
		super("riCommonCriteriaReview", domain, tipSharedService, riCommonCriteriaService, router);

        // MIGRATION: Replace EventQueueService subscriptions with effect()
        effect(() => {
            const selectedRow = this.domain.selectedListRow();
            const recordModified = this.domain.recordModified();
            const initialized = this.componentInitialized();
            // React when record changes and is not currently being modified AND component is initialized
            if (initialized && selectedRow && !recordModified) {
                this.isDataModified.set(false);
                this.loadDataOnScreen();
            }
        });
    }

	ngOnInit(): void {
		super.onInit();
		// MIGRATION: Removed EventQueueService subscriptions - replaced with effect() in constructor

        this.isDataModified.set(false);
        this.loadDataOnScreen();
        // Mark component as fully initialized - enables effect() reactions
        this.componentInitialized.set(true);
	}
	
	ngOnDestroy(): void {
		super.onDestroy();
	}

    loadDataOnScreen(): void {
        this.dataLoading.set(true);
        const selectedRow = this.domain.selectedListRow();
        if (selectedRow && selectedRow.riCommCritPk && selectedRow.riCommCritPk > 0) {
            this.dateApproved = this.angularDataService.dateToFrmtDateDetailed(selectedRow.dateApproved);
            this.getRequiredToolsGridList(selectedRow);
        }
        this.manageScreenAccess();
        setTimeout(() => {
            this.dataLoading.set(false);
        }, 300);
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly.set(false);
        this.domain.saveDataDisable.set(this.domain.modifiedCritRecord ? false : true);
        const selectedRow = this.domain.selectedListRow();
        if (this.domain.accessType != "E" || this.domain.riSetup.reqCritApproval == "F" || !selectedRow || (selectedRow && selectedRow.businessUnit != this.userData.businessUnit)) {
            this.isScreenReadOnly.set(true);
            this.domain.deleteDisable.set(true);
        }
    }

    dataChanged(): void {
        if (!this.dataLoading() && !this.isScreenReadOnly()) {
            this.isDataModified.set(true);
            this.dataChangedParentClass();
        }
    }

    markAsApproved(): void {
        if (!this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInRiSetupApprGrp()) {
            this.domain.selectedListRow.update(row => ({
                ...row,
                approvedBy: this.userData.loginId,
                isApprovedByModified: "T"
            }));
            this.isDataModified.set(true);
            this.saveRecord();
        }
    }

    isLoginIdSameAsRevisedBy(): boolean {
        const selectedRow = this.domain.selectedListRow();
        if (this.domain.riSetup.reqApprovalDiff == "T" && selectedRow && selectedRow.whoModified == this.userData.loginId) {
            this.warningMessage = this.lang().CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            this.showOkWarningMessage(this.warningMessage);
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInRiSetupApprGrp(): boolean {
        if (this.domain.riSetup.approvalGroup && (this.userData.approvalGroups.IP.indexOf(this.domain.riSetup.approvalGroup) == -1)) {
            this.warningMessage = this.lang().YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            this.warningMessage = this.warningMessage.replace( "%1%", this.domain.riSetup.approvalGroup );
			this.showOkWarningMessage(this.warningMessage);
            return true;
        }
        return false;
    }
}
