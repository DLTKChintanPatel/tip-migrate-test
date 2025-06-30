import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import $log from 'hlog';
import lodash from "lodash";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { NotificationService } from "../../common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent, gridDoubleClick } from "../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { TipGridConfig } from "../tipBasicComponents/grid/grid.types";
import { CorrectiveActionDomain, ExtendedCaRecord } from "./correctiveAction.domain";
import { CorrectiveActionService } from "./correctiveAction.service";
import { CorrectiveActionCommonController } from "./correctiveActionCommon.controller";
import { CaReverseRequestDTO } from "../../common/dataservice/dto/caReverseRequestDTO.model";
import { CaType } from "../../common/dataservice/domain/caType.model";
import { pwAdminRequestDTO } from "../../common/dataservice/dto/pwAdminRequestDTO.model";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipDownloadFileComponent } from "../tipBasicComponents/tip-download-file/tip-download-file.component";
import { CaReportRequestDTO } from "../../common/dataservice/dto/caReportRequestDTO.model";
import { CaSubscriptionInfoDTO } from "../../common/dataservice/dto/caSubscriptionInfoDTO.model";
import { CaProcessReport } from "../../common/dataservice/domain/caProcessReport.model";
import { CaTypeRptTypeRel } from "../../common/dataservice/domain/caTypeRptTypeRel.model";
import { ReassigneeFindFormComponent } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import Query from "devextreme/data/query";
import { CaSubscriptionListRequestDTO } from "../../common/dataservice/dto/caSubscriptionListRequestDTO.model";
import { SubscriptionIdentifierListRequestDTO } from "../../common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { GSubscriptionIdent } from "../../common/dataservice/domain/gSubscriptionIdent.model";
import { LoginIdFindFormComponent } from "../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { getRestrictSupplierParamInfoObj, getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { ColumnEditCellTemplateData } from "devextreme/ui/data_grid";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { FindFormLoginIdRequestDTO } from "../../common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, objectIsEmpty } from "../../utils/objectUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { TipEmailReportComponent } from "../tipBasicComponents/tip-email-report/tip-email-report.component";
import { CaTaskPlanService } from "./caTaskPlan/caTaskPlan.service";
import { CaTaskPlanDTO } from "../../common/dataservice/dto/caTaskPlanDTO.model";
import { map } from "rxjs/operators";
import { firstValueFrom } from "rxjs";
import { QueryBuilderQueryType, QuerySourceType } from "../tipBasicComponents/query-builder/query-builder.types";
import { isNullOrUndefined } from "../../utils/objectUtils";
import { Popup5WhyComponent } from "../5WhyPopup/5WhyPopup.component";
import { copyLinkToClipboard } from "../../utils/clipboardUtils";
import { caIdentificationState } from "./caIdentification/caIdentification.state";
import { ClipboardLinkParamsType } from "../../utils/utilTypes";
import { popupOkClickType, TipPopupComponent } from "../tipBasicComponents/tip-popup/tip-popup.component";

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
	selector: 'corrective-action',
	templateUrl: './correctiveAction.html'
})
export class CorrectiveActionComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	nextTaskAfterApprovalGroupFindFormClickOk: string;
	findFormLoaded = { infoDrillDown: false, };
	processReport: ProcessReportOption;
	reportTypeList: CaTypeRptTypeRel[];
    caProcessReport: CaProcessReport;
	reportTypeDisable: boolean;
	taskPlanningDisable: boolean;
	requireGroupForProcess: boolean;
	documentReversalCaStatus: string;
	documentReversalCommentModel: string;
	documentReversalAskComments: boolean;
	caStatus: string | null;
	casn: number;
	canumber: string;
	caWhoResp: string;
	whoModified: string;
	okAction: () => void;
    caSubscriptionListGridConfig: TipGridConfig<unknown>;
    caSubscriptionListGridHelper: GridHelper
    caSubscriptionGridConfig: TipGridConfig<CaSubscriptionInfoDTO>;
    caSubscriptionModified: boolean;
    caSubscriptionSavedRow: any;
    caSubscriptionGridData: CaSubscriptionInfoDTO[];
    caSubscriptionModifiedRow: any;
    caSubscriptionGridContainer: string;
    caSubscriptionGridGenericName: string;
    currentCaSubIndex: any;
    addCaSubTemplate: boolean;
    subscriptionIdentifiers: GSubscriptionIdent[];
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    thisContext: any;
    loginIdRowIndex: any;
    loginIdRecords: any[];
    reassignmentSiteCode: string;
    reassignmentSupplier: string;
    isCreateApprovalGroup: boolean;
    caTaskPlanGridData: CaTaskPlanDTO[];
    moduleName: string;

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    @ViewChild('caTypeGrid') caTypeGrid: GridComponent;
    @ViewChild('caSubscriptionGrid') caSubscriptionGrid: GridComponent;
    loginFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginFindFormInit(e: LoginIdFindFormComponent) {
        this.loginFindForm.componentSetter(e);
    };
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
	// @ViewChild(DxHtmlEditorComponent) documentReversalCommentsContainer: DxHtmlEditorComponent;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild('documentReversalCommentsContainer') documentReversalCommentsContainer: DxHtmlEditorComponent;
    @ViewChild(Popup5WhyComponent) set fiveWhyPopUpInit(element: Popup5WhyComponent) {
        this.domain.popup5WhyComponent.componentSetter(element);
    }
    @ViewChild(TipPopupComponent) set tipPopupInit(element: TipPopupComponent) {
        this.domain.tipPopupComponent.componentSetter(element);
    }
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}

    @ViewChild(TipPopupComponent) set tipPopUpInit(element: TipPopupComponent) {
        this.domain.tipPopupComponent.componentSetter(element);
    }

	constructor(public uiRouter: UIRouter,
		public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService,
		public correctiveActionService: CorrectiveActionService) {
		super('correctiveaction', domain, tipSharedService, notificationService, correctiveActionService);
		this.thisContext = this;
		this.domain.setUserData(this.userData);
		this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createApqApprovalGroup method called in this class
        this.domain.caProcessTypeList = [];
        this.reportTypeList = [];
        this.processReport = {
            useEmail: false,
            headerImage: true,
            reportOption: "selectedCurCa",
            printRelatedAttachments: false,
            businessUnit: this.userData.businessUnit
        };
	    this.domain.allAttachmentBarSettings = [];
        this.angularDataService = tipSharedService.angularDataService;
        this.thisContext = this;
		this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
		this.okAction = () => {
			hideModal('#warningMessCa');
        };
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
        super.onInit();
    }

    ngAfterViewInit(): void {
        this.caSubscriptionListGridHelper = new GridHelper(this.angularDataService, this.caSubscriptionGridContainer, this.caSubscriptionGridGenericName, this.caSubscriptionGrid.getGridInstance())
        this.caTypeListGridHelper = new GridHelper(this.angularDataService, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.caTypeGrid.getGridInstance())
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
                            this.uiRouter.stateService.go('error', { "data": data.message });
                        } else {
                            this.domain.setCaPwadmin(data?.caPwadmin);
                            resolve([]);
                        }
                    });
            });
        }
    }

	
    isProcessEnabled () {
        return this.domain.getProcessEnabled() && !this.domain.lockedByOther;
    }

    isReassignEnabled () {
        return this.domain.getReassignEnabled();
    }

	canReassign() {
        return this.domain.userHasEditAccess &&
        this.domain.sName?.indexOf( 'calist' ) == -1 &&
        this.domain.getCaRecord() &&
        this.domain.getCaRecord()?.casn > 0 &&
        (!this.domain.getCaRecord()?.isCaViewOnly || this.domain.getCaRecord()?.isCaViewOnly == false ) &&
        this.domain.getCaRecord()?.caStatus != 'CLS' &&  this.domain.getCaRecord()?.caStatus != 'VD' &&
        !this.domain.lockedByOther &&
        this.domain.getCaPwadmin() && this.domain.getCaPwadmin().alwReassign == 'T' &&
        ((this.domain.getCaType() && this.domain.getCaType()?.limitReassignToAuthor == "T")
            ? this.userData.loginId == this.domain.getCaRecord()?.caInspector : true)
        && this.domain.relatedCaTypeAllowsEdit;
    }

    //navigation
    navigateCaRecord ( indexMove ) {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectCaGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectCaGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectCaGridRow( this.domain.currentCaRecordIndex + indexMove );
            }
        }
    }

    selectCaGridRow ( index ) {
        if ((this.domain.currentCaRecordIndex != index) && this.domain.getIsCaUpdating()) {
            this.showMessageBox(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if ( index > -1 ) {
            if ( this.domain.getCaRecord() && this.domain.getCaRecord()?.casn > 0 ) {
                this.unlockCa( this.domain.getCaRecord()?.casn );
            }

            this.domain.currentCaRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCaRecordIndex]);
        }
    }

    prevRecord () {
        this.navigateCaRecord ( -1 );
    }

    nextRecord () {
        this.navigateCaRecord ( 1 );
    }

    firstRecord () {
        this.navigateCaRecord ( 0 );
    }

    lastRecord () {
        this.navigateCaRecord( this.domain.currentGridResults.length );
    }

	isEditingRecord () {
        return ( this.domain.currentGridResults && ( this.domain.getIsCaUpdating() || this.domain.getIsCaCreating() ) );
    }

    allowPrev () {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentCaRecordIndex > 0 );
    }

    allowNext () {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentCaRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

	checkCurrentPage(pageName) {
		// return this.$state.current.name.indexOf(pageName) != -1;
		let response = false;
		if (this.uiRouter.globals.current.name?.includes(pageName)) {
			response = true;
		}
		return response;
	}

    allowReverse () {
        let row = this.domain.getSelectedListRow();
        if ( !row ) {
            return false;
        }
        if ( this.domain.lockedByOther ) {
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
			this.tipSharedService.messageDialogBoxService.show(this.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
			return;
		}
		this.documentReversalCaStatus = this.targetCaStatusForPage();
		if (this.documentReversalCaStatus) {
			this.documentReversalCommentModel = "";
			this.documentReversalAskComments = this.domain.getCaData().caTypes && this.domain.getCaData()?.caTypes?.rvrsCmntPrmpt === 'T';
			showModal('#documentReversalMess');
		}
	}

	documentReversalClickRestore () {
        this.documentReversalCommentModel = "";
    }

    documentReversalClickOk () {
        let comments = this.documentReversalCommentModel;
        this.domain.reverseComments = comments;
        if ( this.domain.getCaData().caTypes && this.domain.getCaData()?.caTypes?.rvrsCmntPrmpt === 'T' ) {
            if ( this.domain.getCaData()?.caTypes?.forceReverseComment === 'T' && comments.trim() === '' ) {
                this.tipSharedService.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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
            let selectedListRow = this.domain.getSelectedListRow();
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
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
                            "casn":         this.domain.headerInfo.casn
                        };
                        this.correctiveActionService.getCaRecord(params1).subscribe(data1 => {
                            if (data1?.message) {
                                let warningMessage = this.vari[0][data1.message] ? this.vari[0][data1.message] : data1.message;
                                this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.setCaData(data1);
                                this.caDataCopy = lodash.cloneDeep(this.domain.getCaData());
                                this.domain.setHeaderInfo(this.domain.getCaData()?.caResults);
                                let state =  this.uiRouter.globals.current.name;
                                if (state != null) {
                                    this.uiRouter.stateService.go(state, {}, {'reload': state});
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
        if ( this.domain.getCaRecord() && this.domain.userHasEditAccess && this.isEditingRecord() && this.domain.relatedCaTypeAllowsEdit ) {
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
        return (  this.domain.getCaPwadmin() && this.domain.userHasEditAccess && !this.isEditingRecord() && ( this.domain.getCaPwadmin().allowDocumentCreation == 'T' )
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
                        this.domain.clear();
                        this.domain.setCaData({});
                        this.domain.setIsCaCreating(false);
                        this.domain.setIsCaUpdating(false);
						this.uiRouter.stateService.go('app.correctiveaction.calist');
                    }
                });
            } else {
                if ( this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getCaRecord() ) {
                    if (this.domain.getCaRecord() && this.domain.getCaRecord()?.casn) {
                        this.unlockCa(this.domain.getCaRecord()?.casn);
                    }
                    this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCaRecordIndex]);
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
        this.caRecord =  this.domain.getCaRecord();
        if(this.caRecord && this.caRecord.casn) {
           this.getCaTaskPlanGridDataAndValidate();
        }else{
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.dispatchEvent("CA_RECORD_PROCESS")
            });
        }
    }

    createCorrectiveAction (): void {
        //Clear domain data
        this.caTypeListGridConfig = this.getCaTypeListGrid(this.caTypeListGridContainer, this.caTypeGrid, this.caTypeListGridHelper);
        this.correctiveActionService.getCaTypeList()
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data?.message ) {
                    this.uiRouter.stateService.go( 'error', { "data": data.message } );

                } else {
                    this.caTypeListGridData = data.caTypes;
                    // this.domain.setCAList(this.caListGridData);
                }
            } );
			showModal('#CaTypeSelect');
        // this.domain.setDomainData([]);
        // this.navigateToIdentificationTab();
    }

    cancelReassignModal(): void {
        this.reassignFindForm.unloadComponent();
        this.unlockCa(this.domain.selectedListRow.casn);
    }

    reassignCaPrompt (): void {
        this.caRecord = this.domain.getCaRecord();
        this.caType = this.domain.getCaType();
        if (!isNullOrEmpty(this.domain.selectedListRow.casn)) {
            this.lockCaRecord(this.domain.selectedListRow.casn).then(data => {
                if (this.domain.lockedSn == this.domain.selectedListRow.casn) {
                    this.reassignmentSupplier = this.caRecord.caSupplier;
                    this.reassignmentSiteCode = this.caRecord.siteCode; 
                    this.reassignFindFormSettings = {
                        fromModule: "CA",
                        parentType: this.caType,
                        showCCLoginFld: this.domain.getCaPwadmin().allowReassignEmailCc == 'T'
                    }
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.caRecord.caSupplier, this.caRecord.siteCode, true, true, true);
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
            this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.headerInfo?.caWhoResp,
                businessUnit: this.userData.businessUnit
            });
        }, 0);
    }

    drilldownRevisedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.showInfoDrillDown(this.vari[0].REVISED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.headerInfo.caWhoResp,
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
            "state"        : caIdentificationState.name,
            "snKey"        : "casn",
            "snValue"      : caRecord.casn.toString(),
            "businessUnit" : caRecord.businessUnit
        };
        copyLinkToClipboard(params);
    }

    downloadProcessReport() {
        this.downloadReport();
    }

    async downloadReport () {
        if ( this.validateRequestData() ) {
            const reportParams = await this.prepParamsForReport();
            this.tipDownloadFileComponent
            .downloadFileFromServer({method: "POST", name: 'ca/getReport', fields: reportParams});
        }
    }

    async emailReport() {
        if ( this.validateRequestData() ) {
            if (this.processReport.useEmail) {
                await this.getVendorContactAndSend();
            } else {
                const reportParams = await this.prepParamsForReport();
                this.tipEmailReportComponent.openEmailReport({emailClass: "CaReportRequestDTO", emailParams: reportParams});
            }
        }
    }

    validateRequestData () {
        let isValid = true;
        if ( !this.domain.getCaRecord()?.canumber || !this.userData.businessUnit ) {
            $log.info( "Select Corrective Action before continue." );
            isValid = false;
            // this.warningMessage = "Select Corrective Action before continue.";
            // angular.element('#warningMessCa').modal('show');
        }
        //Todo
        return isValid;
    }

    async prepParamsForReport (): Promise<CaReportRequestDTO> {
        let params: CaReportRequestDTO = {};
        params.casn = this.casn;
        params.caNumber = "";
        params.caBusinessUnit =  this.userData.businessUnit;
        params.reportBusinessUnit = ((this.caProcessReport && this.caProcessReport.businessUnit) ?  this.caProcessReport.businessUnit : this.userData.businessUnit);
        params.casnList = [];
        params.reportType = this.processReport.reportTypeObj.caRptType;
        params.reportOption = this.processReport.reportOption;
        params.printRelatedAttachments = this.processReport.printRelatedAttachments;
        params.useEmail = this.processReport.useEmail;
        params.headerImage = this.processReport.headerImage;
        if (this.processReport.reportOption == "selectedCurCa") {
            params.casnList = [];
            if (this.domain.selectedListRow && this.domain.selectedListRow.casn) {
                params.casnList.push(this.domain.selectedListRow.casn);
            }
        } else if (this.processReport.reportOption == "selectedCa") {
            let selectedRows = this.domain.getAllSelectedListRows();
            params.casnList = selectedRows.map(item => item.casn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.casn = this.domain.selectedListRow.casn;
        } else if (this.processReport.reportOption == "allCaInCq") {
            // Load all records in current query for download
            if (this.domain.lastQuery) {
                await this.loadListForCaReportDownload(this.domain.lastQuery, undefined, true);
                params.casnList = this.domain.caListForDownload.map(item => item.casn);
            }
        } else {
            params.casnList = this.domain.gridList.map(item => item.casn);
        }
        params.casn = this.domain.selectedListRow.casn;
        params.includePopUpInformation = this.processReport.includePopUpInformation;
        return params;
    }

    async loadListForCaReportDownload(params: QueryBuilderQueryType, qsource?: QuerySourceType, downloadReport?: boolean) {
        if (!isNullOrUndefined(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        } 
        this.domain.lastQuery = params;
        if (params) {       
            if(!isNullOrUndefined(downloadReport) && downloadReport) {
                params.exportingData = true;
            } else {
                params.exportingData = false;
            }
            params.requireTotalCount = true;
            
            return firstValueFrom(this.angularDataService.queryCAList(params).pipe(
                map(res => res.body)
            )).then((response)=>{
                if(response){
                    if (response.message && response.messageType != "INFO") {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return Promise.resolve({
                            "data":       [],
                            "totalCount": 0
                        });
                    } else {
                        if (response.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        if (downloadReport) {
                            this.domain.caListForDownload = response.caresponseDTO ?? [];
                        }
                        return Promise.resolve({
                            "data": response.caresponseDTO ?? [],
                            "totalCount": response.totalCount
                        });
                    }
                }
            });         
        }
    }

    toggleReport() {
        if (this.domain.caData) {
            this.setCaTypeToCaProcessReportType();
            showModal('#processReport');
        }
    }

    setCaTypeToCaProcessReportType() {
        $log.info("setCaTypeToCaProcessReportType");
        let params: any = {
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.caProcessTypeList == null || this.domain.caProcessTypeList.length < 1) {
            this.correctiveActionService.getCaProcessReportList(params).subscribe(data => {
                console.log(data);
                if (data?.message) {
                    this.tipSharedService.messageDialogBoxService.show(data?.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let tempCaProcessTypeList: any = [];
                    if (data?.caProcessReportList) {
                        tempCaProcessTypeList = data?.caProcessReportList.sort((a, b) => a.caRptTypeOrder - b.caRptTypeOrder);
                    }
                    this.domain.caProcessTypeList = tempCaProcessTypeList;
                    if (this.domain.caTypeToCaProcessReportList == null || this.domain.caTypeToCaProcessReportList.length < 1) {
                        params.type = this.domain.caData?.caTypes?.type;
                        this.correctiveActionService.getCaTypeReportTypeRelList(params).subscribe(data => {
                            console.log(data);
                            if (data?.message) {
                                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.caTypeToCaProcessReportList = data?.caTypeReportTypeRelList;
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
        if (this.processReport.reportOption == "selectedCurCa") {
            selectedCaType.push(this.domain.caData.caTypes.type);
        } else if (this.processReport.reportOption == "selectedCa") {
            selectedCaType = this.domain.getAllSelectedListRows().map(item => item.caType);
        } else {
            selectedCaType = this.domain.gridList.map(item => item.caType);
        }

        let reportTypeRelList = this.domain.caTypeToCaProcessReportList
            .filter(item => selectedCaType.includes(item.caType))
            .map(item => item.caRptType);

        this.reportTypeList = this.domain.caProcessTypeList.map(item => item);
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item.caRptType));
        }

        if (this.reportTypeList != null && this.reportTypeList.length > 0) {
            this.processReport.reportTypeObj = this.reportTypeList[0];
            this.processReport.reportType = this.reportTypeList[0].caRptType;
            this.processReport.businessUnit = this.reportTypeList[0].businessUnit;
        }
        this.caProcessReportTypeChanged();
    }

    caProcessReportTypeChanged() {
        console.log('CA Process Setup Changed');
        let processReportSetup = this.domain.caProcessTypeList.find(item => (item.caRptType == this.processReport.reportTypeObj.caRptType
            && item.businessUnit == this.processReport.reportTypeObj.businessUnit));
        this.caProcessReport = processReportSetup ? processReportSetup : {};
        this.processReport.reportType = this.caProcessReport;
        this.processReport.includePopUpInformation = processReportSetup ? processReportSetup.defaultPopupCheckbox == 'T' : false;
    }

    caReportOptionChanged() {
        console.log("caReportOptionChanged");
        this.reportTypeList = [];
        this.processReport.reportType = '';
        if (this.processReport.reportOption == "listOfAllCa") {
            this.setCaTypeToCaProcessReportType();
            this.reportTypeDisable = true;
        } else if (this.processReport.reportOption == "selectedCurCa") {
            this.reportTypeDisable = false;
            this.setCaTypeToCaProcessReportType();
        } else if (this.processReport.reportOption == "allCaInCq") {
            this.reportTypeDisable = false;
            this.setCaTypeToCaProcessReportType();
        } else if (this.processReport.reportOption == "selectedCa") {
            this.reportTypeDisable = false;
            this.setCaTypeToCaProcessReportType();
        }
    }

    printRelAttachDisable() {
        let result = true;
        if (this.processReport.reportOption != 'listOfAllCa' && !this.processReport.useEmail) {
            result = false;
        } else {
            this.processReport.printRelatedAttachments = false;
        }
        return result;
    }

    useSupEmailDisable() {
        let result = true;
        if (this.processReport) {
            if (this.domain.caPwadmin && this.domain.caPwadmin.allowMassEmail === 'T' &&
                this.caProcessReport && this.caProcessReport.caEnableSupEmailDest === 'T' &&
                this.processReport.reportOption === "selectedCa" &&
                this.checkMultipleRecordsWithSameSupplierSelected()) {
                result = false;
            } else {
                this.processReport.useEmail = false;
            }
        }
        return result;
    }

    checkMultipleRecordsWithSameSupplierSelected() {
        return !this.domain.getAllSelectedListRows().some(record =>
                record.caSupplier != this.domain.getAllSelectedListRows()[0].caSupplier
                || record.siteCode != this.domain.getAllSelectedListRows()[0].siteCode);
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
        if (this.domain.headerInfo.caSubscriptionCasn) {
            if (!this.caSubscriptionGridConfig) {
                this.caSubscriptionGridConfig = this.getCaSubscriptionGridConfig();
            }
            this.caSubscriptionModified = false;
            this.caSubscriptionModifiedRow = null;
            this.caSubscriptionSavedRow = null;
            let params: CaSubscriptionListRequestDTO = {
                "casn":         this.domain.headerInfo.caSubscriptionCasn,
                "businessUnit": this.userData.businessUnit
            };
            this.correctiveActionService.getCaSubscriptionList(params).subscribe(data => {
                if (data?.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    showModal('#warningMessCa');
                } else {
                    this.caSubscriptionGridData = data?.subscriptions;
                    showModal('#caSubscriptionModal');
                }
                this.caSubscriptionGrid.getGridInstance().refresh();
            });
        }
    }

    getCaSubscriptionGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caSubscriptionGridContainer);
        let self = this;
        gridConfig.columns = this.correctiveActionService.getCaSubscriptionGridColumns( this.vari[0], this.subscriptionIdentifiers );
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
            if (!this.caSubscriptionModified && !this.caSubscriptionSavedRow) {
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
                this.caSubscriptionModified = true;
                this.caSubscriptionModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.caSubscriptionModified && (e.row.data.casn != this.caSubscriptionModifiedRow?.casn ||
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
            if (self.caSubscriptionModified === false) {
                self.currentCaSubIndex = self.getFilteredCaSubscriptionData().indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRowsByIndexes(self.currentCaSubIndex);
            }
        };
        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (self.caSubscriptionModified === false) {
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
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };
            if (this.caSubscriptionGridData) {
                let query = Query(this.caSubscriptionGridData);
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
            if (!this.caSubscriptionModified && !this.caSubscriptionSavedRow) {
                this.caSubscriptionSavedRow = lodash.cloneDeep(e.row.data);
            }
            this.caSubscriptionModified = true;
            this.caSubscriptionModifiedRow = e.row.data;
        };
    }

    allowCaSubscriptionFirst () {
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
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
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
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
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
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
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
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
        if(this.caSubscriptionGrid && !this.caSubscriptionListGridHelper) {
            this.caSubscriptionListGridHelper = new GridHelper(this.angularDataService,
                this.caSubscriptionGridContainer, this.caSubscriptionGridGenericName,
                this.caSubscriptionGrid.getGridInstance());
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
            if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' && 'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin && this.caSubscriptionGridData) {
                for (let row of this.caSubscriptionGridData) {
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
        if (!this.caSubscriptionModified && this.domain.getCaPwadmin() && (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' ||
                                             this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T')) {
            let dataGrid = this.caSubscriptionGrid?.getGridInstance();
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
        return this.caSubscriptionModified && this.caSubscriptionModifiedRow.loginId;
    }

    canCancelCaSubscription () {
        return this.caSubscriptionModified;
    }

    firstCaSubscription () {
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevCaSubscription () {
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextCaSubscription () {
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastCaSubscription () {
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredCaSubscriptionData().length - 1), false);
    }

    cancelCaSubscriptionChanges () {
        if (this.canCancelCaSubscription()) {
            if (this.caSubscriptionModifiedRow.caSubscriptionRelationPk === 0) {
                this.caSubscriptionGridData.splice(this.caSubscriptionGridData.length - 1, 1);
            } else if (this.caSubscriptionSavedRow) {
                for (let i = 0; i < this.caSubscriptionGridData.length; i++) {
                    if (this.caSubscriptionGridData[i].caSubscriptionRelationPk === this.caSubscriptionSavedRow.caSubscriptionRelationPk) {
                        this.caSubscriptionGridData[i] = this.caSubscriptionSavedRow;
                    }
                }
            }
            this.caSubscriptionModified = false;
            this.caSubscriptionModifiedRow = null;
            this.caSubscriptionSavedRow = null;
            this.currentCaSubIndex = 0;
        }
    }

    createCaSubscription () {
        if (this.canCreateCaSubscription()) {
            if (this.caSubscriptionModified) {
                this.addCaSubTemplate = true;
                this.saveCaSubscription();
            } else {
                this.insertNewCaSubscriptionTemplate();
            }
        }
    }

    insertNewCaSubscriptionTemplate() {
        let dataGrid = this.caSubscriptionGrid?.getGridInstance();
        let caSubscription: any = {
            "casn":                     this.domain.headerInfo.caSubscriptionCasn,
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
                    this.warningMessage = this.vari[0].DUPLICATE_SUBSCRIBED_LOGIN_ID_FOR_CA;
                    angular.element('#warningMessCa').modal('show');
                    return;
                }
            } */
            if ('T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
                caSubscription.loginId = this.userData.loginId;
            }
        }
        this.caSubscriptionGridData.push(caSubscription);
        this.caSubscriptionModified = true;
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
            let dataGrid = this.caSubscriptionGrid?.getGridInstance();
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
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        showModal('#warningMessCa');
                        return;
                    } else {
                        for (let i = 0; i < this.caSubscriptionGridData.length; i++) {
                            if (this.caSubscriptionGridData[i].loginId == row.loginId) {
                                this.caSubscriptionGridData.splice(i, 1);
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
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.getFocusOnEditedLoginId();
                        });
                    } else {
                        let casn = this.caSubscriptionModifiedRow.casn;
                        let loginId = this.caSubscriptionModifiedRow.loginId;
                        let businessUnit = this.caSubscriptionModifiedRow.businessUnit;
                        this.caSubscriptionModified = false;
                        this.caSubscriptionModifiedRow = null;
                        this.caSubscriptionSavedRow = null;
                        this.getCaSubscription(casn, loginId, businessUnit);
                        if (this.addCaSubTemplate) {
                            this.addCaSubTemplate = false;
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
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.getFocusOnEditedLoginId();
                        });
                    } else {
                        let casn = this.caSubscriptionModifiedRow.casn;
                        let loginId = this.caSubscriptionModifiedRow.loginId;
                        let businessUnit = this.caSubscriptionModifiedRow.businessUnit;
                        this.caSubscriptionModified = false;
                        this.caSubscriptionModifiedRow = null;
                        this.caSubscriptionSavedRow = null;
                        this.getCaSubscription(casn, loginId, businessUnit);
                        if (this.addCaSubTemplate) {
                            this.addCaSubTemplate = false;
                            this.insertNewCaSubscriptionTemplate();
                        }
                    }
                });
            }
        } else if (this.caSubscriptionModified && !this.caSubscriptionModifiedRow.loginId) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_LOGIN_ID;
            this.okAction = () => {
                let rows = this.getFilteredCaSubscriptionData();
                hideModal('#warningMessCa');
                for (let i = 0; i < rows.length; i++) {
                    if (rows[i].caSubscriptionRelationPk === this.caSubscriptionModifiedRow.caSubscriptionRelationPk) {
                        this.caSubscriptionGrid?.getGridInstance().editCell(i, 'loginId');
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
        setHtmlConfigToComponent(this.documentReversalCommentsContainer, editorConfig);
    }

    getFocusOnEditedLoginId() {
        this.addCaSubTemplate = false;
        if (this.currentCaSubIndex != null) {
            let grid = this.caSubscriptionGrid?.getGridInstance();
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
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                showModal('#warningMessCa');
            } else {
                if (data?.subscriptions && data.subscriptions.length > 0) {
                    for (let i = 0; i < this.caSubscriptionGridData.length; i++) {
                        if (this.caSubscriptionGridData[i].casn === data.subscriptions[0].casn &&
                            this.caSubscriptionGridData[i].loginId === data.subscriptions[0].loginId &&
                            this.caSubscriptionGridData[i].businessUnit === data.subscriptions[0].businessUnit) {
                            this.caSubscriptionGridData[i] = data.subscriptions[0];
                            break;
                        }
                    }
                }
            }
        });
    }

    onLoginCellValueChanged(options: ColumnEditCellTemplateData, e: ValueChangedEvent) {
        options.setValue(e.value ? e.value.toLowerCase() : '');
        this.caSubscriptionModified = true;
        this.caSubscriptionModifiedRow = lodash.cloneDeep(this.caSubscriptionGridData[this.currentCaSubIndex]);
        this.caSubscriptionModifiedRow.loginid = e.value ? e.value.toLowerCase() : '';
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
        if (!this.caSubscriptionModified || this.getFilteredCaSubscriptionData()[rowIndex].caSubscriptionRelationPk == this.caSubscriptionModifiedRow.caSubscriptionRelationPk) {
            this.loginIdRowIndex = rowIndex;
            let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain?.caData?.caResults?.caSupplier, this.domain?.caData?.caResults?.siteCode, this.domain.supplierRestrictionObj?.supplierRestricted, true, true);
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
            let dataGrid = this.caSubscriptionGrid.getGridInstance();
            dataGrid.byKey(dataGrid.getKeyByRowIndex(rowIndex)).then(data => {
                for (let i = 0; i < this.caSubscriptionGridData.length; i++) {
                    if (this.caSubscriptionGridData[i].caSubscriptionRelationPk === data.caSubscriptionRelationPk) {
                        if (!this.caSubscriptionModifiedRow) {
                            this.caSubscriptionModified = true;
                            this.caSubscriptionModifiedRow = this.caSubscriptionGridData[i];
                            if (!this.caSubscriptionSavedRow) {
                                this.caSubscriptionSavedRow = lodash.cloneDeep(this.caSubscriptionGridData[i]);
                            }
                        }
                        this.caSubscriptionGridData[i].loginId = rows[0].loginId;
                        this.caSubscriptionGridData[i].email = rows[0].email;
                        this.caSubscriptionGridData[i].phone = rows[0].phone;
                        this.caSubscriptionGridData[i].phoneExtension = rows[0].phoneExtension;
                        this.caSubscriptionGridData[i].deptNum = rows[0].deptNum;
                        this.caSubscriptionGridData[i].lastName = rows[0].lastName;
                        this.caSubscriptionGridData[i].firstName = rows[0].firstName;
                        this.caSubscriptionGridData[i].personnelTitle = rows[0].personnelTitle;
                        this.caSubscriptionGridData[i].deptName = rows[0].departmentName;
                        break;
                    }
                }
            });
        }
    }

    async getVendorContactAndSend() {
        if (isNullOrEmptyString(this.domain.getAllSelectedListRows()[0].caSupplier)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SELECTED_ROWS_DO_NOT_CONTAIN_SUPPLIER"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let params = {
            "supplier":     this.domain.getAllSelectedListRows()[0].caSupplier,
            "siteCode":     this.domain.getAllSelectedListRows()[0].siteCode,
            "contactType":  this.caProcessReport.massEmailSelection,
            "businessUnit": this.userData.businessUnit
        };

        this.correctiveActionService.getVendorContactInfoForMassEmail(params)
            .subscribe( async data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let emailData = {
                        "emailTo":      this.caProcessReport.massEmailSelection == "R" ? data.vQualEmail : data.contact2Email,
                        "emailSubject": this.caProcessReport.caHeaderSubject,
                        "bodyHeader":   this.caProcessReport.caHeaderMessage,
                        "emailFrom":    this.caProcessReport.caHeaderFrom
                    };
                    const reportParams = await this.prepParamsForReport();
                    this.tipEmailReportComponent.openEmailReport({emailClass: "CaReportRequestDTO", emailParams: reportParams}, emailData);
                }
            } );
    }

    createCAApprovalGroup ( newWhoResp: string, approvalGroup: string): void {
        let comments = this.documentReversalCommentModel;
        if ( newWhoResp ) {
            this.doReverseCa(comments, newWhoResp, approvalGroup);
        }
    }

    getCaTaskPlanGridDataAndValidate(){
    let params = {
        "businessUnit": this.userData.businessUnit,
        "casn": this.caRecord.casn,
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
                this.warningMessage = this.vari[0][message];
            }
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.caTaskPlanGridData = data?.caTaskPlans ? data.caTaskPlans : [] ;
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
        for (let i = 0; i < this.caTaskPlanGridData.length; i++) {
            if(((this.caRecord.caStatus == 'WCA' && this.caType.validateAssignedToDueDateWca == 'T') || (this.caRecord.caStatus == 'WFL' && this.caType.validateAssignedToDueDateWfl == 'T')) && (isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) || isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue))){
                    if(isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue))
                    {
                        dateAndAssgnToList.push(this.caTaskPlanGridData[i].correctCode +" Letter: [" +this.caTaskPlanGridData[i].caLetter +"]");
                    }else if(isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && !isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue)){
                        assignToList.push(this.caTaskPlanGridData[i].correctCode + " Letter: ["+ this.caTaskPlanGridData[i].caLetter +"]");
                    }else if(isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue) && !isNullOrEmpty(this.caTaskPlanGridData[i].assignTo)){
                        dateList.push(this.caTaskPlanGridData[i].correctCode + " Letter: ["+ this.caTaskPlanGridData[i].caLetter + "]");
                    }	
                }
        }
    
        if(dateAndAssgnToList.length > 0 || assignToList.length > 0  || dateList.length > 0){         
            if(dateAndAssgnToList.length > 0){
                validationMessage +=  this.vari[0].DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ": " 
                                      + dateAndAssgnToList.toString() + "\n";
            }
    
            if(assignToList.length > 0){
                validationMessage += this.vari[0].ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                     + assignToList.toString() + "\n";
            }
    
            if(dateList.length > 0 ){
                validationMessage += this.vari[0].DUE_DATE_REQUIRED_FOR_TASK_CODE + ":"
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
        return  this.tipSharedService.stateInfoService.getCurrentState() == 'app.correctiveaction.calist';
    }

    navigationClicked(data): void {
        this.selectGridRow(data);
    }

    setRecord(record) {
        this.domain.selectedListRow = record;
    }

    selectGridRow(data): void {
        if (data.index > -1) {
            this.domain.currentCaRecordIndex = data.index;
            this.setRecord(this.domain.getListGridHeaderPageResults()[data.index]);
            this.setCurrentRecord(this.domain.getListGridHeaderPageResults()[data.index]);
            if (!this.tipSharedService.stateInfoService.getCurrentState().includes('calist')) {
                this.domain.dispatchEvent("CA_RECORD_CHANGED");
            }
        }
    }
}
