import { Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectionStrategy } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DxHtmlEditorComponent } from "devextreme-angular";
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { IpCommonCriteriaDomain } from "../ipCommonCriteria.domain";
import { IpCommonCriteriaService } from "../ipCommonCriteria.service";
import { IpCommonCriteriaController } from "../ipCommonCriteriaController";
import { IpCommonCriteriaReviewService } from "./ipCommonCriteriaReview.service";
import { Router } from '@angular/router';

@Component({
    selector: 'ip-common-criteria-review',
    templateUrl: './ipCommonCriteriaReview.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IpCommonCriteriaReview extends IpCommonCriteriaController implements OnInit, OnDestroy {

    // Reactive properties (used in template with bindings)
    readonly dateApproved = signal<string>('');
    readonly dateCompleted = signal<string>('');
    readonly isScreenReadOnly = signal<boolean>(false);

    // Non-reactive properties (complex DTOs and internal state)
    ipCommonCriteriaReviewService: IpCommonCriteriaReviewService;
    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    isDataModified: boolean;
    dataLoading: boolean;
    critRecord: any;
    reviewComment: string;

    // ViewChild as signal
    commentsHtmlEditorComponent = viewChild<DxHtmlEditorComponent>('commentsHtmlEditor');

    constructor(ipCommonCriteriaReviewService: IpCommonCriteriaReviewService, angularDataService: AngularDataService, navigationService:
        NavigationService, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService, router: Router) {
        super("ipCommonCriteriaReview",angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService, router);

        this.ipCommonCriteriaReviewService = ipCommonCriteriaReviewService;
        this.ipCommonCriteriaDomain = ipCommonCriteriaDomain;
        this.critRecord = {};
        this.isDataModified = false;
        this.loadDataOnScreen();
    }

    ngOnInit(): void {

        super.onInit();
        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain,'UPDATE_DOMAIN_OBJ', () => {
            this.updateDomainCritObjectOnTabChange();
        })

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain,'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.isDataModified = false;
            // this.clear(); // to do
            this.loadDataOnScreen();
        })
    }

    ngAfterViewInit() {
        this.setEditorConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.critRecord = !this.objectIsEmpty(this.ipCommonCriteriaDomain.getModifiedCritRecord()) ? lodash.cloneDeep( this.ipCommonCriteriaDomain.getModifiedCritRecord() ) : lodash.cloneDeep( this.ipCommonCriteriaDomain.getSelectedListRow() );
        if (!this.objectIsEmpty(this.critRecord) ) {
            this.dateApproved.set(dateToFrmtDateDetailed(this.critRecord.dateApproved));
            this.dateCompleted.set(dateToFrmtDateDetailed(this.critRecord.dateCompleted));

            if ( this.critRecord.isReviewTextRevised == 'F' ) {
                this.loadReviewCommentMemoText();
            } else {
                let reviewApprComments = (this.critRecord.reviewText) ? this.critRecord.reviewText : "";
            }

            this.getRequiredToolsGridList(this.critRecord);
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isScreenReadOnly.set(false);
        this.ipCommonCriteriaDomain.setCreateNewDisable(false);
        this.ipCommonCriteriaDomain.setSaveDataDisable(!this.objectIsEmpty(this.ipCommonCriteriaDomain.getModifiedCritRecord()) ? false : true);

        const condition1 = this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E';
        const condition2 = this.ipCommonCriteriaDomain.ipSetup.reqCritApproval == "F";
        const condition3 = this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit;
        const condition4 = this.objectIsEmpty(this.ipCommonCriteriaDomain.getSelectedListRow());

        if ( condition1 || condition2 || condition3 || condition4 ) {
            this.isScreenReadOnly.set(true);
            this.ipCommonCriteriaDomain.setDeleteDisable(true);
            if ( this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E') {
                this.ipCommonCriteriaDomain.setCreateNewDisable(true);
            }
        }
    }

    reviewTextEdited() {
        this.critRecord.isReviewTextRevised = 'T';
        this.dataChanged();
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly() ) {
            this.isDataModified = true;
            this.ipCommonCriteriaDomain.setCreateNewDisable(true);
            this.dataChangedParentClass();
        }
    }

    loadReviewCommentMemoText () {
        let memoTextReqDto = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "mtsn":         this.critRecord.reviewCommentsMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return firstValueFrom(this.ipCommonCriteriaReviewService.getMemoText( memoTextReqDto ))
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.reviewComment = data.memoHtml;
                        this.dataLoading = true;
                        this.critRecord.reviewText = this.reviewComment;
                    } else {
                        this.critRecord.reviewText = "";
                    }
                    this.dataLoading = false;
                   return Promise.resolve();
                } );
        } else {
            this.critRecord.reviewText = "";
            return Promise.resolve();
        }
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly() ) {
                this.ipCommonCriteriaDomain.setModifiedCritRecord(this.critRecord);
            } else {
                const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
                this.ipCommonCriteriaDomain.setModifiedCritRecord(modifiedRecord ? modifiedRecord : null);
            }
        }
    }

    readyForApproval () {
        this.critRecord.completedBy = this.userData.loginId;
        this.critRecord.isCompletedByModified = "T";
        this.isDataModified = true;
        this.saveRecord();
    }

    markAsApproved () {
        if ( !this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInIPSetupApprGrp() ) {
            this.critRecord.approvedBy = this.userData.loginId;
            this.critRecord.isApprovedByModified = "T";
            this.isDataModified = true;
            this.saveRecord();
        }
    }

    isLoginIdSameAsRevisedBy () {
        if ( this.ipCommonCriteriaDomain.ipSetup.reqApprovalDiff == "T" && this.critRecord.whoModified == this.userData.loginId ) {
            let warningMessage = this.lang().CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInIPSetupApprGrp () {
        if ( this.ipCommonCriteriaDomain.ipSetup.approvalGroup && ( this.userData.approvalGroups.IP.indexOf( this.ipCommonCriteriaDomain.ipSetup.approvalGroup ) == -1 ) ) {
            let warningMessage = this.lang().YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            warningMessage = warningMessage.replace( "%1%", this.ipCommonCriteriaDomain.ipSetup.approvalGroup );
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            return true;
        }
        return false;
    }

    setEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 550;

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.reviewTextEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };

        const editorComponent = this.commentsHtmlEditorComponent();
        if (editorComponent) {
            setHtmlConfigToComponent(editorComponent, editorConfig);
        }
        return editorConfig;
    }
}

