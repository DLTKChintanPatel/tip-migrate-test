import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, signal, effect, ChangeDetectorRef } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from '../../services/navigation.service';
import $log from 'hlog';
import lodash from "lodash";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { CorrectiveActionDomain, ExtendedCaRecord } from "./correctiveAction.domain";
import { CorrectiveActionService } from "./correctiveAction.service";
import { CorrectiveActionCommonController } from "./correctiveActionCommon.controller";
import { CaReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/caReverseRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { CaReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/caReportRequestDTO.model";
import { CaSubscriptionInfoDTO } from "src/sm_client/app/common/dataservice/dto/caSubscriptionInfoDTO.model";
import { CaProcessReport } from "src/sm_client/app/common/dataservice/domain/caProcessReport.model";
import { CaTypeRptTypeRel } from "src/sm_client/app/common/dataservice/domain/caTypeRptTypeRel.model";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import Query from "devextreme/data/query";
import { CaSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/caSubscriptionListRequestDTO.model";
import { SubscriptionIdentifierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { GSubscriptionIdent } from "src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { ColumnEditCellTemplateData } from "devextreme/ui/data_grid";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent, DxTextBoxModule } from "devextreme-angular";
import { TipEmailReportComponent } from "src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component";
import { CaTaskPlanDTO } from "src/sm_client/app/common/dataservice/dto/caTaskPlanDTO.model";
import { map } from "rxjs/operators";
import { firstValueFrom } from "rxjs";
import { Popup5WhyComponent } from "../5WhyPopup/5WhyPopup.component";
import { copyLinkToClipboard } from "../../utils/clipboardUtils";
import { ClipboardLinkParamsType } from "../../utils/utilTypes";
import { popupOkClickType, TipPopupComponent } from "../tipBasicComponents/tip-popup/tip-popup.component";
import { TipNavigationEvent } from "../tipBasicComponents/tip-nav-bar/tip-nav-bar.component";
import { CAListResultDTO } from "../../common/dataservice/dto/cAListResultDTO.model";

type ProcessReportOption = {
	reportType?: any;
    reportTypeObj?: any;
	reportOption?: string;
	printRelatedAttachments?: boolean;
	headerImage?: boolean;
	includeTaskPlanning?: boolean;
	businessUnit?: string;
    useEmail?: boolean;
    includePopUpInformation?: boolean;
}

@Component({
	changeDetection: ChangeDetectionStrategy.OnPush,
	selector: 'corrective-action',
	templateUrl: './correctiveAction.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        DxHtmlEditorModule,
        ReassigneeFindFormComponent,
        TipDownloadFileComponent,
        TipAuditTrailComponent,
        TipInfoDrilldownComponent,
        GridComponent,
        TipEmailReportComponent,
        LoginIdFindFormComponent,
        DxTextBoxModule,
        Popup5WhyComponent,
        TipPopupComponent
    ]
})
export class CorrectiveActionComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	nextTaskAfterApprovalGroupFindFormClickOk: string;
	findFormLoaded = { infoDrillDown: false, };
	processReport = signal<ProcessReportOption>({
        useEmail: false,
        headerImage: true,
        reportOption: "selectedCurCa",
        printRelatedAttachments: false,
        businessUnit: this.userData.businessUnit
    });
	reportTypeList = signal<CaTypeRptTypeRel[]>([]);
    caProcessReport = signal<CaProcessReport>(null);
	reportTypeDisable = signal<boolean>(false);
	taskPlanningDisable = signal<boolean>(false);
	requireGroupForProcess: boolean;
	documentReversalCaStatus: string;
	documentReversalCommentModel = signal<string>('');
	documentReversalAskComments: boolean;
	caStatus: string | null;
	canumber: string;
	caWhoResp: string;
	whoModified: string;
	okAction: () => void;
    caSubscriptionListGridConfig: TipGridConfig<unknown>;
    caSubscriptionListGridHelper: GridHelper
    caSubscriptionGridConfig: TipGridConfig<CaSubscriptionInfoDTO>;
    caSubscriptionModified = signal<boolean>(false);
    caSubscriptionSavedRow: any;
    caSubscriptionGridData = signal<CaSubscriptionInfoDTO[]>([]);
    caSubscriptionModifiedRow: any;
    caSubscriptionGridContainer: string;
    caSubscriptionGridGenericName: string;
    currentCaSubIndex: any;
    addCaSubTemplate = signal<boolean>(false);
    subscriptionIdentifiers: GSubscriptionIdent[];
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    thisContext: any;
    loginIdRowIndex: any;
    loginIdRecords: any[];
    reassignmentSiteCode: string;
    reassignmentSupplier: string;
    isCreateApprovalGroup: boolean;
    caTaskPlanGridData = signal<CaTaskPlanDTO[]>([]);
    moduleName: string;
    allCaListForReport = signal<CAListResultDTO[]>(null);
    selectedCaListForReport = signal<CAListResultDTO[]>([]);

    infoDrillDown = viewChild(TipInfoDrilldownComponent);
    tipDownloadFileComponent = viewChild(TipDownloadFileComponent);
    tipEmailReportComponent = viewChild(TipEmailReportComponent);
    caTypeGrid = viewChild<GridComponent>('caTypeGrid');
    caSubscriptionGrid = viewChild<GridComponent>('caSubscriptionGrid');
    loginFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginFindFormComponent = viewChild(LoginIdFindFormComponent);
    auditTrailComponentView = viewChild(TipAuditTrailComponent);
	// @ViewChild(DxHtmlEditorComponent) documentReversalCommentsContainer: DxHtmlEditorComponent;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    reassignFindFormComponent = viewChild(ReassigneeFindFormComponent);
    documentReversalCommentsContainer = viewChild<DxHtmlEditorComponent>('documentReversalCommentsContainer');
    fiveWhyPopUpComponent = viewChild(Popup5WhyComponent);
    tipPopupComponent = viewChild(TipPopupComponent);
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}

	constructor(public navigationService: NavigationService, public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public correctiveActionService: CorrectiveActionService, router: Router, private cdr: ChangeDetectorRef) {
        super('correctiveaction', domain, tipSharedService, notificationService, correctiveActionService, router);
		this.thisContext = this;
		this.domain.setUserData(this.userData);
		this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createApqApprovalGroup method called in this class
        this.domain.caProcessTypeList.set([]);
        this.processReport.set({
            useEmail: false,
            headerImage: true,
            reportOption: "selectedCurCa",
            printRelatedAttachments: false,
            businessUnit: this.userData.businessUnit
        });
	    this.domain.allAttachmentBarSettings = [];
        this.angularDataService = tipSharedService.angularDataService;
        this.thisContext = this;
		this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
		this.okAction = () => {
			hideModal('#warningMessCa');
        };

        // Setup effects for viewChild signals with lazy-loaded components
        effect(() => {
            const component = this.infoDrillDown();
            if (component) {
                this.domain.infoDrillDown.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.loginFindFormComponent();
            if (component) {
                this.loginFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.auditTrailComponentView();
            if (component) {
                this.auditTrailComponent.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.reassignFindFormComponent();
            if (component) {
                this.reassignFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.fiveWhyPopUpComponent();
            if (component) {
                this.domain.popup5WhyComponent.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.tipPopupComponent();
            if (component) {
                this.domain.tipPopupComponent.componentSetter(component);
            }
        });
	}

	ngOnInit(): void {
        super.onInit();
		this.domain.pwadminLoaded = this.getPwadmin();
        this.setCaTypeAllowEdit();
        this.getSubscriptionIdentifiers();
		this.subscribeToEventQueueService(this.domain, "REVERSE_CA", (queryArg) => {
            this.doReverseCa(queryArg.payload.comments, queryArg.payload.assignTo);
        });

        this.fiveWhyPopUpTitle = this.enums.POP_UP_5_WHY_TITLES.CA_5_WHY_POPUP_TITLE;
        this.moduleName = "CA";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.caSubscriptionListGridHelper = new GridHelper(this.angularDataService, this.caSubscriptionGridContainer, this.caSubscriptionGridGenericName, this.caSubscriptionGrid()?.getGridInstance())
        this.caTypeListGridHelper = new GridHelper(this.angularDataService, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.caTypeGrid()?.getGridInstance())
        this.caSubscriptionListGridConfig = this.getCaSubscriptionGridConfig();
        this.setEditorConfigDocRev();
        this.auditTrailComponent.loadComponent();
    }

	getPwadmin (): Promise<any> {
        if ( this.domain.getCaPwadmin() && !objectIsEmpty(this.domain.getCaPwadmin()) ) {
            return new Promise((resolve, reject) => {
                resolve([]);
            });
        } else {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return new Promise((resolve, reject) => {
                this.correctiveActionService.getCaPwAdmin(params)
                    .subscribe(data => {
                        $log.info('get pwadmin: ', data);
                        if (data?.message) {
                            this.navigate(['error'], { "data": data.message });
                        } else {
                            this.domain.setCaPwadmin(data?.caPwadmin);
                            resolve([]);
                        }
                    });
            });
        }
    }

    isProcessEnabled () {
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled () {
        return this.domain.getReassignEnabled();
    }

	canReassign() {
        return this.domain.userHasEditAccess() &&
        this.domain.sName?.indexOf( 'calist' ) == -1 &&
        this.domain.getCaRecord() &&
        this.domain.getCaRecord()?.casn > 0 &&
        (!this.domain.getCaRecord()?.isCaViewOnly || this.domain.getCaRecord()?.isCaViewOnly == false ) &&
        this.domain.getCaRecord()?.caStatus != 'CLS' &&  this.domain.getCaRecord()?.caStatus != 'VD' &&
        !this.domain.lockedByOther() &&
        this.domain.getCaPwadmin() && this.domain.getCaPwadmin().alwReassign == 'T' &&
        ((this.domain.getCaType() && this.domain.getCaType()?.limitReassignToAuthor == "T")
            ? this.userData.loginId == this.domain.getCaRecord()?.caInspector : true)
        && this.domain.relatedCaTypeAllowsEdit();
    }

	isEditingRecord () {
        return this.domain.getIsCaUpdating() || this.domain.getIsCaCreating();
    }

	checkCurrentPage(pageName) {
		// return this.$state.current.name.indexOf(pageName) != -1;
		let response = false;
		if (this.navigationService.getCurrentState().name?.includes(pageName)) {
			response = true;
		}
		return response;
	}

    allowReverse () {
        let row = this.domain.getCaData()?.caResults;
        if ( !row ) {
            return false;
        }
        if ( this.domain.lockedByOther() ) {
            return false;
        }
        if ( row.caStatus === 'NEW' || row.caStatus === 'VD' ) {
            return false;
        }
        if ( (this.domain.getCaPwadmin().alwRvrsRvsCls !== 'T' || (this.domain.getCaData() && this.domain.getCaData().caTypes && this.domain.getCaData()?.caTypes?.alwRvrsFromCls !== 'T')) && row.caStatus === 'CLS' ) {
            return false;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsOther === 'T' && row.caStatus === 'WCL' &&
             !(this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) ) {
            return true;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsOther === 'T' && row.caStatus === 'WFL' &&
             !(this.checkCurrentPage('followup') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) ) {
            return true;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsOther === 'T' && row.caStatus === 'WA' &&
             !(this.checkCurrentPage('approvals') || this.checkCurrentPage('followup') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) ) {
            return true;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsOther === 'T' && row.caStatus === 'WCA' &&
             !(this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('approvals') || this.checkCurrentPage('followup') ||
               this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) ) {
            return true;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsCls === 'T' && row.caStatus === 'CLS' &&
             !(this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) &&
             this.domain.getCaData() && this.domain.getCaData().caTypes && this.domain.getCaData()?.caTypes?.alwRvrsFromCls === 'T' ) {
            return true;
        }
        return false;
    }

	targetCaStatusForPage () {
        if ( this.checkCurrentPage('identification') ) {
            return 'NEW';
        } else if ( this.checkCurrentPage('discrepancy') ) {
            return 'NEW';
        } else if ( this.checkCurrentPage('causecorrectiveaction') ) {
            return 'WCA';
        } else if ( this.checkCurrentPage('approvals') ) {
            return 'WA';
        } else if ( this.checkCurrentPage('followup')) {
            return 'WFL';
        } else if ( this.checkCurrentPage('closure') ) {
            return 'WCL';
        } else {
            return null;
        }
    }

	reverseCa() {
		if (this.isEditingRecord()) {
			this.tipSharedService.messageDialogBoxService.show(this.lang().SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
			return;
		}
		this.documentReversalCaStatus = this.targetCaStatusForPage();
		if (this.documentReversalCaStatus) {
			this.documentReversalCommentModel.set("");
			this.documentReversalAskComments = this.domain.getCaData().caTypes && this.domain.getCaData()?.caTypes?.rvrsCmntPrmpt === 'T';
			showModal('#documentReversalMess');
		}
	}

	documentReversalClickRestore () {
        this.documentReversalCommentModel.set("");
    }

    documentReversalClickOk () {
        let comments = this.documentReversalCommentModel();
        this.domain.reverseComments = comments;
        if ( this.domain.getCaData().caTypes && this.domain.getCaData()?.caTypes?.rvrsCmntPrmpt === 'T' ) {
            if ( this.domain.getCaData()?.caTypes?.forceReverseComment === 'T' && comments.trim() === '' ) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        // $('#documentReversalComments').focus();
                    }, 0);
                });
                return;
            } else {
				hideModal('#documentReversalMess');
            }
        } else {
			hideModal('#documentReversalMess');
        }
        this.doReverseCa(comments);
    }

    documentReversalClickCancel () {
    }

	doReverseCa ( comments: string, newWhoResp?: string, approvalGroup?: string ) {
        let documentReversalCaStatus = this.targetCaStatusForPage();
        let caType = this.domain.getCaType();
        if ( documentReversalCaStatus ) {
            let selectedListRow = this.domain.caData()?.caResults;
            let internalUser = (this.userData.restrictSupplier == null ? true : false);
            let params: CaReverseRequestDTO = {
                "casn":         selectedListRow.casn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newCaStatus":  documentReversalCaStatus,
                "comments":     comments,
                "currentState":               selectedListRow.caStatus,
                "caType":                     caType.type,
                "enableApprovalByLocateCode": caType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 selectedListRow.caLocation,
                "caWhoResp":                  newWhoResp,
                "isInternalUser":             internalUser,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "isCreateApprovalGroup":      approvalGroup || newWhoResp ? true : false
            };

            this.correctiveActionService.reverseCa( params ).subscribe( data => {
                if ( data?.message ) {
                    if (data.message == 'ASSIGN_LOGIN') {
                        this.domain.dispatchEvent('OPEN_FORCE_LOGIN_MODAL', data.loginIdList);
                    } else {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if ( data.isCreateApprovalGroup ) {
                        this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                        let supplierRestObj = this.getRestrictSupplierParamInfoObj(selectedListRow.caSupplier, selectedListRow.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        this.reassignFindFormSettings = {
                            fromModule: "CA_APPROVALS",
                            approvalOnly: false,
                            selectionModeMultiple: false,
                            supplierRestObj: supplierRestObj
                        }
                        this.reassignFindForm.loadComponent().then(element => {
                            element.showPersonApprovalFindForm(false);
                        });
                    } else {
                        let params1 = {
                            "loginId":      this.userData.loginId,
                            "businessUnit": this.userData.businessUnit,
                            "casn":         this.domain.headerInfo().casn
                        };
                        this.correctiveActionService.getCaRecord(params1).subscribe(data1 => {
                            if (data1?.message) {
                                let warningMessage = this.lang()[data1.message] ? this.lang()[data1.message] : data1.message;
                                this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.setCaData(data1);
                                this.caDataCopy.set(lodash.cloneDeep(this.domain.getCaData()));
                                this.domain.setHeaderInfo(this.domain.getCaData()?.caResults);
                                let state =  this.navigationService.getCurrentState().name;
                                if (state != null) {
                                    this.navigateWithReload(state, {'reload': state});
                                }
                                this.domain.setProcessEnabled();
                            }
                        });
                        selectedListRow.caStatus = documentReversalCaStatus;
                        this.caStatus = documentReversalCaStatus;
                    }
                }
            } );
        }
    }

	saveOrCancelData () {
        let canSave = false;
        // users can save without being able to create a document
        if ( this.domain.getCaRecord() && this.domain.userHasEditAccess() && this.isEditingRecord() && this.domain.relatedCaTypeAllowsEdit() ) {
            canSave = true;
        }

        if ( this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowDocumentCreation == 'T' ) {
            if ( this.canumber == "CA-NEW" ) {
                canSave = true;
            }
            if ( this.domain.isCAFromAM ) {
                canSave = true;
            }
        }
        if (this.domain.getCaRecord() && this.domain.getCaRecord()?.caStatus && this.domain.getCaRecord()?.caStatus.match(/^(NEW|NA)$/) && this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowFullAccessDiscrep == "T" && this.userData.menuAccessMap.CAtsDiscrepancy336?.accessType == "V" && this.isEditingRecord()) {
            canSave = true;
        }
        return canSave;
    }

    canCreateCorrectiveAction () {
        return (  this.domain.getCaPwadmin() && this.domain.userHasEditAccess() && !this.isEditingRecord() && ( this.domain.getCaPwadmin().allowDocumentCreation == 'T' )
            && (this.userData.menuAccessMap.CAtsDiscrepancy336 && this.userData.menuAccessMap.CAtsDiscrepancy336.accessType != 'N'));
    }

    //no CA delete functionality
    canDeleteCA () {
        return false;
    }

    cancelChanges () {
		TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.domain.getIsCaCreating()) {
                this.showMessageBox(this.getVariMessage('WARN_ON_NAVIGATION'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.clearDomainData();
                        this.domain.setCaData({});
                        this.domain.setIsCaCreating(false);
                        this.domain.setIsCaUpdating(false);
						this.navigate(['/app/correctiveaction/calist'], {});
                    }
                });
            } else {
                if (this.domain.getCaData()?.caResults) {
                    if (this.domain.getCaData().caResults?.casn) {
                        this.unlockCa(this.domain.getCaRecord()?.casn);
                    }
                    this.setCurrentRecord(this.domain.getCaData().caResults);
                    this.domain.setIsCaCreating( false );
                    this.domain.setIsCaUpdating( false );
					this.domain.dispatchEvent("CANCEL_DATA_ACTION_HISTORY");
                }
            }
        });
    }

	saveChanges () {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
			this.domain.dispatchEvent("CA_RECORD_SAVE")
        });
    }

    process () {
      //  let validationMessage = "";
        this.caRecord.set(this.domain.getCaRecord());
        if(this.caRecord() && this.caRecord().casn) {
           this.getCaTaskPlanGridDataAndValidate();
        }else{
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.dispatchEvent("CA_RECORD_PROCESS")
            });
        }
    }

    createCorrectiveAction (): void {
        //Clear domain data
        this.caTypeListGridConfig = this.getCaTypeListGrid(this.caTypeListGridContainer, this.caTypeGrid(), this.caTypeListGridHelper);
        this.correctiveActionService.getCaTypeList()
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data?.message ) {
                    this.navigate(['error'], { "data": data.message });

                } else {
                    this.caTypeListGridData.set(data.caTypes);
                }
            } );
			showModal('#CaTypeSelect');
        // this.navigateToIdentificationTab();
    }

    cancelReassignModal(): void {
        this.reassignFindForm.unloadComponent();
        this.unlockCa(this.domain.getCaData()?.caResults?.casn);
    }

    reassignCaPrompt (): void {
        this.caRecord.set(this.domain.getCaRecord());
        this.caType = this.domain.getCaType();
        if (this.domain.getCaData()?.caResults?.casn) {
            this.lockCaRecord(this.domain.getCaData().caResults.casn).then(data => {
                if (this.domain.lockedSn() == this.domain.getCaData().caResults.casn) {
                    this.reassignmentSupplier = this.caRecord().caSupplier;
                    this.reassignmentSiteCode = this.caRecord().siteCode;
                    this.reassignFindFormSettings = {
                        fromModule: "CA",
                        parentType: this.caType,
                        showCCLoginFld: this.domain.getCaPwadmin().allowReassignEmailCc == 'T'
                    }
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.caRecord().caSupplier, this.caRecord().siteCode, true, true, true);
                    this.reassignFindForm.loadComponent()
                    .then(element => {
                        element.openReassignModal(false, supplierRestObj);
                    })
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_CA_FIRST"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

	drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.showInfoDrillDown(this.lang().ASSIGNED_TO, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.headerInfo()?.caWhoResp,
                businessUnit: this.userData.businessUnit
            });
        }, 0);
    }

    drilldownRevisedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.showInfoDrillDown(this.lang().REVISED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.headerInfo().caWhoResp,
                businessUnit: this.userData.businessUnit
            });
        }, 0);
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("CA", this.domain.getCaRecord()?.casn, this.domain.getCaRecord()?.businessUnit)
            })
    }

	warningClickOk () {
        let okAction = this.okAction;
        this.okAction = () => {
			hideModal('#warningMessCa');
        };
        okAction();
    }

    allowCopyToClipboard() {
        if ( this.domain.getCaRecord() &&  this.domain.getCaRecord()?.casn && !this.domain.getIsCaCreating()) {
            return true;
        } else {
            return false;
        }
    }

    copyToClipboard(): void {
        const caRecord: ExtendedCaRecord = this.domain.getCaRecord();
        const params: ClipboardLinkParamsType = {
            "state"        : "/app/correctiveaction/caidentification",
            "snKey"        : "casn",
            "snValue"      : caRecord.casn.toString(),
            "businessUnit" : caRecord.businessUnit
        };
        copyLinkToClipboard(params);
    }

    downloadProcessReport() {
        this.downloadReport();
    }

    downloadReport () {
        if ( this.isReportRequestValid() ) {
            const reportParams = this.prepParamsForReport();
            const listContainer = (reportParams.reportOption != "listOfAllCa") ? "casnList" : null;
            this.tipDownloadFileComponent().downloadFileFromServer({method: "POST", name: 'ca/getReport', fields: reportParams, listContainer: listContainer});
        }
    }

    emailReport() {
        if ( this.isReportRequestValid() ) {
            const reportOption = this.processReport().reportOption;
            const massEmailSelection = this.caProcessReport()?.massEmailSelection;
            const shouldGetVendorContact = this.processReport().useEmail ||
                (!!massEmailSelection &&
                 (reportOption === 'selectedCa' || reportOption === 'selectedCurCa'));
            if (shouldGetVendorContact) {
               this.getVendorContactAndSend();
            } else {
                const reportParams = this.prepParamsForReport();
                const listContainer = (reportParams.reportOption != "listOfAllCa") ? "casnList" : null;
                this.tipEmailReportComponent().openEmailReport({emailClass: "CaReportRequestDTO", emailParams: reportParams, listContainer: listContainer});
            }
        }
    }

    isReportRequestValid(): boolean {
        const reportOption = this.processReport().reportOption;
        const isPrintCurrentRecord = reportOption == "selectedCurCa";
        const isPrintSelectedRecords = reportOption == "selectedCa";
        const isPrintAllRecords =
            reportOption == "allCaInCq" ||
            reportOption == "listOfAllCa";
        const noCurrentRecord = !this.domain.getCaData()?.caResults?.casn;
        const noSelectedRows = !this.selectedCaListForReport()?.length;
        const noGridData = !this.domain.gridStateInfo?.totalCount;

        if ((noCurrentRecord && isPrintCurrentRecord) || (noSelectedRows && isPrintSelectedRecords)) {
            this.showMessageBox('RECORD_SELECTION_REQUIRED_TO_PRINT_REPORT', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (noGridData && isPrintAllRecords) {
            this.showMessageBox('NO_DATA_TO_PRINT', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    prepParamsForReport (): CaReportRequestDTO {
        let params: CaReportRequestDTO = {...this.processReport()};
        params.caNumber = "";
        params.caBusinessUnit =  this.userData.businessUnit;
        params.reportBusinessUnit = this.caProcessReport()?.businessUnit ?? this.userData.businessUnit;
        params.reportType = this.processReport().reportTypeObj.caRptType;
        params.reportOption = this.processReport().reportOption;
        params.printRelatedAttachments = this.processReport().printRelatedAttachments;
        params.useEmail = this.processReport().useEmail;
        params.headerImage = this.processReport().headerImage;
        if (this.processReport().reportOption == "selectedCurCa") {
            params.casnList = [this.domain.getCaData().caResults.casn];
        } else if (this.processReport().reportOption == "selectedCa") {
            params.casnList =[...new Set(this.selectedCaListForReport().map(ca => ca.casn))];
        } else {
            params.casnList =[...new Set(this.allCaListForReport().map(ca => ca.casn))];
        }
        params.casn = this.domain.getCaData().caResults.casn;
        params.includePopUpInformation = this.processReport().includePopUpInformation;
        return params;
    }

    async loadListForReportDownload(): Promise<CAListResultDTO[]> {
        if (objectIsEmpty(this.domain.lastQuery)) {
            return [];
        }

        const params = {...this.domain.lastQuery, exportingData: true};
        const data = await firstValueFrom(this.angularDataService.queryCAList(params).pipe(map(res => res.body)));
        if (data.message) {
            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return data.caresponseDTO ?? [];
    }

   toggleReport(): void {
        this.allCaListForReport.set(null);
        this.processReport.update(pr => ({ ...pr, reportOption: "selectedCurCa", useEmail: false }));
        this.setCaTypeToCaProcessReportType();
        showModal('#processReport');
    }

    setCaTypeToCaProcessReportType(): void {
        if (this.processReport().reportOption === "selectedCurCa" && !this.domain.getCaData()?.caResults?.casn) {
            return;
        }

        let params: any = {
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.caProcessTypeList() == null || this.domain.caProcessTypeList().length < 1) {
            this.correctiveActionService.getCaProcessReportList(params).subscribe(data => {
                console.log(data);
                if (data?.message) {
                    this.tipSharedService.messageDialogBoxService.show(data?.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let tempCaProcessTypeList: any = [];
                    if (data?.caProcessReportList) {
                        tempCaProcessTypeList = data?.caProcessReportList.sort((a, b) => a.caRptTypeOrder - b.caRptTypeOrder);
                    }
                    this.domain.caProcessTypeList.set(tempCaProcessTypeList);
                    if (this.domain.caTypeToCaProcessReportList() == null || this.domain.caTypeToCaProcessReportList().length < 1) {
                        params.type = this.domain.getCaData()?.caTypes?.type;
                        this.correctiveActionService.getCaTypeReportTypeRelList(params).subscribe(data => {
                            console.log(data);
                            if (data?.message) {
                                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.caTypeToCaProcessReportList.set(data?.caTypeReportTypeRelList);
                                this.filterReportSetup();
                            }
                        });
                    } else {
                        this.filterReportSetup();
                    }
                }
            });
        } else {
            this.filterReportSetup();
        }
    }

    filterReportSetup() {
        let selectedCaType = [];
        if (this.processReport().reportOption == "selectedCurCa") {
            selectedCaType.push(this.domain.getCaData().caTypes.type);
        } else if (this.processReport().reportOption == "selectedCa") {
            selectedCaType = this.selectedCaListForReport().map(item => item.caType);
        } else {
            selectedCaType = this.allCaListForReport().map(item => item.caType);
        }

        let reportTypeRelList = this.domain.caTypeToCaProcessReportList()
            .filter(item => selectedCaType.includes(item.caType))
            .map(item => item.caRptType);

        this.reportTypeList.set(this.domain.caProcessTypeList().map(item => item));
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            this.reportTypeList.update(list => list.filter(item => reportTypeRelList.includes(item.caRptType)));
        }

        if (this.reportTypeList() != null && this.reportTypeList().length > 0) {
            const currentTypeStillValid = this.processReport().reportTypeObj &&
                this.reportTypeList().find(t => t.caRptType === this.processReport().reportTypeObj?.caRptType
                    && t.businessUnit === this.processReport().reportTypeObj?.businessUnit);
            if (!currentTypeStillValid) {
                this.processReport.update(pr => ({
                    ...pr,
                    reportTypeObj: this.reportTypeList()[0],
                    reportType: this.reportTypeList()[0].caRptType,
                    businessUnit: this.reportTypeList()[0].businessUnit
                }));
            }
        }
        this.caProcessReportTypeChanged();
    }

    onReportTypeObjChanged(type: any) {
        this.processReport.update(pr => ({ ...pr, reportTypeObj: type, reportType: type?.caRptType, businessUnit: type?.businessUnit }));
        this.caProcessReportTypeChanged();
    }

    caProcessReportTypeChanged() {
        let processReportSetup = this.domain.caProcessTypeList().find(item => (item.caRptType == this.processReport().reportTypeObj.caRptType
            && item.businessUnit == this.processReport().reportTypeObj.businessUnit));
        this.caProcessReport.set(processReportSetup ? processReportSetup : {});
        this.processReport.update(pr => ({
            ...pr,
            reportType: this.caProcessReport(),
            includePopUpInformation: processReportSetup ? processReportSetup.defaultPopupCheckbox == 'T' : false
        }));
    }

    async caReportOptionChanged(option: string): Promise<void> {
        this.processReport.update(pr => ({ ...pr, reportOption: option }));
        this.reportTypeList.set([]);
        this.processReport.update(pr => ({ ...pr, reportType: '' }));
        if (this.processReport().reportOption == "selectedCurCa") {
            this.reportTypeDisable.set(false);
            this.setCaTypeToCaProcessReportType();
        } else {
            if (!this.allCaListForReport()) {
                this.allCaListForReport.set(await this.loadListForReportDownload());
            }
            if (this.processReport().reportOption == "listOfAllCa") {
                this.processReport.update(pr => ({ ...pr, printRelatedAttachments: false }));
                this.setCaTypeToCaProcessReportType();
                this.reportTypeDisable.set(true);
            } else if (this.processReport().reportOption == "allCaInCq") {
                this.reportTypeDisable.set(false);
                this.setCaTypeToCaProcessReportType();
            } else if (this.processReport().reportOption == "selectedCa") {
                this.selectedCaListForReport.set(this.domain.getAllSelectedListRows().filter(row =>
                    this.allCaListForReport().some(ca => ca[this.domain.getKeyName()] == row[this.domain.getKeyName()])));
                this.reportTypeDisable.set(false);
                this.setCaTypeToCaProcessReportType();
            }
        }
    }

    printRelAttachDisable() {
        return this.processReport().reportOption === 'listOfAllCa' || !!this.processReport().useEmail;
    }

    useSupplierEmailChanged(value: boolean) {
        this.processReport.update(pr => ({ ...pr, useEmail: value, printRelatedAttachments: value ? false : pr.printRelatedAttachments }));
    }

    useSupEmailDisable() {
        let result = true;
        if (this.processReport()) {
            if (this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowMassEmail === 'T' &&
                this.caProcessReport() && this.caProcessReport().caEnableSupEmailDest === 'T' &&
                this.processReport().reportOption === "selectedCa" &&
                this.checkMultipleRecordsWithSameSupplierSelected()) {
                result = false;
            }
        }
        return result;
    }

    checkMultipleRecordsWithSameSupplierSelected() {
        const allSelectedListRows = this.domain.getAllSelectedListRows();
        return allSelectedListRows.length > 1 &&
            !!allSelectedListRows[0]?.caSupplier &&
            !allSelectedListRows.some(record =>
                record.caSupplier != allSelectedListRows[0].caSupplier
                || record.siteCode != allSelectedListRows[0].siteCode);
    }

    getSubscriptionIdentifiers () {
        if (this.correctiveActionService.getSubscriptionIdentifierList) {
            this.subscriptionIdentifiers = [];
            let params: SubscriptionIdentifierListRequestDTO = {
                "subscriptionIdent": null,
                "subscriptionDesc":  null,
                "rStatus":           'A',
                "businessUnit":      this.userData.businessUnit,
                "includeChild":      false
            };
            this.correctiveActionService.getSubscriptionIdentifierList(params).subscribe(data => {
                if (data?.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data && data.subscriptionIdentifierList) {
                        this.subscriptionIdentifiers = data.subscriptionIdentifierList;
                    }
                }
            });
        }
    }

    showCaSubscription () {
        if (this.domain.headerInfo().caSubscriptionCasn) {
            if (!this.caSubscriptionGridConfig) {
                this.caSubscriptionGridConfig = this.getCaSubscriptionGridConfig();
            }
            this.caSubscriptionModified.set(false);
            this.caSubscriptionModifiedRow = null;
            this.caSubscriptionSavedRow = null;
            let params: CaSubscriptionListRequestDTO = {
                "casn":         this.domain.headerInfo().caSubscriptionCasn,
                "businessUnit": this.userData.businessUnit
            };
            this.correctiveActionService.getCaSubscriptionList(params).subscribe(data => {
                if (data?.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    showModal('#warningMessCa');
                } else {
                    this.caSubscriptionGridData.set(data?.subscriptions);
                    showModal('#caSubscriptionModal');
                }
                this.caSubscriptionGrid().getGridInstance().refresh();
            });
        }
    }

    getCaSubscriptionGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caSubscriptionGridContainer);
        let self = this;
        gridConfig.columns = this.correctiveActionService.getCaSubscriptionGridColumns( this.lang(), this.subscriptionIdentifiers );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.domain.getCaPwadmin()?.allowSubscribeOwnLogin === 'T' ||
                           this.domain.getCaPwadmin()?.allowSubscribeAllLogin === 'T'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.caSubscriptionModified() && !this.caSubscriptionSavedRow) {
                this.caSubscriptionSavedRow = lodash.cloneDeep(e.oldData);
            }
            if (e.newData.subscriptionIdent != null) {
                e.newData.subscriptionIdent = e.newData.subscriptionIdent ? e.newData.subscriptionIdent.toUpperCase() : null;
            }
            if (e.newData.loginId != null) {
                e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
            }
        };
        // gridConfig.onRowInserting = ( e ) => {
        //     if ( e.newData.loginId ) {
        //         e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
        //     }
        // };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.caSubscriptionModified.set(true);
                this.caSubscriptionModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.caSubscriptionModified() && (e.row.data.casn != this.caSubscriptionModifiedRow?.casn ||
                                                     e.row.data.loginId != this.caSubscriptionModifiedRow?.loginId ||
                                                     e.row.data.caSubscriptionRelationPk != this.caSubscriptionModifiedRow?.caSubscriptionRelationPk) ) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginId') {
                    // e.editorElement.addClass( "lowercase" );
                    if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' &&
                        'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorOptions.disabled = false;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    if (this.domain.getCaPwadmin().allowSubscribeOwnLogin !== 'T' &&
                        this.domain.getCaPwadmin().allowSubscribeAllLogin !== 'T') {
                        e.editorOptions.disabled = true;
                    } else {
                        // e.editorElement.addClass('uppercase');
                        e.editorOptions.maxLength = 30;
                        this.columnValueChanged(e, 'subscriptionIdent');
                    }
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, index) => {
        //     superCustomizeColumns(columns, index);
        //     $.each(columns, (index_, col) => {
        //         if (col.dataField === 'loginId') {
        //             if (//this.domain.getCaPwadmin().allowSubscribeOwnLogin !== 'T' &&
        //                 this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T') {
        //                 col.cellTemplate = (container, options) => {
        //                     if (options.data.loginId) {
        //                         container.append(`${options.data.loginId} `);
        //                     } else {
        //                         container.append(`${""} `);
        //                     }
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(this.cascope));
        //                 };
        //                 col.editCellTemplate = (cellElement, options) => {
        //                     $('<div>')
        //                         .appendTo(cellElement)
        //                         .dxTextBox({
        //                             "value":     options.data.loginId,
        //                             "inputAttr": {
        //                                 'style': "text-transform: lowercase"
        //                             },
        //                             "onValueChanged": (e) => {
        //                                 options.setValue(e.value ? e.value.toLowerCase() : '');
        //                                 self.caSubscriptionModified = true;
        //                                 self.caSubscriptionModifiedRow = angular.copy(self.getFilteredCaSubscriptionData()[self.currentCaSubIndex]);
        //                                 self.caSubscriptionModifiedRow.loginId = e.value ? e.value.toLowerCase() : '';
        //                             }
        //                         });
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(self.$compile(template)(self.scope));
        //                 };
        //             }
        //         } else if (col.dataField === 'subscriptionIdent') {
        //             col.lookup = {
        //                 "dataSource": options => {
        //                     let dataSourceConfiguration = {
        //                         "store": this.subscriptionIdentifiers
        //                     };
        //                     return dataSourceConfiguration;
        //                 },
        //                 "valueExpr":   'subscriptionIdent',
        //                 "displayExpr": 'subscriptionIdent'
        //             };
        //         }
        //     });
        // };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.getFilteredCaSubscriptionData().indexOf(e.data);
            if (index != self.currentCaSubIndex) {
                e.cancel = true;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.caSubscriptionModified() === false) {
                self.currentCaSubIndex = self.getFilteredCaSubscriptionData().indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRowsByIndexes(self.currentCaSubIndex);
            }
        };
        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (self.caSubscriptionModified() === false) {
                let index = self.getFilteredCaSubscriptionData().indexOf(e.data);
                self.caSubscriptionSavedRow = lodash.cloneDeep(e.data);
                if (index > -1) {
                    self.currentCaSubIndex = index;
                }
                e.component.selectRowsByIndexes(self.currentCaSubIndex);
            }
        };
        gridConfig.stateStoring = this.caSubscriptionListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.caSubscriptionListGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    getFilteredCaSubscriptionData () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };
            if (this.caSubscriptionGridData()) {
                let query = Query(this.caSubscriptionGridData());
                if (filterExpr) {
                    query = query.filter(filterExpr);
                }
                return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
            }
            return [];
        } else {
            return [];
        }
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            if (!this.caSubscriptionModified() && !this.caSubscriptionSavedRow) {
                this.caSubscriptionSavedRow = lodash.cloneDeep(e.row.data);
            }
            this.caSubscriptionModified.set(true);
            this.caSubscriptionModifiedRow = e.row.data;
        };
    }

    allowCaSubscriptionFirst () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        let keys;
        if ( dataGrid ) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index > 0;
        } else {
            return this.getFilteredCaSubscriptionData().length > 0;
        }
    }

    allowCaSubscriptionPrev () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        let keys;
        if ( dataGrid ) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index > 0;
        } else {
            return false;
        }
    }

    allowCaSubscriptionNext () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        let keys;
        if ( dataGrid ) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredCaSubscriptionData().length - 1;
        } else {
            return false;
        }
    }

    allowCaSubscriptionLast () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        let keys;
        if ( dataGrid ) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        } if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredCaSubscriptionData().length - 1;
        } else {
            return this.getFilteredCaSubscriptionData().length > 0;
        }
    }

    setGridHelper() {
        if(this.caSubscriptionGrid() && !this.caSubscriptionListGridHelper) {
            this.caSubscriptionListGridHelper = new GridHelper(this.angularDataService,
                this.caSubscriptionGridContainer, this.caSubscriptionGridGenericName,
                this.caSubscriptionGrid().getGridInstance());
        }
    }

    caSubscriptionClickOk () {
        if (this.canSaveCaSubscription()) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caSubscriptionClickCancel();
        }
    }

    caSubscriptionClickCancel () {
        hideModal('#caSubscriptionModal');
    }

    canCreateCaSubscription() {
        if (this.domain.getCaPwadmin() && (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' ||
                                             this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T')) {
            if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' && 'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin && this.caSubscriptionGridData()) {
                for (let row of this.caSubscriptionGridData()) {
                    if (this.userData.loginId === row.loginId) {
                        return false;
                    }
                }
            }
            return true;
        } else {
            return false;
        }
    }

    canDeleteCaSubscription() {
        if (!this.caSubscriptionModified() && this.domain.getCaPwadmin() && (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' ||
                                             this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T')) {
            let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
            if ( dataGrid ) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length > 0) {
                    if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T'
                    && 'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
                        let index = dataGrid.getRowIndexByKey(keys[0]);
                        let row = this.getFilteredCaSubscriptionData()[index];
                        if (row) {
                            return row.loginId === this.userData.loginId;
                        }
                    } else {
                        return this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T';
                    }
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    canSaveCaSubscription () {
        return this.caSubscriptionModified() && this.caSubscriptionModifiedRow.loginId;
    }

    canCancelCaSubscription () {
        return this.caSubscriptionModified();
    }

    firstCaSubscription () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevCaSubscription () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextCaSubscription () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastCaSubscription () {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredCaSubscriptionData().length - 1), false);
    }

    cancelCaSubscriptionChanges () {
        if (this.canCancelCaSubscription()) {
            if (this.caSubscriptionModifiedRow.caSubscriptionRelationPk === 0) {
                this.caSubscriptionGridData.update(data => {
                    const newData = [...data];
                    newData.splice(newData.length - 1, 1);
                    return newData;
                });
            } else if (this.caSubscriptionSavedRow) {
                this.caSubscriptionGridData.update(data => {
                    const newData = [...data];
                    for (let i = 0; i < newData.length; i++) {
                        if (newData[i].caSubscriptionRelationPk === this.caSubscriptionSavedRow.caSubscriptionRelationPk) {
                            newData[i] = this.caSubscriptionSavedRow;
                        }
                    }
                    return newData;
                });
            }
            this.caSubscriptionModified.set(false);
            this.caSubscriptionModifiedRow = null;
            this.caSubscriptionSavedRow = null;
            this.currentCaSubIndex = 0;
        }
    }

    createCaSubscription () {
        if (this.canCreateCaSubscription()) {
            if (this.caSubscriptionModified()) {
                this.addCaSubTemplate.set(true);
                this.saveCaSubscription();
            } else {
                this.insertNewCaSubscriptionTemplate();
            }
        }
    }

    insertNewCaSubscriptionTemplate() {
        let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
        let caSubscription: any = {
            "casn":                     this.domain.headerInfo().caSubscriptionCasn,
            "subscriptionIdent":        '',
            "loginId":                  '',
            "firstName":                '',
            "lastName":                 '',
            "deptNum":                  '',
            "deptName":                 '',
            "personnelTitle":           '',
            "phone":                    '',
            "phoneExtension":           '',
            "email":                    '',
            "dateModified":             null,
            "whoModified":              '',
            "caSubscriptionRelationPk": 0,
            "businessUnit":             this.userData.businessUnit
        };
        if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T'
        && 'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
            /**for (let row of this.caSubscriptionGridData) {
                if (row.loginId === this.userData.loginId) {
                    this.warningMessage = this.lang().DUPLICATE_SUBSCRIBED_LOGIN_ID_FOR_CA;
                    angular.element('#warningMessCa').modal('show');
                    return;
                }
            } */
            if ('T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
                caSubscription.loginId = this.userData.loginId;
            }
        }
        this.caSubscriptionGridData.update(data => [...data, caSubscription]);
        this.caSubscriptionModified.set(true);
        this.caSubscriptionModifiedRow = caSubscription;
        this.caSubscriptionSavedRow = null;
        this.currentCaSubIndex = this.getFilteredCaSubscriptionData().length - 1;
        dataGrid.refresh();
        setTimeout(() => {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredCaSubscriptionData().length - 1), false);
        }, 0);
    }

    deleteCaSubscription () {
        if (this.canDeleteCaSubscription()) {
            let dataGrid = this.caSubscriptionGrid()?.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredCaSubscriptionData();
                let row = rows[rowIndex];
                let params = {
                    "casn":         row.casn,
                    "loginId":      row.loginId,
                    "businessUnit": row.businessUnit ? row.businessUnit : this.userData.businessUnit
                };
                this.correctiveActionService.deleteCaSubscriptionRelation(params).subscribe(data => {
                    if (data?.message) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        showModal('#warningMessCa');
                        return;
                    } else {
                        const gridData = this.caSubscriptionGridData();
                        for (let i = 0; i < gridData.length; i++) {
                            if (gridData[i].loginId == row.loginId) {
                                this.caSubscriptionGridData.update(data => data.filter((_, index) => index !== i));
                                return;
                            }
                        }
                    }
                });
            }
        }
    }

    saveCaSubscription () {
        if (this.canSaveCaSubscription()) {
            if (this.caSubscriptionModifiedRow.caSubscriptionRelationPk === 0) {
                let params = {
                    "relation": {
                        "caSubscriptionRelationPk": 0,
                        "casn":                     this.caSubscriptionModifiedRow.casn,
                        "loginid":                  this.caSubscriptionModifiedRow.loginId,
                        "businessUnit":             this.caSubscriptionModifiedRow.businessUnit,
                        "subscriptionIdent":        this.caSubscriptionModifiedRow.subscriptionIdent
                    },
                    "businessUnit": this.userData.businessUnit
                };
                this.correctiveActionService.saveCaSubscriptionRelation(params).subscribe(data => {
                    if (data?.message) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.getFocusOnEditedLoginId();
                        });
                    } else {
                        let casn = this.caSubscriptionModifiedRow.casn;
                        let loginId = this.caSubscriptionModifiedRow.loginId;
                        let businessUnit = this.caSubscriptionModifiedRow.businessUnit;
                        this.caSubscriptionModified.set(false);
                        this.caSubscriptionModifiedRow = null;
                        this.caSubscriptionSavedRow = null;
                        this.getCaSubscription(casn, loginId, businessUnit);
                        if (this.addCaSubTemplate()) {
                            this.addCaSubTemplate.set(false);
                            this.insertNewCaSubscriptionTemplate();
                        }
                    }
                });
            } else {
                let params = {
                    "caSubscriptionRelationPk": this.caSubscriptionModifiedRow.caSubscriptionRelationPk,
                    "loginId":                  this.caSubscriptionModifiedRow.loginId,
                    "subscriptionIdent":        this.caSubscriptionModifiedRow.subscriptionIdent,
                    "businessUnit":             this.userData.businessUnit
                };
                this.correctiveActionService.updateCaSubscriptionRelation(params).subscribe(data => {
                    if (data?.message) {
                        this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.getFocusOnEditedLoginId();
                        });
                    } else {
                        let casn = this.caSubscriptionModifiedRow.casn;
                        let loginId = this.caSubscriptionModifiedRow.loginId;
                        let businessUnit = this.caSubscriptionModifiedRow.businessUnit;
                        this.caSubscriptionModified.set(false);
                        this.caSubscriptionModifiedRow = null;
                        this.caSubscriptionSavedRow = null;
                        this.getCaSubscription(casn, loginId, businessUnit);
                        if (this.addCaSubTemplate()) {
                            this.addCaSubTemplate.set(false);
                            this.insertNewCaSubscriptionTemplate();
                        }
                    }
                });
            }
        } else if (this.caSubscriptionModified() && !this.caSubscriptionModifiedRow.loginId) {
            this.warningMessage = this.lang().PLEASE_ENTER_LOGIN_ID;
            this.okAction = () => {
                let rows = this.getFilteredCaSubscriptionData();
                hideModal('#warningMessCa');
                for (let i = 0; i < rows.length; i++) {
                    if (rows[i].caSubscriptionRelationPk === this.caSubscriptionModifiedRow.caSubscriptionRelationPk) {
                        this.caSubscriptionGrid()?.getGridInstance().editCell(i, 'loginId');
                        break;
                    }
                }
            };
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.getFocusOnEditedLoginId();
            });
        }
    }

    setEditorConfigDocRev(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.setIsCaUpdating(true)
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentReversalCommentsContainer(), editorConfig);
    }

    getFocusOnEditedLoginId() {
        this.addCaSubTemplate.set(false);
        if (this.currentCaSubIndex != null) {
            let grid = this.caSubscriptionGrid()?.getGridInstance();
            grid.editRow(this.currentCaSubIndex);
            grid.focus(grid.getCellElement(this.currentCaSubIndex, 'loginId'));
        }
    }

    getCaSubscription(casn, loginId, businessUnit) {
        let params = {
            "casn": casn,
            "loginId": loginId,
            "businessUnit": businessUnit
        };
        this.correctiveActionService.getCaSubscriptionList(params).subscribe(data => {
            if (data?.message) {
                this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                showModal('#warningMessCa');
            } else {
                if (data?.subscriptions && data.subscriptions.length > 0) {
                    const gridData = this.caSubscriptionGridData();
                    for (let i = 0; i < gridData.length; i++) {
                        if (gridData[i].casn === data.subscriptions[0].casn &&
                            gridData[i].loginId === data.subscriptions[0].loginId &&
                            gridData[i].businessUnit === data.subscriptions[0].businessUnit) {
                            this.caSubscriptionGridData.update(data => {
                                const newData = [...data];
                                //newData[i] = data.subscriptions[0];
                                return newData;
                            });
                            break;
                        }
                    }
                }
            }
        });
    }

    onLoginCellValueChanged(options: ColumnEditCellTemplateData, e: ValueChangedEvent) {
        if (!e.event) return;
        options.setValue(e.value ? e.value.toLowerCase() : '');
        this.caSubscriptionModified.set(true);
        this.caSubscriptionModifiedRow = lodash.cloneDeep(this.caSubscriptionGridData()[this.currentCaSubIndex]);
        this.caSubscriptionModifiedRow.loginId = e.value ? e.value.toLowerCase() : '';
        this.getLoginIdAdditionalValues(e.value.toLowerCase());
    }

    getLoginIdAdditionalValues(loginId) {
        if (!(this.loginIdRecords && this.loginIdRecords.length > 0)) {
            let params: FindFormLoginIdRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId": loginId
            };
            this.correctiveActionService.getLoginIdList(params).subscribe(data =>{
                if (data?.message) {
                    this.showMessageBox(data?.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data?.loginIdList) {
                    this.loginIdRecords = data.loginIdList;
                    this.setLoginIdAdditionalValues(this.loginIdRecords.filter(item => item.loginId == loginId), this.currentCaSubIndex);
                }
            });
        } else {
            this.setLoginIdAdditionalValues(this.loginIdRecords.filter(item => item.loginId == loginId), this.currentCaSubIndex);
        }
    }

    openLoginIdFindForm (rowIndex: number) {
        if (!this.caSubscriptionModified() || this.getFilteredCaSubscriptionData()[rowIndex].caSubscriptionRelationPk == this.caSubscriptionModifiedRow.caSubscriptionRelationPk) {
            this.loginIdRowIndex = rowIndex;
            let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain?.caData()?.caResults?.caSupplier, this.domain?.caData()?.caResults?.siteCode, this.domain.supplierRestrictionObj?.supplierRestricted, true, true);
            this.loginFindForm.loadComponent()
                .then( component => {
                    component.showFindForm(supplierRestObj, false)
                })
        }
    }

    loginIdFindFormGridClickOK (rows) {
        this.setLoginIdAdditionalValues(rows, this.loginIdRowIndex);
    }

    setLoginIdAdditionalValues(rows, rowIndex) {
        if (rows.length > 0) {
            let dataGrid = this.caSubscriptionGrid().getGridInstance();
            dataGrid.byKey(dataGrid.getKeyByRowIndex(rowIndex)).then(data => {
                const gridData = this.caSubscriptionGridData();
                const i = gridData.indexOf(data);
                if (i > -1) {
                    if (!this.caSubscriptionModifiedRow) {
                        this.caSubscriptionModified.set(true);
                        this.caSubscriptionModifiedRow = gridData[i];
                        if (!this.caSubscriptionSavedRow) {
                            this.caSubscriptionSavedRow = lodash.cloneDeep(gridData[i]);
                        }
                    }
                    this.caSubscriptionGridData.update(dataArray => {
                        const newData = [...dataArray];
                        newData[i] = {
                            ...newData[i],
                            loginId: rows[0].loginId,
                            email: rows[0].email,
                            phone: rows[0].phone,
                            phoneExtension: rows[0].phoneExtension,
                            deptNum: rows[0].deptNum,
                            lastName: rows[0].lastName,
                            firstName: rows[0].firstName,
                            personnelTitle: rows[0].personnelTitle,
                            deptName: rows[0].departmentName
                        };
                        return newData;
                    });
                    if (this.caSubscriptionModifiedRow) {
                        this.caSubscriptionModifiedRow.loginId = rows[0].loginId;
                    }
                }
            });
        }
    }

    getVendorContactAndSend() {
        const supplier = this.domain.getAllSelectedListRows()[0]?.caSupplier
            || this.domain.getCaData()?.caResults?.caSupplier;
        const siteCode = this.domain.getAllSelectedListRows()[0]?.siteCode
            || this.domain.getCaData()?.caResults?.siteCode;

        if (isNullOrEmptyString(supplier)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SELECTED_ROWS_DO_NOT_CONTAIN_SUPPLIER"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        const massEmailSelection = this.caProcessReport().massEmailSelection;
        const emailSubject = this.caProcessReport().caHeaderSubject;
        const bodyHeader   = this.caProcessReport().caHeaderMessage;
        const emailFrom    = this.caProcessReport().caHeaderFrom;

        let params = {
            "supplier":     supplier,
            "siteCode":     siteCode,
            "contactType":  massEmailSelection,
            "businessUnit": this.userData.businessUnit
        };

        this.correctiveActionService.getVendorContactInfoForMassEmail(params)
            .subscribe( data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let emailData = {
                        "emailTo":      massEmailSelection == "R" ? data.vQualEmail : data.contact2Email,
                        "emailSubject": emailSubject,
                        "bodyHeader":   bodyHeader,
                        "emailFrom":    emailFrom
                    };
                    const reportParams = this.prepParamsForReport();
                    const listContainer = (reportParams.reportOption != "listOfAllCa") ? "casnList" : null;
                    this.tipEmailReportComponent().openEmailReport({emailClass: "CaReportRequestDTO", emailParams: reportParams, listContainer: listContainer}, emailData);
                }
            } );
    }

    createCAApprovalGroup ( newWhoResp: string, approvalGroup: string): void {
        let comments = this.documentReversalCommentModel();
        if ( newWhoResp ) {
            this.doReverseCa(comments, newWhoResp, approvalGroup);
        }
    }

    getCaTaskPlanGridDataAndValidate(){
    let params = {
        "businessUnit": this.userData.businessUnit,
        "casn": this.caRecord().casn,
        "letter": null
    };

    this.angularDataService.getCaTaskPlans( params ).pipe(map(result => result.body))
    .subscribe(data => {
        $log.info('Received: ', data);
        let message = data?.message;
        if (message && data?.messageType === 'ERROR') {
            if (message.indexOf("exception") >= 0) {
                this.warningMessage = message;
            } else {
                this.warningMessage = this.lang()[message];
            }
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caTaskPlanGridData.set(data?.caTaskPlans ? data.caTaskPlans : []);
            this.validateDueDateAssignToForTaskCode();
        }
    });
   }

   validateDueDateAssignToForTaskCode(){
        let validationMessage = "";
        let dateAndAssgnToList:any[] = [];
        let dateList:any[] = [];
        let assignToList: any[] = [];
        if(!this.caType){
            this.caType = this.domain.getCaType();
        }
        const taskPlanData = this.caTaskPlanGridData();
        for (let i = 0; i < taskPlanData.length; i++) {
            if(this.caType.disableTaskPlan != 'T' && ((this.caRecord().caStatus == 'WCA' && this.caType.validateAssignedToDueDateWca == 'T') || (this.caRecord().caStatus == 'WFL' && this.caType.validateAssignedToDueDateWfl == 'T')) && (isNullOrEmpty(taskPlanData[i].assignTo) || isNullOrEmpty(taskPlanData[i].dateActionDue))){
                    if(isNullOrEmpty(taskPlanData[i].assignTo) && isNullOrEmpty(taskPlanData[i].dateActionDue))
                    {
                        dateAndAssgnToList.push(taskPlanData[i].correctCode +" Letter: [" +taskPlanData[i].caLetter +"]");
                    }else if(isNullOrEmpty(taskPlanData[i].assignTo) && !isNullOrEmpty(taskPlanData[i].dateActionDue)){
                        assignToList.push(taskPlanData[i].correctCode + " Letter: ["+ taskPlanData[i].caLetter +"]");
                    }else if(isNullOrEmpty(taskPlanData[i].dateActionDue) && !isNullOrEmpty(taskPlanData[i].assignTo)){
                        dateList.push(taskPlanData[i].correctCode + " Letter: ["+ taskPlanData[i].caLetter + "]");
                    }
                }
        }

        if(dateAndAssgnToList.length > 0 || assignToList.length > 0  || dateList.length > 0){
            if(dateAndAssgnToList.length > 0){
                validationMessage +=  this.lang().DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ": "
                                      + dateAndAssgnToList.toString() + "\n";
            }

            if(assignToList.length > 0){
                validationMessage += this.lang().ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                     + assignToList.toString() + "\n";
            }

            if(dateList.length > 0 ){
                validationMessage += this.lang().DUE_DATE_REQUIRED_FOR_TASK_CODE + ":"
                                     + dateList.toString() + "\n";
            }
        }
        if(validationMessage.length > 0)
        {
            this.tipSharedService.messageDialogBoxService.show(validationMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }else if(isNullOrEmpty(validationMessage)){
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.dispatchEvent("CA_RECORD_PROCESS")
            });
        }
    }

    tipPopupOkClicked(data: popupOkClickType) : void {
        this.domain.popupOkClickedData = data;
        this.domain.dispatchEvent("TIP_POPUP_OK_CLICKED");
    }

     hidden(): boolean {
        return  this.tipSharedService.stateInfoService.getCurrentState() == '/app/correctiveaction/calist';
    }

    navigationClicked(data: TipNavigationEvent): void {
        this.setCurrentRecord(data.record);
        this.domain.dispatchEvent("CA_RECORD_CHANGED");
    }
}
