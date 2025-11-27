import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SpecificCriteriaReviewService } from './specificCriteriaReview.service';
import { SpecificCriteriaDomain } from '../specificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { SpecificCriteriaCommonController } from '../specificCriteriaCommon.controller';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/ipCriteria.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'specific-criteria-review',
    templateUrl: './specificCriteriaReview.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceFormViewComponent,
        DxHtmlEditorModule,
        GridComponent
    ]
})
export class SpecificCriteriaReview extends SpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    domain: SpecificCriteriaDomain;
    specificCriteriaReviewService: SpecificCriteriaReviewService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("reviewApprovalComments") reviewApprovalComments: DxHtmlEditorComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    critRecord: IpCriteria;
    constructor(specificCriteriaReviewService: SpecificCriteriaReviewService, specificCriteriaDomain: SpecificCriteriaDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("specificCriteriaReview", specificCriteriaDomain, tipSharedService, specificCriteriaReviewService, router)
        this.specificCriteriaReviewService = specificCriteriaReviewService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = specificCriteriaDomain;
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
        this.setEditorConfig();
        this.loadDataOnScreen();
    }
    loadDataOnScreen() {
        this.critRecord = this.domain.record ?? {};
        if (this.critRecord) {
            if (this.critRecord.isReviewTextRevised == 'F') {
                this.loadReviewCommentMemoText();
            }
        }
    }
    loadReviewCommentMemoText() {
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "mtsn":         this.critRecord.reviewCommentsMtsn,
            "businessUnit": this.critRecord.businessUnit
        };
        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.specificCriteriaReviewService.getMemoText(memoTextReqDto)
            .subscribe(data => {
                if (data && data.memoHtml !== null && data.memoHtml !== "") {
                    this.critRecord.reviewText = data.memoHtml;
                } else {
                    this.critRecord.reviewText = "";
                }
            });
        } else {
            this.critRecord.reviewText = "";
        }
    }
    readyForApproval() {
        this.enableDisableBasedOnPlanCode();
        this.critRecord.completedBy = this.userData.loginId;
        this.critRecord.isCompletedByModified = "T";
        this.codeMaintenanceFormViewComponent.valueChanged()
        this.saveRecord();
    }

    enableDisableBasedOnPlanCode() {
        if (this.critRecord.planCode == "%" || this.critRecord.planCode == "F") {
            this.inspectionLevelDisable = true;
        } else if (this.critRecord.planCode == "Z14") {
            if (this.domain.ipSetup.lockoutZCritInspLevel == "T") {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else {
            this.inspectionLevelDisable = false;
        }
    }

    markAsApproved() {
        if (!this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInIPSetupApprGrp()) {
            this.critRecord.approvedBy = this.userData.loginId;
            this.critRecord.isApprovedByModified = "T";
            this.codeMaintenanceFormViewComponent.valueChanged()
            this.saveDataToDb();
        }
    }
    isLoginIdSameAsRevisedBy() {
        if (this.domain.ipSetup.reqApprovalDiff == "T" && this.critRecord.whoModified == this.userData.loginId) {
            let warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }
    isLoginIdApprGrpInIPSetupApprGrp() {
        if (this.domain.ipSetup.approvalGroup && (this.userData.approvalGroups.IP.indexOf(this.domain.ipSetup.approvalGroup) == -1)) {
            let warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            warningMessage = warningMessage.replace( "%1%", this.domain.ipSetup.approvalGroup );
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }
    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 550;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.critRecord.isReviewTextRevised = 'T';
                    this.codeMaintenanceFormViewComponent.valueChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.reviewApprovalComments, editorConfig);
    }
    recordChanged(record: IpCriteria) {
        this.domain.record = record;
        this.loadDataOnScreen();
        this.domain.viewOnly = this.domain.isViewOnly() || (this.objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
