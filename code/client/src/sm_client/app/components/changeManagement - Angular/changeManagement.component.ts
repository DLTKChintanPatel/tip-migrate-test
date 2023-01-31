import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { CmType } from "../../common/dataservice/domain/cmType.model";
import { TempEmptyModel } from "../../common/dataservice/domain/tempEmptyModel.model";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { GridComponent, gridDoubleClick } from "../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../tipBasicComponents/grid/grid.types";
import { ChangeManagementDomain } from "./changeManagement.domain";
import { ChangeManagementService } from "./changeManagement.svc";
import { ChangemanagementCommonController } from "./changeManagementCommon.controller";
import $log from 'hlog';
import { GridHelper } from "../tipBasicComponents/grid/gridHelper.util";
import { CmRecord } from "../../common/dataservice/domain/cmRecord.model";
import { isNullOrEmpty } from "../../utils/objectUtils";
import { DmDocumentFindFormComponent } from "../common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { MfgPlanFindFormComponent } from "../common/findFormAngular/mfgPlanFindForm/mfgPlanFindForm.component";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { dateToFrmtDateDetailed } from "../../utils/dateUtils";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { CmDeleteRequestDTO } from "../../common/dataservice/dto/cmDeleteRequestDTO.model";
@Component({
    selector: 'change-management',
    templateUrl: './changeManagement.html'
})
export class ChangeManagementComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmTypeListGridContainer: string;
    cmTypeListConfigGenericName: string;
    cmTypeListGridData: CmType[];
    cmTypeSelect: CmType;
    cmTypeListGridHelper: GridHelper;
    cmTypeListGridConfig: TipGridConfig<CmType>;
    @ViewChild('cmTypeGrid') cmTypeGrid: GridComponent;
    dmDocumentFindForm = new LazyLoadedChildHelper<DmDocumentFindFormComponent>();
    @ViewChild(DmDocumentFindFormComponent) set dmDocumentFindFormInit(element: DmDocumentFindFormComponent) {
        this.dmDocumentFindForm.componentSetter(element);
    }
    mfgPlanFindForm = new LazyLoadedChildHelper<MfgPlanFindFormComponent>();
    @ViewChild(MfgPlanFindFormComponent) set mfgPlanFindFormInit(element: MfgPlanFindFormComponent) {
        this.mfgPlanFindForm.componentSetter(element);
    }
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    constructor( public domain: ChangeManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService) {
            super('changeManagement', domain, tipSharedService, notificationService, changeManagementService);
        }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        // this.cmTypeListGridHelper = new GridHelper(this.dataService, this.cmTypeListGridContainer, this.cmTypeListConfigGenericName, this.cmTypeGrid.getGridInstance())
        // this.cmTypeListGridConfig = this.getCmTypeListGridConfig();
    }

    drilldownAssignedTo() {
        //this.findFormLoaded.infoDrillDown = true;
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].ASSIGNED_TO, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.getCmRecord().cmWhoResp,
                    businessUnit: this.userData.businessUnit
                });
            })

    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("CM", this.domain.cmData.cmRecord.cmsn, this.domain.cmData.cmRecord.businessUnit)
            })
        
    }

    drilldownRevisedBy() {
        if ( this.isFromUIConfig ) {
            return;
        }
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].REVISED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.getCmRecord().whoModified,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    allowPrev(): boolean {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.currentCmRecordIndex > 0 );
    }

    allowNext(): boolean {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.currentCmRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    canCreateCmRecord(): boolean {
        return !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.userHasEditAccess && lodash.get(this, "domain.cmPwadmin.allowDocumentCreation", "F") == "T";
    }

    canDeleteCmRecord(): boolean {
        return !this.isEditingRecord() && !this.domain.processingGridDataEdited && !this.isScreenReadOnly();
    }

    canProcessCmRecord(): boolean {
        return !this.isEditingRecord() &&
            !this.isScreenReadOnly() &&
            (
                (this.domain.currentTab == "cmProcessing" && this.canProcessCmRecordOnProcessingTab())
                || (this.domain.currentTab == "cmApproval" && this.getCmRecordToRead().cmStatus == "WA")
                || (this.domain.currentTab == "cmClosure" && this.canProcessCmRecordOnClosureTab())
            );
    }

    canProcessCmRecordOnProcessingTab(): boolean {
        return (this.getCmRecordToRead().cmStatus == "NEW" && lodash.get(this, "domain.cmPwadmin.allowProcNew", "F") == "T")
            || (this.getCmRecordToRead().cmStatus == "WP" && lodash.get(this, "domain.cmPwadmin.allowProcWp", "F") == "T");
    }

    canProcessCmRecordOnClosureTab(): boolean {
        return (this.getCmRecordToRead().cmStatus == "WCL" && lodash.get(this, "domain.cmPwadmin.allowProcWcl", "F") == "T" ) && !this.isClsAssignedToUser(this.getCmRecordToRead(), this.domain.getCmType());
    }

    isClsAssignedToUser(cmRecord, cmType): boolean {
        return (cmType && cmType.restrictCls && cmType.restrictCls == "T" &&
         cmRecord && cmRecord.cmWhoResp &&
         !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, cmRecord.cmWhoResp, this.enums.MODULE_NAME.CM));
    }

    saveOrCancelEnabled(): boolean {
        return this.isEditingRecord();
    }

    prevRecord (): void {
        this.navigateCmRecord ( -1 );
    }

    nextRecord (): void {
        this.navigateCmRecord ( 1 );
    }

    firstRecord (): void {
        this.navigateCmRecord ( 0 );
    }

    lastRecord (): void {
        this.navigateCmRecord( this.domain.currentGridResults.length );
    }

    createCmRecord() {
        this.cmTypeListGridContainer = this.enums.SELECT_CM_TYPE_LIST_GRID_CONTAINER; //TO-DO Add in the TS Enums;
        this.cmTypeListConfigGenericName = this.enums.SELECT_CM_TYPE_LIST_GRID_GENERIC_NAME;
        this.cmTypeListGridConfig = this.getCmTypeListGridConfig();
        this.changeManagementService.getCmTypesToCreate(this.userData.businessUnit).subscribe( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.cmTypeListGridData = data.cmTypeList;
                if (lodash.size(this.cmTypeListGridData) > 0) {
                    this.generateCmStyleLabelFromValueForCmCreate(this.cmTypeListGridData);
                }
                this.showCmTypeModal();
            }
        });
    }

    generateCmStyleLabelFromValueForCmCreate(cmTypeList) {
        cmTypeList.forEach(cmType => {
            //Get the presentable label for cmStyle from domain mapping
            cmType.cmStyleLabel = this.getVariMessage(this.domain.CHANAGE_MANAGEMENT_ENUMS.cmStyles[cmType.cmStyle]);
        });
    }

    getCmTypeListGridConfig () : TipGridConfig<CmType> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.cmTypeListGridContainer);
        gridConfig.columns = this.changeManagementService.getCmTypeListGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.cmTypeListGridData && this.cmTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( [0] );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.cmTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    this.cmTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.event.key );
            if (e.event.key == 'Enter') {
                e.handled = true;
                this.cmTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = this.cmTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.cmTypeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    cmTypeSelectOKClick () {
        this.findRefDocumentsOnCmCreationAndInitialize();
    }

    findRefDocumentsOnCmCreationAndInitialize() {
        if (!isNullOrEmpty(this.cmTypeSelect) && this.cmTypeSelect.cmStyle) {
            switch (this.cmTypeSelect.cmStyle) {
                case "documentManagementChangeRequest":
                    //this.findFormLoaded.dmTemplateFindForm = true; May Need to use
                    setTimeout(() => {
                        this.dmDocumentFindForm
                        .loadComponent()
                        .then(element => {
                            element.showFindForm({
                                "useCase": this.enums.FIND_FORM_USE_CASES.CM_TYPE_SELECT
                            });
                        });
                    }, 0);
                    break;
                case "manufacturingPlanChangeRequest":
                    //this.findFormLoaded.mfgPlanFindForm = true;
                    setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                        this.mfgPlanFindForm
                        .loadComponent()
                        .then(element => {
                            element.showFindForm({
                                "useCase": this.enums.FIND_FORM_USE_CASES.CM_TYPE_SELECT
                            });
                        });
                    }, 0);
                    break;
                default:
                    this.initializeCmCreation();
                    break;
            }
        }
    }

    dmDocumentFindClickCancel() {
        //this.findFormLoaded.dmTemplateFindForm = false;
        this.cancelChanges(); /// TO-do implement. Need to add Emit in Find Forms.
    }

    selectDmDocumentFind(row) {
        //this.findFormLoaded.dmTemplateFindForm = false;
        if (row) {
            let refDocObj = {
                "refDocModuleCode": "DM",
                "refDocSequence":   row.dmsn,
                "refDocRevision":   row.docRev
            };
            this.initializeCmCreation(refDocObj);
        }
    }

    mfgPlanFindFormGrindClickCancel() {
        //this.findFormLoaded.mfgPlanFindForm = false;
        this.cancelChanges();
    }

    mfgPlanFindFormGridClickOK(row) {
      //  this.findFormLoaded.mfgPlanFindForm = false;
        if (row) {
            let refDocObj = {
                "planNumber":   row.planNumber,
                "planRevision": row.planRevision
            };
            this.initializeCmCreation(refDocObj);
        }
    }

    initializeCmCreation(refDocObj = {}) {
        let cmType = this.cmTypeSelect;
        let cmData = this.getEmptyCmData();
        cmData.cmRecord = this.getNewCmRecord(cmType);
        cmData.cmRecord = {
            ...cmData.cmRecord,
            ...refDocObj
        };
        cmData.cmType = cmType;
        cmData.isCmViewOnly = false;
        this.setOriginalCurrentCmRecord();
        this.domain.selectedCmListRow = {};
        this.setDomainFlagsForCmCreation();
        this.setCmDataInScreen(cmData);
        this.navigateToIdentification({}, "CREATE_CM");
    }

    getNewCmRecord(cmType): CmRecord {
        let newCmRecord = {
            "revision":     1,
            "cmStatus":     'NEW',
            "whoModified":  '',
            "cmWhoResp":    this.userData.loginId,
            "cmSupplier":   this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "cmnumber":     cmType ? cmType.type + '-NEW' : 'CM-NEW',
            "cmRev":        'A',
            "cmType":       cmType ? cmType.type : null,
            "typeRev":      cmType ? cmType.typeRev : null
        };
        return newCmRecord;
    }

    deleteCmRecord(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord (): void {
        let params : CmDeleteRequestDTO = {
            "cmsn":         this.domain.selectedCmListRow.cmsn,
            "businessUnit": this.domain.selectedCmListRow.businessUnit ? this.domain.selectedCmListRow.businessUnit : this.userData.businessUnit,
        };
        this.changeManagementService.deleteCm(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.domain.originalCmGridData.indexOf(this.domain.selectedCmListRow);
                if (index >= 0) {
                    this.domain.originalCmGridData.splice(index, 1);
                }
                let visibleIndex = this.domain.currentGridResults.indexOf(this.domain.selectedCmListRow);
                if (visibleIndex >= 0) {
                    this.domain.currentGridResults.splice(visibleIndex, 1);
                }
                if (this.domain.currentGridResults.length) {
                    this.domain.currentCmRecordIndex--;
                    this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentCmRecordIndex]);
                } else {
                    this.domain.currentCmRecordIndex = 0;
                    this.uiRouter.stateService.go("app.changemanagement.cmlist");
                }
            }
        });
    }

}