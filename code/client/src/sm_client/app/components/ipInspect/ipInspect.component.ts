'use strict';
import { Router, RouterModule } from '@angular/router';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IpInspectCommonController } from './ipInspectCommon.controller';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { IpInspectDomain } from './ipInspect.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { IpInspectService } from './ipInspect.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { NavigationService } from '../../services/navigation.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { IpTypeParamsDomain } from '../ipInspectAdministration/ipTypeParams/ipTypeParams.domain';
import { GridComponent, getGridInstance } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { showModal, hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { dateToFrmtDateDetailed, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { prepareSingularMessage, sortSerialNum } from '../../utils/tipUtils';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { firstValueFrom } from '../../utils/observableUtils';
import { isNullOrEmpty, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipTwoPaneFormComponent } from 'src/sm_client/app/components/common/tipTwoPaneForm/tipTwoPaneForm.component';
import { ProcessFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { PartGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { getSerialsFromFile } from '../../utils/fileReadUtils';
import { NcCustomElementDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncCustomElementDataDTO.model';
import { IpFirstReceipt } from 'src/sm_client/app/common/dataservice/domain/ipFirstReceipt.model';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import DataSource from 'devextreme/data/data_source';
import { NcWorkFlowHoldStatusPromptComponent } from '../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import { StepOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component';
import { TipEmailReportComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component';
import { ItemMasterControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { TipSfeClockComponent } from 'src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { IpReverseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipReverseRequestDTO.model';
import { IpModifyKeyDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipModifyKeyDataRequestDTO.model';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { getSnFromNumber } from '../../utils/stringUtils';
import { NonconformanceListDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceListDTO.model';
import { IpTypeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/ipTypeFindForm/ipTypeFindForm.component';
import { AlternatePartFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { FracasIdentifierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PartCriticalityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component';
import { ProductGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component';
import { ProductSubGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { OperationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { priorStepOrdersIncomplete } from '../../utils/priorStepOrdersIncompleteUtils';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
import { IpReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipReportRequestDTO.model';
import { QueryBuilderQueryType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { map } from 'rxjs/operators';
import { TipSfeIncompleteOperationComponent } from 'src/sm_client/app/components/common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.component';
import { TipNavigationBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-nav-bar/tip-nav-bar.component";
@Component({
	selector: 'ip-inspect',
	templateUrl: './ipInspect.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipEmailReportComponent,
        TipDownloadFileComponent,
        TipZoomMemoFormComponent,
        PartNumberFindFormComponent,
        ProcessFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        WarehouseFindFormComponent,
        PartGroupFindFormComponent,
        CommodityFindFormComponent,
        ProjectFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        WorkCenterFindFormComponent,
        ProgramFindFormComponent,
        ContractFindFormComponent,
        NcWorkFlowHoldStatusPromptComponent,
        StepOrderFindFormComponent,
        ItemMasterControlFindFormComponent,
        CustomerFindFormComponent,
        TipSfeClockComponent,
        TipTwoPaneFormComponent,
        IpTypeFindFormComponent,
        AlternatePartFindFormComponent,
        FracasIdentifierFindFormComponent,
        LoginIdFindFormComponent,
        PartCriticalityFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        TipInfoDrilldownComponent,
        TipSfeIncompleteOperationComponent,
        TipNavigationBarComponent,
        TipQaUiComponent
    ]
})
export class IpInspectComponent extends IpInspectCommonController  implements OnInit, AfterViewInit, OnDestroy {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    performNextOperation: any;
    inspectionProcessCodeGridContainer: string;
    keyDataGridContainer: string;
    currentKeyDataResults: any[];
    traceBySerialGridContainer: string;
    disableProcessCodeDelete:boolean;
    findFormLoaded: any;
    navigationService: NavigationService;
    stateInfoService: StateInfoService;
    disableIncludeInspectionCriteria: boolean;
    disableIncludeDetailedManagementResult: boolean;
    disableMeasurements: boolean;
    isInitiating: boolean;
    ipTraceGenericName: string;
    gridContainer: string;
    ipTraceGridCanEdit: boolean;
    ipTraceGridConfig: TipGridConfig<any>;
    adminDrawerView: any;
    lookUpCreateElementById: any;
    myType: any;
    lookUpUIElementById: any;
    customElementData: any;
    validData: any;
    failedOpCodeList: any[];
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    inspectionProcessCodeGridConfig: TipGridConfig<any>;
    traceBySerialGridConfig: TipGridConfig<any>;
    faiRecs: IpFirstReceipt[];
    createFail: boolean;
    incompleteOpCodeGridId: string;
    zoomElement: any;
    invalidSerialRange: boolean;
    invalidSerialRangeMessage: string;
    additionalDataMessage: string;
    ipInspectIdent: any;
    partNumber: string;
    numberOfSn: number;
    serialPattern: any;
    startSerialNum: string;
    endSerialNum: string;
    traceBySerialGridSelectedData: string;
    selectedRowIndex: number;
    processReport: any = {};
    customDataDivArray: any[];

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
    ipTabUrlMap: Map<string, string> = new Map();
    documentReversalAskComments: boolean;
    documentReversalCommentModel: string;
    documentReversalWarning: string;
    @ViewChild('documentReversalCommentsContainer') documentReversalCommentsContainer: DxHtmlEditorComponent;
    changeStatusTo: string;
    documentEditClosedCommentModel: string;

    @ViewChild('historyModal') historyModal: ElementRef;
    @ViewChild('inspectionProcessCodeModal') inspectionProcessCodeModal: ElementRef;
    // @ViewChild('ipCreateModal') ipCreateModal: ElementRef;
    @ViewChild('ipInspectWarnWithGrid') ipInspectWarnWithGrid: ElementRef;
    @ViewChild('ipTraceabilityModal') ipTraceabilityModal: ElementRef;
    @ViewChild('traceBySerial') traceBySerial: ElementRef;
    @ViewChild('warningMessForSerialModal') warningMessForSerialModal: ElementRef;
    @ViewChild('processReportModal') processReportModal: ElementRef;
    @ViewChild('modifyKeyDataModal') modifyKeyDataModal: ElementRef;
    @ViewChild('ipSkipLotModal') ipSkipLotModal: ElementRef;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild(TipTwoPaneFormComponent) twoPaneForm: TipTwoPaneFormComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;

    @ViewChild('ipCreateModal') ipCreateModal: ElementRef;
    @ViewChild('ipTraceGrid') ipTraceGrid: GridComponent;
    @ViewChild('documentEditClosedCommentsContainer') documentEditClosedCommentsContainer: DxHtmlEditorComponent;

    @ViewChild('keyDataGrid') keyDataGridComponent: GridComponent;
    @ViewChild('traceBySerialGrid') traceBySerialGrid: GridComponent;
    @ViewChild('ncHistoryListGrid') ncHistoryListGrid: GridComponent;

    @ViewChild(ProcessFindFormComponent) set processFindFormInit(element: ProcessFindFormComponent) {
        this.domain.processFindForm.componentSetter(element);
    }

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.domain.partNumberFindForm.componentSetter(element);
    }

    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.domain.factoryFindForm.componentSetter(element);
    }

    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.domain.locationFindForm.componentSetter(element);
    }

    @ViewChild(WarehouseFindFormComponent) set warehouseFindFormInit(element: WarehouseFindFormComponent) {
        this.domain.warehouseFindForm.componentSetter(element);
    }

    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(element: PartGroupFindFormComponent) {
        this.domain.partGroupFindForm.componentSetter(element);
    }

    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.domain.commodityFindForm.componentSetter(element);
    }

    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.domain.projectFindFormComponent.componentSetter(element);
    }

    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.domain.workOrderFindForm.componentSetter(element);
    }

    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.domain.operationFindForm.componentSetter(element);
    }

    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.domain.workCenterFindForm.componentSetter(element);
    }

    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.domain.programFindForm.componentSetter(element);
    }

    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.domain.contractFindForm.componentSetter(element);
    }
    @ViewChild(NcWorkFlowHoldStatusPromptComponent) set ncWorkFlowStatusInit(element: NcWorkFlowHoldStatusPromptComponent) {
        this.domain.ncWorkFlowStatus.componentSetter(element);
    }

    @ViewChild(StepOrderFindFormComponent) set stepOrderFindFormInit(element: StepOrderFindFormComponent) {
        this.domain.stepOrderFindForm.componentSetter(element);
    }
    @ViewChild(ItemMasterControlFindFormComponent) set itemMasterControlFormInit(element: ItemMasterControlFindFormComponent) {
        this.domain.itemMasterControlForm.componentSetter(element);
    }
    @ViewChild(PartCriticalityFindFormComponent) set PartCriticalityFindFormInit(e:PartCriticalityFindFormComponent) {
        this.domain.partCriticalityCodeFindForm.componentSetter(e);
    }
    @ViewChild(ProductGroupFindFormComponent) set ProductGroupFindFormInit(e:ProductGroupFindFormComponent) {
        this.domain.productGroupFindForm.componentSetter(e);
    }
    @ViewChild(ProductSubGroupFindFormComponent) set ProductSubGroupFindFormInit(e:ProductSubGroupFindFormComponent) {
        this.domain.productSubGroupFindForm.componentSetter(e);
    }
    @ViewChild(CustomerFindFormComponent) set CustomerFindFormInit(e:CustomerFindFormComponent) {
        this.domain.customerFindForm.componentSetter(e);
    }
    @ViewChild(FracasIdentifierFindFormComponent) set FracasIndentifierFindFormInit(e:FracasIdentifierFindFormComponent) {
        this.domain.fracasIndentifierFindForm.componentSetter(e);
    }
    @ViewChild(LoginIdFindFormComponent) set LoginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.domain.loginIdFindForm.componentSetter(e);
    }
    @ViewChild(AlternatePartFindFormComponent) set AlternatePartFindFormInit(e:AlternatePartFindFormComponent) {
        this.domain.alternatePartFindForm.componentSetter(e);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }
    @ViewChild(TipSfeClockComponent) set tipSfeClockInit(element: TipSfeClockComponent) {
        this.domain.tipSfeClockComponent.componentSetter(element);
    }
    @ViewChild(IpTypeFindFormComponent) set ipTypeFindFormInit(element: IpTypeFindFormComponent) {
        this.domain.ipTypeFindForm.componentSetter(element);
    }
    @ViewChildren(TipQaUiComponent) localCreateElementComponentList!: QueryList<TipQaUiComponent>;
    assigned: string[];

    @ViewChild('inspectionProcessCodeGridComponent') inspectionProcessCodeGridComponent: GridComponent;

    constructor(public domain: IpInspectDomain, public ipInspectService: IpInspectService, public ipTypeParamsDomain: IpTypeParamsDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {
		super('ipInspect', domain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.navigationService = tipSharedService.navigationService;
        this.stateInfoService = tipSharedService.stateInfoService;
        this.updateIpTabUrls();
    }

    ngOnInit(): void {
        super.onInit();
        this.ipSkipLotRecord = {};
        this.incompleteOpCodeGridId = "ipInspectWarnWithGrid";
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
        this.domain.isShopFloorIP = ( this.stateInfoService.getCurrentState().includes( 'shopfloorexecution' ) );
        if (this.domain.isShopFloorIP) {
            this.updateIpTabUrls(true);
        }
        this.domain.IPAccess = lodash.get(this, 'userData.menuAccessMap.IPfrmIpInspect4.accessType');
        this.disableIncludeInspectionCriteria = false;
        this.disableIncludeDetailedManagementResult = false;
        this.disableMeasurements = false;
        this.workOrderLotInteg = false;
        this.showLimitedRecord = true;
        this.domain.allAttachmentBars = [];
        this.domain.ipTraceabilityModal = this.ipTraceabilityModal;

        this.setFlagOfIpCreationValidation(true);

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.domain.defaultIptype = [
                { "id": 'F', "name": this.vari[0].INSP_FIRST_ARTICLE },
                { "id": 'L', "name": this.vari[0].INSP_LOT_BY_LOT },
                { "id": 'R', "name": this.vari[0].INSP_REWORK },
                { "id": 'E', "name": this.vari[0].INSP_ENGINEERING }
            ];
            this.domain.ipStatus.set("W", this.vari[0].WAITING);
            this.domain.ipStatus.set("S", this.vari[0].STARTED);
            this.domain.ipStatus.set("C", this.vari[0].COMPLETED);
        });

        if (!this.vari) {
            this.initLanguage();
        } else {
            this.domain.defaultIptype = [
                { "id": 'F', "name": this.vari[0].INSP_FIRST_ARTICLE },
                { "id": 'L', "name": this.vari[0].INSP_LOT_BY_LOT },
                { "id": 'R', "name": this.vari[0].INSP_REWORK },
                { "id": 'E', "name": this.vari[0].INSP_ENGINEERING }
            ];
            this.domain.ipStatus.set("W", this.vari[0].WAITING);
            this.domain.ipStatus.set("S", this.vari[0].STARTED);
            this.domain.ipStatus.set("C", this.vari[0].COMPLETED);
        }

        if ((this.stateInfoService.getCurrentState() as any).ipSelectRow) {
            this.domain.ipSelectRow = (this.stateInfoService.getCurrentState() as any).ipSelectRow;
            this.domain.inspectDetails = {};
        }
        this.newRec = {};
        this.banner = "";

        this.domain.flagChange = false;

        this.ipInspectGridContainer = 'ipInspectGridContainer';
        this.ipInspectGridConfig = null;

        this.ncGridContainer = 'ncGridContainer';
        this.ncGridConfig = null;

        this.displayIPInspectList = true;
        this.displayNCList = true;
        this.previousOpCode = null;
        this.getIpPwAdmin();

        // this.activate();

        this.ipInspectService.getIPTypeList().subscribe( data => {
            if ( data.message ) {
                this.setIpInspectMessage( this.getVariMessage( data.message ) );
                this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                    this.warningClickOk();
                });
            } else {
                this.domain.ipTypes = data.types;
                this.checkAndInitiateCreation();
            }
        });

        this.ipTraceGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_TRACEABLE_GRID_CONTAINER;
        this.ipTraceGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_TRACEABLE_GRID_GENERIC_NAME;
        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_LIST_GRID_CONTAINER;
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

        this.subscribeToEventQueueService(this.domain, "INITIATE_IP", () => {
            this.processIPInitiate();
        })
    }

    ngAfterViewInit(): void {
        this.domain.historyModal = this.historyModal;
        this.domain.ipCreateModal = this.ipCreateModal;
        this.domain.ipTraceabilityModal = this.ipTraceabilityModal;
        this.domain.ipSkipLotModal = this.ipSkipLotModal;
        this.domain.createElementComponentList = this.localCreateElementComponentList;
        this.domain.ipTraceGrid = this.ipTraceGrid;
        this.setEditorConfigDocRev();
        this.setEditorConfigDocEdit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    checkAndInitiateCreation() {
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("state"))  {
            let stateName = url.searchParams.get("state");
            if (stateName.includes("/app/ipinspect/ipinspectlist") && this.name == 'ipInspectList' && !this.domain.ignoreUrl) {
                this.createIPInspect();
                this.domain.ignoreUrl = true;
            }
        } else if (!objectIsEmpty(this.userData.userParameters)) {
            this.createIPInspect();
        }
    }

    getIpPwAdmin () {
        if (lodash.isEqual(this.domain.ipPwadmin, {}) || !this.domain.ipPwadmin) {
            this.ipInspectService.getIPPwAdmin().subscribe( data => {
                this.domain.ipPwadmin = lodash.cloneDeep(data.ipPwadmin);
            } );
        }
    }

    getNcPwAdmin () {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.ipInspectService.getNcPwAdmin(params)
            .subscribe( data => {
                if ( data.message ) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.domain.ncPwAdmin = data.ncPwAdmin;
                }
            } );
    }

    getIpSetup() {
        this.ipInspectService.getIpSetup().subscribe( data => {
            if ( data.message ) {
                this.navigate(['error'], { "data": data.message });
            } else {
                this.domain.ipSetup = data.ipSetup;
            }
        });
    }

    activate () {
        super.activate();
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
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.saveFunc = this.saveIpChanges;
            if(this.domain.inspectDetails.ipRec.inspStatus === 'C') {
                this.showEditClosedCommentModal();
            } else {
                this.domain.dispatchEvent('IP_RECORD_SAVE');
            }
        });
    }

    cancelIpChanges () {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.isInitiating = false;
            this.domain.dispatchEvent( 'IP_RECORD_CANCEL' );
        });
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    dataModified() {
        //create update
    }

    getAllHistory(self) {
        this.showLimitedRecord = false;
        this.loadNcIpHistoryData(this.showLimitedRecord, self);
    }

    getLimitedHistory(self) {
        this.showLimitedRecord = true;
        this.loadNcIpHistoryData(this.showLimitedRecord, self);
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

    itemMasterClickOk() {
        this.saveNewIpRecord();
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

    handleValidationErrors ( message, lookUpValidate?: boolean ) {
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
                    this.getLookupObj().get(key).drawRedBorder = true;
                    //
                    ekey = errors[key][1];
                    str = this.getVariMessage(ekey);
                    dkey = this.getLookupObj().get(key).displayLabelID;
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
                    if (lookUpValidate) {
                        this.showNextWarningMessageForLookup();
                    } else {
                        this.showNextWarningMessage();
                    }
                }
            }
        }
    }

    showNextWarningMessageForLookup() {
        if ( this.domain.savedDataWarningMsgs.length > 0 ) {
            this.ynSelect = "lookUpWarn";
            this.domain.focusId = this.domain.savedDataWarningMsgs[0][0];
            let notFoundFieldLabels: string[] = [];
            this.domain.savedDataWarningMsgs.forEach(field => {
                let key = field[0];
                let dkey = this.getLookupObj().get(key).displayLabelID;
                if (!dkey) {
                    dkey = key;
                }
                notFoundFieldLabels.push(this.getVariMessage(dkey));
            });
            this.setIpInspectYesNoMessage(prepareSingularMessage(notFoundFieldLabels, this.vari));

            this.messageDialogBoxService.show(this.getIpInspectYesNoMessage(), this.enums.MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else {
                    this.clickWarningNo();
                }
            });
            return false;
        } else {
            this.saveFunc();
            return true;
        }
    }

    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.getLookupObj().get(key).displayLabelID;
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
            this.saveFunc();
            return true;
        }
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

    // User pushed the + button on the IP Inspect nav bar
    async createIPInspect (isPriorStepOrdersIncompleteChecked?) {

        let woInfo;
        let step;
        this.domain.processCodeByOperationStep = null;
        this.inspectionProcessCodeGridData = [];
        this.domain.assigned = [];
        this.domain.unassigned = [];
        this.previousOpCode = null;
        this.preventIpTypeValiadtion = false;
        if ( this.domain.locus == 'SFE' ) {
            woInfo = this.domain.woInfo;
            step = this.domain.step;
            if (!isPriorStepOrdersIncompleteChecked) {
                let failedOpCodeList = priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData);
                if ( failedOpCodeList ) {
                    this.setIpInspectMessage( this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE );
                    this.failedOpCodeList =  failedOpCodeList;
                    showModal(this.ipInspectWarnWithGrid.nativeElement);
                    return;
                }
            }

            this.banner = "";

            this.domain.ipDto = {};
            this.domain.ipDto.serialList = [];
            this.newRec = {};
            this.newRec.ipTypeMRUValues = this.angularDataService.getMRUList("ipTypeMRU");
            this.newRec.eventScope = "ipCreateModal";
            this.domain.ipDto.ipRec = this.newRec;
            this.domain.ipDto.userAcceptedWarnings = [];

            this.newRec.workOrder = step.workOrder;
            this.newRec.operationCode = step.operationCode;
            this.newRec.stepOrder = step.stepOrder;
            this.newRec.stepOrderSub = step.stepOrderSub;
            this.newRec.workCenter = step.workCenter;
            this.newRec.lotCode = woInfo.lotCode;
            let opStepPromise = this.operationStepChanged();

            this.newRec.contract = woInfo.contract;
            this.newRec.partNumber = woInfo.partNumber;
            this.newRec.warehouse = woInfo.warehouse;
            this.newRec.project = woInfo.project;
            this.newRec.businessUnit = this.userData.businessUnit;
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
                this.myType = this.getIPType( this.newRec.typeCode );
                if (this.myType) {
                    this.newRec.iptype = this.myType.dfltNewInspType;
                }
            }

            let pnPromise = this.getPartNumberDataForSFE(woInfo);

            let opCodePromise = this.getOperationCodeDataForSFE(step.operationCode);

            let ipHistPromise = Promise.resolve();
            let ncHistPromise = Promise.resolve();
            if (this.domain.woInfo) {
                ipHistPromise = firstValueFrom(this.ipInspectService.getIPInspectListForPartNumber( this.domain.woInfo.partNumber)).then(data => {
                    this.ipInspectGridData = data.records;
                }, data => {
                    this.ipInspectGridData = [];
                });

                ncHistPromise = firstValueFrom(this.ipInspectService.getNCListForPartNumber( this.domain.woInfo.partNumber)).then(data => {
                    this.ncGridData = data.nonconformanceList;
                }, data => {
                    this.ncGridData = [];
                });
            } else {
                this.ipInspectGridData = [];
                this.ncGridData = [];
            }

            await Promise.all([opStepPromise, pnPromise, opCodePromise, ipHistPromise, ncHistPromise]);
            await this.faiCheckAdjust();
            let preventCreatingIP = await this.isPreventCreatingIpForHeldPart();
            this.setFlagOfIpCreationValidation(!preventCreatingIP);

            if ( this.isSerialized() ) {
                this.getSerialNums().then( () => {
                    if ( this.domain.unassigned.length == 1 ) {
                        this.domain.assigned.push( this.domain.unassigned.pop() );
                    }

                    if ( !this.domain.ipInspectListGridData || this.domain.ipInspectListGridData.length < 1 ) {
                        this.setTpTrans ( "ipCreate" );
                        this.serialNum();
                    } else if ( this.domain.unassigned.length == 1 ) {
                        this.setTpTrans( "ipCreate" );
                        this.twoPaneDone();
                    } else if (this.ipCreationResolveFunc) {
                        this.ipCreationResolveFunc();
                    }
                } );
            } else {
                if (this.domain.externalDomain &&
                    this.domain.externalDomain.currentOperationInfo && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord) {
                    this.newRec.lotQty = this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.stepQty;
                    this.domain.stepQty = this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.stepQty;
                } else {
                    this.newRec.lotQty = woInfo.orderQty;
                    this.domain.stepQty = woInfo.orderQty;
                }
                if (this.ipCreationResolveFunc) {
                    this.ipCreationResolveFunc();
                }
            }
        } else {
            //TODO figure out standalone version
            this.openCreateIpModalForStandaloneIP();
        }
    }

    async getPartNumberDataForSFE(woInfo) {
        let pparam: ItemMasterRequestDTO = {
            partNumber: woInfo.partNumber,
            businessUnit: woInfo.businessUnit
        };
        let data = await firstValueFrom(this.ipInspectService.getItemMaster(pparam));
        if ( data.message ) {
            this.setIpInspectMessage(this.getVariMessage(data.message));
            this.domain.part = null;
            await this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                this.warningClickOk();
            });
        } else {
            this.domain.part = data.itemMaster;
            this.setItemMasterRelatedFieldsInCreateIpModal(this.domain.part);
        }
    }

    async getOperationCodeDataForSFE(operationCode: string) {
        if (!operationCode) {
            return Promise.resolve();
        }
        let oparm: OperationCodeRequestDTO = {
            "operation":    operationCode,
            "businessUnit": this.userData.businessUnit
        };
        let data = await firstValueFrom(this.ipInspectService.getOperation(oparm));
        if ( data.message ) {
            if ( this.vari[0][data.message] ) {
                this.setIpInspectMessage( this.vari[0][data.message] );
            } else {
                this.setIpInspectMessage( data.message );
            }
            this.domain.operation = null;
            await this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                this.warningClickOk();
            });
        } else {
            this.domain.operation = data;
        }
    }

    async setDataForNewRecord(isInitiating?) {
        this.invalidSerialRangeMessage = "";
        this.invalidSerialRange = false;
        this.banner = "";
        this.domain.ipDtoOrig = lodash.cloneDeep(this.domain.ipDto);
        this.domain.ipDto = {};
        this.domain.ipDto.serialList = [];

        this.newRec = {};
        this.newRec.ipTypeMRUValues = this.angularDataService.getMRUList("ipTypeMRU");
        this.newRec.ipTypes = [];
        this.newRec.enumTypes = this.domain.defaultIptype;
        if (isInitiating) {
            this.newRec = this.domain.ipSelectRow;
            this.newRec.enumTypes = this.domain.defaultIptype;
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

            if (this.userData.userParameters != null && !objectIsEmpty(this.userData.userParameters)) {//Autocreate IP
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
        this.myType = this.getIPType(this.newRec.typeCode);
        this.newRec.enumTypes.sort();
        this.traceBySerialGridData = [];
        this.workOrderModified = false;
        this.partNumberModified = false;
        this.iptypeChange();
        this.newRec.eventScope = "ipCreateModal";
        if (this.newRec.partNumber) {
           await this.getPartNumberData();
        }
    }

    async loadHeaderAndLayout() {
        await this.loadCreateUILayout();
        this.headerText();
        showModal(this.domain.ipCreateModal.nativeElement);
    }

    async openCreateIpModalForStandaloneIP() {
        this.isInitiating = false;
        await this.setDataForNewRecord();
        let uiLoadPromise = Promise.resolve();
        if (!this.newRec.autoCreateIp) {
            uiLoadPromise = this.loadHeaderAndLayout();
        } else {
            this.createUiFields();
            let combinedArrayOfAllSection = [ this.createView ];
            this.lookUpCreateElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
            this.allCreateAttachmentBars = [];
        }
        await Promise.all([uiLoadPromise, this.getSerialNumbersData()]);
        this.doFocusAndHighlight('typeCode');
    }

    openSerial () {
        this.setTpTrans ( "ipCreate" );
        this.getSerialNums().then(() => {
            this.serialNum();
        });
    }

    // open serial selection pane
    serialNum () {
        if ( ( this.domain.unassigned && this.domain.unassigned.length > 0 ) ||
                ( this.domain.assigned && this.domain.assigned.length > 0 ) ) {
            this.newRec.lotQty = null;
            this.domain.assigned.sort();
            this.domain.unassigned.sort();
            let minLeft = 0;
            let minRight = 1;
            let lrparams = {
                "title":               this.vari[0].ALLOCATED_SN_FROM_WO,
                "itemOneTitle":        this.vari[0].PART_NUMBER,
                "itemOne":             this.newRec.partNumber,
                "itemTwoTitle":        this.vari[0].WORK_ORDER,
                "itemTwo":             this.newRec.workOrder,
                "leftTitle":           this.vari[0].UNASSIGNED,
                "leftItems":           this.domain.unassigned,
                "rightTitle":          this.vari[0].ASSIGNED,
                "rightItems":          this.domain.assigned,
                "minLeft":             minLeft,
                "minRight":            minRight,
                "scrapStatusBySerial": this.scrapStatusBySerial
            };
            this.twoPaneForm.openTwoPaneForm(lrparams);

        } else {
            if (this.domain.locus == "SFE") {
                this.setIpInspectMessage( this.vari[0].NO_SERIALNUM_FOR_YOU );
                this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                    this.warningClickOk();
                    if (this.ipCreationResolveFunc) {
                        this.ipCreationResolveFunc();
                    }
                });
            } else {
                this.createSerialModalOpen();
            }
        }
    }

    checkforNotCompeteSnOperations () {
        if (lodash.isEqual("T", this.domain.currentOperationInfo.operation.preventIfPriorIncomplete) ) {
            let openParams = {
                "workOrder":    this.domain.selectedWorkOrderData,
                "auditTrailRevision": this.domain.selectedWorkOrderDatarouteRev,
                "businessUnit": this.userData.businessUnit,
                "serialNumList": this.domain.assigned,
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
            "allowUpdating": this.canEditIP()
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
        let params = {
            name: "ipInspect"
        }

        this.domain.processFindForm.loadComponent().then(element => {
            this.findFormLoaded.processCode = true;
            element.showFindForm(params, true);
        });
    }

    async processCodeFindFormGridClickOK ( selectedProcessCodeRows ) {
        await this.addProcessCodesToInspectionProcessCode( selectedProcessCodeRows );
    }
    removeProcessCode () {
        let dataGrid = this.inspectionProcessCodeGridComponent.getGridInstance();
        let rowKeys = dataGrid.getSelectedRowKeys();

        rowKeys.forEach(( row, key ) => {
            let rIndex = dataGrid.getRowIndexByKey(row);
            dataGrid.deleteRow(rIndex);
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

    navigateToListTab () {
        let params = {};
        if ( this.domain.locus === 'SFE' ) {
            this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectlist'], params);
        } else {
            this.navigate(['/app/ipinspect/ipinspectlist'], params);
        }
    }

    navigateToInspTab () {
        let params = {};
        if ( this.domain.locus === 'SFE' ) {
            this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectinspect'], params);
        } else {
            this.navigate(['/app/ipinspect/ipinspectinspect'], params);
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

    ipCreateSfeClockOnCheck () {
        if ( this.domain.locus == 'SFE' ) {
            let failedOpCodeList = priorStepOrdersIncomplete( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData);
            if ( failedOpCodeList ) {
                this.setIpInspectMessage( this.vari[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE );
                this.failedOpCodeList =  failedOpCodeList;
                showModal(this.ipInspectWarnWithGrid.nativeElement);
                return;
            }
        }
        if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T") {
            this.domain.tipSfeClockComponent.loadComponent().then(element => {
                element.runClockOn(this.userData.loginId, this.domain.externalDomain, this.userData, false).then(result => {
                    if (result.lessSerialValidationFailed) {
                        return;
                    }
                    if ( result.clockedOn ) {
                        this.getClockState();
                    }
                    this.openCreateIPModalAndFocusOnIPType();
                });
            });
        } else {
            this.openCreateIPModalAndFocusOnIPType();
        }
    }

    openCreateIPModalAndFocusOnIPType(): void {
        let ipCreationPromise = new Promise<void>(resolve => this.ipCreationResolveFunc = resolve);
        Promise.all([this.createIPInspect(true), ipCreationPromise]).then(() => {
            this.doFocusAndHighlight('typeCode');
            this.ipCreationResolveFunc = null;
        });
    }

    ipDataWasSaved () {
        if ( this.domain.externalDomain ) {
            this.domain.externalDomain.refreshData = true;
        }
    }

    // Ip Type save

    saveIpType() {
        let params = this.ipTypeParamsDomain.getSaveIpTypeReqDto();
    
        return firstValueFrom(this.ipInspectService.saveIpdateDeleteIpType(params)).then(data =>{
            if (data.message) {
                this.domain.ipInspectMessage = data.message;
                this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                return false;
            } else {
                if (data.ipTypeRecord) {
                    this.ipTypeParamsDomain.saveIpTypeCallback( data.ipTypeRecord, params.isCreating );
                    this.updateRecordsToElementsRelation();
                }
                return true;
            }
        });
    }

    reverseIP() {
        if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipRecordPk) {
            if (this.domain.inspectDetails.ipRec.inspStatus == "C") {
                this.documentReversalWarning = this.getVariMessage("DO_YOU_WANT_TO_REVERSE_IP_TO_A_STARTED_STATUS");
                this.changeStatusTo = "S";
                this.showReversalCommentModalAndChangeStatus();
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
                    this.documentReversalWarning = this.getVariMessage("REVERSE_TO_W_WARNING");
                    this.changeStatusTo = "W";
                    this.showReversalCommentModalAndChangeStatus();
                    return;
                }
            }
        }
    }

    statusChange(ipStatusChange, reversalComment?: string) {
        if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipRecordPk) {
            let params: IpReverseRequestDTO= {
                "ipRecordNewStatus": ipStatusChange,
                "ipsn":              this.domain.inspectDetails.ipRec.ipsn,
                "businessUnit":      this.domain.inspectDetails.ipRec.businessUnit,
                "reversalComment":   reversalComment
            };
        
            this.ipInspectService.reverseInspectionRecord(params).subscribe(data =>{
                if (data.message) {
                    this.domain.ipInspectMessage = data.message;
                    this.messageDialogBoxService.show(this.domain.ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(()=> {
                    this.warningClickOk();
                });
                } else {
                    if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("shopfloorexecution.sfeipinspect")) {
                        this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
                        this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectident'], {});
                    } else if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes("/app/ipinspect")) {
                        this.domain.ipSelectRow.inspStatus = ipStatusChange;
                        this.navigate(['/app/ipinspect/ipinspectident'], {});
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
        this.clearTraceBySerialFields();
        this.loadTraceBySerialGrid();
        if(this.isInitiating) {
            this.loadIpTransactSerialNum();
        }
        this.numberOfSn = this.traceBySerialGridData.length;
        this.disOkRemoveSerialBtn = this.numberOfSn == 0;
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
                    } else if (this.isSerialNumberExceedsLotQty(data.serialNumbers.length , this.traceBySerialGridData.length)) {
                        this.invalidSerialRange = true;
                        this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                    }
                    else {
                        let originalSerialGridData: TraceableElementDTO[] = this.traceBySerialGridData.map(item => ({serialNumber: item.serialNum}));
                        this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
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
                if (!this.isSerialNumberExceedsLotQty(data.serialNumbers.length , this.traceBySerialGridData.length)) {
                    let originalSerialGridData: TraceableElementDTO[] = this.traceBySerialGridData.map(item => ({serialNumber: item.serialNum}));
                    this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                    let serialNum = '';
                    for (let i = 0; i < data.serialNumbers.length; i++) {
                        serialNum = data.serialNumbers[i];
                        let serialNumObj = {
                            "serialNum": serialNum
                        };
                        this.traceBySerialGridData.push(serialNumObj);
                        this.disOkRemoveSerialBtn = false;
                    }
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
            this.numberOfSn = this.traceBySerialGridData.length;
            this.disOkRemoveSerialBtn = this.numberOfSn == 0;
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
            let currentRow = GridHelper.gridGetRowIndexByKey(this.traceBySerialGrid.getGridInstance(), e.key);
            if (this.selectedRowIndex !== currentRow) {
                // gridSelectRows(this.traceBySerialGridContainer, e.key, false);
                e.component.selectRows([e.key], false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            //On grid data update this event is getting fired with null selected data
            if (e.selectedRowsData.length > 0) {
                let currentRow = GridHelper.gridGetRowIndexByKey(this.traceBySerialGrid.getGridInstance(), e.selectedRowsData[0]);
                if (this.selectedRowIndex !== currentRow) {
                    this.traceBySerialGrid.getGridInstance().saveEditData();
                    this.selectedRowIndex = GridHelper.gridGetRowIndexByKey(this.traceBySerialGrid.getGridInstance(), e.selectedRowsData[0]);
                }
                this.traceBySerialGridSelectedData = e.selectedRowsData[0].serialNum;
            } 
            if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                e.component.selectRowsByIndexes([this.selectedRowIndex]);
            }
        };
        
        gridConfig.onContentReady = (e) => {
            if(this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
                e.component.selectRowsByIndexes([0]);
                this.traceBySerialGridSelectedData = e.component.getSelectedRowsData()[0].serialNum;  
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
        if(this.tipSharedService.stateInfoService.getCurrentState().includes("/app/ipinspect/ipinspectident")) {
            this.processIPInitiate();
        } else {
            this.navigateToIdentTab(true);
        }

    }

    processIPInitiate() {
        // Validate inspection quantity before proceeding with initiation
        // Check data in domain.inspectDetails.ipRec (used by ipInspectIdent UI)
        let lotQty = 0;
        let workOrder = null;
        let stepQty = this.domain.stepQty;

        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec) {
            lotQty = this.domain.inspectDetails.ipRec.lotQty;
            workOrder = this.domain.inspectDetails.ipRec.workOrder;
        }

        // Try multiple sources for work order quantity
        if (!stepQty && this.domain.woInfo && this.domain.woInfo.orderQty) {
            stepQty = this.domain.woInfo.orderQty;
        }

        // Also check if stepQty is available in inspectDetails
        if (!stepQty && this.domain.inspectDetails && this.domain.inspectDetails.stepQty) {
            stepQty = this.domain.inspectDetails.stepQty;
        }

        // Perform validation: quantity cannot be 0 or exceed work order quantity
        if (lotQty === 0) {
            let warningMessage = this.getVariMessage("INSP_QTY_WARNING_IP_CREATE");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    // Focus on the lot quantity field if available
                    // The user needs to correct the quantity before proceeding
                }
            });
            return; // Prevent initiation if validation fails
        }

        // Validate that inspection quantity does not exceed work order quantity
        if (!isNullOrEmpty(workOrder) && stepQty && lotQty > stepQty) {
            // Bug 2559320: Use language variable for translator support
            // Check if language variable exists, otherwise use fallback
            let warningMessage = this.vari[0].IP_INSP_QTY_EXCEEDS_WO_QTY
                ? this.vari[0].IP_INSP_QTY_EXCEEDS_WO_QTY.replace("%1%", lotQty.toString()).replace("%2%", stepQty.toString())
                : `Inspection quantity (${lotQty}) exceeds the work order quantity (${stepQty}). Please adjust the inspection quantity before initiating.`;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return; // Prevent initiation if validation fails
        }

         TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.domain.processCodeByOperationStep = null;
            this.inspectionProcessCodeGridData = lodash.cloneDeep(this.domain.inspectDetails.processCodeRel);
            this.lockRecord(this.domain.inspectDetails.ipRec.ipsn);
            this.isInitiating =  true;
            this.setDataForNewRecord(true);
            this.loadHeaderAndLayout();
            this.getSerialNumbersData();
        });
    }

    loadIpTransactSerialNum() {
        if (this.domain.ipSelectRow && this.domain.ipSelectRow.ipsn > 0) {
            this.traceBySerialGridData = this.domain.ipDto.serialList ? [...this.domain.ipDto.serialList] : [];
        }       
    }

    createIpCancel(event: MouseEvent): void {
        if (event.button === 0) {
            this.preventIpTypeValiadtion = true;
            TipAttachmentBarComponent.cancelAttachmentBars(this.allCreateAttachmentBars).then(() => {
                this.isInitiating = false;
            });
        }
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById.get(element).isCustomElement) {
                let spec: any = {};
                spec.elementId = this.lookUpUIElementById.get(element).elementId;
                spec.isRequired = this.lookUpUIElementById.get(element).isRequired ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById.get(element).canFlowOver ? "T" : "F";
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
                    return Promise.resolve([]);;
                });
            } else {
                return Promise.resolve([]);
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
                if (!key.includes('ev2') && !key.includes('ev3') && this.lookUpUIElementById.get(+key)) {
                    let data: NcCustomElementDataDTO = {};
                    data.elementId = +key;
                    data.guiElementsFk = this.lookUpUIElementById.get(+key).guiElementsPk;
                    switch ( this.lookUpUIElementById.get(+key).elementType ) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[+key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[+key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[+key];
                            if (data.memoText != this.lookUpUIElementById.get(+key).memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById.get(+key).attachmentSettings && this.lookUpUIElementById.get(+key).attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById.get(+key).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[+key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[+key] ? dateToFrmtDateDetailed( frmtDateToDate(this.customElementData[+key], true )) : null;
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
                this.domain.setDeletionPerformed(true, this.domain.ipSelectRow.ipsn);
                let index = this.domain.ipInspectListGridData.findIndex( item => {
                    return item.ipsn == this.domain.ipSelectRow.ipsn;
                });
                if (index >= 0) {
                    this.domain.ipInspectListGridData.splice(index, 1);
                }
                let visibleIndex = this.domain.currentIpGridResults.findIndex( item => {
                    return item.ipsn == this.domain.ipSelectRow.ipsn;
                });
                if (visibleIndex >= 0) {
                    this.domain.currentIpGridResults.splice(visibleIndex, 1);
                }

                this.domain.dispatchEvent("RECORD_REFRESHED");
                if (this.domain.currentIpGridResults.length) {
                    this.domain.currentIpRecordIndex--;
                    this.domain.ipSelectRow = this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
                    this.domain.dispatchEvent("IP_RECORD_CHANGED");
                } else {
                    this.domain.currentIpRecordIndex = 0;
                    this.domain.ipSelectRow = null;
                    this.domain.inspectDetails = {};
                    this.domain.inspectDetails.ipRec = {};
                    this.navigateToListTab();
                }
            }
        });
    }

    setRecord(record) {
        this.domain.ipSelectRow = record;
    }

    stepOrderFindFormGridClickOK(selectedRow) {
        if (selectedRow.length > 0 && selectedRow[0].workOrder) {
            this.newRec.stepOrder = selectedRow[0].stepOrder;
            this.newRec.operationCode = selectedRow[0].operationCode;
            this.newRec.stepOrderSub = selectedRow[0].stepOrderSub;
            if ( this.newRec && (this.newRec.lotQty == 0 || this.newRec.lotQty == null) ) {
                this.newRec.lotQty = selectedRow[0].stepQty;
            } else if (this.newRec && this.newRec.lotQty && selectedRow[0].stepQty && (this.newRec.lotQty > selectedRow[0].stepQty)) {
                this.newRec.lotQty = selectedRow[0].stepQty;
            }
            if (this.newRec && this.newRec.lotQty) {
                this.setStepQty(this.newRec.lotQty);
            }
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

    getDefaultRepoprtLayoutOption(): string {
        let typeCode = this.getIPType(this.domain?.ipSelectRow?.typeCode);
        return typeCode?.defaultReportLayout === "A" ? "abbreviatedSummeryReport" : "standardInspectionReport";
    }

    openReportModal() {
        this.disableIncludeInspectionCriteria = false;
        this.disableIncludeDetailedManagementResult = false;
        this.disableMeasurements = true;
        this.processReport = {
            'reportOption':                    'selectedCurIp',
            'reportLayout':                    this.getDefaultRepoprtLayoutOption(),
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

    async downloadReport(type): Promise<void> {
        if (type == 'Report' && this.isReportRequestValid()) {
            const params = await this.prepParamsForReport();
            const listContainer = (params.reportOption != "listOfAllIp") ? "ipsnList" : null;
            this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'ip/generateReport', fields: params, listContainer: listContainer});
        }
    }

    isReportRequestValid(): boolean {
        const reportOption = this.processReport.reportOption;
        const isPrintCurrentRecord = reportOption == "selectedCurIp";
        const isPrintSelectedRecords = reportOption == "selectedIp";
        const isPrintAllRecords =
            reportOption == "allIpInCq" ||
            reportOption == "listOfAllIp";
        const noCurrentRecord = !this.domain?.ipSelectRow?.ipsn;
        const noSelectedRows = !this.domain?.gridStateInfo?.allSelectedRows?.length;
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

    async emailReport() {
        const emailParams = await this.prepParamsForReport();
        const listContainer = (emailParams.reportOption != "listOfAllIp") ? "ipsnList" : null;
        this.tipEmailReportComponent.openEmailReport({emailClass: "IpReportRequestDTO", emailParams: emailParams, listContainer: listContainer});
    }

    async prepParamsForReport(): Promise<IpReportRequestDTO> {
        let ipsnList = [];
        if (this.processReport.reportOption === "selectedCurIp") {
            if (!this.domain.ipSelectRow) {
                return;
            }
            ipsnList.push(this.domain.ipSelectRow.ipsn);
        } else if ( this.processReport.reportOption === "selectedIp") {
            let selectedRows = this.domain.gridStateInfo?.allSelectedRows;
            ipsnList = selectedRows.map(item => item.rowData.ipsn);
        } else {
            if (this.domain.lastQuery) {
                await this.loadListForIpReportDownload(this.domain.lastQuery, undefined, true);
                ipsnList = this.domain.ipListForDownload.map(item => item.ipsn);
            }
        }
        let params: IpReportRequestDTO = {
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

    async loadListForIpReportDownload(params: QueryBuilderQueryType, qsource?: QuerySourceType, downloadReport?: boolean) {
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
            
            return firstValueFrom(this.angularDataService.queryIPInspectList(params).pipe(
                map(res => res.body)
            )).then((response)=>{
                if(response){
                    if (response.message && response.messageType != "INFO") {
                        this.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return Promise.resolve({
                            "data":       [],
                            "totalCount": 0
                        });
                    } else {
                        if (response.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        if (downloadReport) {
                            this.domain.ipListForDownload = response.records;
                        }
                        return Promise.resolve({
                            "data": response.records,
                            "totalCount": response.totalCount
                        });
                    }
                }
            });         
        }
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
            superOnContentReady(e);
            let dataGrid = e.component;

            if (this.keyDataList.length > 0) {
                let filter = dataGrid.getCombinedFilter();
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
        gridConfig.onEditingStart = (e) => {
            this.currentSelectedKeyData = e.data;
            this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.data.riTransactPk);
            this.changeSelectedKeyData();

        }
        gridConfig.onRowUpdated = () => {
            this.keyDataModified = true;
        };
        return gridConfig;
    }

    changeSelectedKeyData() {
        let dataGrid = this.keyDataGridComponent.getGridInstance();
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
                } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    modifyKeyDataCancel() {
        this.unlockIP(false);
    }

    modifyKeyDataClickOk() {
        hideModal(this.modifyKeyDataModal.nativeElement);
        let dataGrid = this.keyDataGridComponent.getGridInstance();
        dataGrid.saveEditData().then( () => {
            let params: IpModifyKeyDataRequestDTO = {
                "serialNums": this.keyDataList
            };
            this.ipInspectService.updateIpKeyData(params).subscribe( result => {  
                let data = result;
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

    skipLotModalSkipClicked() {
        this.domain.ipDto.ipSkipLotRecord = this.ipSkipLotRecordActual;
        this.skipLotModalContinueClicked();
    }

    skipLotModalContinueClicked() {
        this.domain.isSkipDone = true;
        this.continueSaveNewIpRecord();
    }

    ncWorkFlowHoldStatusPromptOkClicked() {
        let flag = $('#ipCreateModal').is(':visible');
        if (!flag) {
            this.domain.ncHoldStatusWorkflow = true;
        }
        if (!flag && this.tipSharedService.stateInfoService.stateInfo.currentState.includes("/app/ipinspect/ipinspectident")) {
            this.domain.dispatchEvent('IP_RECORD_CHANGED');
        }
        setTimeout(() => {
            this.findFormLoaded.ncWorkflow = false;
        }, 0);
    }

    startStampClickEvent(element) {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.angularDataService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                    this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    updateIpTabUrls(fromSfe: boolean = false): void {
        this.ipTabUrlMap.set("ipListing", fromSfe ? "/app/shopfloorexecution/sfeipinspect/sfeipinspectlist" : "/app/ipinspect/ipinspectlist"); 
        this.ipTabUrlMap.set("ipIdentification", fromSfe ? "/app/shopfloorexecution/sfeipinspect/sfeipinspectident" : "/app/ipinspect/ipinspectident"); 
        this.ipTabUrlMap.set("ipInspection", fromSfe ? "/app/shopfloorexecution/sfeipinspect/sfeipinspectinspect" : "/app/ipinspect/ipinspectinspect"); 
        this.ipTabUrlMap.set("ipResult", fromSfe ? "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult" : "/app/ipinspect/ipinspectresult"); 
    }

    navigateToIpTab(tabKey: string): void {
        const stateUrl = this.ipTabUrlMap.get(tabKey);
        if (stateUrl) {
            const routePath = stateUrl;
            this.navigate([routePath]);
        }
    }

    showReversalCommentModalAndChangeStatus() {
        this.documentReversalCommentModel = "";
        this.documentReversalAskComments = this.getIPType(this.domain.ipSelectRow.typeCode).ipTypeExt.promptUserForComInpRev === 'T';
        showModal('#ipDocumentReversalMess');
    }

    isReversalCommentValid() {
        return this.documentReversalCommentModel && this.documentReversalCommentModel.replace(/(<([^>]+)>)/ig, '').trim();
    }

    documentReversalClickOk() {
        let reversalComment = this.documentReversalCommentModel;
        if (this.getIPType(this.domain.ipSelectRow.typeCode).ipTypeExt.promptUserForComInpRev === 'T') {
            if (this.getIPType(this.domain.ipSelectRow.typeCode).ipTypeExt.forceReversalComment === 'T' && !this.isReversalCommentValid()) {
                this.tipSharedService.messageDialogBoxService.show("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(()=>{
                        this.documentReversalCommentsContainer.instance.focus();
                    });
                return;
            } else {
                hideModal('#ipDocumentReversalMess');
            }
        } else {
            hideModal('#ipDocumentReversalMess');
        }
        if(!this.isReversalCommentValid()) {
            reversalComment = "";
        }
        this.statusChange(this.changeStatusTo, reversalComment);
    }
    
    documentReversalClickRestore() {
        this.documentReversalCommentModel = "";
    }
    
    setEditorConfigDocRev(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentReversalCommentsContainer, editorConfig);
    }

    isEditClosedCommentValid() {
        return this.documentEditClosedCommentModel && this.documentEditClosedCommentModel.replace(/(<([^>]+)>)/ig, '').trim();
    }

    showEditClosedCommentModal() {
        this.documentEditClosedCommentModel = "";
        showModal('#ipDocumentEditClosedMess');
    }

    documentEditClosedClickOk() {
        if(this.isEditClosedCommentValid()) {
            this.domain.editClosedComment = this.documentEditClosedCommentModel;
            hideModal('#ipDocumentEditClosedMess');
            this.domain.dispatchEvent('IP_RECORD_SAVE');
        }
    }

    documentEditClosedClickRestore() {
        this.documentEditClosedCommentModel = "";
    }

    setEditorConfigDocEdit(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentEditClosedCommentsContainer, editorConfig);
    }

    isSerialNumberExceedsLotQty(existingTrcBySrDataLen: number, newlyAddedDataLen: number) : boolean {
        if (existingTrcBySrDataLen + newlyAddedDataLen <= +this.newRec.lotQty) {
            return false;
        } else {
            return true;
        } 
    }

    canClickDone(): boolean {
        return Boolean(this.domain.stateToReturn);
    }

    onDoneClick() {
        if (this.domain.stateToReturn) {
            const routePath = this.domain.stateToReturn;
            this.navigate([routePath], {"sessionSn": this.domain.sessionSn});
            this.domain.stateToReturn = null;
            this.domain.ipsn = null;
            this.domain.ipSelectRow = null;
            this.domain.sessionSn = null;
        }
    }

    navigateToLinkedDocument(row: NonconformanceListDTO) {
        let ncsn = getSnFromNumber(row.ncnumber);
        if (ncsn) {
            hideModal(this.historyModal.nativeElement);
            setTimeout(() => {
                this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": ncsn, "isHistoryModalOpen": true });
            }, 0);
        }
    }
    
    twoPaneCanceled(): void {
        if (this.ipCreationResolveFunc) {
            this.ipCreationResolveFunc();
        }
    }

    traceBySerialCancel(): void {
        this.traceBySerialGridData = this.domain.ipDto.serialList ? [...this.domain.ipDto.serialList] : [];
        this.numberOfSn = this.traceBySerialGridData.length;
    }

    hidden(): boolean {
        return  this.tipSharedService.stateInfoService.getCurrentState() == '/app/ipinspect/ipinspectlist';
     }

    navigationClicked(data): void {
        this.selectGridRow(data);
    }

    selectGridRow(data): void {
        if (data.index > -1) {
            this.domain.currentIpRecordIndex = data.index;
            this.setRecord(this.domain.getListGridHeaderPageResults()[data.index]);
            if (!this.tipSharedService.stateInfoService.getCurrentState().includes('ipinspectlist')) {
                this.domain.dispatchEvent("IP_RECORD_CHANGED");
            }
        }
    }

    getStatus() {
        let state = this.stateInfoService.getCurrentState();
        if(!state.includes("ipinspectlist")) {
          return this.domain.inspectDetails?.ipRec?.inspStatus ?  this.domain.ipStatus.get(this.domain.inspectDetails.ipRec.inspStatus)
                 : this.domain.ipStatus.get(this.domain.ipSelectRow?.inspStatus)
        } 
        return this.domain.ipStatus.get(this.domain.ipSelectRow?.inspStatus);
    }
}
