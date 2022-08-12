import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import $log from 'hlog';
import DataService from "../../common/dataservice/dataService";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent, gridDoubleClick } from "../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { TipGridConfig } from "../tipBasicComponents/grid/grid.types";
import { CorrectiveActionDomain, ExtendedCaRecord } from "./correctiveAction.domain";
import { CorrectiveActionService } from "./correctiveAction.svc";
import { CorrectiveActionCommonController } from "./correctiveActionCommon.controller";
import { CaReverseRequestDTO } from "../../common/dataservice/dto/caReverseRequestDTO.model";
import { CaType } from "../../common/dataservice/domain/caType.model";
import { pwAdminRequestDTO } from "../../common/dataservice/dto/pwAdminRequestDTO.model";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipDownloadFileComponent } from "../tipBasicComponents/tip-download-file/tip-download-file.component";
import { CaReportRequestDTO } from "../../common/dataservice/dto/caReportRequestDTO.model";
import { CaProcessReport } from "../../common/dataservice/domain/caProcessReport.model";
import { CaTypeRptTypeRel } from "../../common/dataservice/domain/caTypeRptTypeRel.model";
import { tree } from "gulp";

type ProcessReportOption = {
	reportType?: any;
    reportTypeObj?: any;
	reportOption?: string;
	printRelatedAttachments?: boolean;
	headerImage?: boolean;
	includeTaskPlanning?: boolean;
	businessUnit?: string;
    useEmail?: boolean;
    includePopUpInformation?: any;
}

@Component({
	selector: 'corrective-action',
	templateUrl: './correctiveAction.html'
})
export class CorrectiveActionComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	infoDrillDown: TipInfoDrilldownComponent
	nextTaskAfterApprovalGroupFindFormClickOk: string;
	findFormLoaded = { infoDrillDown: false, };
	infoDrillDownAfterInit: Function;
	caTypeSelect: CaType;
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
	@ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
		this.infoDrillDown = element;
		if (this.infoDrillDownAfterInit) {
			this.infoDrillDownAfterInit();
			this.infoDrillDownAfterInit = null;
		}
	}
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
	@ViewChild('caTypeGrid') caTypeGrid: GridComponent;
	caTypeListGridContainer: string;
	caTypeListConfigGenericName: string;
	caTypeListGridConfig: TipGridConfig<CaType>;
	caTypeListGridData?: CaType[];
	caTypeListGridHelper: GridHelper;
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
	// @ViewChild(DxHtmlEditorComponent) documentReversalCommentsContainer: DxHtmlEditorComponent;
	// @ViewChild(ReassigneeFindFormComponent) reassignFindForm: ReassigneeFindFormComponent;
	// reassignFindFormLoaded: boolean = false;
	// reassignFindFormSettings: {
	// 	fromModule?: string,
	// 	approvalOnly?: boolean,
	// 	selectionModeMultiple?: boolean,
	// 	supplierRestObj?: any,
	// 	showCCLoginFld?: boolean,
	// 	parentType?: any;
	// } = {}
	thisContext: any;
	constructor(public dataService: DataService, public uiRouter: UIRouter,
		public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService,
		public correctiveActionService: CorrectiveActionService) {
		super('correctiveaction', dataService, uiRouter, domain, tipSharedService, notificationService, correctiveActionService);
		this.thisContext = this;
		this.domain.setUserData(this.userData);
		this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createApqApprovalGroup method called in this class
        this.reportTypeList = null;
        this.processReport = {
            useEmail: false,
            headerImage: true,
            reportOption: "selectedCurCa",
            printRelatedAttachments: false,
            businessUnit: this.userData.businessUnit
        };
	    this.domain.allAttachmentBarSettings = [];
		// this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
		this.okAction = () => {
			hideModal('#warningMessCa');
        };
	}

	ngOnInit(): void {
        super.onInit();
		this.domain.pwadminLoaded = this.getPwadmin();
    }

    ngOnDestroy(): void {
        super.onInit();
    }

    ngAfterViewInit(): void {
        this.caTypeListGridHelper = new GridHelper(this.dataService, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.caTypeGrid.getGridInstance())
        this.caTypeListGridConfig = this.getCaTypeListGrid();
    }

	getPwadmin () {
        if ( this.domain.getCaPwadmin() && !this.objectIsEmpty(this.domain.getCaPwadmin()) ) {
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
        this.domain.sName.indexOf( 'calist' ) == -1 &&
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

	doReverseCa ( comments: string ) {
        let documentReversalCaStatus = this.targetCaStatusForPage();
        if ( documentReversalCaStatus ) {
            let selectedListRow = this.domain.getSelectedListRow();
            let params: CaReverseRequestDTO = {
                "casn":         selectedListRow.casn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newCaStatus":  documentReversalCaStatus,
                "comments":     comments
            };
            this.correctiveActionService.reverseCa( params ).subscribe( data => {
                if ( data?.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
					this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let params1 = {
                        "loginId":      this.userData.loginId,
                        "businessUnit": this.userData.businessUnit,
                        "casn":         this.casn
                    };
                    this.correctiveActionService.getCaRecord(params1).subscribe(data1 => {
                        if (data1?.message) {
                            let warningMessage = this.vari[0][data1.message] ? this.vari[0][data1.message] : data1.message;
                            this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.setCaData(data1);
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
        if (this.domain.getCaRecord() && this.domain.getCaRecord()?.caStatus && this.domain.getCaRecord()?.caStatus.match(/^(NEW|NA)$/) && this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowFullAccessDiscrep == "T" && this.userData.menuAccessMap.CAtsDiscrepancy336.accessType == "V" && this.isEditingRecord()) {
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
		TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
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
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
			this.domain.dispatchEvent("CA_RECORD_SAVE")
        });
    }

    process () {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
			this.domain.dispatchEvent("CA_RECORD_PROCESS")
        });
    }

    createCorrectiveAction () {
        //Clear domain data
        this.correctiveActionService.getCaTypeList()
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data?.message ) {
                    this.uiRouter.stateService.go( 'error', { "data": data.message } );

                } else {
                    this.caTypeListGridData = data?.caTypes;
                    // this.domain.setCAList(this.caListGridData);
                }
            } );
			showModal('#CaTypeSelect');
        // this.domain.setDomainData([]);
        // this.navigateToIdentificationTab();
    }

	getCaTypeListGrid () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caTypeListGridContainer);
        gridConfig.columns = this.correctiveActionService.getCaTypeListGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = e.component;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.caTypeListGridData && this.caTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( [0]);
                    // this.caTypeSelect = this.caTypeListGridData[0];
                }
            // this.caType = e.component.getSelectedRowsData(0)[0];
            // if(this.caType){
            //     this.getCA(this.caType);
            // }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.caTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    this.caTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.event.key );
            switch ( e.event.key ) {
                case "Enter":
                    e.handled = true;
                    this.caTypeSelectOKClick();
                    break;
                case "Escape":
                    e.handled = true;
					hideModal('#CaTypeSelect');
                    break;
            }
        };
        gridConfig.stateStoring = this.caTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.caTypeListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

	
    caTypeSelectOKClick () {
        $log.info( 'Submit CA type' );
        // let dataGrid = getGridInstance( this.caTypeListGridContainer );
        // let selectedRows = dataGrid.getSelectedRowsData( 0 );
        let selectedRows: any = [];
        selectedRows.push(this.caTypeSelect);
        let newCaRecord: ExtendedCaRecord = {
            "revision":     1,
            "caStatus":     'NA',
            "whoModified":  'NA',
            "caWhoResp":    this.userData.loginId,
            "caDeptResp":   this.userData.deptResp,
            "caSupplier":   this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "canumber":     selectedRows[0] ? selectedRows[0].type + '-NEW' : 'CA-NEW'
        };
        this.domain.setHeaderInfo( newCaRecord );
        let self = this;
		hideModal('#CaTypeSelect');

        if ( selectedRows.length > 0 ) {
            let caType = selectedRows[0];
            this.domain.clear();
            this.domain.setCaData( {} );

            let params = {
                "casn":         0,
                "caType":       caType.type,
                "typeRev":      caType.typeRev,
                "isCaViewOnly": true,
                "siteCode":     ""
            };

            this.getCaData( params )
                .then( data => {
                    if ( !data?.message || data.messageType === 'INFO' ) {
                        self.domain.setCaData( data );
                        newCaRecord.caDateReq = dateToFrmtDate(data?.caResults?.caDateReq);
                        self.domain.setCaRecord( newCaRecord );
                        self.domain.setSelectedListRow( null );
                        self.domain.setIsCaCreating( true );
                        self.domain.setIsCaUpdating( false );
                        self.domain.setCaType( caType );
                        self.domain.clearPreviousStateData();
                        self.navigateToIdentificationCreate();
                    }
                } );
        }
    }


	drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.infoDrillDown.viewInfoDrilldown(this.domain.headerInfo?.caWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.infoDrillDown.viewInfoDrilldown(this.domain.headerInfo?.caWhoResp, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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

    copyToClipboard() {
        let link = window.location.href;
        let split = link.split("/", 3);
        //let clipboardLink = split[0] + "//" + split[2];
        let clipboardLink = "%http%//%url%/TipQAWeb/views/home.html?state=app.correctiveaction.caidentification&casn=%casn%&businessUnit=%bu%";
        clipboardLink = clipboardLink.replace("%http%", split[0]);
        clipboardLink = clipboardLink.replace("%url%", split[2]);
        clipboardLink = clipboardLink.replace("%casn%", this.domain.getCaRecord()?.casn);
        clipboardLink = clipboardLink.replace("%bu%", this.domain.getCaRecord()?.businessUnit);
        var textArea = document.createElement("textarea");
        document.body.appendChild(textArea);
        textArea.value = clipboardLink;
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
    }

    downloadProcessReport() {
        this.downloadReport();
    }

    downloadReport () {
        if ( this.validateRequestData() ) {
            this.tipDownloadFileComponent
            .downloadFileFromServer({method: "POST", name: 'ca/getReport', fields: this.prepParamsForReport()});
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

    prepParamsForReport () {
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
            let selectedRows = this.domain.allSelectedListRows;
            params.casnList = selectedRows.map(item => item.apqsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.casn = this.domain.selectedListRow.casn;
        } else {
            params.casnList = this.domain.originalCaGridData.map(item => item.apqsn);
        }
        params.casn = this.domain.selectedListRow.casn;
        return params;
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
            selectedCaType = this.domain.allSelectedListRows.map(item => item.caType);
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
        return this.domain.allSelectedListRows.length > 1 &&
            !this.domain.allSelectedListRows.some(record =>
                record.caSupplier != this.domain.allSelectedListRows[0].caSupplier
                || record.siteCode != this.domain.allSelectedListRows[0].siteCode);
    }

}