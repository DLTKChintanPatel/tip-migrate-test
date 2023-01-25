// LINT_TAG 6AB3681F5400F9D08EEA92D0C5682608C3F76B1B9369ADDBCE4743941F07EB25
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar'; // Use Migrated function

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { IpInspectCommonController } from './ipInspectCommon.controller';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import IpInspectDomain from './ipInspect.domain';
import { NotificationService } from '../../common/notification/notification.svc';
import { IpInspectService } from './ipInspect.service';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { UIRouter } from '@uirouter/core';
import { StateInfoService } from '../../common/stateInfoService/stateInfoService.service';
import { DropDownObjectType } from '../../types/utils';
import { TipGridColumn, TipGridConfig } from '../tipBasicComponents/grid/grid.types';
import { IpTypeParamsDomain } from '../ipInspectAdministration/IpTypeParams/ipTypeParams.domain';
import { GridComponent, getGridInstance, gridGetRowIndexByKey, gridDeleteRow, gridSaveEditData } from '../tipBasicComponents/grid/grid.component';
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { showModal, hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { dateToFrmtDateDetailed, frmtDateToDate, frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
import { buildfailedOpCode, sortSerialNum } from '../../utils/tipUtils';
import { TipZoomMemoFormComponent } from '../common/tipZoomMemoForm/tipZoomMemoForm.component';
import { firstValueFrom } from '../../utils/observableUtils';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined } from '../../utils/objectUtils';
import { TipTwoPaneFormComponent } from '../common/tipTwoPaneForm/tipTwoPaneForm.component';
import { ProcessFindFormComponent } from '../common/findFormAngular/processFindForm/processFindForm.component';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { FactoryFindFormComponent } from '../common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent } from '../common/findFormAngular/locationFindForm/locationFindForm.component';
import { WarehouseFindFormComponent } from '../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { PartGroupFindFormComponent } from '../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { CommodityFindFormComponent } from '../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ProjectFindFormComponent } from '../common/findFormAngular/projectFindForm/projectFindForm.component';
import { WorkOrderFindFormComponent } from '../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent } from '../common/findFormAngular/operationFindForm/operationFindForm.component';
import { WorkCenterFindFormComponent } from '../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { ProgramFindFormComponent } from '../common/findFormAngular/programFindForm/programFindForm.component';
import { ContractFindFormComponent } from '../common/findFormAngular/contractFindForm/contractFindForm.component';
import { AttachmentCopyRequestDTO } from '../../common/dataservice/dto/attachmentCopyRequestDTO.model';
import { getSerialsFromFile } from '../../utils/fileReadUtils';
import { NcCustomElementDataDTO } from '../../common/dataservice/dto/ncCustomElementDataDTO.model';
import { IpFirstReceipt } from '../../common/dataservice/domain/ipFirstReceipt.model';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import DataSource from 'devextreme/data/data_source';
import { IpSkipLot } from '../../common/dataservice/domain/ipSkipLot.model';
import { NcWorkFlowHoldStatusPromptComponent } from '../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import { StepOrderFindFormComponent } from '../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component';
import { TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { ItemMasterControlFindFormComponent } from '../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { TipSfeClockComponent } from '../common/tipSfeClockAngular/tipSfeClock.component';
@Component({
	selector: 'ip-inspect',
	templateUrl: './ipInspect.html'
  })
export class IpInspectComponent extends IpInspectCommonController  implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    performNextOperation: any;
    inspectionProcessCodeGridContainer: string;
    keyDataGridContainer: string;
    currentKeyDataResults: any[];
    traceBySerialGridContainer: string;
    inspectionProcessCodeGridData: any[];
    disableProcessCodeDelete:boolean;
    savingNewIpRecord: boolean;
    findFormLoaded: any;
    uiRouter: UIRouter;
    stateInfoService: StateInfoService;
    disableIncludeInspectionCriteria: boolean;
    disableIncludeDetailedManagementResult: boolean;
    disableMeasurements: boolean;
    workOrderLotInteg: boolean;
    showLimitedRecord: boolean;
    defaultIptype: DropDownObjectType[];
    newRec: any;
    banner: string;
    resP: any;
    ipInspectMessage: string;

    ipInspectGridContainer: string;
    ipInspectGridConfig: TipGridConfig<any>;
    ncGridContainer: string;
    ncGridConfig: TipGridConfig<any>;
    displayIPInspectList: boolean;
    displayNCList: boolean;
    saveFunc: Function;
    isInitiating: boolean;
    ipTraceGridContainer: string;
    ipTraceGenericName: string;
    gridContainer: string;
    ipTraceGridCanEdit: boolean;
    traceabilityTitle: string;
    ipTraceGridConfig: TipGridConfig<any>;
    ipTraceGridData: any[];
    createView: any;
    adminDrawerView: any;
    lookUpCreateElementById: any;
    myType: any;
    lookUpUIElementById: any;
    allCreateAttachmentBarSettings: TipAttachmentSettings[];
    customElementData: any;
    validData: any;
    failedOpCodeList: any[];
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    preventIpCreationForHoldItemMaster: boolean;
    ipInspectGridData: any[];
    ncGridData: any[];
    inspectionProcessCodeGridConfig: TipGridConfig<any>;
    traceBySerialGridConfig: TipGridConfig<any>;
    traceBySerialGridData: any[];
    faiRecs: IpFirstReceipt[];
    iptypeSetFlag: boolean;
    createFail: boolean;
    incompleteOpCodeGridId: string;
    zoomElement: any;
    workOrderModified: boolean;
    invalidSerialRange: boolean;
    invalidSerialRangeMessage: string;
    additionalDataMessage: string;
    dateCode: string;
    lotCode: string;
    heatCode: string;
    operationFindFormParams: {};
    clockStatePromise: any;
    customDataDivArrayforNC: any[];
    ipInspectIdent: any;
    customElementsDataforNC: any;
    attachmentGrp: number;
    tpTrans: any;
    partNumber: string;
    numberOfSn: number;
    serialPattern: any;
    startSerialNum: string;
    endSerialNum: string;
    traceBySerialGridSelectedData: string;
    selectedRowIndex: number;
    processReport: any;
    ipSkipLotRecord: IpSkipLot;
    ipSkipLotRecordActual: IpSkipLot;
    showIpCreateFormValidateMessage: boolean;
    createMessage: string;
    customDataDivArray: any[];
    
    ynSelect: string;
    disOkRemoveSerialBtn: boolean;
    warningMessForSerial: string;
    warningMessForSerialRequired: string;

    
    keyDataList: any[];
    currentSelectedKeyData: any;
    currentSelectedKeyDataIndex: number;
    keyDataModified: boolean;
    firstKeyResultLoad: boolean;
    keyDataMapSource: DataSource;
    keyDataGridConfig: TipGridConfig<any>;


    @ViewChild('historyModal') historyModal: ElementRef;
    @ViewChild('inspectionProcessCodeModal') inspectionProcessCodeModal: ElementRef;
    @ViewChild('ipCreateModal') ipCreateModal: ElementRef;
    @ViewChild('ipInspectWarnWithGrid') ipInspectWarnWithGrid: ElementRef;
    @ViewChild('ipTraceabilityModal') ipTraceabilityModal: ElementRef;
    @ViewChild('traceBySerial') traceBySerial: ElementRef;
    @ViewChild('warningMessForSerialModal') warningMessForSerialModal: ElementRef;
    @ViewChild('processReport') processReportModal: ElementRef;
    @ViewChild('modifyKeyDataModal') modifyKeyDataModal: ElementRef;
    @ViewChild('ipSkipLotModal') ipSkipLotModal: ElementRef;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild(TipTwoPaneFormComponent) twoPaneForm: TipTwoPaneFormComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processFindFormInit(element: ProcessFindFormComponent) {
        this.processFindForm.componentSetter(element);
    }
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild("partNumberFindFormIdent") set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element);
    }
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    @ViewChild(WarehouseFindFormComponent) set warehouseFindFormInit(element: WarehouseFindFormComponent) {
        this.warehouseFindForm.componentSetter(element);
    }
    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(element: PartGroupFindFormComponent) {
        this.partGroupFindForm.componentSetter(element);
    }
    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindForm.componentSetter(element);
    }
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindFormComponent.componentSetter(element);
    }
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }
    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindForm.componentSetter(element);
    }
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }
    @ViewChild(NcWorkFlowHoldStatusPromptComponent) set ncWorkFlowStatusInit(element: NcWorkFlowHoldStatusPromptComponent) {
        this.domain.ncWorkFlowStatus.componentSetter(element);
    }
    stepOrderFindForm = new LazyLoadedChildHelper<StepOrderFindFormComponent>();
    @ViewChild(StepOrderFindFormComponent) set stepOrderFindFormInit(element: StepOrderFindFormComponent) {
        this.stepOrderFindForm.componentSetter(element);
    }
    itemMasterControlForm = new LazyLoadedChildHelper<ItemMasterControlFindFormComponent>();
    @ViewChild(ItemMasterControlFindFormComponent) set itemMasterControlFormInit(element: ItemMasterControlFindFormComponent) {
        this.itemMasterControlForm.componentSetter(element);
    }
    @ViewChild(TipSfeClockComponent) set tipSfeClockInit(element: TipSfeClockComponent) {
        this.domain.tipSfeClockComponent.componentSetter(element);
    }

    assigned: string[];
    unassigned: string[];
    scrapStatusBySerial: Map<String, Boolean>;


    //variables


    constructor(public domain: IpInspectDomain, public tipSharedService: TipSharedService,
        public ipInspectService: IpInspectService, public ipTypeParamsDomain: IpTypeParamsDomain, public notificationService: NotificationService,) {
		super('ipInspect', domain, tipSharedService, notificationService, ipInspectService);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    ngOnInit(): void {
        super.onInit();
        this.incompleteOpCodeGridId = "incompOpGridContainerIpInspect";
        this.performNextOperation = null;
        this.inspectionProcessCodeGridContainer = "inspectionProcessCodeGridContainer";
        this.keyDataGridContainer = "IpModifyKeyDataListGridContainer";
        this.currentKeyDataResults = [];
        this.traceBySerialGridContainer = 'traceBySerialGridContainer';
        this.inspectionProcessCodeGridData = [];
        this.disableProcessCodeDelete = true;
        this.domain.showIpInspectHeader = true;
        this.savingNewIpRecord = false;
        this.findFormLoaded = {};
        this.domain.isShopFloorIP = ( this.stateInfoService.getCurrentState().current.name.includes( 'shopfloorexecution' ) );
        this.domain.IPAccess = this.isDisabledFromSFE() ? 'V' : lodash.get(this, 'userData.menuAccessMap.IPfrmIpInspect4.accessType');
        this.disableIncludeInspectionCriteria = false;
        this.disableIncludeDetailedManagementResult = false;
        this.disableMeasurements = false;
        this.workOrderLotInteg = false;
        this.showLimitedRecord = true;
        this.domain.allAttachmentBarSettings = [];
        // this.aa = true;
        this.setFlagOfIpCreationValidation(true);
        $log.info( "IPAccess: ", this.domain.IPAccess );

        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.defaultIptype = [
                { "id": 'F', "name": this.vari[0].INSP_FIRST_ARTICLE },
                { "id": 'L', "name": this.vari[0].INSP_LOT_BY_LOT },
                { "id": 'R', "name": this.vari[0].INSP_REWORK },
                { "id": 'E', "name": this.vari[0].INSP_ENGINEERING }
            ];
        });

        if (!this.vari) {
            this.initLanguage();
        } else {
            this.defaultIptype = [
                { "id": 'F', "name": this.vari[0].INSP_FIRST_ARTICLE },
                { "id": 'L', "name": this.vari[0].INSP_LOT_BY_LOT },
                { "id": 'R', "name": this.vari[0].INSP_REWORK },
                { "id": 'E', "name": this.vari[0].INSP_ENGINEERING }
            ];
        }

        $log.info( "IPInspect Constructor for[", name, "]" );
        if (this.stateInfoService.getCurrentState().ipSelectRow) {
            this.domain.ipSelectRow = this.stateInfoService.getCurrentState().ipSelectRow;
            this.domain.inspectDetails = null;
        }
        this.newRec = {};
        this.banner = "";
        this.resP = {};

        this.domain.flagChange = false;

        this.ipInspectGridContainer = 'ipInspectGridContainer';
        this.ipInspectGridConfig = null;

        this.ncGridContainer = 'ncGridContainer';
        this.ncGridConfig = null;

        this.displayIPInspectList = true;
        this.displayNCList = true;
        this.getIpPwAdmin();

        // this.activate();

        this.getIPTypeList().then( data => {
            $log.info( "IPTypeList: ", data );
            if ( data.message ) {
                this.setIpInspectMessage( this.getVariMessage( data.message ) );
                this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
            } else {
                this.domain.ipTypes = data.types;
                this.checkAndInitiateCreation();
            }
        });

        this.ipTraceGridContainer = this.enums.IP_TRACEABLE_GRID_CONTAINER;
        this.ipTraceGenericName = this.enums.IP_TRACEABLE_GRID_GENERIC_NAME;
        this.gridContainer = this.enums.IP_LIST_GRID_CONTAINER;
        this.ipTraceGridCanEdit = true;

        this.getNcPwAdmin();
        this.getIpSetup();

        this.subscribeToEventQueueService(this.domain, "OPEN_IP_NC_HIST", () => {
			this.userSelectedIpRow();
		});

        this.subscribeToEventQueueService(this.domain, "TRACEABILITY_CLICK", () => {
			let isSerializedData = this.isSerialized();
            this.traceabilityTitle = isSerializedData ? this.vari[0].SERIALIZED_TRACEABLE_TITLE : this.vari[0].NONSERIAL_TRACEABLE_TITLE;
            this.ipTraceGridConfig = this.getTraceGridConfig( this.vari[0], isSerializedData );
            this.ipTraceGridData = this.domain.ipDto && this.domain.ipDto.serialList ? lodash.cloneDeep( this.domain.ipDto.serialList ) : [];
		});
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // Need Check back before migration delivery
    checkAndInitiateCreation() {
        // let url = new URL(window.location.href);
        // if (url && url.searchParams && url.searchParams.get("state"))  {
        //     let stateName = url.searchParams.get("state");
        //     if (stateName.includes("app.ipinspect.ipinspectlist") && this.parentScope && this.name == 'ipInspectList' && !this.domain.ignoreUrl) {
        //         this.parentScope.createIPInspect();
        //         this.domain.ignoreUrl = true;
        //     }
        // } else if (this.parentScope && !this.objectIsEmpty(this.userData.userParameters)) {
        //     this.parentScope.createIPInspect();
        // }
    }

    getIpPwAdmin () {
        if ( !this.domain.ipPwadmin) {
            this.dataService.getIPPwAdmin().then( data => {
                $log.info( "getIpPwAdmin: ", data );
                this.domain.ipPwadmin = data.data.ipPwadmin;
            } );
        }
    }

    getIPInspectGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'iptype',
                "caption":   lang.INSPECTION_TYPE
            },
            {
                "alignment": 'left',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'left',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'left',
                "dataField": 'dateInsp',
                "dataType":  'date',
                "caption":   lang.DATE_INSPECTION_STARTED
            },
            {
                "alignment": 'left',
                "dataField": 'qtyAccepted',
                "caption":   lang.QUANTITY_ACCEPTED
            },
            {
                "alignment": 'left',
                "dataField": 'qtyScrap',
                "caption":   lang.QUANTITY_SCRAPPED
            },
            {
                "alignment": 'left',
                "dataField": 'qtyMrb',
                "caption":   lang.QUANTITY_NCR
            },
            {
                "alignment": 'left',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'left',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'left',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'left',
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_INSP_COMPLETED
            }
        ];
        return columns;
    }

    getNCGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'typeCode',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'left',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'left',
                "dataField": 'ncQtyNc',
                "caption":   lang.QUANTITY_NONCONFORMING
            },
            {
                "alignment": 'left',
                "dataField": 'ncStatus',
                "caption":   lang.NC_STATUS
            },
            {
                "alignment": 'left',
                "dataField": 'ncSummary',
                "caption":   lang.NC_SUMMARY
            },
            {
                "alignment": 'left',
                "dataField": 'ncDateCreat',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'left',
                "dataField": 'typeRev',
                "caption":   lang.PO_NUMBER
            }
        ];
        return columns;
    }

    getIpGridConfig ( columns ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipInspectGridContainer);
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
        };
        return gridConfig;
    }

    getNcGridConfig ( columns ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncGridContainer);
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
        };
        return gridConfig;
    }

    getNcPwAdmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getNcPwAdmin( params )
            .then( data => {
                $log.info( 'get pwadmin: ', data );
                if ( data.message ) {
                    this.uiRouter.stateService.go( 'error', { "data": data.message } );
                } else {
                    this.domain.ncPwAdmin = data.data.ncPwAdmin;
                }
            } );
    }

    getIpSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getIpSetup( params )
            .then( data => {
                $log.info( 'Get Ip Setup: ', data );
                if ( data.message ) {
                    this.uiRouter.stateService.go( 'error', { "data": data.message } );
                } else {
                    this.domain.ipSetup = data.data.ipSetup;
                }
            } );
    }

    getIPTypeList () {
        return this.dataService.getIPTypeList().then( result => result.data );
    }

    activate () {
        super.activate();
    }

    setHasChanged () {
        this.setFlagChange( true );
    }

    setFlagChange ( newVal ) {
        this.domain.setFlagChange( newVal );
    }

    getFlagChange () {
        return this.domain.getFlagChange();
    }

    noSaveCancel () {
        let result = this.canEditIP() && this.domain.getFlagChange() ? false : true;
        // $log.info( "noSaveCancel: ", result, this.canEditIP(), this.domain.getFlagChange() );
        return result;
    }

    saveIpChanges () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.saveFunc = this.saveIpChanges;
            this.domain.dispatchEvent('IP_RECORD_SAVE');
        });
    }

    cancelIpChanges () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.isInitiating = false;
            this.domain.dispatchEvent( 'IP_RECORD_CANCEL' );
        });
    }

    setIpDto ( val ) {
        this.domain.ipDto = val;
    }

    setLookupObj ( val ) {
        this.domain.lookupObj = val;
    }

    getLookupObj () {
        return this.domain.lookupObj;
    }

    setIpInspectMessage ( val ) {
        this.domain.ipInspectMessage = val;
    }

    getIpInspectMessage () {
        return this.domain.ipInspectMessage;
    }

    setIpInspectYesNoMessage ( val ) {
        this.domain.ipInspectYesNoMessage = val;
    }

    getIpInspectYesNoMessage () {
        return this.domain.ipInspectYesNoMessage;
    }

    loadCreateUILayout1 () {
        this.createUiFields();

        this.assignCreateDataSources( this.createView );
        let combinedArrayOfAllSection = [ this.createView ];
        this.lookUpCreateElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );

        this.lookUpCreateElementById = this.getIPType( this.newRec.typeCode );
        this.setConditionalAttributes( this.newRec, this.lookUpCreateElementById );
        this.setConditionalValues();
    }

    loadCreateUILayout (from?) {
        this.myType = this.getIPType( this.newRec.typeCode );
        let self = this;
        this.createUiFields();
        if (this.myType ) {
            let tcode = this.myType.typeCode;
            let typeRev = this.myType.typeRev;

            let loadCustomElementPromise = this.loadCustomElementsCreate();
            Promise.all([ loadCustomElementPromise ]).then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   'ipInspectCreateUi',
                    "typeCode":     tcode,
                    "typeRev": 		   typeRev,
                    "businessUnit": this.userData.businessUnit
                };

                super.loadUILayout( params ).then( result =>{
                    if ( result && lodash.isString( result.layoutObject ) ) {
                        let uiLayoutObj = JSON.parse( result.layoutObject );
                        if ( uiLayoutObj ) {
                            $log.info( "Loading custom layout from server" );
                            let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView ]);
                            let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.createView, this.adminDrawerView ]);
                            if (uiLayoutObj.criticalView) {
                                this.createView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.createView, allSavedElements, allDefaultElements);
                            }
                        }
                    } else {
                        // this.defaultUiFields();
                        $log.info( "using default UI Layout for screen:" + params.screenName );
                        if ( result && result.message ) {
                            $log.warn( "Error from server on uiLoad: ", result.message );
                        }
                    }

                    let combinedArrayOfAllSection = [ this.createView ];
                    this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
                    this.lookUpCreateElementById = this.lookUpUIElementById;
                    this.assignCreateDataSources( this.createView );
                    this.setConditionalAttributes( this.newRec, this.lookUpUIElementById );
                    this.setConditionalValues();
                    this.allCreateAttachmentBarSettings = this.getAllCreateAttachmentBarSettings();
                    if (from != "faiCheckAdjust") {
                        this.faiCheckAdjust();
                    }
                    // setTimeout(() => {
                    //     if (!this.scope.$$phase) {
                    //         this.scope.$apply();
                    //     }
                    // });
                } );
            });
        }
    }

    getAllCreateAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.createView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    loadCustomElementsCreate ( ) {
        let params = {
            "moduleFk":     this.myType.ipTypeKey,
            "moduleRev":    this.myType.typeRev,
            "moduleSn":     this.domain.inspectDetails.ipRec ? this.domain.inspectDetails.ipRec.ipsn : "",
            "businessUnit": this.myType ? this.myType.businessUnit : "",
            "moduleName":   "IP",
            "screenName":   'ipInspectIdent'
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.ipInspectService.getAllCustomElements(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.getVariMessage(message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.adminDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay( elementToView, isFieldReadOnly = false ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isFieldReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if ( elementToView.defaultSelectedOption ) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if ( elementToView.maxLimitTc ) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = ( ) => {
                this[elementToView.ngChangeEventName]( );
            };
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    dataModified() {
        //create update
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    typeCodeShift () {
        this.loadCreateUILayout();
    }

    setConditionalValues () {
        this.myType = this.getIPType( this.newRec.typeCode );

        if ( this.newRec.mfgProcessRef == null ||  this.newRec.mfgProcessRef == "") {
            if ( this.myType && this.myType.defaultManProcRefToWo === 'T' ) {
                this.newRec.mfgProcessRef = this.newRec.workOrder;
            } else {
                this.newRec.mfgProcessRef = "";
            }
        }
    }

    setConditionalAttributes ( rec, luobj ) {
        $log.info( "setConditionalAttributes", this.myType );
        let item;

        if ( this.myType ) {
            rec.typeRev = this.myType.typeRev;
            //
            // work order
            if (luobj.workOrder) {
                item = luobj.workOrder;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.woValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.woValidate === 'D' ) {
                    item.isVisible = false;
                }
            }
            // part number
            if (luobj.partNumber) {
                item = luobj.partNumber;
                item.isVisible = true;
                if (luobj.partDesc) {
                    luobj.partDesc.isVisible = true;
                }
                if (luobj.partRevision) {
                    luobj.partRevision.isVisible = true;
                }
                item.isRequired = false;
                if ( this.myType.pnValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.pnValidate === 'D' ) {
                    item.isVisible = false;
                    if (luobj.partDesc) {
                        luobj.partDesc.isVisible = false;
                    }
                    if (luobj.partRevision) {
                        luobj.partRevision.isVisible = false;
                    }
                }
                if ( this.myType.editPn === 'T' ) {
                    item.isReadOnly = false;
                } else {
                    item.isReadOnly = true;
                }
            }
            // operation code
            if (luobj.operationCode) {
                item = luobj.operationCode;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.operationValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.operationValidate === 'D' ) {
                    item.isVisible = false;
                }
            }
            // step order
            if (luobj.stepOrder) {
                item = luobj.stepOrder;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.operationValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.requireStepOrder === 'T' ) {
                    item.isRequired = true;
                    item.isVisible = true;
                }
            }
            // sub step order
            if (luobj.stepOrderSub) {
                item = luobj.stepOrderSub;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.operationValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.requireStepOrderSub === 'T' ) {
                    item.isRequired = true;
                    item.isVisible = true;
                }
            }
            // factoryCode
            if (luobj.factoryCode) {
                item = luobj.factoryCode;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.factoryValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.factoryValidate === 'D' ) {
                    item.isVisible = false;
                }
            }
            // warehouse
            if (luobj.warehouse) {
                item = luobj.warehouse;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.warehouseValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.warehouseValidate === 'D' ) {
                    item.isVisible = false;
                }
            }
            // work center
            if (luobj.workCenter) {
                item = luobj.workCenter;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.wcValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.wcValidate === 'V' ) {
                    item.isRequired = true;
                }
            }
            // program
            if (luobj.programCode) {
                item = luobj.programCode;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.programValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.programValidate === 'V' ) {
                    item.isRequired = true;
                }
            }
            // project
            if (luobj.project) {
                item = luobj.project;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.projectValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.projectValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.editProject === 'T' ) {
                    item.isReadOnly = false;
                } else {
                    item.isReadOnly = true;
                }
            }
            // contract
            if (luobj.contract) {
                item = luobj.contract;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.contractValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.contractValidate === 'V' ) {
                    item.isRequired = true;
                }
                if ( this.myType.editContract === 'T' ) {
                    item.isReadOnly = false;
                } else {
                    item.isReadOnly = true;
                }
            }
            // location
            if (luobj.location) {
                item = luobj.location;
                item.isVisible = true;
                item.isRequired = false;
                if ( this.myType.locationValidate === 'D' ) {
                    item.isVisible = false;
                }
                if ( this.myType.locationValidate === 'V' ) {
                    item.isRequired = true;
                }
            }
            // part revision
            if (luobj.partRevision) {
                item = luobj.partRevision;
                if ( this.myType.allowModPartRev === 'T' ) {
                    item.isReadOnly = false;
                    item.isVisible = true;
                } else {
                    item.isReadOnly = true;
                }
            }
            // Host order Number
            if (luobj.hostOrderNumber) {
                item = luobj.hostOrderNumber;
                if ( this.myType.hostOrderNumValidate === 'D' ) {
                    item.isReadOnly = true;
                    item.isVisible = false;
                } else {
                    item.isReadOnly = false;
                    item.isVisible = true;
                }
            }

            // Inspection Type
            if ( this.myType.dfltNewInspType && !this.newRec.iptype) {
                this.newRec.iptype = this.myType.dfltNewInspType;
            }
        }

        if ( this.domain.locus === 'SFE' ) {
            // part number
            if (luobj.partNumber) {
                item = luobj.partNumber;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.partNumber ) {
                    item.isReadOnly = false;
                }
            }
            // factory code
            if (luobj.factoryCode) {
                item = luobj.factoryCode;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.factoryCode ) {
                    item.isReadOnly = false;
                }
            }
            // warehouse
            if (luobj.warehouse) {
                item = luobj.warehouse;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.warehouse ) {
                    item.isReadOnly = false;
                }
            }
            // project
            if (luobj.project) {
                item = luobj.project;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.project ) {
                    item.isReadOnly = false;
                }
            }
            // work order
            if (luobj.workOrder) {
                item = luobj.workOrder;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.workOrder ) {
                    item.isReadOnly = false;
                }
            }
            // operation code
            if (luobj.operationCode) {
                item = luobj.operationCode;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.operationCode ) {
                    item.isReadOnly = false;
                }
            }
            // step order
            if (luobj.stepOrder) {
                item = luobj.stepOrder;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.stepOrder ) {
                    item.isReadOnly = false;
                }
            }
            // sub step order
            if (luobj.stepOrderSub) {
                item = luobj.stepOrderSub;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.stepOrderSub ) {
                    item.isReadOnly = false;
                }
            }
            // work center
            if (luobj.workCenter) {
                item = luobj.workCenter;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.workCenter ) {
                    item.isReadOnly = false;
                }
            }
            // contract
            if (luobj.contract) {
                item = luobj.contract;
                item.isReadOnly = true;
                if ( item.isRequired && !rec.contract ) {
                    item.isReadOnly = false;
                }
            }
        }
    }

    assignCreateDataSources ( createView ) {
        uiLayoutUtils.assignUILayoutDataSources( createView );
    }

    createUiFields () {
        this.createView = [
            {
                "id":                "typeCode",
                "elementType":       this.isInitiating ? "input" : "dropdownOper",
                "displayLabelID":    "IP_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.isInitiating ? true : false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "typeCode",
                "dropdownselection": "ipTypes",
                "ngChangeEventName": "typeCodeShift"
            },
            {
                "id":             "lotQty",
                "elementType":    "number",
                "displayLabelID": "INSPQTY",
                "isVisible":      true,
                "isReadOnly":     this.domain.locus == "SFE" ? this.isSerialized() : false,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "lotQty",
                "min":            1,
                "max":            9999999999
            },
            {
                "id":                "iptype",
                "elementType":       "dropdownOper",
                "displayLabelID":    "INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "iptype",
                "dropdownselection": "enumTypes",
                "ngChangeEventName": "iptypeChange",
            },
            {
                "id":             "hostOrderNumber",
                "elementType":    "input",
                "displayLabelID": "HOST_ORDER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "hostOrderNumber",
                "maxlength":      "130"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "workOrder",
                "ngClickEventName":  "openWorkOrderFind",
                "maxlength":         "50",
                "ngChangeEventName": "workOrderChanged",
                "ngBlurEventName":   "getWorkOrderData"
            },
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    this.preventIpCreationForHoldItemMaster,
                "dataSourceName":   "newRec",
                "bindValue":        "partNumber",
                "ngClickEventName": "openPartFind",
                "ngBlurEventName":  "partSubLoad",
                "maxlength":        "50"
            },
            {
                "id":             "partDesc",
                "elementType":    "input",
                "displayLabelID": "PART_DESCRIPTION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "partDesc",
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "partRevision",
                "maxlength":      "20"
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "operationCode",
                "ngBlurEventName":   "getOperationCodeData",
                "ngClickEventName":  "openOperationCodeFindForm",
                "ngChangeEventName": "operationCodeChanged",
                "maxlength":         "15"
            },
            {
                "id":                "stepOrder",
                "elementType":       "searchablenumber",
                "displayLabelID":    "STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "stepOrder",
                "ngClickEventName":  "openStepSubStepFindForm",
                "ngChangeEventName": "operationStepChanged",
                "maxlength":         "10"
            },
            {
                "id":                "stepOrderSub",
                "elementType":       "searchablenumber",
                "displayLabelID":    "SUB_STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "stepOrderSub",
                "ngClickEventName":  "openStepSubStepFindForm",
                "ngChangeEventName": "operationStepChanged",
                "maxlength":         "10"
            },
            {
                "id":               "project",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROJECT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "project",
                "ngClickEventName": "openProjectFind",
                "ngBlurEventName":  "getProjectData",
                "maxlength":        "50"
            },
            {
                "id":               "contract",
                "elementType":      "searchableinput",
                "displayLabelID":   "CONTRACT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "contract",
                "ngClickEventName": "openContractFind",
                "maxlength":        "130"
            },
            {
                "id":               "workCenter",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_CENTER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "workCenter",
                "ngClickEventName": "openWorkCenterFind",
                "maxlength":        "30"
            },
            {
                "id":               "location",
                "elementType":      "searchableinput",
                "displayLabelID":   "LOCATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "location",
                "ngClickEventName": "openLocationFind",
                "maxlength":        "60"
            },
            {
                "id":             "drawingRev",
                "elementType":    "input",
                "displayLabelID": "DRAWING_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "drawingRev",
                "maxlength":      "10"
            },
            {
                "id":               "factoryCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "FACTORY_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "factoryCode",
                "ngClickEventName": "openFactoryFind",
                "maxlength":        "10"
            },
            {
                "id":               "programCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROGRAM_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "programCode",
                "ngClickEventName": "openProgramFind",
                "maxlength":        "20"
            },
            {
                "id":               "warehouse",
                "elementType":      "searchableinput",
                "displayLabelID":   "WAREHOUSE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "warehouse",
                "ngClickEventName": "openWarehouseFind",
                "maxlength":        "8"
            },
            {
                "id":                "reinspect",
                "elementType":       "checkbox",
                "displayLabelID":    "REINSPECTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "reinspect",
                "ngChangeEventName": "reinspectChanged"
            },
            {
                "id":             "salesOrderNumber",
                "elementType":    "input",
                "displayLabelID": "SALES_ORDER_NUM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "salesOrderNumber",
                "maxlength":      "20"
            },
            {
                "id":             "salesOrderLineNumber",
                "elementType":    "input",
                "displayLabelID": "SALES_ORDER_LINE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "salesOrderLineNumber",
                "maxlength":      "10"
            },
        ];
        this.adminDrawerView = [
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "ipsn",
            },
            {
                "id":                "inspStatus",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_STATUS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "inspStatus",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partCriticalityCode",
                "maxlength":         15,
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_CRITICALITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "partCriticalityCode",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openPartCriticalityFindForm"
            },
            {
                "id":                "commRefNum",
                "maxlength":         81,
                "elementType":       "searchableinput",
                "displayLabelID":    "COMMODITY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "commRefNum",
                "ngClickEventName":  "openCommodityFind",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "partGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "partGroup",
                "ngClickEventName":  "openPartGroupFind",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "productGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "productGroup",
                "ngClickEventName":  "openProdGroupFind",
                "ngChangeEventName": "valChanged",
                "maxlength":         16
            },
            {
                "id":                "productSubgroup",
                "maxlength":         10,
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_SUB_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "productSubgroup",
                "ngClickEventName":  "openProdSubGroupFind",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "currentOperation",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "currentOperation",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "currentOperDesc",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION_DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "currentOperDesc",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "drawingNumber",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "drawingNumber",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "customerNumber",
                "maxlength":         30,
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "customerNumber",
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "fracasIdentifier",
                "maxlength":         15,
                "elementType":       "searchableinput",
                "displayLabelID":    "FRACAS_IDENTIFIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "fracasIdentifier",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openFracasIdentifierFindForm"
            },
            {
                "id":                "partPlanner",
                "maxlength":         12,
                "elementType":       "searchableinput",
                "displayLabelID":    "PLANNER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "partPlanner",
                "ngClickEventName":  "findPlanner",
                "ngChangeEventName": "valChanged"

            },
            {
                "id":                "orderDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_RELEASED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "orderDate",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "dueDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETE_SCHED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "dueDate",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                      "dateInsp",
                "elementType":             "input",
                "displayLabelID":          "DATE_INSPECTION_STARTED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "newRec",
                "bindValue":               "dateInsp",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       !(this.ipTypeParamsDomain && this.ipTypeParamsDomain.showIpTypeHistory),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "newRec",
                "bindValue":               "startedBy",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownStartedBy"
            },
            {
                "id":                      "workSupervisor",
                "maxlength":               8,
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "newRec",
                "bindValue":               "workSupervisor",
                "ngClickEventName":        "findSuper",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWorkSupervisor",
            },
            {
                "id":                "mfgProcessRef",
                "elementType":       "input",
                "displayLabelID":    "MFG_PROCESS_REF",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "mfgProcessRef",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "mfgPartNumber",
                "maxlength":         50,
                "elementType":       "searchableinput",
                "displayLabelID":    "MFG_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "mfgPartNumber",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openMfgPartFindForm"
            },
            {
                "id":                "supplierPartNumber",
                "maxlength":         50,
                "elementType":       "searchableinput",
                "displayLabelID":    "SUPPLIER_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "supplierPartNumber",
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openSupPartFindForm"
            },
            {
                "id":             "projectDesc",
                "elementType":    "input",
                "displayLabelID": "PROJECT_DESC",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "projectDesc",
                "maxlength":      60,
                "helpdoc_key":    "PROJECT_DESC"
            },
        ];
        //this.viewlooker = this.createView;
    }

    // See if history modal should be displayed
    checkHistoryModal (record) {
        this.displayIPInspectList = false;
        this.displayNCList = false;
        if (record && record.typeCode) {
            let ipType = this.getIPType(record.typeCode);
            if (ipType) {
                if (ipType.dispIpNcBthHst === "I") {
                    this.displayIPInspectList = true;
                    this.displayNCList = false;
                } else if (ipType.dispIpNcBthHst === "C") {
                    this.displayIPInspectList = false;
                    this.displayNCList = true;
                } else if (ipType.dispIpNcBthHst == "B") {
                    this.displayIPInspectList = true;
                    this.displayNCList = true;
                } else {
                    this.displayIPInspectList = false;
                    this.displayNCList = false;
                }
            }
        }
    }

    navigateToTab () {
        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("ipinspectlist")) {
            this.domain.setIsStateFromIpUIConfig( false );
            let ipType = null;
            if ( this.domain.ipSelectRow && this.domain.ipSelectRow.typeCode ) {
                ipType = this.getIPType( this.domain.ipSelectRow.typeCode );
            } else if ( this.newRec && this.newRec.typeCode ) {
                ipType = this.getIPType( this.newRec.typeCode );
            }
            // navigate to either app.shopfloorexecution.sfeipinspect.sfeipinspectident or app.ipinspect.ipinspectident
            let base = this.domain.locus === 'SFE' ? 'app.shopfloorexecution.sfeipinspect.sfe' : 'app.ipinspect.';
            let dest;
            if ( ipType && ipType.dispIpNcBthHst ) {
                switch ( ipType.dispIpNcBthHst ) {
                    case 'N':
                        dest = base + 'ipinspectident';
                        break;
                    case 'I':
                    case 'C':
                    case 'B':
                        dest = base + 'ipinspectident';
                        break;
                    default:
                        break;
                }
                this.uiRouter.stateService.go( dest );
            }
        }
    }

    openIpNcHistory(self) {
        if (this.savingNewIpRecord && this.newRec) {
            this.checkHistoryModal(this.newRec);
        } else {
            this.checkHistoryModal(this.domain.ipSelectRow);
        }
        this.ipInspectGridConfig = this.getIpGridConfig( this.getIPInspectGridColumns( this.vari[0] ) );
        this.ncGridConfig = this.getNcGridConfig( this.getNCGridColumns( this.vari[0] ) );
        this.loadNcIpHistoryData(true, self);
    }

    getAllHistory(self) {
        this.showLimitedRecord = false;
        this.loadNcIpHistoryData(this.showLimitedRecord, self);
    }

    getLimitedHistory(self) {
        this.showLimitedRecord = true;
        this.loadNcIpHistoryData(this.showLimitedRecord, self);
    }

    loadNcIpHistoryData(showLimitedRecord, self) {
        let promises = [];
        this.ipInspectGridData = [];
        this.ncGridData = [];
        let ncStatus = showLimitedRecord ? null : 'CLS';
        let partNumber = null;
        if (this.newRec && this.newRec.partNumber) {
            partNumber = this.newRec.partNumber;
        } else if (this.domain.woInfo?.partNumber) {
            partNumber = this.domain.woInfo.partNumber;
        }  else if (this.domain.ipSelectRow?.partNumber) {
            partNumber = this.domain.ipSelectRow.partNumber;
        }

        if (!partNumber) {
            partNumber = "N/A";
        }
        if ( this.displayIPInspectList ) {
            let prom = firstValueFrom(this.ipInspectService.getIPInspectListForPartNumber(partNumber)).then(data => {
                this.ipInspectGridData = data.records;
                $log.info("ipInspectGridData", this.ipInspectGridData);
            });
            promises.push(prom);
        }
        if ( this.displayNCList ) {
            let prom = firstValueFrom(this.ipInspectService.getNCListForPartNumber( partNumber, showLimitedRecord, ncStatus )).then( data => {
                this.ncGridData = data.nonconformanceList;
                $log.info("ncGridData", this.ncGridData);
            });
            promises.push(prom);
        }
        Promise.all(promises).then( () => {
            if ( this.displayIPInspectList || this.displayNCList ) {
                showModal(this.historyModal.nativeElement);
            } else {
                this.navigateToTab();
            }
        });
    }

    // Handle user selected row.
    userSelectedIpRow () {
        this.savingNewIpRecord = false;
        this.openIpNcHistory(this);
    }

    refreshHistoryGrids (self) {
        setTimeout(() => {
            getGridInstance(this.ipInspectGridContainer).refresh();
            getGridInstance(this.ncGridContainer).refresh();
        }, 500);
    }

    checkSaveRecord() {
        this.checkSerialsForNcHoldStatusWorkflow(this.domain.ipDto.ipRec, this.domain.ipDto.serialList).then(() => {
            this.workOrderLotInteg = false;
            //check part hold sfe only atm
            if (this.domain.locus == "SFE") {
                if (this.newRec && this.domain.externalDomain?.selectedWorkOrderData?.partIsOnHold == 'T') {
                    this.itemMasterControlForm.loadComponent().then(element => {
                        element.showFindForm(this.newRec.partNumber, null, true);
                    })
                } else {
                    this.checkForWorkOrderLotCodeIntegration();
                }
            } else {
                this.checkForWorkOrderLotCodeIntegration();
            }
        });
    }

    checkForWorkOrderLotCodeIntegration() {
        if (!isNullOrEmpty(this.newRec.workOrder)  && !isNullOrEmpty(this.newRec.lotCode) && this.domain.part?.traceByLotCode == 'T') {
            let element = {
                "lotCode":  this.newRec.lotCode,
                "quantity": this.newRec.lotQty
            };
            this.ipTraceGridData = [];
            if (this.domain.ipDto.serialList && this.domain.ipDto.serialList.length > 0) {
                this.domain.ipDto.serialList.forEach(serialRow => {
                    serialRow.lotCode = element.lotCode;
                    this.ipTraceGridData.push(serialRow);
                });
            } else {
                this.ipTraceGridData.push(element);
            }
            this.saveTraceable();
            this.workOrderLotInteg = true;
            this.traceability();
        } else {
            if (this.domain.locus == "SFE") {
                this.saveNewIpRecord();
            } else {
                this.saveNewIpRecord();
            }
        }
    }

    itemMasterClickOk() {
        this.saveNewIpRecord();
    }

    // user pushed OK on create modal
    saveNewIpRecord () {
        if ( this.localCreateValidate() ) {
            this.checkHistoryModal(this.newRec);
            if ( (this.displayIPInspectList || this.displayNCList) && !this.newRec.autoCreateIp) {
                this.savingNewIpRecord = true;
                this.openIpNcHistory(this);
            } else {
                this.continueSaveNewIpRecord();
            }
        }
    }

    // Leave history modal
    leaveHistoryModal () {
        if (this.savingNewIpRecord) {
            this.savingNewIpRecord = false;
            this.domain.alreadyWarnedForClockOn = true;
            this.continueSaveNewIpRecord();
        } else {
            this.navigateToTab();
        }
    }

    // Actually create a new IP record
    continueSaveNewIpRecord () {
        saveAttachmentBars(this.allCreateAttachmentBarSettings).then(() => {
            var self = this;
            let processCodeList = [];
            for ( let i = 0;i < this.inspectionProcessCodeGridData.length; i++ ) {
                if (this.inspectionProcessCodeGridData[i]) {
                    processCodeList.push( this.inspectionProcessCodeGridData[i].processCode );
                }
            }
            this.setConditionalValues();
            if (this.domain.ipDto.ipRec.autoCreateIp) {
                this.domain.ipDto.processCodeList = this.domain.ipDto.ipRec.processCodes;
            } else {
                this.domain.ipDto.processCodeList = processCodeList;
            }
            this.domain.ipDto.isFromSfe = this.domain.locus == 'SFE' ? true : false;
            this.domain.ipDto.isInitiating = this.isInitiating;
            this.domain.ipDto.ipRec.typeRev = this.domain.ipDto.ipRec.typeRev ? this.domain.ipDto.ipRec.typeRev : this.myType.typeRev;//for auto creation
            this.domain.ipDto.autoCreateIp = this.domain.ipDto.ipRec.autoCreateIp;//for auto creation
            this.saveFunc = this.continueSaveNewIpRecord;
            if ( this.localCreateValidate() ) {
                this.domain.isSkipDone = this.domain.ipSetup.skipactive == 'F' ? true : this.domain.isSkipDone;
                if (this.domain.isSkipDone) {
                    this.createIpRecord( this.domain.ipDto ).then( data =>{
                        $log.info( "saveNewIpRecord: ", data );
                        if ( data.message ) {
                            if ( data.message == "EXISTING_IP_AVAILABLE_TO_OPEN" ) {
                                //AutoCreation of IP from external system
                                this.domain.ipSelectRow = data.ipRec;
                                this.navigateToTab();
                            } else if ( data.message == "DUPLICATE_WARNING" ) {
                                if ( data.duplicateWarning.duplicateWarning == "NO_REMAINING_QTY_TO_INSPECT" ) {
                                    this.ipInspectMessage = this.vari[0].NO_REMAINING_QTY_TO_INSPECT.replace( "%1%", this.newRec.operationCode );
                                    this.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else if ( data.duplicateWarning.duplicateWarning == "SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION" ) {
                                    this.ipInspectMessage = this.vari[0].SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION.replace( "%1%", data.duplicateWarning.reinspectionWarnData );
                                   this.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else if ( data.duplicateWarning.duplicateWarning == "IP_DUPLICATE_NON_REINSPECT" ) {
                                    this.ipInspectMessage = this.vari[0].IP_DUPLICATE_NON_REINSPECT.replace( "%1%", data.duplicateWarning.reinspectionWarnData );
                                   this.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    let warningMessage = this.getVariMessage(data.duplicateWarning.duplicateWarning);
                                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else if (data.message == "TRACEABLE_WARNING") {
                                let ipType = this.getIPType( this.newRec.typeCode );
                                let validationType = "P";
                                if (ipType.ipTypeExt) {
                                    validationType = ipType.ipTypeExt.invokeTraceabilityControlIp;
                                }
                                if (validationType == "P") {
                                    let warningMessage = data.traceableWarningMessage;
                                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.setIpInspectYesNoMessage(data.traceableWarningMessage);
                                    this.ynSelect = "traceableWarn";
                                    this.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.clickWarningYes();
                                        } else {
                                            this.clickWarningNo();
                                        }
                                    });
                                }
                            } else {
                                this.setLookupObj( this.lookUpCreateElementById );
                                this.handleValidationErrors( data.message );
                            }
                        } else {
                            this.domain.ipDto.userAcceptedWarnings = [];
                            hideModal(this.ipCreateModal.nativeElement);

                            if (data.ipRec) {
                                if (this.domain.externalDomain) {
                                    this.domain.externalDomain.disableReverseFunction = true;
                                }
                                this.domain.isSkipDone = false;
                                this.saveCustomElementsData(data.ipRec.ipsn).then(() => {
                                    let idx = -1;
                                    if (this.domain.ipDto.isInitiating) {
                                        this.domain.ipDto.isInitiating = false;

                                        for ( let i = 0;i < this.domain.currentIpGridResults.length;i++ ) {
                                            if ( this.domain.currentIpGridResults[i].ipsn == data.ipRec.ipsn ) {
                                                idx = i;
                                                break;
                                            }
                                        }
                                        this.domain.currentIpRecordIndex = idx < 0 ? 0 : idx;
                                        this.domain.currentIpGridResults[this.domain.currentIpRecordIndex] = data.ipRec;
                                        this.domain.ipSelectRow =  this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
                                        this.domain.dispatchEvent( 'IP_RECORD_CHANGED' );
                                    } else if ( data.ipRec ) {
                                        this.domain.ipInspectListGridData.push( data.ipRec );
                                        this.domain.currentIpGridResults.push( data.ipRec );

                                        for ( let i = 0;i < this.domain.currentIpGridResults.length;i++ ) {
                                            if ( this.domain.currentIpGridResults[i].ipsn == data.ipRec.ipsn ) {
                                                idx = i;
                                                break;
                                            }
                                        }
                                        this.domain.currentIpRecordIndex = idx < 0 ? 0 : idx;
                                        this.domain.ipSelectRow = this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
                                        this.domain.dispatchEvent( 'IP_RECORD_CHANGED' );
                                    }

                                    if ( idx >= 0 ) {
                                        this.domain.inspectDetails = null;
                                        this.navigateToIdentTab();
                                    } else {
                                    // problem with adding data, should never happen
                                        this.ipInspectMessage = "Problem with setting record after create. Please requery.";
                                       this.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    }

                                    if ( this.domain.externalDomain ) {
                                        this.tipSharedService.rootScope.$broadCast('IP_INSP_CREATED_UPDATE_OP_STATUS');
                                    }
                                });
                            }
                            //TODO
                            //this.ipDataWasSaved();
                            //this.navigateToListTab();
                        }
                    } );
                } else {
                    this.doSkipLot();
                }
            }
        });
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.setIpInspectMessage(this.getVariMessage(message));
            this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
        } else {
            this.setIpInspectMessage( '' );
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.ipDto.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    this.validData = false;
                    this.getLookupObj()[key].drawRedBorder = true;
                    //
                    ekey = errors[key][1];
                    str = this.getVariMessage(ekey);
                    dkey = this.getLookupObj()[key].displayLabelID;
                    if (!dkey) {
                        dkey = key;
                    }
                    errorMsg += ( str.replace( "%1%", this.getVariMessage(dkey) ) + '\n' );
                    if ( this.domain.focusId == "" ) {
                        this.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.domain.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.setIpInspectMessage( errorMsg );
                this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
            } else {
                // If there are Warnings, user must accept them to continue
                if (!lodash.isEqual(this.domain.savedDataWarningMsgs, [] )) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.getLookupObj()[key].displayLabelID;
            if (!dkey) {
                dkey = key;
            }

            this.domain.focusId = key;
            let createWarningMessage = this.getVariMessage(ekey);
            createWarningMessage = createWarningMessage.replace( "%1%", this.getVariMessage(dkey) );
            this.setIpInspectYesNoMessage( createWarningMessage );
            this.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.clickWarningYes();
                                        } else {
                                            this.clickWarningNo();
                                        }
                                    });
            return false;
        } else {
            $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveFunc();
            return true;
        }
    }

    clickWarningYes () {
        switch ( this.ynSelect ) {
            case "firstIP":
                this.domain.setFlagChange( false );
                this.firstIP();
                break;
            case "prevIP":
                this.domain.setFlagChange( false );
                this.prevIP();
                break;
            case "nextIP":
                this.domain.setFlagChange( false );
                this.nextIP();
                break;
            case "lastIP":
                this.domain.setFlagChange( false );
                this.lastIP();
                break;
            case "faiNotComplete":
                this.domain.ipDto.faiIpsn = this.faiRecs[0].ipsn;
                this.newRec.iptype = 'F';
                this.headerText ();
                break;
            case "traceableWarn":
                this.domain.ipDto.userAcceptedWarnings.push("TRACEABLE_WARNING");
                this.continueSaveNewIpRecord();
                break;
            default: {
                var self = this;
                let index = this.domain.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] == this.domain.focusId;
                } );

                if ( index > -1 ) {
                    this.domain.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.ipDto.userAcceptedWarnings.push( this.domain.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
        this.ynSelect = "";
    }

    clickWarningNo () {
        switch ( this.ynSelect ) {
            case "faiNotComplete":
                this.domain.ipDto.faiIpsn = null;
                break;
            default:
                this.doFocus();
                break;
        }
        this.ynSelect = "";
    }

    warningClickOk () {
        this.doFocus();
        if ( this.createFail ) {
            cancelAttachmentBars(this.allCreateAttachmentBarSettings).then(() => {
                hideModal(this.ipCreateModal.nativeElement);
            });
        }
    }

    doFocus () {
        if ( this.domain.focusId ) { //set focus for validation.
            //this.domain.dispatchEvent('IP_FOCUS',this.domain.focusId);
            $( '#' + this.domain.focusId ).focus();
            this.domain.focusId = "";
        }
    }

    createIpRecord ( params ) {
        return this.dataService.createIpRecord( params ).then( result => result.data );
    }

    getIPInspectDTO ( params ) {
        return this.dataService.getIpInspectionDetails( params ).then( data => data.data );
    }

    getInspectionData () {
        let promise = null;
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk ) {
            let params = {
                "ipRecordPk": this.domain.ipSelectRow.ipRecordPk,
                "lockRecord": this.canEditIP()
            };
            var self = this;
            promise = this.getIPInspectDTO( params ).then( data => {
                $log.info( "getInspectionData: ", data );
                if ( data.message ) {
                    this.setIpInspectMessage( this.getVariMessage( data.message ) );
                    this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                } else {
                    this.domain.inspectDetails = data;
                    this.domain.inspectDetails.ipRec.orderDate = frmtDateToDate(this.domain.inspectDetails.ipRec.orderDate);
                    this.domain.inspectDetails.ipRec.dueDate = frmtDateToDate(this.domain.inspectDetails.ipRec.dueDate);
                    this.domain.origDetails = lodash.cloneDeep( this.domain.inspectDetails);
                    this.domain.ipDto = this.domain.inspectDetails;
                    this.domain.ipDtoOrig = this.domain.origDetails;
                    this.domain.setFlagChange( false );
                    // setTimeout(() => {
                    //     this.scope.$apply();
                    // });
                }
            } );
        }
        return promise;
    }

    localCreateValidate () {
        let list = [];
        for ( let key in this.lookUpCreateElementById ) {
            let item = this.lookUpCreateElementById[key];
            if ( item.isRequired === true && item.dataSource && !item.dataSource[item.bindValue] ) {
                list.push(this.vari[0][item.displayLabelID]);
                item.drawRedBorder = true;
            } else {
                item.drawRedBorder = false;
            }
        }

        if ( list.length ) {
            let message =  this.vari[0].MISSING + ": " + list.join(', ');
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        let typeObj = this.getIPType( this.newRec.typeCode );

        if ( this.isSerialized() && this.domain.ipDto.serialList.length < 1 && typeObj && typeObj.forceWoSn == 'T') {
            this.messageDialogBoxService.show("SELECT_AT_LEAST_ONE_SN", this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    subscribeRecordLockUpdate(record) {
        //GT process is implemented differently than other module.
        if (this.notificationService) {
            if (record && record.ipsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("IP" + record.ipsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("IP" + record.ipsn + this.userData.businessUnit, this);
        }
    }

    unlockIP ( cleanup ) {
        if ( this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn ) {
            let params = {
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       this.domain.inspectDetails.ipRec.ipsn,
                "moduleCode":   "IP"
            };
            this.dataService.unlockIP( params, cleanup );
            this.updateLockStatus(0, false);
        }
    }

    lockRecord ( lockSn? ) {
        if (lockSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "IP"
            };
            return firstValueFrom(this.ipInspectService.lockRecord(params)).then( data => {
                if ( data?.lockStatus) {
                    if (data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data.lockStatus);
                        if (data.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("IP", lockSn).then(() => {
                                        return data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(lockSn, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                    }
                    return data.lockStatus;
                }
                return null;
            });
        }
    }

    checkRecordLockStatus(lockSn) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "IP"
        };
        return this.ipInspectService.recordLockStatus(params).subscribe( data => {
            if (data) {
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("IP", lockSn).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }
                return data;
            }
            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "IP", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.updateLockStatus(data.lockSn, false);
                },
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.clearRecordChanged()
            });
        }
    }

    clearRecordChanged() {
        this.isInitiating = false;
    }

    doTraceableCheckWarn ( field, etype ) {
        for ( let i = 0; i < this.domain.ipDto.serialList.length; i++ ) {
            if ( this.domain.ipDto.serialList[i][field] ) {
                etype = "";
                break;
            }
        }
        return etype;
    }

    faiCheckAdjust() {
        $log.info( "faiCheckAdjust" );
        let ipType = this.getIPType( this.newRec.typeCode );
        if ( ipType && ipType.firstReceipt && ipType.firstReceipt == 'T' && (this.domain.operation ? this.domain.operation.useForFaiProcessing === 'T' : true )) {
        //if ( ipType && ipType.activateFaiButton && ipType.activateFaiButton == 'T' && this.domain.operation && this.domain.operation.useForFaiProcessing === 'T' ) {
            // get ipType
            //let ipType = this.getIPType( this.newRec.typeCode );
            if ( !ipType ) {
                return;
            }
            this.myType = ipType;

            // get fai ip records if any
            let ipparam = {
                "partNumber":    this.newRec.partNumber,
                "partRevision":  this.newRec.partRevision,
                "operationCode": this.newRec.operationCode,
                "businessUnit":  this.userData.businessUnit,
                "typeCode":      this.newRec.typeCode
            };
            $log.info( "Get fai ip records if any" );
            if (ipparam.partNumber) {
                this.ipInspectService.findFaiIpRecords( ipparam ).subscribe( data => {
                    $log.info( "faiFindIpRecords data: ", data );
                    this.faiRecs = data.faiDetailList ? data.faiDetailList : [];
                    let fai_complete = false;
                    let fai_reinspect = false;
                    for ( let i = 0; i < this.faiRecs.length; i++ ) {
                        if ( this.faiRecs[i].faiComplete === 'T' &&  this.faiRecs[i].forceFiOnNextR === 'F') {
                            fai_complete = true;
                        } else if (this.faiRecs[i].faiComplete === 'T' &&  this.faiRecs[i].forceFiOnNextR === 'T') {
                            fai_reinspect = true;
                        }
                    }
                    if ( ipType.firstReceipt === 'T' && !fai_complete ) {
                        this.newRec.iptype = 'F';
                        this.iptypeSetFlag = true;
                    }
                    if ( ipType.forceFiIfFirst === 'T' && !fai_complete ) {
                        this.newRec.enumTypes = [ { "id": 'F', "name": this.vari[0].INSP_FIRST_ARTICLE, "group": 1 } ];
                        this.newRec.iptype = 'F';
                    } else {
                        this.newRec.enumTypes = this.defaultIptype;
                    }
                    this.newRec.enumTypes.sort();
                    if (this.domain.locus == "SFE") {
                        this.loadCreateUILayout ("faiCheckAdjust");
                        this.headerText();
                        showModal(this.ipCreateModal.nativeElement);
                    }

                    if ( this.faiRecs.length > 0 && !fai_complete && !fai_reinspect ) {
                        let msg = this.vari[0].FAI_ON_FILE;
                        this.setIpInspectYesNoMessage( msg );
                        this.ynSelect = "faiNotComplete";
                        this.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.clickWarningYes();
                                        } else {
                                            this.clickWarningNo();
                                        }
                                    });
                    }
                    if ((this.faiRecs.length == 0 || (this.faiRecs.length > 0 && fai_reinspect))  && this.newRec.iptype == 'F' && !fai_complete) {
                        //also update if reinspect
                        this.banner = "** " + this.vari[0].FAI_REQUIRED + " **";
                    }
                } );
            }
        } else {
            this.newRec.enumTypes = this.defaultIptype;
            this.newRec.enumTypes.sort();
            this.iptypeSetFlag = false;
            this.domain.ipDto.faiIpsn = null;
            if (this.domain.locus == "SFE") {
                this.loadCreateUILayout ("faiCheckAdjust");
                this.headerText();
                showModal(this.ipCreateModal.nativeElement);
            }
        }
    }

    priorStepOrdersIncomplete ( row, gridData ) {
        let response = null;
        this.failedOpCodeList = [];
        if ( row && gridData && gridData.length > 1 && row.preventIfPriorIncomplete == "T" ) {
            let selectedRowIndex = gridData.findIndex(gWoOperationStep => gWoOperationStep.gworkOrderOperStepsPk === row.gworkOrderOperStepsPk);
            for ( let i = 0;i < selectedRowIndex;i++ ) {
                if (this.isIncompletePriorStepOrder(gridData[i], gridData)
                && !( row.alternateGrp && row.alternateGrp === gridData[i].alternateGrp && row.stepOrder != gridData[i].stepOrder)) {
                    response = gridData[i].operationCode;
                    this.failedOpCodeList.push(buildfailedOpCode(gridData[i]));
                }
            }
        }
        return response;
    }

    isIncompletePriorStepOrder(operationStep, operationStepList) {
        return (!this.isAlternateGroupComplete(operationStep, operationStepList) && (operationStep.operationStatus != "C"
                && operationStep.launchExternalType != "P") && !(operationStep.altOperation == 'Y' && isNullOrEmpty(operationStep.alternateGrp)));
    }

    isAlternateGroupComplete(operationStep, operationStepList) {
        let alternateGrp = operationStep.alternateGrp;
        if (alternateGrp === null || alternateGrp === undefined) {
            return false;
        }
        let completedAlternateOperation = operationStepList.find(operation => operation.alternateGrp === alternateGrp && operation.stepOrder != operationStep.stepOrder  && operation.operationStatus === "C");
        return !!completedAlternateOperation;
    }

    // User pushed the + button on the IP Inspect nav bar
    async createIPInspect (isPriorStepOrdersIncompleteChecked?) {
        $log.info( "createIPInspect" );

        let woInfo;
        let step;
        this.domain.processCodeByOperationStep = null;
        this.inspectionProcessCodeGridData = [];
        this.assigned = [];
        this.unassigned = [];
        if ( this.domain.locus == 'SFE' ) {
            woInfo = this.domain.woInfo;
            step = this.domain.step;
            if (!isPriorStepOrdersIncompleteChecked) {
                let priorOpCompleted = this.priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData );
                if ( priorOpCompleted ) {
                    this.setIpInspectMessage( this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE );
                    // this.getOpCodeFailiedDataGridConfig("incompOpGridContainerIpInspect");
                    // $("#incompOpGridContainerIpInspect").dxDataGrid({
                    //     "dataSource": {
                    //         "store": {
                    //             "data": this.failedOpCodeList
                    //         }
                    //     }
                    // });
                    // angular.element( '#ipInspectWarnWithGrid' ).modal( 'show' );
                    showModal(this.ipInspectWarnWithGrid.nativeElement);
                    return;
                }
            }

            var self = this;

            this.domain.partObj = {};
            let pparam = {
                partNumber: woInfo.partNumber,
                businessUnit: woInfo.businessUnit
            };
            this.ipInspectService.getItemMaster ( pparam ).subscribe( data => {
                $log.info ( "part data: ", data );
                if ( data.message ) {
                    this.setIpInspectMessage(this.getVariMessage(data.message));
                    this.domain.part = null;
                    this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                } else {
                    this.domain.part = data.itemMaster;
                    this.setItemMasterRelatedFieldsInCreateIpModal(this.domain.part);
                }
            } );

            let opProm;
            if ( step.operationCode ) {
                let oparm = {
                    "operation":    step.operationCode,
                    "businessUnit": this.userData.businessUnit
                };
                opProm = firstValueFrom(this.ipInspectService.getOperation(oparm)).then( data => {
                    $log.info ( "op data: ", data );
                    if ( data.message ) {
                        if ( this.vari[0][data.message] ) {
                            this.setIpInspectMessage( this.vari[0][data.message] );
                        } else {
                            this.setIpInspectMessage( data.message );
                        }
                        this.domain.operation = null;
                        this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                            this.warningClickOk();
                        });
                    } else {
                        this.domain.operation = data;
                    }
                } );
            }
            if (this.domain.woInfo) {
                this.ipInspectService.getIPInspectListForPartNumber( this.domain.woInfo.partNumber ).subscribe( data => {
                    this.ipInspectGridData = data.records;
                }, data => {
                    this.ipInspectGridData = [];
                } );

                this.ipInspectService.getNCListForPartNumber( this.domain.woInfo.partNumber ).subscribe( data => {
                    this.ncGridData = data.nonconformanceList;
                }, data => {
                    this.ncGridData = [];
                } );
            } else {
                this.ipInspectGridData = [];
                this.ncGridData = [];
            }

            this.banner = "";

            this.domain.ipDto = {};
            this.domain.ipDto.serialList = [];
            this.newRec = {};
            this.domain.ipDto.ipRec = this.newRec;
            this.domain.ipDto.userAcceptedWarnings = [];

            this.newRec.workOrder = step.workOrder;
            this.newRec.operationCode = step.operationCode;
            this.newRec.stepOrder = step.stepOrder;
            this.newRec.stepOrderSub = step.stepOrderSub;
            this.newRec.workCenter = step.workCenter;
            this.newRec.lotCode = woInfo.lotCode;
            this.operationStepChanged();

            this.newRec.contract = woInfo.contract;
            this.newRec.partNumber = woInfo.partNumber;
            this.newRec.warehouse = woInfo.warehouse;
            this.newRec.project = woInfo.project;
            // if (woInfo.businessUnit) {
            //     this.newRec.businessUnit = woInfo.businessUnit;
            // } else {
            this.newRec.businessUnit = this.userData.businessUnit;
            // }
            this.newRec.lotQty = 0;
            this.newRec.reinspect = 'F';
            this.newRec.qtyAccepted = 0;
            this.newRec.qtyRejected = 0;
            this.newRec.qtyMrb = 0;
            this.newRec.inspStatus = 'S';
            this.newRec.startedBy = this.userData.loginId;
            this.newRec.inspBy = this.userData.loginId;

            this.newRec.ipTypes = [];
            for ( let i = 0 ; i < this.domain.ipTypes.length; i++ ) {
                this.newRec.ipTypes.push( { "id":   this.domain.ipTypes[i].typeCode,
                    "name": this.domain.ipTypes[i].typeDesc ? (this.domain.ipTypes[i].typeCode + ' - ' + this.domain.ipTypes[i].typeDesc) : this.domain.ipTypes[i].typeCode } );
            }
            this.newRec.ipTypes.sort((a, b) => (a.name > b.name) ? 1 : -1);
            if ( this.userData.businessUnitObj.ipTypeCodeDefault ) {
                this.newRec.typeCode = this.userData.businessUnitObj.ipTypeCodeDefault;
                let ipType = this.getIPType( this.newRec.typeCode );
                if ( ipType ) {
                    this.newRec.iptype = ipType.dfltNewInspType;
                }
            }
            //only check on init create when from sfe otherwise user could get fai popup on create when no data is filled out
            if (this.domain.locus == 'SFE') {
                if ( opProm ) {
                    opProm.then( data => {
                        $log.info ( "data", data );
                        this.faiCheckAdjust();
                    } );
                } else {
                    this.faiCheckAdjust();
                }
            }

            if ( this.isSerialized() ) {
                this.getSerialNums().then( () => {
                    if ( this.unassigned.length == 1 ) {
                        this.assigned.push( this.unassigned.pop() );
                        this.setTpTrans( "ipCreate" );
                        this.twoPaneDone();
                    }

                    if ( !this.domain.ipInspectListGridData || this.domain.ipInspectListGridData.length < 1 ) {
                        this.setTpTrans ( "ipCreate" );
                        this.serialNum();
                    }
                } );
            } else {
                this.newRec.lotQty = woInfo.orderQty;
            }
            let preventCreatingIP = await this.isPreventCreatingIpForHeldPart();
            this.setFlagOfIpCreationValidation(!preventCreatingIP);
        } else {
            //TODO figure out standalone version
            this.openCreateIpModalForStandaloneIP();
        }
    }

    async partSubLoad() {
        let preventCreatingIP = await this.isPreventCreatingIpForHeldPart();
        if (!preventCreatingIP) {
            this.newRec.partDesc = null;
            this.newRec.partRevision = null;
            this.autoFillProcessCodes();
            this.getPartNumberData();
            this.setFlagOfIpCreationValidation(true);
        } else {
            this.setFlagOfIpCreationValidation(false);
        }
    }

    getPartNumberData() {
        if (this.newRec.partNumber && this.domain.locus != "SFE") {
            let params = {
                "partNumber":   this.newRec.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.ipInspectService.getItemMaster( params)).then( data => {
                $log.info ( "part data: ", data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.part = null;
                } else {
                    this.domain.part = data.itemMaster;
                    if (this.newRec) {
                        this.setItemMasterRelatedFieldsInCreateIpModal(this.domain.part);
                        //Needs to be checked on part number changed and op changed.
                        this.faiCheckAdjust();
                    }
                }
            } );
        }
    }

    setItemMasterRelatedFieldsInCreateIpModal(itemMasterRecord) {
        this.newRec.partDesc = itemMasterRecord ? itemMasterRecord.partDesc : null;
        this.newRec.partRevision = itemMasterRecord ? itemMasterRecord.partRevision : null;
        this.newRec.commRefNum = itemMasterRecord ? itemMasterRecord.commRefNum : null;
        this.newRec.drawingNumber = itemMasterRecord ? itemMasterRecord.drawingNumber : null;
        this.newRec.factoryCode = itemMasterRecord ? itemMasterRecord.factoryCode : null;
        this.newRec.partGroup = itemMasterRecord ? itemMasterRecord.partGroup : null;
        this.newRec.productGroup = itemMasterRecord ? itemMasterRecord.prodGroup : null;
        this.newRec.productSubgroup = itemMasterRecord ? itemMasterRecord.productSubgroup : null;
        this.newRec.partCriticalityCode = itemMasterRecord ? itemMasterRecord.partCriticalityCode : null;
    }

    getOperationCodeData() {
        let opProm;
        if ( this.newRec.operationCode && this.domain.locus != "SFE" ) {
            let oparm = {
                "operation":    this.newRec.operationCode,
                "businessUnit": this.userData.businessUnit
            };
            opProm = firstValueFrom(this.ipInspectService.getOperation ( oparm )).then( data => {
                $log.info ( "op data: ", data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                        setTimeout(() => {
                            $('#operationCode').focus();
                        }, 100);
                    });
                } else {
                    if (data.appliesToIp == 'T') {
                        this.autoFillProcessCodes();
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_IP'), this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                            setTimeout(() => {
                                $('#operationCode').focus();
                            }, 100);
                        });
                    }
                }
            } );
        } else {
            this.clearProcessCodeListExceptBySteps();
        }

        if ( opProm ) {
            opProm.then ( data => {
                $log.info ( "data", data );
                this.faiCheckAdjust();
            } );
        } else {
            this.faiCheckAdjust();
        }
    }

    workOrderChanged() {
        if (this.domain.locus != "SFE") {
            this.workOrderModified = true;
        }
        this.populateStepSubStep();
    }

    getWorkOrderData() {
        let ipType = this.getIPType(this.newRec.typeCode);
        if (this.domain.locus != "SFE") {
            if (this.newRec.workOrder && this.workOrderModified) {
                let params = {
                    "workOrder":    this.newRec.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.ipInspectService.getWorkOrder(params).subscribe(data =>{
                    if (data.message) {
                        this.traceBySerialGridData = [];
                        if (ipType.woValidate == "V" || ipType.woValidate == "N") {
                            this.setIpInspectMessage( this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                            this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                        }
                    } else {
                        this.traceBySerialGridData = [];
                        if (data.workOrder) {
                            this.setWorkOrderRelatedData(data.workOrder);
                            this.workOrderModified = false;
                        }
                    }
                });
            }
        }
        //$('#operationCode').focus();
    }

    async setWorkOrderRelatedData(woRec) {
        this.newRec.partNumber = woRec.partNumber;
        this.newRec.partRevision = woRec.partRevision;
        this.newRec.lotQty = woRec.orderQty;
        this.newRec.project = woRec.project;
        this.newRec.lotCode = woRec.lotCode;
        this.newRec.warehouse = woRec.warehouse;
        this.newRec.contract = woRec.contract;
        // if ( this.isSerialized() ) {
        this.getSerialNumbersData();
        // } else {
        // this.newRec.lotQty = rowData.orderQty;
        // }
        let preventCreatingIP = await this.isPreventCreatingIpForHeldPart();
        this.setFlagOfIpCreationValidation(!preventCreatingIP);
        this.getPartNumberData().then( () => {
            this.newRec.partDesc = this.domain.part.partDesc;
            if (!this.newRec.partRevision) {
                this.newRec.partRevision = this.domain.part.partRevision;
            }
        });
    }

    getSerialNumbersData() {
        this.getSerialNums().then( () => {
            if ( !this.newRec.autoCreateIp ) {
                if ( this.unassigned.length == 1 ) {
                    this.assigned.push( this.unassigned.pop() );
                    this.setTpTrans( "ipCreate" );
                    this.twoPaneDone();
                }

                if ( !this.domain.ipInspectListGridData || this.domain.ipInspectListGridData.length < 1 ) {
                    this.setTpTrans ( "ipCreate" );
                    // this.serialNum();
                }
            } else {
                this.domain.ipDto.serialList = [];
                if (this.newRec.serialList && this.newRec.serialList.length) {
                    this.newRec.serialList.forEach(serial => {
                        let obj = {
                            "serialNum": serial,
                            "quantity":  1,
                            "lotCode":   this.newRec.lotNumber
                        };
                        this.domain.ipDto.serialList.push( obj );
                    });
                } else if (this.unassigned && this.unassigned.length) {
                    for ( let i = 0 ; i < this.unassigned.length ; i++ ) {
                        let obj = {
                            "serialNum": this.unassigned[i],
                            "quantity":  1,
                            "lotCode":   this.newRec.lotNumber
                        };
                        this.domain.ipDto.serialList.push( obj );
                    }
                    this.newRec.lotQty = this.unassigned.length;
                }
                this.checkSaveRecord();
            }
        } );
    }

    setDataForNewRecord(isInitiating?) {
        this.invalidSerialRangeMessage = "";
        this.invalidSerialRange = false;
        this.banner = "";
        this.domain.ipDtoOrig = lodash.cloneDeep(this.domain.ipDto);
        this.domain.ipDto = {};
        this.domain.ipDto.serialList = [];

        this.newRec = {};
        this.newRec.ipTypes = [];
        this.newRec.enumTypes = this.defaultIptype;
        if (isInitiating) {
            this.newRec = this.domain.ipSelectRow;
            this.newRec.enumTypes = this.defaultIptype;
            if (this.domain.ipDtoOrig) {
                this.domain.ipDto = lodash.cloneDeep(this.domain.ipDtoOrig);
            }
            this.domain.ipDto.ipRec = this.newRec;
        } else {
            this.domain.ipDto.ipRec = this.newRec;
            this.domain.ipDto.userAcceptedWarnings = [];

            this.newRec.workOrder = "";
            this.newRec.operationCode = "";
            this.newRec.stepOrder = null;
            this.newRec.stepOrderSub = null;
            this.newRec.workCenter = null;

            this.newRec.contract = null;
            this.newRec.partNumber = "";
            this.newRec.partDesc = "";
            this.newRec.partRevision = "";
            this.newRec.factoryCode = "";
            this.newRec.warehouse = "";
            this.newRec.project = "";
            this.newRec.lotQty = 0;
            this.newRec.reinspect = 'F';
            this.newRec.qtyAccepted = 0;
            this.newRec.qtyRejected = 0;
            this.newRec.qtyMrb = 0;
            this.newRec.inspStatus = 'S';
            this.newRec.startedBy = this.userData.loginId;
            this.newRec.inspBy = this.userData.loginId;
            this.newRec.businessUnit = this.userData.businessUnit;
            for ( let i = 0 ; i < this.domain.ipTypes.length; i++ ) {
                this.newRec.ipTypes.push( { "id":   this.domain.ipTypes[i].typeCode,
                    "name": this.domain.ipTypes[i].typeDesc ? (this.domain.ipTypes[i].typeCode + ' - ' + this.domain.ipTypes[i].typeDesc) : this.domain.ipTypes[i].typeCode } );
            }
            this.newRec.ipTypes.sort((a, b) => (a.name > b.name) ? 1 : -1);
            if ( this.userData.businessUnitObj.ipTypeCodeDefault ) {
                this.newRec.typeCode = this.userData.businessUnitObj.ipTypeCodeDefault;
            }

            if (!this.objectIsEmpty(this.userData.userParameters)) {//Autocreate IP
                for (let key in this.userData.userParameters) {
                    if (key == 'serials') {
                        this.newRec.serialList = this.userData.userParameters[key].split(";");
                    } else if (key == 'processCodes') {
                        this.newRec.processCodes = this.userData.userParameters[key].split(";");
                    } else {
                        this.newRec[key] = this.userData.userParameters[key];
                    }
                }
                if (this.newRec.serialList && this.newRec.serialList.length) {
                    this.newRec.lotQty = this.newRec.serialList.length;
                }
                this.userData.userParameters = {};
                this.newRec.autoCreateIp = true; //creation from external system
            }

            let ipType = this.getIPType( this.newRec.typeCode );
            if ( ipType ) {
                this.newRec.iptype = ipType.dfltNewInspType;
            }
        }
        let pnProm = null;
        if (this.newRec.partNumber) {
            pnProm = this.getPartNumberData();
        }

        this.newRec.enumTypes.sort();
        this.traceBySerialGridData = [];
        this.workOrderModified = false;
        this.iptypeChange();

        return pnProm;
    }

    loadHeaderAndLayout() {
        this.loadCreateUILayout ();
        this.headerText();
        showModal(this.ipCreateModal.nativeElement);
    }

    openCreateIpModalForStandaloneIP() {
        this.isInitiating = false;
        this.setDataForNewRecord();
        if (!this.newRec.autoCreateIp) {
            this.loadHeaderAndLayout();
        } else {
            this.createUiFields();
            let combinedArrayOfAllSection = [ this.createView ];
            this.lookUpCreateElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
        }
        this.getSerialNumbersData();
    }

    reinspectChanged () {
        // if ( this.domain.ipDto.serialList.length > 0 ) {
        //     this.domain.ipDto.serialList = [];
        // }
        // let self = this;
        // this.getSerialNums().then( () => {
        //     this.setTpTrans ( "ipCreate" );
        //     this.serialNum();
        // } );
    }

    getSerialNums () {
        $log.info( "getSerialNums" );

        if (this.assigned && this.assigned.length > 0) {
            return this.resP = Promise.resolve();
        }
        this.unassigned = [];
        this.assigned = [];

        //get serial numbers

        let params = {
            "workOrder":     this.newRec.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "partNumber":    this.newRec.partNumber,
            "operationCode": this.newRec.operationCode,
            "stepOrder":     this.newRec.stepOrder,
            "stepOrderSub":  this.newRec.stepOrderSub,
            "reinspect":     this.newRec.reinspect,
            "isFromSFE":     this.domain.locus == "SFE"
        };

        this.resP = this.ipInspectService.getWorkOrderSerialList( params ).subscribe( data => {
            $log.info( "serialNum: ", data );
            if ( data.message ) {
                if (this.newRec.workOrder) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.scrapStatusBySerial = data.serialList;
                this.unassigned = Object.keys(data.serialList);
            }
            return data;
        } );
        return this.resP;
    }

    openSerial () {
        this.setTpTrans ( "ipCreate" );
        this.getSerialNums();
        this.serialNum();
    }

    // open serial selection pane
    serialNum () {
        $log.info( "serialNum", this.getTpTrans() );
        var self = this;
        this.resP.then( () => {
            if ( ( this.unassigned && this.unassigned.length > 0 ) ||
                 ( this.assigned && this.assigned.length > 0 ) ) {
                this.newRec.lotQty = null;
                this.assigned.sort();
                this.unassigned.sort();
                let minLeft = 0;
                let minRight = 1;
                let lrparams = {
                    "title":               this.vari[0].ALLOCATED_SN_FROM_WO,
                    "itemOneTitle":        this.vari[0].PART_NUMBER,
                    "itemOne":             this.newRec.partNumber,
                    "itemTwoTitle":        this.vari[0].WORK_ORDER,
                    "itemTwo":             this.newRec.workOrder,
                    "leftTitle":           this.vari[0].UNASSIGNED,
                    "leftItems":           this.unassigned,
                    "rightTitle":          this.vari[0].ASSIGNED,
                    "rightItems":          this.assigned,
                    "minLeft":             minLeft,
                    "minRight":            minRight,
                    "scrapStatusBySerial": this.scrapStatusBySerial
                };
                this.twoPaneForm.openTwoPaneForm(lrparams);
                
            } else {
                if (this.domain.locus == "SFE") {
                    this.setIpInspectMessage( this.vari[0].NO_SERIALNUM_FOR_YOU );
                    this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                } else {
                    this.createSerialModalOpen();
                }
            }
        } );
    }

    twoPaneDone () {
        // TODO?
        $log.info( this.assigned );
        switch ( this.getTpTrans() ) {
            case "ipCreate":
            default:
                this.selectedSerialNumberListUpdate();
                break;
        }
        this.setTpTrans( "" );
    }

    checkforNotCompeteSnOperations () {
        if (lodash.isEqual("T", this.domain.currentOperationInfo.operation.preventIfPriorIncomplete) ) {
            let openParams = {
                "workOrder":    this.domain.selectedWorkOrderData,
                "routeRev":     this.domain.selectedWorkOrderDatarouteRev,
                "businessUnit": this.userData.businessUnit,

                "serialNumList": this.assigned,
                "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            };

            this.ipInspectService.getNotCompleteSnOperations( openParams ).subscribe( data =>{
                this.warningMessage = "";
                this.additionalDataMessage = "";
                if ( data.snOperationList.length > 0 ) {
                    let snOpList = sortSerialNum( data.snOperationList );
                    for ( var i = 0; i < snOpList.length;i++ ) {//go through the list
                        var serialNum = snOpList[i].serialNum;
                        var serialNumOpList = snOpList[i].operationList.length > 0 ? snOpList[i].operationList : null;
                        var message = "";
                        if ( serialNumOpList ) {
                            message += this.vari[0].SERIAL_NUMBER + " " + serialNum + ":\n";
                            for ( var j = 0; j < serialNumOpList.length; j++ ) {
                                var opMessage = this.vari[0].OPERATION + ": " + serialNumOpList[j].operationCode
                                            + this.vari[0].STEP_ORDER + ": " + serialNumOpList[j].stepOrder
                                            + this.vari[0].SUB_STEP + ": " + serialNumOpList[j].stepOrderSub;
                                if ( serialNumOpList[j].isNeedsOpControlInsp && !serialNumOpList[j].opControlInspection
                                && serialNumOpList[j].isNeedsOpControlMfg && !serialNumOpList[j].opControlManufacturing ) {
                                    opMessage += " " + this.vari[0].NEEDS_MFG_AND_INSPECTION_SIGNOFF;
                                } else if ( serialNumOpList[j].isNeedsOpControlInsp && !serialNumOpList[j].opControlInspection ) {
                                    opMessage += " " + this.vari[0].NEEDS_INSPECTION_SIGNOFF;
                                } else if ( serialNumOpList[j].isNeedsOpControlMfg && !serialNumOpList[j].opControlManufacturing ) {
                                    opMessage += " " + this.vari[0].NEEDS_MANUFACTURE_SIGNOFF;
                                } else {
                                    opMessage += " " + this.vari[0].NEEDS_TO_BE_COMPLETED;
                                }
                                opMessage += "\n";
                                message += opMessage;
                            }
                            this.additionalDataMessage += message;
                        }
                    }
                    if ( this.additionalDataMessage != "" ) {
                        this.warningMessage += this.vari[0].SN_OPERATIONS_NOT_COMPLETED;
                        showModal("notCompleteSnOperations");
                    }
                } else {
                    this.selectedSerialNumberListUpdate();
                }
            } );
        } else {
            this.selectedSerialNumberListUpdate();
        }
    }

    selectedSerialNumberListUpdate () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.newRec.partNumber,
            "serialList":   this.assigned,
        };

        this.ipInspectService.getSerialDispositionFail( params ).subscribe( data => {
            $log.info( "twoPaneDone results: ", data );
            if ( data.serialList && data.serialList.length > 0 ) {
                let str = this.vari[0].NO_USE_SERIALS;
                this.setIpInspectMessage( str.replace( "%1%", data.serialList ) );
                this.createFail = true;
                this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
            } else {
                this.domain.ipDto.serialList = [];
                for ( let i = 0 ; i < this.assigned.length ; i++ ) {
                    let obj = {
                        "serialNum": this.assigned[i],
                        "quantity":  1
                    };
                    this.domain.ipDto.serialList.push( obj );
                }
                this.newRec.lotQty = this.assigned.length;
            }
        } );
    }

    isSerialized () {
        if ( this.domain.locus === 'SFE' ) {
            return this.domain.woInfo && this.domain.woInfo.woSerialCount ? true : false ;
        } else {
            //TODO figure out for standalone
            if (this.unassigned && this.unassigned.length > 0) {
                return true;
            }
            if (this.domain.ipDto && this.domain.ipDto.serialList && this.domain.ipDto.serialList.length > 0) {
                for (let i = 0; i < this.domain.ipDto.serialList.length; i++) {
                    let item = this.domain.ipDto.serialList[i];
                    if (item.serialNum) {
                        return true;
                    } else {
                        return false;
                    }
                }
            }
            return false;
        }
    }

    // user pushed traceability button on create screen
    traceability () {
        this.tipSharedService.rootScope.$broadCast("TRACEABILITY_CLICK");
        showModal(this.ipTraceabilityModal.nativeElement);
    }

    defaultTraceable () {
        if ( this.ipTraceGridData ) {
            for ( let i = 0; i < this.ipTraceGridData.length; i++ ) {
                if ( this.dateCode ) {
                    this.ipTraceGridData[i].dateCode = this.dateCode.toUpperCase();
                } else {
                    delete this.ipTraceGridData[i].dateCode;
                }
                if ( this.lotCode ) {
                    this.ipTraceGridData[i].lotCode = this.lotCode.toUpperCase();
                } else {
                    delete this.ipTraceGridData[i].lotCode;
                }
                if ( this.heatCode ) {
                    this.ipTraceGridData[i].heatCode = this.heatCode.toUpperCase();
                } else {
                    delete this.ipTraceGridData[i].heatCode;
                }
            }
            this.dateCode = null;
            this.lotCode = null;
            this.heatCode = null;
            $log.info( "defaultTraceable: ", this.ipTraceGridData );
            let dataGrid = getGridInstance( this.ipTraceGridContainer );
            dataGrid.refresh();
        }
    }

    isTraceable () {
        if ( this.isSerialized() ) {
            if ( this.domain.ipDto && this.domain.ipDto.serialList && this.domain.ipDto.serialList.length > 0 ) {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    }

    getSerializedColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    "center",
                "dataField":    "serialNum",
                "caption":      lang.SERIAL_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":     "center",
                "dataField":     "dateCode",
                "caption":       lang.DATE_CODE,
                "allowEditing":  true,
                "customizeText": (cell) => {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     "lotCode",
                "caption":       lang.LOT_CODE,
                "allowEditing":  true,
                "customizeText": (cell) => {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     "heatCode",
                "caption":       lang.HEAT_CODE,
                "allowEditing":  true,
                "customizeText": (cell) => {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    "quantity",
                "caption":      lang.QUANTITY,
                "allowEditing": true
            }
        ];
        return columns;
    }

    getNonSerialColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "alignment":     "center",
                "dataField":     "dateCode",
                "caption":       lang.DATE_CODE,
                "allowEditing":  true,
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     "lotCode",
                "caption":       lang.LOT_CODE,
                "allowEditing":  true,
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     "heatCode",
                "caption":       lang.HEAT_CODE,
                "allowEditing":  true,
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    "quantity",
                "caption":      lang.QUANTITY,
                "allowEditing": true
            }
        ];
        return columns;
    }

    getTraceGridConfig ( lang, isSerialized ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipTraceGridContainer); //Load default config from Grid Component
        if ( isSerialized ) {
            gridConfig.columns = this.getSerializedColumns( lang );
        } else {
            gridConfig.columns = this.getNonSerialColumns( lang );
        }
        // gridConfig.editable = false;
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": false
        };
        // gridConfig.bindingOptions = {
        //     "dataSource":            'vm.results',
        //     'editing.allowUpdating': 'vm.gridcanedit'
        // };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (e.dataField === 'lotCode') {
                    if (!isNullOrEmpty(this.newRec) && !isNullOrEmpty(this.newRec.lotCode) && (e.row.data.lotCode == this.newRec.lotCode)) {
                        e.editorOptions.readOnly = true;
                    }
                }
            }
        };
        return gridConfig;
    }

    addTraceRow () {
        let dataGrid = getGridInstance( this.ipTraceGridContainer );
        this.ipTraceGridData.push( {} );
        dataGrid.refresh();
    }

    removeTraceRow () {
        let dataGrid = getGridInstance( this.ipTraceGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        let idx = this.ipTraceGridData.findIndex( function ( tran ) {
            return tran === selectedRows[0];
        } );
        this.ipTraceGridData.splice( idx, 1 );
        dataGrid.refresh();
    }

    saveTraceable () {
        getGridInstance(this.ipTraceGridContainer).saveEditData().then(() => {
            let qtySum = 0;
            for (let item of this.ipTraceGridData) {
                qtySum = parseFloat(qtySum.toString()) + parseFloat(item.quantity);
            }
            if ( this.domain.locus == 'SFE' ) {
                if (qtySum > this.domain.woInfo.orderQty) {
                    this.messageDialogBoxService.show(this.getVariMessage('SUM_OF_QTY_LESS_OR_EQUAL_WO'), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            } else {
                if (qtySum > this.newRec.lotQty) {
                    this.messageDialogBoxService.show(this.getVariMessage('SUM_OF_QTY_LESS_OR_EQUAL_LOT_WITH_QTYS').replace('%1%', qtySum.toString()).replace('%2%', this.newRec.lotQty), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            }

            //TWJ-4371: if only one lot code entered and qty is empty, then quantity should default to lot quantity
            if (this.ipTraceGridData.length == 1 && isNullOrEmpty(this.ipTraceGridData[0].quantity) && !this.isSerialized()) {
                this.ipTraceGridData[0].quantity = this.newRec.lotQty;
            }

            this.domain.ipDto.serialList = [];
            this.domain.ipDto.serialList = lodash.cloneDeep( this.ipTraceGridData );
            this.domain.ipDto.serialList.forEach( function(elem) {
                if ( elem.dateCode ) {
                    elem.dateCode = elem.dateCode.toUpperCase();
                }
                if ( elem.heatCode ) {
                    elem.heatCode = elem.heatCode.toUpperCase();
                }
                if ( elem.lotCode ) {
                    elem.lotCode = elem.lotCode.toUpperCase();
                }
            } );
            if ( this.isSerialized() ) {
                this.newRec.lotQty = this.domain.ipDto.serialList.length;
            }
            $log.info( "serialList: ", this.domain.ipDto.serialList );
            hideModal(this.ipTraceabilityModal.nativeElement);
            if (this.workOrderLotInteg) {
                this.workOrderLotInteg = false;
                this.saveNewIpRecord();
            }
        });
    }

    cancelTraceable() {
        this.ipTraceGridData = lodash.cloneDeep( this.domain.ipDto.serialList );
        if (this.workOrderLotInteg) {
            this.workOrderLotInteg = false;
            this.saveNewIpRecord();
        }
    }

    openInpspectionProcessCodeModal () {
        if ('T' != this.userData.consolidatedSecurityGroup.itarAllowFindProcessForm) {
            this.setIpInspectMessage ( this.vari[0].SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED );
            this.messageDialogBoxService.show(this.getIpInspectMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        showModal(this.inspectionProcessCodeModal.nativeElement);
        this.inspectionProcessCodeGridConfig = this.getInspectionProcessCodeConfig();
    }

    openProcessCodeFindFormModal () {
        this.processFindForm.loadComponent().then(element => {
            element.showFindForm(null, true);
        });
        this.performNextOperation = this.addProcessCodesToInspectionProcessCode;
    }

    processCodeFindFormGridClickOK ( selectedProcessCodeRows ) {
        this.performNextOperation( selectedProcessCodeRows );
    }

    addProcessCodesToInspectionProcessCode ( selectedProcessCodeRows ) {
        if ( selectedProcessCodeRows ) {
            let isProcessCodeExist = false;
            let duplicateProcessCode = "";
            parentLoop: for ( let j = 0;j < selectedProcessCodeRows.length;j++ ) {
                for ( let i = 0;i < this.inspectionProcessCodeGridData.length; i++ ) {
                    if ( selectedProcessCodeRows[j].processCode == this.inspectionProcessCodeGridData[i].processCode ) {
                        isProcessCodeExist = true;
                        duplicateProcessCode = selectedProcessCodeRows[j].processCode;
                        break parentLoop;
                    }
                }
            }

            if ( isProcessCodeExist ) {
                this.setIpInspectMessage( this.vari[0].DUPLICATE_PROCESS_CODE );
                this.messageDialogBoxService.show(this.getIpInspectMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                for ( let i = 0;i < selectedProcessCodeRows.length;i++ ) {
                    let element = {
                        "ipsn":             0,
                        "processCode":      selectedProcessCodeRows[i].processCode,
                        "businessUnit":     this.userData.businessUnit,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "ipRecordToProcPk": 0,
                        "processDesc":      selectedProcessCodeRows[i].processDesc,
                        "processSpec":      selectedProcessCodeRows[i].processSpec,
                        "customerApproval": selectedProcessCodeRows[i].customerApproval,
                        "specialProcess":   selectedProcessCodeRows[i].specialProcess,
                        "canDelete":        true
                    };
                    this.inspectionProcessCodeGridData.push( element );
                }
            }
        }
    }

    removeProcessCode () {
        let dataGrid = getGridInstance( this.inspectionProcessCodeGridContainer );
        let rowKeys = dataGrid.getSelectedRowKeys();

        rowKeys.forEach(( row, key ) => {
            $log.info( 'clickDelete row', row );
            let rIndex = gridGetRowIndexByKey( this.inspectionProcessCodeGridContainer, row );
            gridDeleteRow( this.inspectionProcessCodeGridContainer, rIndex );
        } );
    }

    getInspectionProcessCodeConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.inspectionProcessCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getInspectionProcessCodeColumns( this.vari[0] );
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results',
        // };
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.canDeleteProcessCode( e.data );
            }
        };

        return gridConfig;
    }

    canDeleteProcessCode ( processCodeRowData ) {
        if ( processCodeRowData ) {
            if ( processCodeRowData.canDelete == true ) {
                this.disableProcessCodeDelete = false;
            } else {
                this.disableProcessCodeDelete = true;
            }
        } else {
            this.disableProcessCodeDelete = true;
        }
    }

    getInspectionProcessCodeColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": "processCode",
                "caption":   lang.PROCESS_CODE,
            },
            {
                "alignment": "center",
                "dataField": "processDesc",
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": "center",
                "dataField": "processSpec",
                "caption":   lang.SPECIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "customerApproval",
                "caption":   lang.CUSTOMER_APPROVAL_VARIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "specialProcess",
                "caption":   lang.SPECIAL_PROCESS_SUPPLIER_CODE,
            },
            {
                "alignment": "center",
                "dataField": "whoModified",
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": "center",
                "dataField": "dateModified",
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
            }
        ];

        return columns;
    }

    getIPType ( findType ) {
        for ( let i = 0; i < this.domain.ipTypes.length; i++ ) {
            let ipType = this.domain.ipTypes[i];
            if ( ipType.typeCode === findType ) {
                return ipType;
            }
        }
    }

    fullScreenModal () {
        if ( ($('pageContent') as any).hasClass( "no-margin" ) ) {
            ($('stickySidebar') as any).show();
            ($('shopFloorUiTop') as any).show();
            ($('pageContent') as any).removeClass( "no-margin" );
        } else {
            ($('stickySidebar') as any).hide();
            ($('shopFloorUiTop') as any).hide();
            ($('pageContent') as any).addClass( "no-margin" );
        }
    }

    canEditIP () {
        let returnVal = true;
        if (this.domain.lockedByOther) {
            returnVal = false;
        } else if ( this.domain.IPAccess != 'E' ) {
            returnVal = false;
        } else if ( this.domain.locus === 'SFE' ) {
            returnVal = this.domain.sfePwAdmin.shopFloorInspection === 'T' && !(this.domain.externalDomain
                && (this.domain.externalDomain.sfeViewOnly || (!this.objectIsEmpty(this.domain.externalDomain.currentOperationInfo.woOperationStepRecord) && this.domain.externalDomain.readonlyOpSteps && this.domain.externalDomain.readonlyGroupOpStep))) && !this.domain.ncHoldStatusWorkflow;
        } else if (this.domain.ncHoldStatusWorkflow) {
            returnVal = false;
        }
        return returnVal;
    }

    iptypeChange () {
        this.headerText();
        if ( this.iptypeSetFlag && this.newRec.iptype != 'F' && this.myType.notifyFai === 'T' ) {
            // this is now shown in the banner of the faiCheckAdjust() method server call is needed to Tell if FAI is needed
            // let msg = this.vari[0].FAI_NOT_ON_FILE.replace( "%1%", this.newRec.partNumber );
            // this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            //     if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
            //         this.newRec.iptype = 'F';
            //         this.headerText ();
            //     } else {
            //         this.domain.ipDto.faiIpsn = null;
            //         this.domain.focusId = "iptype";
            //         this.doFocus();
            //     }
            // });
        } else if ( this.iptypeSetFlag && this.newRec.iptype != 'F' ) {
            this.domain.ipDto.faiIpsn = null;
        }
    }

    headerText () {
        $log.info( "headerText", this.newRec.iptype );
        switch ( this.newRec.iptype ) {
            case 'F':
                this.banner = "** " + this.vari[0].FAI_REQUIRED + " **";
                break;
            case 'L':
                this.banner = "** " + this.vari[0].STAND_LOT_INSPECT + " **";
                break;
            case 'R':
                this.banner = "** " + this.vari[0].REWORK_INSPECT + " **";
                break;
            case 'E':
                this.banner = "** " + this.vari[0].ENGINEER_INSPECT + " **";
                break;
            default:
                this.banner = "";
        }
        $log.info( "headerText", this.banner );
    }

    openPartFind () {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm(true);
        });
    }

    partNumberFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.partNumber = rowData[0].partNumber;
            this.newRec.partDesc = rowData[0].partDesc;
            this.isPreventCreatingIpForHeldPart().then(preventCreatingIP => {
                this.setFlagOfIpCreationValidation(!preventCreatingIP);
            });
            this.getPartNumberData().then( () => {
                this.newRec.partRevision = this.domain.part.partRevision;
            });
            this.autoFillProcessCodes();
        }
    }

    openFactoryFind () {
        this.factoryFindForm.loadComponent().then(element => {
            element.showFindForm("IP", false);
        });
    }

    factoryFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.factoryCode = rowData[0].factoryCode;
        }
    }

    openLocationFind () {
        let params = {
            moduleType: 'IP',
            contract: this.newRec.contract? this.newRec.contract: null
        };
        
        this.locationFindForm.loadComponent().then(element => {
            element.showFindForm(params);
        });
    }

    locationFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.location = rowData[0].locateCode;
        }
    }

    openWarehouseFind() {
        this.warehouseFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openPartGroupFind() {
        this.partGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openCommodityFind() {
        this.commodityFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    warehouseFindFormGridClickOK(rowData) {
        if (rowData) {
            this.newRec.warehouse = rowData.warehouse;
        }
    }

    partGroupFindFormGridClickOK(rowData) {
        if (rowData) {
            this.newRec.partGroup = rowData[0].partGroup;
        }
    }

    commodityFindFormGridClickOK(rowData) {
        if (rowData) {
            this.newRec.commRefNum = rowData[0].commRefNum;
        }
    }

    openProjectFind () {
        let params = {
            programCode: this.newRec.programCode
        };
        this.projectFindFormComponent.loadComponent().then(element => {
            element.showFindForm(params, false);
        });
    }

    projectFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.project = rowData[0].project;
            this.newRec.projectDesc = rowData[0].projectDesc;
            this.newRec.contract = rowData[0].contract;
            this.newRec.priority = rowData[0].priorityRating;
        }
    }

    openWorkOrderFind () {
        this.workOrderFindForm.loadComponent().then(element => {
            //TODO Migration: work order find form need to be fixed.
            element.showFindForm();
        });
    }

    selectWorkOrderFind ( rowData ) {
        if (rowData) {
            this.newRec.workOrder = rowData.workOrder;
            this.setWorkOrderRelatedData(rowData);
            $('#operationCode').focus();
        }
    }

    openOperationFind () {
        this.operationFindFormParams = {
            appliesTo: ["APPLIES_TO_IP"],
            filterOpcodeFindForm: this.myType?.filterOpcodeFindForm === 'T'? 'T': null,
            workOrder: this.newRec.workOrder
        };

        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectOperationFind ( rowData ) {
        if (rowData && rowData.length > 0) {
            if (rowData[0].appliesToIp == 'T') {
                this.newRec.operationCode = rowData[0].operationCode;
                this.autoFillProcessCodes();
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_IP'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    openWorkCenterFind () {
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    workCenterFindFormGridClickOK ( rowData ) {
        if (rowData) {
            this.newRec.workCenter = rowData.workCenter;
        }
    }

    openProgramFind () {
        this.programFindForm.loadComponent().then(element => {
            let findFormParams = {
                "moduleType":           "IP",
                "contract":             this.newRec.contract,
                "project":              this.newRec.project,
            };
            element.showFindForm(findFormParams);
        });
    }

    programFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.programCode = rowData[0].programCode;
        }
    }

    openContractFind () {
        this.contractFindForm.loadComponent().then(element => {
            element.showFindForm(true);
        });
    }

    contractFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.newRec.contract = rowData[0].contract;
            this.newRec.project = rowData[0].project;
        }
    }

    navigateToListTab () {
        let params = {};
        if ( this.domain.locus === 'SFE' ) {
            this.uiRouter.stateService.go( 'app.shopfloorexecution.sfeipinspect.sfeipinspectlist', params );
        } else {
            this.uiRouter.stateService.go( 'app.ipinspect.ipinspectlist', params );
        }
    }

    navigateToIdentTab () {
        let params = {};
        if ( this.domain.locus === 'SFE' ) {
            this.uiRouter.stateService.go( 'app.shopfloorexecution.sfeipinspect.sfeipinspectident', params );
        } else {
            this.uiRouter.stateService.go( 'app.ipinspect.ipinspectident', params );
        }
    }

    navigateToInspTab () {
        let params = {};
        if ( this.domain.locus === 'SFE' ) {
            this.uiRouter.stateService.go( 'app.shopfloorexecution.sfeipinspect.sfeipinspectinspect', params );
        } else {
            this.uiRouter.stateService.go( 'app.ipinspect.ipinspectinspect', params );
        }
    }

    allowPrevIP () {
        if ( this.domain.currentIpRecordIndex > 0 ) {
            return true;
        }
        return false;
    }

    allowNextIP () {
        if ( this.domain.currentIpGridResults && this.domain.currentIpRecordIndex < ( this.domain.currentIpGridResults.length - 1 ) ) {
            return true;
        }
        return false;
    }

    firstIP () {
        if ( this.domain.getFlagChange() ) {
            this.warnRecordChange( "firstIP" );
        } else {
            this.domain.currentIpRecordIndex = 0;
            this.doRecordChange();
        }
    }

    prevIP () {
        if ( this.domain.getFlagChange() ) {
            this.warnRecordChange( "prevIP" );
        } else {
            this.domain.currentIpRecordIndex--;
            this.doRecordChange();
        }
    }

    nextIP () {
        if ( this.domain.getFlagChange() ) {
            this.warnRecordChange( "nextIP" );
        } else {
            this.domain.currentIpRecordIndex++;
            this.doRecordChange();
        }
    }

    lastIP () {
        if ( this.domain.getFlagChange() ) {
            this.warnRecordChange( "lastIP" );
        } else {
            this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.length - 1;
            this.doRecordChange();
        }
    }

    warnRecordChange ( yn ) {
        this.setIpInspectYesNoMessage( this.vari[0].WARN_ON_NAVIGATION );
        this.ynSelect = yn;
        this.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickWarningYes();
            } else {
                this.clickWarningNo();
            }
        });
    }

    doRecordChange () {
        this.domain.ipSelectRow = this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
        this.domain.dispatchEvent('IP_RECORD_CHANGED');
    }

    ipCreateSfeClockOnCheck () {
        if ( this.domain.locus == 'SFE' ) {
            let priorOpCompleted = this.priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData );
            if ( priorOpCompleted ) {
                this.setIpInspectMessage( this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE );
                // this.getOpCodeFailiedDataGridConfig("incompOpGridContainerIpInspect");
                // $("#incompOpGridContainerIpInspect").dxDataGrid({
                //     "dataSource": {
                //         "store": {
                //             "data": this.failedOpCodeList
                //         }
                //     }
                // });
                // angular.element( '#ipInspectWarnWithGrid' ).modal( 'show' );
                return;
            }
        }
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T") {
            this.domain.tipSfeClockComponent.loadComponent().then(element => {
                element.runClockOn(this.userData.loginId, this.domain.externalDomain, this, false).then(result => {
                    $log.info("ipCreateSfeClockOnCheck", result.clockedOn);
                    if (result.lessSerialValidationFailed) {
                        return;
                    }
                    if ( result.clockedOn ) {
                        this.getClockState();
                    }
                    this.createIPInspect(true);
                });
            });
        } else {
            this.createIPInspect(true);
        }
    }

    getClockState () {
        this.clockStatePromise = this.ipInspectService.getSfeClockState().subscribe( data => {
            $log.info( 'getClockState: ', data );
            if ( data.message ) {
                this.ipInspectMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.externalDomain.sfeClockState = data.clock;
            }
        } );
    }

    // TODO: Figure out it's use
    // updateNC ( defects, traceableElements, nonconformanceListDto, ncStatus, ncNumber, businessUnit, loginId, ipsn, inspectionData, selectedNcType ) {
    //     if ( ncStatus == "NEW" ) {
    //         //if we are updating a status NEW NC, there is no need to reverse, just add the new defects and serials and open the NC Create screen
    //         this.dataService.appendToIpInspect( ncNumber, businessUnit, loginId, ipsn, defects, traceableElements, inspectionData.ipRec.operationCode, inspectionData.ipRec.stepOrder, inspectionData.ipRec.stepOrderSub ).then( response =>{
    //             if ( response ) {
    //                 this.getNcRecordInfoAndNavigate( ncNumber, businessUnit, loginId, nonconformanceListDto.ncsn );
    //                 // this.navigateToCreate(null, nonconformanceListDto, null, inspectionData, selectedNcType);
    //             }
    //         } );
    //     } else {
    //         //if we are updating a non-NEW NC, we need to reverse the NC to status NEW, then add the new defects and serial, then opent the NC Create screen
    //         this.dataService.reverseIpInspect( ncNumber, businessUnit, loginId ).then( response =>{
    //             if ( response ) {
    //                 this.dataService.appendToIpInspect( ncNumber, businessUnit, loginId, ipsn, defects, traceableElements, inspectionData.ipRec.operationCode, inspectionData.ipRec.stepOrder, inspectionData.ipRec.stepOrderSub ).then( response2 =>{
    //                     this.getNcRecordInfoAndNavigate( ncNumber, businessUnit, loginId, nonconformanceListDto.ncsn );
    //                     // this.navigateToCreate(null, nonconformanceListDto, null, inspectionData, selectedNcType);
    //                 } );
    //             }
    //         } );
    //     }
    // }

    getNcRecordInfoAndNavigate ( ncNumber, businessUnit, loginId, ncsn ) {
        let reqParams = {
            "ncnumber":       ncNumber,
            "loginId":        loginId,
            "businessUnit":   businessUnit,
            "ncsn":           ncsn ? ncsn : 0,
            "siteCode":       null,
            "supplierNumber": null,
            "securityGroups": this.userData.securityGroups
        };
        this.ipInspectService.getNcRecord( reqParams )
            .subscribe( data => {
                if ( data.message ) {
                    this.setIpInspectMessage( data.message );
                    this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(()=> {
                        this.warningClickOk();
                    });
                } else {
                    this.navigateToCreate( data );
                }
            } );
    }

    navigateToCreate ( ncData ) {
        let params = { 
            "ncData": ncData ,
            "stateToReturn": null
        };
        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("shopfloorexecution")) {
            this.uiRouter.stateService.go( 'app.shopfloorexecution.sfenonconformance.sfencdiscrepancy', params );
            this.tipSharedService.rootScope.$broadCast('UPDATE_STEP_NC_STATUS');
        } else {
            params.stateToReturn = this.tipSharedService.stateInfoService.stateInfo.currentState;
            this.uiRouter.stateService.go('app.nonconformance.ncdiscrepancy', params);
        }
    }

    loadCustomElementsforNC () {
        let params = {
            "moduleFk":     this.myType.ipTypeKey,
            "moduleRev":    this.myType.typeRev,
            "moduleSn":     this.domain.inspectDetails.ipRec ? this.domain.inspectDetails.ipRec.ipsn : "",
            "businessUnit": this.myType ? this.myType.businessUnit : "",
            "moduleName":   "IP",
            "screenName":   "ipInspectIdent"
        };
        // this.customDataCaptureView = [];
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.ipInspectService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (!message) {
                    this.customDataDivArrayforNC = [];
                    if (data.elements && data.elements.length > 0) {
                        for (let i = 0; i < data.elements.length; i++) {
                            if (data.elements[i].canFlowOver == "T") {
                                this.customDataDivArrayforNC.push(data.elements[i].elementId);
                            }
                        }
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    loadCustomElementsDataforNC() {
        this.ipInspectIdent = {};
        //No need to call if there are no custom elements in screen
        this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn;
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn && this.customDataDivArrayforNC && this.customDataDivArrayforNC.length > 0) {
            let params = {
                "elementId":    this.customDataDivArrayforNC,
                "ipsn":         this.domain.inspectDetails.ipRec.ipsn,
                "screenName":   "ipInspectIdent",
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit
            };
            return firstValueFrom(this.ipInspectService.getSavedCustomElementDataForIp(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.getVariMessage(message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.customElementsDataforNC = data.customElementsData;
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    saveCustomElementsAttachment() {
        if (this.customElementsDataforNC && this.customElementsDataforNC.length > 0) {
            let processPromiseList = [];
            for (let index = 0; index < this.customElementsDataforNC.length; index++) {
                this.attachmentGrp = 0;
                if (this.customElementsDataforNC[index].attachmentGrp > 0) {
                    let promise = this.copyAttachmentGrpFrmCustomData(this.customElementsDataforNC[index], "IP").then(()=>{
                        this.customElementsDataforNC[index].attachmentGrp = this.attachmentGrp;
                    });
                    processPromiseList.push(promise);
                }
            }

            Promise.all(processPromiseList).then(()=>{
                return;
            });
        } else {
            return Promise.resolve([]);
        }
    }

    copyAttachmentGrpFrmCustomData (element, moduleType) {
        let customDataFromAttachSettings  = {
            "moduleType":    "G",
            "businessUnit":  "",
            "attachmentGrp": 0
        };
        let customDataToAttachSettings = {
            "moduleType":    "NC",
            "businessUnit":  this.userData.businessUnit,
            "attachmentGrp": 0
        };

        customDataFromAttachSettings.businessUnit = element.businessUnit;
        customDataFromAttachSettings.moduleType = moduleType || "NC";
        customDataFromAttachSettings.attachmentGrp = element.attachmentGrp || 0;

        let responsePromise = Promise.resolve();
        if ( customDataFromAttachSettings.attachmentGrp != 0 ) {
            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = customDataFromAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = customDataFromAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = customDataFromAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = customDataToAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = customDataToAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = customDataToAttachSettings.attachmentGrp;

            responsePromise = firstValueFrom(this.ipInspectService.copyAttachments( copyAttachmentsDTO ))
                .then( data => {
                    this.attachmentGrp = data;
                } );
        }
        return responsePromise;
    }

    createNewNCFromIP ( ncNumber, inspectionData, nonconformanceListDto, selectedNcType, acceptedAllWarnings ) {
        this.loadCustomElementsforNC().then(() => {
            this.loadCustomElementsDataforNC().then(() => {
                this.saveCustomElementsAttachment().then(() => {
                    this.domain.newNcFromIP = [ ncNumber, inspectionData, nonconformanceListDto, selectedNcType ];
                    let ncQtyNc = 0;
                    let ncLotQty = 0;
                    let ncInspQty = 0;
                    if ( inspectionData.ipRec.isSerialized == "T" ) {
                        for ( let i = 0; i < nonconformanceListDto.defects.length ;i++ ) {
                            ncQtyNc = ncQtyNc + nonconformanceListDto.defects[i].failQty;
                        }
                        ncInspQty = ncQtyNc;
                    } else if (nonconformanceListDto.traceableElements && nonconformanceListDto.traceableElements.length > 0) {
                        for (let element of nonconformanceListDto.traceableElements) {
                            ncQtyNc = ncQtyNc + element.quantity;
                        }
                        ncInspQty = ncQtyNc;
                    } else {
                        ncQtyNc = nonconformanceListDto.ncQty;
                        ncInspQty = nonconformanceListDto.inspectionQty;
                    }
                    ncLotQty = nonconformanceListDto.lotQty;
                    let ncRecordParams = {
                        "loginId":                 this.userData.loginId,
                        "isLotControlled":         nonconformanceListDto.lotControlled,
                        "isNcCreating":            true,
                        "isNcUpdating":            false,
                        "userAcceptedAllWarnings": (acceptedAllWarnings ? true : false),
                        "isSerialized":            nonconformanceListDto.isSerialized,
                        "businessUnit":            inspectionData.ipRec.businessUnit,
                        "ncsn":                    0,
                        "nonconformance":          {
                            "ncType":               selectedNcType.typeCode,
                            "typeRev":              selectedNcType.typeRev,
                            "ncStatus":             'NEW',
                            "businessUnit":         inspectionData.ipRec.businessUnit,
                            "ncNcnumber":           '', //This is valid only if NC is created from NC
                            "ncRecNum":             '',
                            "ncPn":                 inspectionData.ipRec.partNumber ? inspectionData.ipRec.partNumber : '',
                            "ncPnRev":              inspectionData.ipRec.partRevision ? inspectionData.ipRec.partRevision : '',
                            "partDescription":      inspectionData.ipRec.partDesc ? inspectionData.ipRec.partDesc : '',
                            "ncSupplier":           inspectionData.ipRec.supplier ? inspectionData.ipRec.supplier : '',
                            "siteCode":             '',
                            "workOrder":            inspectionData.ipRec.workOrder ? inspectionData.ipRec.workOrder : '',
                            "ncCommodity":          inspectionData.ipRec.commRefNum ? inspectionData.ipRec.commRefNum  : '',
                            "ncContract":           inspectionData.ipRec.contract ? inspectionData.ipRec.contract : '',
                            "ncModelNumber":        '',
                            "ncProject":            inspectionData.ipRec.project ? inspectionData.ipRec.project : '',
                            "ncPo":                 '',
                            "ncQtyNc":              ncQtyNc,
                            "ncLotQty":             ncLotQty,
                            "ncQtyInsp":            ncInspQty,
                            "ncLn":                 0, //PO Line Number
                            "releaseNum":           0,
                            "mslLevel":             '',
                            "ncPartCriticality":    inspectionData.ipRec.partCriticalityCode ? inspectionData.ipRec.partCriticalityCode : '',
                            "ncPriority":           '',
                            "modLinkFrom":          "IP",
                            "modLinkSn":            inspectionData.ipRec.ipsn,
                            "ncWhoResp":            this.userData.loginId,
                            "ncLocation":           inspectionData.ipRec.location ? inspectionData.ipRec.location : '',
                            "ncFactoryCode":        inspectionData.ipRec.factoryCode ? inspectionData.ipRec.factoryCode : '',
                            "fracasIdentifier":     inspectionData.ipRec.fracasIdentifier ? inspectionData.ipRec.fracasIdentifier : '',
                            "ncProgramcode":        nonconformanceListDto.programCode ? nonconformanceListDto.programCode : '',
                            "ncSummary":            '',
                            "ncBuyer":              '',
                            "ncSupPn":              inspectionData.ipRec.supplierPartNumber ? inspectionData.ipRec.supplierPartNumber : '',
                            "mfgPartNumber":        inspectionData.ipRec.mfgPartNumber ? inspectionData.ipRec.mfgPartNumber : '',
                            "ncDrawNum":            inspectionData.ipRec.drawingNumber ? inspectionData.ipRec.drawingNumber : '',
                            "ncDrawRev":            inspectionData.ipRec.drawingRev ? inspectionData.ipRec.drawingRev : '',
                            "workCenter":           inspectionData.ipRec.workCenter ? inspectionData.ipRec.workCenter : '',
                            "planner":              inspectionData.ipRec.partPlanner ? inspectionData.ipRec.partPlanner : '',
                            "lotNumber":            '',
                            "productGroup":         inspectionData.ipRec.productGroup ? inspectionData.ipRec.productGroup : '',
                            "productSubgroup":      inspectionData.ipRec.productSubgroup ? inspectionData.ipRec.productSubgroup : '',
                            "customerNumber":       inspectionData.ipRec.customerNumber ? inspectionData.ipRec.customerNumber : '',
                            "salesOrderNumber":     inspectionData.ipRec.salesOrderNumber ? inspectionData.ipRec.salesOrderNumber : '',
                            "salesOrderLineNumber": inspectionData.ipRec.salesOrderLineNumber ? inspectionData.ipRec.salesOrderLineNumber : '',
                            "workSupervisor":       inspectionData.ipRec.workSupervisor ? inspectionData.ipRec.workSupervisor : '',
                            "operationCode":        inspectionData.ipRec.operationCode ? inspectionData.ipRec.operationCode : '',
                            "stepOrder":            inspectionData.ipRec.stepOrder,
                            "stepOrderSub":         inspectionData.ipRec.stepOrderSub,
                            "ncToolNum":            '',
                            "gtCommRefNum":         '',
                            "ncToolDesc":           ''
                        },
                        "serialMaster":                               nonconformanceListDto.traceableElements,
                        "customElementsData":                         [],
                        "fromModuleName":                             "IP",
                        "hasFlowOverData":                            true,
                        "defects":                                    nonconformanceListDto.defects,
                        "isFromSFE":                                  true,
                        "isIPReinspect":                              (inspectionData.ipRec.reinspect == "T" ? true : false),
                        "preventPopulatingFactoryCodeFromPartNumber": true,
                    };
                    if (this.customElementsDataforNC && this.customElementsDataforNC.length > 0) {
                        ncRecordParams.customElementsData = this.customElementsDataforNC;
                    }

                    let ncDataInfo = {
                        "ncRecordParams":              ncRecordParams,
                        "parentLines":                 "",
                        "selectedLetters":             "",
                        "letterFieldName":             "",
                        "selectLinesNotSerialNumbers": false,
                        "selectedFailedCriteria":      "",
                        "parentRecord":                "",
                        "transactionList":             nonconformanceListDto.transactionList
                    };
                    if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("shopfloorexecution")) {
                        setTimeout(() => {
                            this.uiRouter.stateService.go('app.shopfloorexecution.sfenonconformance.sfencidentification', { "ncType": selectedNcType, "stateToReturn": this.tipSharedService.stateInfoService.stateInfo.currentState, "fromModule": "IP", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
                        }, 0);
                    } else {
                        setTimeout(() => {
                            this.uiRouter.stateService.go('app.nonconformance.ncidentification', { "ncType": selectedNcType, "stateToReturn": this.tipSharedService.stateInfoService.stateInfo.currentState, "fromModule": "IP", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
                        }, 0);
                    }
                });
            });
        });
    }

    ipDataWasSaved () {
        if ( this.domain.externalDomain ) {
            this.domain.externalDomain.refreshData = true;
        }
    }

    getTpTrans () {
        return this.tpTrans;
    }
    setTpTrans ( val ) {
        this.tpTrans = val;
    }

    // Ip Type save

    saveIpType() {
        let params = this.ipTypeParamsDomain.getSaveIpTypeReqDto();
        return this.dataService.saveIpdateDeleteIpType(params).then(data =>{
            if (data.data.message) {
                this.domain.ipInspectMessage = data.data.message;
                this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                return false;
            } else {
                if (data.data.ipTypeRecord) {
                    this.ipTypeParamsDomain.saveIpTypeCallback( data.data.ipTypeRecord, params.isCreating );
                    // this.domain.setNcType( data.data.ncType );
                    // this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                }
                return true;
            }
        });
    }

    reverseIP() {
        if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipRecordPk) {
            if (this.domain.inspectDetails.ipRec.inspStatus == "C") {
                this.messageDialogBoxService.show("DO_YOU_WANT_TO_REVERSE_IP_TO_A_STARTED_STATUS", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.statusChange("S");
                    }
                });
                return;
            } else if (this.domain.inspectDetails.ipRec.inspStatus == "S") {
                if (this.domain.inspectDetails.ipRec.qtyAccepted > 0 || this.domain.inspectDetails.ipRec.qtyScrap > 0 || this.domain.inspectDetails.ipRec.qtyMrb > 0) {
                    this.domain.ipInspectMessage = this.vari[0].QUANTITY_OPEN_MUST_BE_EQUAL_TO_INSPECTION_QTY;
                    this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                    return;
                } else if (this.domain.inspectDetails.ipRec.qtyAccepted == 0 && this.domain.inspectDetails.ipRec.qtyScrap == 0 && this.domain.inspectDetails.ipRec.qtyMrb == 0) {
                    this.domain.ipInspectYesNoMessage = this.vari[0].REVERSE_TO_W_WARNING;
                    this.messageDialogBoxService.show("REVERSE_TO_W_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.statusChange("W");
                        }
                    });
                    return;
                }
            }
        }
    }

    statusChange(ipStatusChange) {
        if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipRecordPk) {
            let params = {
                "ipRecordNewStatus": ipStatusChange,
                "ipsn":              this.domain.inspectDetails.ipRec.ipsn,
                "businessUnit":      this.domain.inspectDetails.ipRec.businessUnit
            };
            this.dataService.reverseInspectionRecord(params).then(data =>{
                if (data.data.message) {
                    this.domain.ipInspectMessage = data.data.message;
                    this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                } else {
                    if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("shopfloorexecution.sfeipinspect")) {
                        this.uiRouter.stateService.go( "app.shopfloorexecution.sfeipinspect.sfeipinspectident", {},  { "reload": 'app.shopfloorexecution.sfeipinspect.sfeipinspectident' } );
                    } else if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("app.ipinspect")) {
                        this.domain.ipSelectRow.inspStatus = ipStatusChange;
                        this.uiRouter.stateService.go( "app.ipinspect.ipinspectident", {},  { "reload": 'app.ipinspect.ipinspectident' } );
                    }
                }
            });
        }
    }

    //Serial Number generation

    createSerialModalOpen() {
        //Modal for Serial Number generation
        this.disOkRemoveSerialBtn = true;
        showModal(this.traceBySerial.nativeElement);
        this.partNumber = this.newRec.partNumber;
        this.numberOfSn = null;
        this.clearTraceBySerialFields();
        this.loadTraceBySerialGrid();
        if (this.isInitiating) {
            this.loadIpTransactSerialNum();
        }
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        getSerialsFromFile().then((serials: string[]) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.traceBySerialGridData.map(item => item.serialNum),
                    "serialPattern":         this.serialPattern,
                    "quantity":              this.newRec.lotQty,
                    "moduleType":            'IP',
                    "businessUnit":          this.userData.businessUnit
                };
                this.ipInspectService.validateSerialNumbers(params).subscribe(data => {
                    if (data.message) {
                        this.invalidSerialRange = true;
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                        if (data.message == 'SERIAL_IS_TOO_LONG') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                        } else if (data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.errorPattern);
                        }
                    } else {
                        for (let serial of data.serialNumbers) {
                            this.traceBySerialGridData.push({
                                "serialNum": serial
                            });
                            this.disOkRemoveSerialBtn = false;
                        }
                        this.numberOfSn = this.traceBySerialGridData.length;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    generateSerialNums() {
        // this.traceBySerialGridData = [];
        // let serialsList = lodash.cloneDeep(this.traceBySerialGridData);
        let params = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       this.newRec.lotQty - this.traceBySerialGridData.length
        };

        this.ipInspectService.getSerialNumberRange(params).subscribe(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if (data.message) {
                this.invalidSerialRange = true;
                switch (data.messageCode) {
                    case 1: {
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.message + " " + data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.vari[0][data.message] + " " + data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                }
            } else {
                if (data.serialNumbers.length + this.numberOfSn <= this.newRec.lotQty) {
                    let serialNum = '';
                    for (let i = 0; i < data.serialNumbers.length; i++) {
                        serialNum = data.serialNumbers[i];
                        let serialNumObj = {
                            "serialNum": serialNum
                        };
                        this.traceBySerialGridData.push(serialNumObj);
                        this.disOkRemoveSerialBtn = false;
                    }
                    // this.traceBySerialGridData = lodash.cloneDeep(serialsList);
                    this.numberOfSn = this.traceBySerialGridData.length;
                } else {
                    this.invalidSerialRange = true;
                    this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                }
            }
        });
    }

    removeSerialNum() {
        if (this.traceBySerialGridSelectedData) {
            for (var i = 0; i < this.traceBySerialGridData.length; i++) {
                if (this.traceBySerialGridData[i].serialNum === this.traceBySerialGridSelectedData) {
                    this.traceBySerialGridData.splice(i, 1);
                }
            }
            if (this.traceBySerialGridData.length == 0) {
                this.disOkRemoveSerialBtn = true;
            } else {
                this.disOkRemoveSerialBtn = false;
            }
            this.setSerialNumbersForCreateIP();
            getGridInstance(this.traceBySerialGridContainer).refresh();
        } else {
            this.warningMessage = this.vari[0].PLEASE_SELECT_THE_SERIAL_NUMBER;
            // angular.element('#warningMessNcIdent').modal('show');
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validateTraceBySerial() {
        if (this.traceBySerialGridData.length < this.newRec.lotQty) {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_LESS_THAN_LOT;
            hideModal(this.traceBySerial.nativeElement);
            showModal(this.warningMessForSerialModal.nativeElement);
            return false;
        } else if (this.traceBySerialGridData.length > this.newRec.lotQty) {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY;
            hideModal(this.traceBySerial.nativeElement);
            showModal(this.warningMessForSerialModal.nativeElement);
            return false;
        }
        return true;
    }

    warningMessForSerialClickCancel() {
        hideModal(this.warningMessForSerialModal.nativeElement);
        showModal(this.traceBySerial.nativeElement);
        
    }

    warningMessForSerialClickOk() {
        if (this.traceBySerialGridData.length > this.newRec.lotQty) {
            hideModal(this.warningMessForSerialModal.nativeElement);
            showModal(this.traceBySerial.nativeElement);
        } else if (this.traceBySerialGridData.length < this.newRec.lotQty) {
            hideModal(this.warningMessForSerialModal.nativeElement);
            if (this.traceBySerialGridData.length == 0) {
                this.warningMessForSerialRequired = this.vari[0].SERIAL_REQUIRED;
                this.messageDialogBoxService.show(this.warningMessForSerialRequired, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.setSerialNumbersForCreateIP();
            }
        }
    }

    setSerialNumbersForCreateIP() {
        if (this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
            this.domain.ipDto.serialList = [];
            for ( let i = 0 ; i < this.traceBySerialGridData.length ; i++ ) {
                let obj = {
                    "serialNum": this.traceBySerialGridData[i].serialNum,
                    "quantity":  1
                };
                this.domain.ipDto.serialList.push( obj );
            }
            this.newRec.lotQty = this.domain.ipDto.serialList.length;
        } else {
            this.newRec.lotQty = null;
        }
    }

    traceBySerialOk() {
        // validation
        $log.info('traceBySerialOk');
        if (this.validateTraceBySerial()) {
            hideModal(this.traceBySerial.nativeElement);
            this.setSerialNumbersForCreateIP();
        }
    }

    clearTraceBySerialFields() {
        this.serialPattern = "";
        this.startSerialNum = "";
        this.endSerialNum = "";
    }

    loadTraceBySerialGrid() {
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        // this.traceBySerialGridData = [];
    }

    getTraceBySerialGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceBySerialGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getTraceBySerialGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.height = 350;
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let currentRow = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.key);
            if (this.selectedRowIndex !== currentRow) {
                // gridSelectRows(this.traceBySerialGridContainer, e.key, false);
                e.component.selectRows([e.key], false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            //On grid data update this event is getting fired with null selected data
            if (e.selectedRowsData.length > 0) {
                let currentRow = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.selectedRowsData[0]);
                if (this.selectedRowIndex !== currentRow) {
                    gridSaveEditData(this.traceBySerialGridContainer);
                    this.selectedRowIndex = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.selectedRowsData[0]);
                }
                this.traceBySerialGridSelectedData = e.selectedRowsData[0].serialNum;
            }
            if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                e.component.selectRowsByIndexes([this.selectedRowIndex]);
            }
        };

        return gridConfig;
    }

    getTraceBySerialGridColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'serialNum',
                "caption":      lang.SERIAL_NUMBER,
                "allowEditing": false
            }
        ];
        return columns;
    }

    //Initiate IP
    initiateIPModal() {
        saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.domain.processCodeByOperationStep = null;
            this.inspectionProcessCodeGridData = [];
            this.lockRecord();
            this.isInitiating =  true;
            this.setDataForNewRecord(true);
            this.loadHeaderAndLayout();
            this.getSerialNumbersData();
        });
    }

    loadIpTransactSerialNum() {
        if (this.domain.ipSelectRow && this.domain.ipSelectRow.ipsn > 0) {
            this.traceBySerialGridData = this.domain.ipDto.serialList ? this.domain.ipDto.serialList : [];
        }
    }

    createIpCancel() {
        cancelAttachmentBars(this.allCreateAttachmentBarSettings).then(() => {
            this.isInitiating = false;
        });
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec: any = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.ipTypeParamsDomain.selectedListRow.ipTypeKey,
                "moduleRev":         this.ipTypeParamsDomain.selectedListRow.typeRev,
                "moduleName":        "IP",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.ipInspectService.updateRecordsToElementsRelation(params).subscribe(data1 => {
                let message = data1.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    updateCustomElementValidations(self) {
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key].isCustomElement) {
                    if ( this.name == "ipInspectIdent") {
                        if (this.lookUpUIElementById[key].orignalCanFlowOver != this.lookUpUIElementById[key].canFlowOver) {
                            this.lookUpUIElementById[key].orignalCanFlowOver = this.lookUpUIElementById[key].canFlowOver;
                            this.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData () {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( var key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }
        let ipsn = null;
        let businessUnit = null;
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn) {
            ipsn = this.domain.inspectDetails.ipRec.ipsn;
            businessUnit = this.domain.inspectDetails.ipRec.businessUnit;
        }

        if (ipsn != null && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "ipsn":         ipsn,
                "screenName":   this.name,
                "businessUnit": businessUnit
            };
            return this.ipInspectService.getSavedCustomElementDataForIp( params ).subscribe( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.getVariMessage(message);
                    // this.displayErrorMessage( this.warningMessage );
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.customElementsData && data.customElementsData.length > 0) {
                        this.assignCustomDataToElement( data.customElementsData );
                    } else {
                        //no custom element has been recorded yet, try to flow over data to matching segmetns from item master
                        this.loadPartNumberDetails();
                    }
                }
            } );
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb, moduleName?, isFromOtherModule? ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoText(dataFromDb[i].textMtsn, isFromOtherModule ? moduleName : "IP").then(data => {
                                        let previousMemoText = this.customElementData[ dataFromDb[i].elementId ];
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = isFromOtherModule ? lodash.cloneDeep(previousMemoText) : lodash.cloneDeep(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    if (isFromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "IP", this.userData.businessUnit).then(data => {
                                            this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = data;
                                        });
                                    } else {
                                        this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                    }
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                this.customElementData[ dataFromDb[i].elementId ] = frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (ipsn) {
        let dataToSave = this.createCustomElemenetDataDto();
            if ((this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn) || ipsn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "ipsn":               ipsn ? ipsn : this.domain.inspectDetails.ipRec.ipsn,
                    "screenName":         'ipInspectIdent'
                };
                return firstValueFrom(this.ipInspectService.saveCustomElementDataForIp(params)).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.getVariMessage(message);
                        // this.displayErrorMessage(this.warningMessage);
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    return;
                });
            } else {
                Promise.resolve([]);
            }
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            //TODO: Time duration element for IP
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3') && this.lookUpUIElementById[key]) {
                    let data: NcCustomElementDataDTO = {};
                    data.elementId = parseInt(key);
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailed( frmtDateToDate(this.customElementData[key], true )) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }

    deleteRecord () {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord () {
        // if (!this.domain.recordIsEdited && !this.domain.subrecordIsEdited) {
        let params = {
            "ipsn":         this.domain.ipSelectRow.ipsn,
            "businessUnit": this.userData.businessUnit
        };
        this.ipInspectService.deleteIpRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // deal with real result list here
                let index = this.domain.ipInspectListGridData.indexOf(this.domain.ipSelectRow);
                if (index >= 0) {
                    this.domain.ipInspectListGridData.splice(index, 1);
                }
                let visibleIndex = this.domain.currentIpGridResults.indexOf(this.domain.ipSelectRow);
                if (visibleIndex >= 0) {
                    this.domain.currentIpGridResults.splice(visibleIndex, 1);
                }
                if (this.domain.currentIpGridResults.length) {
                    this.domain.currentIpRecordIndex--;
                    this.doRecordChange();
                } else {
                    this.domain.currentIpRecordIndex = 0;
                    this.navigateToListTab();
                }
            }
        });
        // }
    }

    setRecord(record) {
        this.domain.ipSelectRow = record;
    }

    openStepOrderFindForm(stepOrderFromOpCodeField?) {
        this.findFormLoaded.stepOrder = true;
        let apliesToFilter =  {
            "appliesToIp": stepOrderFromOpCodeField && this.myType && this.myType.filterOpcodeFindForm === 'T' ? 'T' : 'F'
        };
        let workOrder = this.newRec.workOrder;
        let operationCode = stepOrderFromOpCodeField ? null :  this.newRec.operationCode;

        this.stepOrderFindForm.loadComponent().then(element => {
            element.showFindForm(workOrder, operationCode, apliesToFilter);
        })
    }

    stepOrderFindFormGridClickOK(selectedRow) {
        if (selectedRow.length > 0 && selectedRow[0].workOrder) {
            this.newRec.stepOrder = selectedRow[0].stepOrder;
            this.newRec.operationCode = selectedRow[0].operationCode;
            this.newRec.stepOrderSub = selectedRow[0].stepOrderSub;
            this.operationStepChanged();
        }
    }

    isOfflineDisabled() {
        let dataGrid = getGridInstance( this.gridContainer );
        if (dataGrid) {
            var selectedRecords = dataGrid.getSelectedRowKeys();
            var selectedStartedRecords = selectedRecords.filter(row => (row.inspStatus === "S"));
            return selectedRecords.length == 0 || selectedRecords.length != selectedStartedRecords.length;
        } else {
            return true;
        }
    }
    // TODO: confirm if we need offline mechanism
    // clickOfflineIpRecords() {
    //     let dataGrid = getGridInstance( this.gridContainer );
    //     if (dataGrid) {
    //         var ipsnList = [];
    //         var ipRecordPkList = [];
    //         var selectedRecords = dataGrid.getSelectedRowKeys();
    //         if (selectedRecords && selectedRecords.length > 0) {
    //             selectedRecords.forEach(record => {
    //                 ipsnList.push(record.ipsn);
    //                 ipRecordPkList.push(record.ipRecordPk);
    //             });
    //             let params = {
    //                 "businessUnit":   this.userData.businessUnit,
    //                 "ipsnList":       ipsnList,
    //                 "ipRecordPkList": ipRecordPkList
    //             };

    //             this.dataService.getIpOfflineInspectionDetailList(params).then( data =>{
    //                 if ( data.data.message ) {
    //                     this.warningMessage = data.data.message;
    //                     angular.element( '#warningMess' ).modal( 'show' );
    //                 } else {
    //                     if ( data.data ) {
    //                         this.storedbNames(ipsnList);
    //                         this.storeInspectDetailsIndexeddb(data.data.ipInspectionDetailList, data.data.ncTypeList, this.userData);
    //                         this.uiRouter.stateService.go("app.ipinspect.offlineipinspect");
    //                     }
    //                 }
    //             } );
    //         }
    //     }
    // }

    // storedbNames(ipsnList) {
    //     var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
    //     window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
    //     window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

    //     var open = indexedDB.open("offlineIpInspect", 1);
    //     let self = this;

    //     open.onupgradeneeded = function () {
    //         var db = event.target.result;
    //         var store = db.createObjectStore("offlineIpInspect", { "keypath": "ipInspect" });
    //     };

    //     open.onsuccess = function (e) {
    //         var db = e.target.result;
    //         var tx = db.transaction("offlineIpInspect", "readwrite");
    //         var store = tx.objectStore("offlineIpInspect");
    //         for (let i = 0; i < ipsnList.length; i++) {
    //             if (i == ipsnList.length - 1) {
    //                 var lastName = store.add(ipsnList[i], ipsnList[i]);
    //             } else {
    //                 var addName = store.add(ipsnList[i], ipsnList[i]);
    //             }
    //         }
    //         $log.info('storedbNames - ipsnList: ', ipsnList);
    //         //downloadlink
    //         lastName.onsuccess = function () {
    //             var pathname = window.location.pathname; // Returns path only
    //             var url = window.location.href;
    //             var test = '';
    //             var fields = url.split("/");
    //             if (fields[3].toLowerCase() === "tipqaweb" ) {
    //                 test = "[InternetShortcut] \n URL=" + fields[0] + "//" + fields[1] + fields[2] + "/TipQAWeb/views/offlineIpInspectFallback.html";
    //             } else {
    //                 test = "[InternetShortcut] \n URL=" + fields[0] + "//" + fields[1] + fields[2] + "/app/components/ipInspect/offlineIpInspect/offlineIpInspectFallback.html";
    //             }
    //             var hiddenElement = document.createElement('a');

    //             hiddenElement.href = 'data:attachment/text,' + encodeURI(test);
    //             hiddenElement.target = '_blank';
    //             hiddenElement.download = 'offlineipinspect.URL';
    //             hiddenElement.click();
    //         };
    //     };
    // }

    // storeInspectDetailsIndexeddb(inspectDetailList, ncTypeList, userData) {
    //     var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
    //     window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
    //     window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

    //     if (!window.indexedDB) {
    //         window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB);
    //     }
    //     inspectDetailList.forEach(inspectDetail => {
    //         var open = indexedDB.open(inspectDetail.ipRec.ipsn, 1);

    //         open.onupgradeneeded = function () {
    //             var db = event.target.result;
    //             var store = db.createObjectStore(inspectDetail.ipRec.ipsn, { "keypath": "dataType" });
    //         };

    //         open.onsuccess = function (e) {
    //             var db = e.target.result;
    //             var tx = db.transaction(inspectDetail.ipRec.ipsn, "readwrite");
    //             var store = tx.objectStore(inspectDetail.ipRec.ipsn);

    //             var addInspectDetails = store.add(inspectDetail, "inspectDetails");

    //             var addUser = store.add(userData.loginId, "user");
    //         };
    //     });

    //     var open = indexedDB.open("ncTypeList", 1);

    //     open.onupgradeneeded = function () {
    //         var db = event.target.result;
    //         var store = db.createObjectStore("ncTypeList", { "keypath": "dataType" });
    //     };

    //     open.onsuccess = function (e) {
    //         var db = e.target.result;
    //         var tx = db.transaction("ncTypeList", "readwrite");
    //         var store = tx.objectStore("ncTypeList");

    //         var addNcTypeList = store.add(ncTypeList, "ncTypeList");
    //     };
    // }

    reportLayoutSet() {
        if (this.processReport.reportLayout == 'abbreviatedSummeryReport') {
            this.processReport.includeInspectionCriteria = false;
            this.processReport.includeDetailedManagementResult = false;
        } else {
            this.processReport.includeInspectionCriteria = true;
        }
    }

    measurementOptionChange(printOption) {
        if (printOption == 'criteria') {
            this.processReport.printAsCompleteList = false;
            this.processReport.printWithCriteria = true;
        } else if (printOption == 'completeList') {
            this.processReport.printAsCompleteList = true;
            this.processReport.printWithCriteria = false;
        }
    }

    printAll() {
        this.processReport.includeInspectionCriteria = false;
        this.processReport.includeDetailedManagementResult = false;
        this.processReport.includeGraphicImageOnHeader = false;
        this.processReport.includeToolNumberList = false;
        this.processReport.showSqlQueryOnReport = false;
    }

    criteriaCheckboxChnage() {
        if (!this.processReport.includeInspectionCriteria) {
            this.processReport.includeDetailedManagementResult = false;
        }
    }

    openReportModal() {
        this.disableIncludeInspectionCriteria = false;
        this.disableIncludeDetailedManagementResult = false;
        this.disableMeasurements = true;
        this.processReport = {
            'reportOption':                    'selectedCurIp',
            'reportLayout':                    'standardInspectionReport',
            'includeInspectionCriteria':       true,
            'includeDetailedManagementResult': true,
            'measurements':                    'printWithCriteria',
            'printWithCriteria':               true,
            'printAsCompleteList':             false,
            'includePopUpInformation':         false,
            'printRelatedAttachments':         false,
            'includeGraphicImageOnHeader':     true,
            'includeToolNumberList':           true,
            'showSqlQueryOnReport':            false
        };
        showModal(this.processReportModal.nativeElement);
    }

    downloadReport(type) {
        if (type == 'Report') {
            let ipsnList = [];
            if (this.processReport.reportOption === "selectedCurIp") {
                if (!this.domain.ipSelectRow) {
                    return;
                }
                ipsnList.push(this.domain.ipSelectRow.ipsn);
            } else if ( this.processReport.reportOption === "selectedIp") {
                ipsnList = this.domain.allSelectedListRows.map( ipRecord => {
                    return ipRecord.ipsn;
                });
            } else {
                ipsnList = this.domain.ipInspectListGridData.map( ipRecord => {
                    return ipRecord.ipsn;
                });
            }
            let params = {
                'businessUnit':          this.userData.businessUnit,
                'reportOption':          this.processReport.reportOption,
                'reportLayout':          this.processReport.reportLayout,
                'includeCriteria':       this.processReport.includeInspectionCriteria,
                'includeMeasurement':    this.processReport.includeDetailedManagementResult,
                'measurementInCriteria': this.processReport.printWithCriteria,
                'printAttachment':       this.processReport.printRelatedAttachments,
                'includeGraphicImage':   this.processReport.includeGraphicImageOnHeader,
                'includeToolNumberList': this.processReport.includeToolNumberList,
                'showSqlQuery':          this.processReport.showSqlQueryOnReport,
                'ipsnList':              ipsnList
            };
            
            this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'ip/generateReport', fields: JSON.stringify(params)});
        }
    }

    emailReport() {
        this.tipEmailReportComponent.openEmailReport({emailClass: "IpReportRequestDTO", emailParams: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let ipsnList = [];
        if (this.processReport.reportOption === "selectedCurIp") {
            if (!this.domain.ipSelectRow) {
                return;
            }
            ipsnList.push(this.domain.ipSelectRow.ipsn);
        } else if ( this.processReport.reportOption === "selectedIp") {
            ipsnList = this.domain.allSelectedListRows.map( ipRecord => {
                return ipRecord.ipsn;
            });
        } else {
            ipsnList = this.domain.ipInspectListGridData.map( ipRecord => {
                return ipRecord.ipsn;
            });
        }
        let params = {
            'businessUnit':          this.userData.businessUnit,
            'reportOption':          this.processReport.reportOption,
            'reportLayout':          this.processReport.reportLayout,
            'includeCriteria':       this.processReport.includeInspectionCriteria,
            'includeMeasurement':    this.processReport.includeDetailedManagementResult,
            'measurementInCriteria': this.processReport.printWithCriteria,
            'printAttachment':       this.processReport.printRelatedAttachments,
            'includeGraphicImage':   this.processReport.includeGraphicImageOnHeader,
            'includeToolNumberList': this.processReport.includeToolNumberList,
            'showSqlQuery':          this.processReport.showSqlQueryOnReport,
            'ipsnList':              ipsnList
        };
        return params;
    }

    handleNcValidationErrors(message) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let validData = true;
            this.domain.savedDataConfirmMsgs = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = this.vari[0].ENTER_VALID_VARIABLE;

            let keyArr = Object.keys(errors);
            keyArr.forEach(key => {
                let valType = errors[key];
                if (valType == 'V' || valType == 'N') {
                    validData = false;
                    if ( key == 'ncRcvrWoPn' ) {
                        errorMsg += this.vari[0].RCVR_WO_PN_ERROR + '\n';
                    } else {
                        ekey = this.domain.displayLabelID[key];
                        str = dkey.replace("%1%", this.vari[0][ekey]);
                        errorMsg += str + '\n';
                    }
                } else {
                    ekey = this.domain.displayLabelID[key];
                    let pair = [ key, ekey ];
                    this.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                this.messageDialogBoxService.show(errorMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs.length) {
                    this.showNextNcWarningMessage();
                }
            }
        }
    }

    showNextNcWarningMessage() {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];

            let createWarningMessage;

            if (key == 'ncRcvrWoPn') {
                createWarningMessage = this.vari[0].RCVR_WO_PN_ERROR + " " + this.vari[0].DO_YOU_WISH_TO_CONTINUE;
            } else {
                let dkey = this.vari[0].YES_NO_VARIABLE;
                createWarningMessage = dkey.replace("%1%", this.vari[0][ekey]);
            }
            this.messageDialogBoxService.show(createWarningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.domain.savedDataConfirmMsgs.splice(0, 1);
                    this.showNextNcWarningMessage();
                }
            });
        } else {
            //this.domain.newNcFromIP = [ncNumber, inspectionData, nonconformanceListDto, selectedNcType];
            this.createNewNCFromIP ( this.domain.newNcFromIP[0], this.domain.newNcFromIP[1], this.domain.newNcFromIP[2], this.domain.newNcFromIP[3], true );
        }
    }

    getKeyDataGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.ipInspectService.getModifyKeyDataColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;

            if (this.keyDataList.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.currentSelectedKeyData;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    dataGrid.selectRowsByIndexes([0]);
                    this.currentSelectedKeyData = dataGrid.getSelectedRowsData()[0];
                } else if (lastSelectedRow) {
                    this.changeSelectedKeyData();
                }

                this.keyDataMapSource.filter(filter ? filter : null);
                this.keyDataMapSource.sort(sortOptions ? sortOptions : null);

                this.currentKeyDataResults = (this.keyDataMapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.keyDataMapSource.load()
                        .then((items) => {
                            $log.info('My filtered datasource', items);
                            this.currentKeyDataResults = items;
                        });
                }
                if (this.firstKeyResultLoad) {
                    this.currentSelectedKeyDataIndex = 0;
                    this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
                    this.changeSelectedKeyData();
                    this.firstKeyResultLoad = false;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedKeyData = e.data;
                this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.data.riTransactPk);
                this.changeSelectedKeyData();
            }
        };
        gridConfig.onRowUpdated = () => {
            this.keyDataModified = true;
        };
        return gridConfig;
    }

    changeSelectedKeyData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        dataGrid.selectRows(this.currentSelectedKeyData, false);
    }

    allowKeyDataPrev() {
        return this.currentSelectedKeyDataIndex != 0 && this.currentKeyDataResults.length;
    }

    allowKeyDataNext() {
        return this.currentSelectedKeyDataIndex != this.currentKeyDataResults.length - 1 && this.currentKeyDataResults.length;
    }

    firstKeyData() {
        this.currentSelectedKeyDataIndex = 0;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    prevKeyData() {
        this.currentSelectedKeyDataIndex--;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    nextKeyData() {
        this.currentSelectedKeyDataIndex++;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    lastKeyData() {
        this.currentSelectedKeyDataIndex = this.currentKeyDataResults.length - 1;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    showModifyKeyData() {
        this.keyDataList = lodash.cloneDeep(this.domain.inspectDetails.serialList);
        this.firstKeyResultLoad = true;

        if ( this.keyDataList && this.keyDataList.length > 0) {
            this.lockRecord(this.domain.inspectDetails.ipRec.ipsn).then(data => {
                if (this.domain.lockedSn == this.domain.inspectDetails.ipRec.ipsn) {
                    this.keyDataMapSource = new DataSource({
                        "store": this.keyDataList,
                        "paginate": false
                    });
                    this.keyDataGridConfig = this.getKeyDataGridConfig();
                    showModal(this.modifyKeyDataModal.nativeElement);
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    modifyKeyDataCancel() {
        this.unlockIP(false);
    }

    modifyKeyDataClickOk() {
        $log.info("modifyKeyDataClickOk");
        hideModal(this.modifyKeyDataModal.nativeElement);
        let dataGrid = getGridInstance( this.keyDataGridContainer );
        dataGrid.saveEditData().then( () => {
            let params = {
                "serialNums": this.keyDataList
            };
            this.dataService.updateIpKeyData(params).then( result => {
                let data = result.data;
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.success) {
                        let prom = this.getInspectionData();
                        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes( 'ipinspectresult') ) {
                            if (prom) {
                                prom.then( () => {
                                    this.domain.dispatchEvent( 'IP_RECORD_CHANGED' );
                                });
                            }
                        }
                    } else {
                        this.messageDialogBoxService.show("UPDATE_FAILED", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
                this.unlockIP(false);
            });
        });
    }

    autoFillProcessCodes() {
        this.clearProcessCodeListExceptBySteps();
        if (!isNullOrEmpty(this.newRec.operationCode) && !isNullOrEmpty(this.newRec.partNumber)) {
            let ipType = this.getIPType(this.newRec.typeCode);
            if (this.newRec.partNumber && this.newRec.operationCode) {
                let params = {
                    "partNumber":    this.newRec.partNumber,
                    "operationCode": this.newRec.operationCode,
                    "businessUnit":  this.userData.businessUnit
                };
                this.ipInspectService.getAutoFillingInspectionProcessCodes(params).subscribe(data =>{
                    if (data.message) {
                        this.setIpInspectMessage(data.message);
                        this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.processCodeList && data.processCodeList.length > 0) {
                            data.processCodeList.forEach(record => {
                                record.ipsn = 0;
                                record.ipRecordToProcPk = 0;
                                record.canDelete = ipType.lockProcessCode == "T" ? true : false;
                                this.inspectionProcessCodeGridData.push(record);
                            });
                        }
                    }
                });
            }
        }
    }

    openOperationCodeFindForm() {
        if ((this.myType && this.myType.filterOpcodeFindForm === 'T') && !isNullOrEmpty(this.newRec.workOrder)) {
            this.openStepOrderFindForm(true);
        } else {
            this.openOperationFind();
        }
    }

    openStepSubStepFindForm() {
        if (isNullOrEmpty(this.newRec) || isNullOrEmpty(this.newRec.workOrder)) {
            let warningMessage = this.getVariMessage('INVALID_OPERATION_ROUTING_COMBINATION');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.openStepOrderFindForm();
        }
    }

    operationCodeChanged() {
        this.populateStepSubStep();
    }

    populateStepSubStep() {
        if (this.newRec && !isNullOrEmpty(this.newRec.workOrder) && !isNullOrEmpty(this.newRec.operationCode)) {
            this.getStepSubStep().then(data => {
                if (data && data.length > 0) {
                    this.newRec.stepOrder = data[0].stepOrder;
                    this.newRec.stepOrderSub = data[0].stepOrderSub;
                    this.operationStepChanged();
                }
            });
        }
    }

    getStepSubStep() {
        let params = {
            "workOrder":     this.newRec.workOrder,
            "operationCode": this.newRec.operationCode,
            "businessUnit":  this.userData.businessUnit,
        };
        return firstValueFrom(this.ipInspectService.findWorkOrderOperationStepsList(params)).then(data =>{
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return data.operationCodeList;
            }
        });
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.ipInspectService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    doSkipLot() {
        this.ipSkipLotRecord = {};
        let params = {
            "partGroup":     this.domain.ipDto.ipRec.partGroup,
            "partNumber":    this.domain.ipDto.ipRec.partNumber,
            "partRevision":  this.domain.ipDto.ipRec.partRevision,
            "operationCode": this.domain.ipDto.ipRec.operationCode,
            "businessUnit":  this.userData.businessUnit
        };
        this.ipInspectService.ipCheckSkipLotRecord(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.ipSkipLotRecord) {
                    this.ipSkipLotRecord = data.ipSkipLotRecord;
                    this.ipSkipLotRecordActual = lodash.cloneDeep(data.ipSkipLotRecord);
                    this.ipSkipLotRecord.lastSkipDate = frmtDateToDateWithoutTime(this.ipSkipLotRecord.lastSkipDate);
                    this.ipSkipLotRecord.lastInspection = frmtDateToDateWithoutTime(this.ipSkipLotRecord.lastInspection);
                    showModal(this.ipSkipLotModal.nativeElement);
                } else {
                    this.domain.isSkipDone = true;
                    this.continueSaveNewIpRecord();
                }
            }
        });
    }

    skipLotModalSkipClicked() {
        this.domain.ipDto.ipSkipLotRecord = this.ipSkipLotRecordActual;
        this.skipLotModalContinueClicked();
    }

    skipLotModalContinueClicked() {
        this.domain.isSkipDone = true;
        this.continueSaveNewIpRecord();
    }

    checkSerialsForNcHoldStatusWorkflow(ipRec, serialList) {
        if (!serialList || serialList.length == 0) {
            Promise.resolve([]);
        }
        let params = {
            "workOrder":     ipRec.workOrder,
            "operationCode": ipRec.operationCode,
            "stepOrder":     ipRec.stepOrder,
            "stepOrderSub":  ipRec.stepOrderSub,
            "serialList":    serialList.map(item => item.serialNum),
            "moduleType":    "IP",
            "businessUnit":  this.userData.businessUnit
        };
        this.findFormLoaded.ncWorkflow = true;
        return this.domain.ncWorkFlowStatus.loadComponent().then(element => {
            return element.openNcWorkflowHoldStatusPrompt(params);
        })
    }

    ncWorkFlowHoldStatusPromptOkClicked() {
        let flag = $('#ipCreateModal').is(':visible');
        if (!flag) {
            this.domain.ncHoldStatusWorkflow = true;
        }
        if (!flag && this.tipSharedService.stateInfoService.stateInfo.currentState.includes("app.ipinspect.ipinspectident")) {
            this.domain.dispatchEvent('IP_RECORD_CHANGED');
        }
        setTimeout(() => {
            this.findFormLoaded.ncWorkflow = false;
        }, 0);
    }

    checkNcWorkFlowValidation() {
        this.domain.ncHoldStatusWorkflow = false;
        return this.checkSerialsForNcHoldStatusWorkflow(this.domain.inspectDetails.ipRec, this.domain.inspectDetails.serialList);
    }

    requirePassFailValidation(rows) {
        //Require Pass or Fail Total to be Greater than or equal to the Recommended Sample Size
        let failedcriteriaCodes = [];

        for (var i = 0; i < rows.length; i++) {
            if ((rows[i].passQty + rows[i].failQty) < rows[i].sampleSize) {
                failedcriteriaCodes = rows[i].critCode;
            }
        }
        return failedcriteriaCodes;
    }

    measurementsValidation(rows) {
        //Suppress required Criteria Measurements when used
        let failedMeasureCriteriaCodes = [];

        for (var i = 0; i < rows.length; i++) {
            if (rows[i].measurementRequired == true) {
                if (rows[i].measure == '' || rows[i].measure == null) {
                    failedMeasureCriteriaCodes = rows[i].critCode;
                }
            }
        }

        return failedMeasureCriteriaCodes;
    }

    operationStepChanged() {
        if (!(isNullOrEmpty(this.newRec.workOrder) || isNullOrEmpty(this.newRec.operationCode)
            || isNullOrEmpty(this.newRec.stepOrder) || isNullOrEmpty(this.newRec.stepOrderSub))) {
            if (this.objectIsEmpty(this.domain.processCodeByOperationStep) ||
                !(this.domain.processCodeByOperationStep.workOrder == this.newRec.workOrder
                && this.domain.processCodeByOperationStep.operationCode == this.newRec.operationCode
                && this.domain.processCodeByOperationStep.stepOrder == this.newRec.stepOrder
                && this.domain.processCodeByOperationStep.stepOrderSub == this.newRec.stepOrderSub)) {
                this.removeProcessCodeByPriorStep();

                let params = {
                    "workOrder":     this.newRec.workOrder,
                    "operationCode": this.newRec.operationCode,
                    "stepOrder":     this.newRec.stepOrder,
                    "stepOrderSub":  this.newRec.stepOrderSub,
                    "businessUnit":  this.userData.businessUnit
                };
                this.ipInspectService.getProcessCodeByOperationStep(params).subscribe(data =>{
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.processCode) {
                        // params.processCode = data.processCode.processCode;
                        this.domain.processCodeByOperationStep = params;
                        this.domain.processCodeByOperationStep.processCode = data.processCode.processCode;
                        this.addProcessCodesToInspectionProcessCode([ data.processCode ]);
                    }
                });
            }
        } else {
            this.removeProcessCodeByPriorStep();
        }
    }

    clearProcessCodeListExceptBySteps() {
        this.inspectionProcessCodeGridData = this.inspectionProcessCodeGridData.filter(record => this.domain.processCodeByOperationStep.processCode == record.processCode);
    }

    removeProcessCodeByPriorStep() {
        if (!this.objectIsEmpty(this.domain.processCodeByOperationStep)) {
            this.inspectionProcessCodeGridData = this.inspectionProcessCodeGridData.filter(record => this.domain.processCodeByOperationStep.processCode != record.processCode);
            this.domain.processCodeByOperationStep = null;
        }
    }

    loadPartNumberDetails(populateOnlyCustomFields?) {
        let params = {
            "partNumber":                  this.domain.inspectDetails.ipRec.partNumber,
            "businessUnit":                this.userData.businessUnit,
            "fetchFlowableCustomElements": true
        };
        this.ipInspectService.getItemMaster(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.itemMaster) {
                this.populatePartNumberRelatedFields(data.itemMaster, data.flowableCustomElements, populateOnlyCustomFields);
            }
        });
    }

    populatePartNumberRelatedFields(itemMasterRec, flowableCustomElements, populateOnlyCustomFields) {
        if (!populateOnlyCustomFields) {
            this.domain.inspectDetails.ipRec.partNumber = itemMasterRec.partNumber;
            this.domain.inspectDetails.ipRec.partDesc = itemMasterRec.partDesc;
            this.domain.inspectDetails.ipRec.partRevision = itemMasterRec.partRevision;
            this.domain.inspectDetails.ipRec.partCriticalityCode = itemMasterRec.partCriticalityCode;
        }
        if (flowableCustomElements && flowableCustomElements.length > 0) {
            this.flowItemMasterCustomDataToIpRec(flowableCustomElements);
        }
    }

    flowItemMasterCustomDataToIpRec(flowableCustomElementsData) {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, "G", true);
    }

    requireTextValidation(ipType, rows) {
        //Require Text to be entered in results feild
        return new Promise(( resolve, reject ) => {
            let failedCriterias = "";

            for (let i = 0; i < rows.length; i++) {
                if ( isNullOrEmptyString(rows[i].result) ) {
                    failedCriterias = isNullOrEmptyString(failedCriterias) ? failedCriterias + rows[i].critCode : failedCriterias + ", " + rows[i].critCode;
                }
            }

            if (ipType.reqResultText == "M" && !isNullOrEmptyString(failedCriterias)) {
                let message = this.vari[0].RESULT_TEXT_NOT_ENTERED_ON_CRITERIA.replace( "%1%", failedCriterias );
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        resolve( true );
                    } else {
                        reject( "" );
                    }
                });
            } else if (ipType.reqResultText == "P" && !isNullOrEmptyString(failedCriterias)) {
                let message = this.vari[0].ENTER_RESULT_TEXT_FOR_CRITERIA.replace( "%1%", failedCriterias );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    startStampClickEvent(element) {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.dataService.getCurrentDBTime().then(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.data.currentDate, true);
                    this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    async isPreventCreatingIpForHeldPart() {
        let holdItemMasterData = await this.getItemMasterHoldData(this.newRec.partNumber, this.userData.businessUnit);
        return !isNullOrUndefined(holdItemMasterData)
            && holdItemMasterData.partIsOnHold == 'T'
            && holdItemMasterData.holdBeginInspect == 'T';
    }

    async getItemMasterHoldData(partNumber, businessUnit) {
        let params = {
            "businessUnit": businessUnit,
            "partNumber":   partNumber
        };
        return firstValueFrom(this.ipInspectService.getItemMasterHoldList(params)).then( data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                return data.gItemMasterHoldList ? data.gItemMasterHoldList[0] : null;
            }
        });
    }

    setFlagOfIpCreationValidation(isValid) {
        if (isValid) {
            this.preventIpCreationForHoldItemMaster = false;
            this.showIpCreateFormValidateMessage = false;
            this.createMessage = null;
            if (this.lookUpCreateElementById && this.lookUpCreateElementById['partNumber']) {
                this.lookUpCreateElementById['partNumber'].drawRedBorder = false;
            }
            setTimeout(() => {}, 0);
        } else {
            this.preventIpCreationForHoldItemMaster = true;
            this.showIpCreateFormValidateMessage = true;
            this.createMessage = this.getVariMessage("PART_NUMBER_ON_HOLD").replace("%1%", this.newRec.partNumber);
            if (this.lookUpCreateElementById && this.lookUpCreateElementById['partNumber']) {
                this.lookUpCreateElementById['partNumber'].drawRedBorder = true;
            }
            setTimeout(() => {}, 0);
        }
    }

    getProjectData() {
        if (!isNullOrEmpty(this.domain.inspectDetails.ipRec.project)) {
            let params = {
                "project":      this.domain.inspectDetails.ipRec.project,
                "businessUnit": this.userData.businessUnit
            };
            this.ipInspectService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.domain.inspectDetails.ipRec.contract = projectList[0].contract;
                        }
                        this.domain.inspectDetails.ipRec.priority = projectList[0].priorityRating;
                        this.domain.inspectDetails.ipRec.projectDesc = projectList[0].projectDesc;
                    } else {
                        this.domain.inspectDetails.ipRec.priority = '';
                        this.domain.inspectDetails.ipRec.projectDesc = '';
                        this.domain.inspectDetails.ipRec.contract = '';
                    }
                }
            });
        }
    }

    isDisabledFromSFE() {
        return (this.domain.isShopFloorIP && (lodash.get(this, 'domain.externalDomain.sfeViewOnly', true) || !lodash.get(this, 'domain.externalDomain.userHasSkill', false)));
    }
}
