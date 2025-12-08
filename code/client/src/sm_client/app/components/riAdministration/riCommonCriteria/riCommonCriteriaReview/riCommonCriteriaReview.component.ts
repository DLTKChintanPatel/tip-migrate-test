import { OnInit, OnDestroy, Component } from '@angular/core';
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
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]})
export class RiCommonCriteriaReview extends  RiCommonCriteriaCommonController implements OnInit, OnDestroy {
	isDataModified: boolean;
	dataLoading: boolean;
	dateApproved: string;
	isScreenReadOnly: boolean;

	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService, 
		public riCommonCriteriaUsageService: RiCommonCriteriaUsageService, public riCommonCriteriaService: RiCommonCriteriaService, protected router: Router) {
		super("riCommonCriteriaReview", domain, tipSharedService, riCommonCriteriaService, router);
    }

	ngOnInit(): void {
		super.onInit();
		
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        } );
        this.subscribeToEventQueueService(this.domain, 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });

        this.isDataModified = false;
        this.loadDataOnScreen();
	}
	
	ngOnDestroy(): void {
		super.onDestroy();
	}

    loadDataOnScreen(): void {
        this.dataLoading = true;
        if (this.domain.selectedListRow && this.domain.selectedListRow.riCommCritPk && this.domain.selectedListRow.riCommCritPk > 0) {
            this.dateApproved = this.angularDataService.dateToFrmtDateDetailed(this.domain.selectedListRow.dateApproved);
            this.getRequiredToolsGridList(this.domain.selectedListRow);
        }
        this.manageScreenAccess();
        setTimeout(  () => {
            this.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = this.domain.modifiedCritRecord ? false : true;
        if (this.domain.accessType != "E" || this.domain.riSetup.reqCritApproval == "F" || !this.domain.selectedListRow || ( this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit)) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
        }
    }

    dataChanged(): void {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
            this.dataChangedParentClass();
        }
    }

    markAsApproved(): void {
        if (!this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInRiSetupApprGrp()) {
            this.domain.selectedListRow.approvedBy = this.userData.loginId;
            this.domain.selectedListRow.isApprovedByModified = "T";
            this.isDataModified = true;
            this.saveRecord();
        }
    }

    isLoginIdSameAsRevisedBy(): boolean {
        if (this.domain.riSetup.reqApprovalDiff == "T" && this.domain.selectedListRow.whoModified == this.userData.loginId) {
            this.warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            this.showOkWarningMessage(this.warningMessage);
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInRiSetupApprGrp(): boolean {
        if (this.domain.riSetup.approvalGroup && (this.userData.approvalGroups.IP.indexOf(this.domain.riSetup.approvalGroup) == -1)) {
            this.warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            this.warningMessage = this.warningMessage.replace( "%1%", this.domain.riSetup.approvalGroup );
			this.showOkWarningMessage(this.warningMessage);
            return true;
        }
        return false;
    }
}
