import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiSpecificCriteriaReviewService } from './riSpecificCriteriaReview.service';
import { RiSpecificCriteriaDomain } from '../riSpecificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { RiSpecificCriteriaCommonController } from '../riSpecificCriteriaCommon.controller';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'specific-criteria-review',
    templateUrl: './riSpecificCriteriaReview.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class RiSpecificCriteriaReview extends RiSpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    domain: RiSpecificCriteriaDomain;
    riSpecificCriteriaReviewService: RiSpecificCriteriaReviewService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("reviewApprovalComments") reviewApprovalComments: DxHtmlEditorComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    critRecord: RiCriteria;

    constructor(riSpecificCriteriaReviewService: RiSpecificCriteriaReviewService, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService) {
        super("riSpecificCriteriaReview", riSpecificCriteriaDomain, tipSharedService, riSpecificCriteriaReviewService)
        this.riSpecificCriteriaReviewService = riSpecificCriteriaReviewService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = riSpecificCriteriaDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.critRecord = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.loadDataOnScreen();
    }

    loadDataOnScreen() {
        this.critRecord = this.domain.getCurrentSelectedRecord() ?? {};
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().riCriteriaPk && this.domain.getCurrentSelectedRecord().riCriteriaPk > 0) {
            this.getRequiredToolsGridList(this.domain.getCurrentSelectedRecord());
        }
    }

    markAsApproved() {
        if (!this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInRiSetupApprGrp()) {
            this.critRecord.approvedBy = this.userData.loginId;
            this.critRecord.isApprovedByModified = "T";
            this.domain.record = this.critRecord;
            this.codeMaintenanceFormViewComponent.valueChanged()
            this.saveDataToDb();
        }
    }

    isLoginIdSameAsRevisedBy() {
        if (this.domain.riSetup.reqApprovalDiff == "T" && this.critRecord.whoModified == this.userData.loginId) {
            let warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInRiSetupApprGrp() {
        if (this.domain.riSetup.approvalGroup && (this.userData.approvalGroups.IP.indexOf(this.domain.riSetup.approvalGroup) == -1)) {
            let warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            warningMessage = warningMessage.replace( "%1%", this.domain.riSetup.approvalGroup );
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    recordChanged(record: RiCriteria) {
        this.domain.record = record;
        this.loadDataOnScreen();
        this.domain.viewOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
