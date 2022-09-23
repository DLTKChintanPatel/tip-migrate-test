// LINT_TAG FD74F81F3995005031E6E5FAAE531A4433696397E22CC8061F081FEFCDAFE748
'use strict';
import $log from 'hlog';

import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import lodash from 'lodash';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import Enums from '../enums';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { makeModalResizableAndDraggable, showModal, hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { frmtDateToDate, dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model';
import { NonconformanceDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model';
import { CreateMultiNcDTO } from 'src/sm_client/app/common/dataservice/dto/createMultiNcDTO.model';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import { SimpleCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/simpleCodeRequestDTO.model';
import { DispositionCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/dispositionCodeResponseDTO.model';
import { GCauseCodes } from 'src/sm_client/app/common/dataservice/domain/gCauseCodes.model';
import { GDefectCodeFromProcessCodeAndDefLocRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDefectCodeFromProcessCodeAndDefLocRequestDTO.model';
import { GDefectCodesListDTO } from 'src/sm_client/app/common/dataservice/dto/gDefectCodesListDTO.model';
import { HttpResponse } from '@angular/common/http';
import { GDefectCodes } from 'src/sm_client/app/common/dataservice/domain/gDefectCodes.model';
import { PurchasingDetailReceipt } from 'src/sm_client/app/common/dataservice/domain/purchasingDetailReceipt.model';
import { PurchasingDetailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailRequestDTO.model';
import { WorkCenterListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workCenterListRequestDTO.model';
// import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';
import { LoginIdFindFormComponent } from "../findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { PartNumberFindFormComponent } from "../findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { FactoryFindFormComponent } from "../findFormAngular/factoryFindForm/factoryFindForm.component";
import { LocationFindFormComponent } from "../findFormAngular/locationFindForm/locationFindForm.component";
import { ProjectFindFormComponent } from "../findFormAngular/projectFindForm/projectFindForm.component";
import { WorkOrderFindFormComponent } from "../findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { OperationFindFormComponent } from "../findFormAngular/operationFindForm/operationFindForm.component";
import { WorkCenterFindFormComponent } from "../findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { ProgramFindFormComponent } from "../findFormAngular/programFindForm/programFindForm.component";
import { ContractFindFormComponent } from "../findFormAngular/contractFindForm/contractFindForm.component";
import { ReceiverFindFormComponent } from "../findFormAngular/receiverFindForm/receiverFindForm.component";
import { SupplierFindFormComponent } from "../findFormAngular/supplierFindForm/supplierFindForm.component";
import { CommodityFindFormComponent } from "../findFormAngular/commodityFindForm/commodityFindForm.component";
import { CustomerFindFormComponent } from "../findFormAngular/customerFindForm/customerFindForm.component";
import { ManufacturerFindFormComponent } from "../findFormAngular/manufacturerFindForm/manufacturerFindForm.component";
import { PartCriticalityFindFormComponent } from "../findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component";
import { PoNumberFindFormComponent } from "../findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { ProcessFindFormComponent } from "../findFormAngular/processFindForm/processFindForm.component";
import { BinLocationFindFormComponent } from '../findFormAngular/binLocationFindForm/binLocationFindForm.component';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { SfeWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model';
import { GItemMaster } from 'src/sm_client/app/common/dataservice/domain/gItemMaster.model';
import { GProject } from 'src/sm_client/app/common/dataservice/domain/gProject.model';
import { FindFormCustomerResponseDTO } from 'src/sm_client/app/common/dataservice/dto/FindFormCustomerResponseDTO.model';
import { RiRecord } from 'src/sm_client/app/common/dataservice/domain/riRecord.model';
import { RiPoLineItemDTO } from 'src/sm_client/app/common/dataservice/domain/riPoLineItemDTO.model';
import { GLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gLocationCodes.model';
import { BinLocationDTO } from 'src/sm_client/app/common/dataservice/domain/binLocationDTO.model';
import { GWorkCenter } from 'src/sm_client/app/common/dataservice/domain/gWorkCenter.model';
import { GFactoryCode } from 'src/sm_client/app/common/dataservice/domain/gFactoryCode.model';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import { GManufacturer } from 'src/sm_client/app/common/dataservice/domain/gManufacturer.model';
import { FindSupplierRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/findSupplierRecordDataDTO.model';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/gProcessCode.model';

@Component({
    selector: 'tip-copy-multi-nc-form',
    templateUrl: './copyMultiNcForm.html'
})
export class CopyMultiNcFormComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Input() parentScope: any;
    @Output() onCancelClicked = new EventEmitter<any[]>();
    name: string;
    dataService: DataService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    vari: any;
    thisScope: CopyMultiNcFormComponent;
    fromModuleScreen: string;
    enums: Enums;
    @ViewChild('copyMultiNcModal') copyMultiNcModal: ElementRef;
    @ViewChild('copyMultiNcWarningMess') copyMultiNcWarningMess: ElementRef;
    @ViewChild('copy_Entry') copyEntry: ElementRef;
    @ViewChild('copyMultiNcYesNoWarnMess') copyMultiNcYesNoWarnMess: ElementRef;
    @ViewChild('purchasingDetailModal2') purchasingDetailModal2: ElementRef;
    @ViewChild('copyMultiNcListGrid') copyMultiNcListGrid: GridComponent;
    @ViewChild('copyMultiNcListLineGrid') copyMultiNcListLineGrid: GridComponent;
    @ViewChild('purchasingDetailGrid') purchasingDetailGrid: GridComponent;
    @ViewChild("descriptionEditor") descriptionEditor: DxHtmlEditorComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent: WorkOrderFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;
    @ViewChild(ReceiverFindFormComponent) receiverFindFormComponent: ReceiverFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(CommodityFindFormComponent) commodityFindFormComponent: CommodityFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent;
    @ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;
    @ViewChild(PartCriticalityFindFormComponent) partCriticalityFindFormComponent: PartCriticalityFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent: PoNumberFindFormComponent;
    @ViewChild(ProcessFindFormComponent) processFindFormComponent: ProcessFindFormComponent;
    @ViewChild(BinLocationFindFormComponent) binLocationFindFormComponent: BinLocationFindFormComponent;

    cmnfMainGrid: any;
    cmnfLineGrid: any;
    copyMultiNcListGridContainer: string;
    copyMultiNcListLineGridContainer: string;
    copyMultiNcListGridConfig: TipGridConfig<any>;
    copyMultiNcListLineGridConfig: TipGridConfig<any>;
    readyToExit: boolean;
    purchasingDetailGridContainer: string;
    purchasingDetailGenericName: string;
    purchasingDetailGridConfig: TipGridConfig<any>;
    workOrderMRUValues: any[];
    partNumberMRUValues: any[];
    customerNumberMRUValues: any[];
    receiverNumberMRUValues: any[];
    workCenterMRUValues: any[];
    supplierMRUValues: any[];
    ncCounter = 1;
    newNcList: any[];
    typeCodeList: any[];
    newNcListLines: Map<any, any>;
    cmnfListIdx: number;
    newNc: any;
    newNcLines: any[];
    redBorder = {};
    cmnfSelectedRow: any;
    changed: boolean;
    userAcceptedAllWarnings: boolean;
    pheight: any;
    ncDateCreat: any;
    dueDate: any;
    idDisplayMap: Map<string, string>;
    wh: number;
    domain: any;
    processCodeList: any;
    typeCode: NcTypeExtDTO;
    lastType: string;
    useDisToTypRel: string;
    dispCodeList: DispositionCodeResponseDTO[];
    useCcToTypeRel: string;
    causeCodeList: GCauseCodes[];
    defectUse: string;
    lastDefectUse: string;
    defRes: Observable<HttpResponse<GDefectCodesListDTO>>;
    useDefToTypRel: string;
    warningMessage: string;
    defectCodeList: GDefectCodes[];
    focusId: string;
    validData: boolean;
    savedDataWarningMsgs: string[];
    yesnoChoice: string;
    cmnfCurrentLines: any;
    purchasingDetailsData: PurchasingDetailReceipt[];
    operationFindFormParams: any;


    // @ViewChild('approvalLoginIds') approvalLoginIds: ElementRef;
    // @ViewChild('documentsListGrid') documentsListGrid: GridComponent;
    // @ViewChild("actionHistTextEditor") actionHistTextEditorComponent: DxHtmlEditorComponent;

    constructor(private tipSharedService: TipSharedService) {
        $log.info("CopyMultiNcFormController constructor");
        $log.info("CopyMultiNcFormController end of constructor");
    }

    ngOnInit(): void {
        this.thisScope = this;
        this.name = 'copyMultiNcForm';
        this.dataService = this.tipSharedService.dataService;
        this.angularDataService = this.tipSharedService.angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.enums = new Enums();

        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList("receiverNumberMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.enums = new Enums();
        this.copyMultiNcListGridContainer = 'copyMultiNcListGridContainer';
        this.copyMultiNcListLineGridContainer = 'copyMultiNcListLineGridContainer';
        this.ncCounter = 1;
        this.newNcList = [];
        this.typeCodeList = [];
        this.newNcListLines = new Map();
        this.cmnfListIdx = -1;
        this.newNc = {};
        this.newNcLines = [];
        this.newNcLines[0] = {};
        this.redBorder = {};
        this.newNc.isCopy = false;
        this.typeCode = {};
        this.operationFindFormParams = {};

        this.cmnfSelectedRow = null;
        this.changed = false;
        this.userAcceptedAllWarnings = false;
        this.pheight = {
            'height': '500px',
            'overflow': 'auto'
        };
        this.ncDateCreat = null;
        this.dueDate = null;
        $log.info("CopyMultiNcFormController mid constructor");

        // cmnf = this;
        //this.buildHeight();

        $log.info("CopyMultiNcFormController end of constructor");
    }

    ngAfterViewInit(): void {
        this.setDefaultNcData();
        this.buildIdDisplayMap();
        this.setEditorConfig();

        makeModalResizableAndDraggable(this.copyMultiNcModal.nativeElement);
    }

    // buildHeight() {
    //     try {
    //         $log.info("buildHeight w", this.w);
    //     } catch (e) {
    //         $log.info("buildHeight error", e);
    //     }
    //     //this.pheight = "{'height': '" + (w.innerHeight - 100) + "px'}";
    //     $log.info("pheight", this.pheight);
    // }

    cmnfInitialize() {
        $log.info("cmnfInitialize");
        this.domain = this.parentScope.domain;

        this.typeCodeList = this.domain.typeCodeList;
        if (!this.typeCodeList) {
            let params: NcTypeRequestDTO = {};
            params.businessUnit = this.userData.businessUnit;
            params.modLinkFrom = "";
            params.typeSrClass = "";
            this.angularDataService.getNcTypeList(params)
                .pipe(map(response => response.body)).subscribe(data => {
                    $log.info("getNcTypeList", data);
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal(this.copyMultiNcWarningMess.nativeElement);
                    } else {
                        this.domain.typeCodeList = data.ncTypeList;
                        this.typeCodeList = data.ncTypeList;
                    }
                });
        }
        this.processCodeList = this.domain.processCodeList;
        if (!this.processCodeList) {
            this.angularDataService.getSrProcessCodes()
                .pipe(map(response => response.body)).subscribe(data => {
                    $log.info("getSrProcessCodes", data);
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal(this.copyMultiNcWarningMess.nativeElement);
                    } else {
                        this.domain.processCodeList = data.processCodesList;
                        this.processCodeList = data.processCodesList;
                    }
                });
        }

        let h = Math.round((this.wh - 180) * .75) + 'px';
        this.pheight = {
            'height': h,
            'overflow': 'auto'
        };
        $log.info("pheight", this.pheight);
    }

    buildIdDisplayMap() {
        this.idDisplayMap = new Map();
        this.idDisplayMap.set("binLocationCode", "BIN_LOC_CODE");
        this.idDisplayMap.set("causeCode", "CAUSE_CODE");
        this.idDisplayMap.set("customerNumber", "CUSTOMER");
        this.idDisplayMap.set("defectCode", "DEFECT_CODE");
        this.idDisplayMap.set("defectQty", "DEFECT_QTY");
        this.idDisplayMap.set("description", "NONCONFORMANCE_DESCRIPTION");
        this.idDisplayMap.set("disposition", "PREDISPOSITION");
        this.idDisplayMap.set("dueDate", "DATE_DUE");
        this.idDisplayMap.set("lineQty", "LINE_QUANTITY");
        this.idDisplayMap.set("lotNumber", "LOT_CODE");
        this.idDisplayMap.set("manufacturer", "MANUFACTURER");
        this.idDisplayMap.set("ncContract", "CONTRACT");
        this.idDisplayMap.set("ncDateCreat", "DATE_CREATED");
        this.idDisplayMap.set("ncDrawNum", "DRAWING_NUMBER");
        this.idDisplayMap.set("ncDrawRev", "DRAWING_REVISION");
        this.idDisplayMap.set("ncEndItemSn", "END_ITEM_SN");
        this.idDisplayMap.set("ncFactoryCode", "FACTORY_CODE");
        this.idDisplayMap.set("ncInspector", "AUTHOR");
        this.idDisplayMap.set("ncLetter", "NC_LETTER");
        this.idDisplayMap.set("ncLn", "PO_LINE_NUMBER");
        this.idDisplayMap.set("ncLocation", "LOCATION_CODE");
        this.idDisplayMap.set("ncLotQty", "LOT_QTY");
        this.idDisplayMap.set("ncPn", "PART_NUMBER");
        this.idDisplayMap.set("ncPnRev", "PART_REVISION");
        this.idDisplayMap.set("ncPo", "PO");
        this.idDisplayMap.set("ncPriority", "PRIORITY_RATING");
        this.idDisplayMap.set("ncProgramcode", "PROGRAM_CODE");
        this.idDisplayMap.set("ncProject", "PROJECT");
        this.idDisplayMap.set("ncQtyInsp", "QUANTITY_INSPECTED");
        this.idDisplayMap.set("ncQtyNc", "QTY_NC");
        this.idDisplayMap.set("ncRecNum", "RECEIVER_NUMBER");
        this.idDisplayMap.set("ncReferenceDoc", "REFERENCE_DOCUMENT");
        this.idDisplayMap.set("ncSummary", "SUMMARY");
        this.idDisplayMap.set("ncSupPn", "SUPPLIER_PART_NUMBER");
        this.idDisplayMap.set("ncSupplier", "SUPPLIER");
        this.idDisplayMap.set("ncType", "NC_TYPE");
        this.idDisplayMap.set("ncTypeRev", "TYPE_REV");
        this.idDisplayMap.set("ncWhoResp", "ASSIGNED_TO");
        this.idDisplayMap.set("ncnumber", "NC_NUMBER");
        this.idDisplayMap.set("ncsn", "NCSN");
        this.idDisplayMap.set("operationCode", "OPERATION");
        this.idDisplayMap.set("processCode", "PROCESS_CODE");
        this.idDisplayMap.set("workCenter", "WORK_CENTER");
        this.idDisplayMap.set("workOrder", "WORK_ORDER");
    }

    lookupTypeCode(tc) {
        let tempType = this.typeCodeList.find((e) => {
            return e.typeCode == tc;
        });
        if (tempType && tempType != this.typeCode) {
            this.typeCode = tempType;
            $("#ncType").val(this.typeCode.typeCode);
            $("#ncTypeRev").val(this.typeCode.typeRev);

            this.ncTypeChanged();
        }
    }

    setDefaultNcData() {
        this.newNc.ncsn = this.ncCounter + '-TBD';
        $("#ncsn").val(this.newNc.ncsn);

        this.newNc.ncnumber = 'NEW';
        this.newNc.ncStatus = 'NEW';
        this.ncDateCreat = null;
        this.dueDate = null;
        if (!this.newNc.ncWhoResp) {
            this.newNc.ncWhoResp = this.userData.loginId;
        }
        this.newNc.ncInspector = this.userData.loginId;
        for (let i = 0; i < this.newNcLines.length; i++) {
            this.newNcLines[i].ncsn = this.newNc.ncsn;
        }
        if (!this.newNcLines[0].ncLetter) {
            this.newNcLines[0].ncLetter = 'A';
        }
    }

    ncTypeChanged() {
        this.newNc.ncType = this.typeCode.typeCode;
        this.newNc.ncTypeRev = this.typeCode.typeRev;
        this.setChanged();
        //list
        // disposition
        if (this.typeCode.useDisToTypRel != this.useDisToTypRel ||
            (this.lastType != this.newNc.ncType && this.typeCode.useDisToTypRel == 'T')) {
            let params: SimpleCodeRequestDTO = {};
            params.loginid = this.userData.loginId;
            params.businessUnit = this.userData.businessUnit;
            params.useRelation = this.typeCode.useDisToTypRel;
            params.typeCode = this.newNc.ncType;
            this.angularDataService.nonconformanceDispositionCodes(params)
                .pipe(map(response => response.body)).subscribe(data => {
                    $log.info("nonconformanceDispositionCodes", data);
                    if (data[0].message) {
                        this.warningMessage = this.getVariMessage(data[0].message);
                        showModal(this.copyMultiNcWarningMess.nativeElement);
                    } else {
                        this.dispCodeList = data;
                    }
                });
            this.useDisToTypRel = this.typeCode.useDisToTypRel;
        }
        // cause code
        if (this.typeCode.useCcToTypeRel != this.useCcToTypeRel ||
            (this.lastType != this.newNc.ncType && this.typeCode.useCcToTypeRel == 'T')) {
            let params: SimpleCodeRequestDTO = {};
            params.loginid = this.userData.loginId;
            params.businessUnit = this.userData.businessUnit;
            params.useRelation = this.typeCode.useCcToTypeRel;
            params.typeCode = this.newNc.ncType;
            this.angularDataService.getCauseCodesForNcType(params)
                .pipe(map(response => response.body)).subscribe(data => {
                    $log.info("getCauseCodesForNcType ", data);
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal(this.copyMultiNcWarningMess.nativeElement);
                    } else {
                        this.causeCodeList = data.causeRecordList;
                    }
                });
            this.useCcToTypeRel = this.typeCode.useCcToTypeRel;
        }
        // defect code
        if (this.typeCode.useFactoryToDef == 'T') {
            this.defectUse = "useFactoryToDef";
        } else if (this.typeCode.useDefectLocRel == 'T') {
            this.defectUse = "useDefectLocRel";
        } else if (this.typeCode.useProcessToDefect == 'T') {
            this.defectUse = "useProcessToDefect";
        } else if (this.typeCode.useDefToTypRel == 'T') {
            this.defectUse = "useDefToTypRel";
        } else {
            this.defectUse = "";
        }
        if (this.defectUse !== this.lastDefectUse) {
            let params: GDefectCodeFromProcessCodeAndDefLocRequestDTO = {};
            params.businessUnit = this.userData.businessUnit;
            switch (this.defectUse) {
                case "useFactoryToDef":
                    params.factoryCode = this.newNc.factoryCode;
                    this.defRes = this.angularDataService.getDefectCodeBasedOnFactoryForNc(params);
                    break;
                case "useDefectLocRel":
                    params.defectLocation = this.newNcLines[0].defectLocation;
                    this.defRes = this.angularDataService.getDefectCodeBasedOnDefLocationForNc(params);
                    break;
                case "useProcessToDefect":
                    params.processCode = this.newNc.processCode;
                    this.defRes = this.angularDataService.getDefectCodesBasedOnProcCodeForNc(params);
                    break;
                case "useDefToTypRel": // flows into default
                default:
                    let request: SimpleCodeRequestDTO = {};
                    request.loginid = this.userData.loginId;
                    request.useRelation = this.typeCode.useDefToTypRel;
                    request.typeCode = this.newNc.ncType;
                    this.defRes = this.angularDataService.getDefectCodeBasedOnType(params);
                    this.useDefToTypRel = this.typeCode.useDefToTypRel;
                    break;
            }
            this.lastDefectUse = this.defectUse;
        } else if (this.defectUse == "useDefToTypRel" &&
            (this.typeCode.useDefToTypRel != this.useDefToTypRel ||
                (this.lastType != this.newNc.ncType && this.typeCode.useDefToTypRel == 'T'))) {
            let params: SimpleCodeRequestDTO = {};
            params.businessUnit = this.userData.businessUnit;
            params.useRelation = this.typeCode.useDefToTypRel;
            params.typeCode = this.newNc.ncType;
            this.defRes = this.angularDataService.getDefectCodeBasedOnType(params);
            this.useDefToTypRel = this.typeCode.useDefToTypRel;
        }
        this.defRes.pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal(this.copyMultiNcWarningMess.nativeElement);
            } else {
                this.defectCodeList = data.defectCodeList;
            }
        });
    }

    setChanged() {
        this.changed = true;
    }

    canCopy() {
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.allowCopyNc == 'T') {
            if (this.changed) {
                return false;
            }
            if (this.newNcList.length === 0 || this.domain.pwAdmin.allowMultipleNc == 'T') {
                return true;
            }
        }
        return false;
    }

    canCreate() {
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.allowMultipleNc == 'T' && !this.changed) {
            return true;
        }
        return false;
    }

    isPurchasingDetailEnabled() {
        return this.domain && this.domain.pwAdmin && this.domain.pwAdmin.allowViewPurchDetailsBtn == 'T';
    }

    createNc() {
        this.ncCounter++;
        this.newNc = {};
        this.newNcLines = [];
        this.newNcLines[0] = {};
        this.newNc.isCopy = false;
        this.setDefaultNcData();
        this.typeCode = null;
        this.userAcceptedAllWarnings = false;
        this.changed = false;
        this.redBorder = {};
        this.copyEntry.nativeElement.click();

    }

    buildMessageString(key) {
        let str = this.lang.ENTER_VALID_VARIABLE;
        let displayKey = this.idDisplayMap.get(key);
        displayKey = (displayKey ? displayKey : key);
        let repStr = this.getVariMessage(displayKey);
        return str.replace("%1%", repStr);
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;
            this.redBorder = {};

            let errors = JSON.parse(message);
            let errorMsg = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    this.validData = false;
                    // Have to handle FORCE_MATCHING_PART differently
                    if (key == 'ncRcvrWoPn') {
                        errorMsg = this.lang.RCVR_WO_PN_ERROR;
                        this.focusId = 'workOrder';
                    } else {
                        this.redBorder[key] = true;
                        errorMsg += this.buildMessageString(key) + '\n';
                        if (this.focusId == "") {
                            this.focusId = key;
                        }
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                showModal(this.copyMultiNcWarningMess.nativeElement);
            } else {
                // If there are Warnings, user must accept them to continue
                if (isObjectNullOrEmpty(this.savedDataWarningMsgs)) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            // Have to handle FORCE_MATCHING_PART differently
            this.focusId = key;
            if (key == 'ncRcvrWoPn') {
                this.warningMessage = this.lang.RCVR_WO_PN_WARN;
            } else {
                this.warningMessage = this.buildMessageString(key);
            }
            //
            this.yesnoChoice = 'message';
            showModal(this.copyMultiNcYesNoWarnMess.nativeElement);
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveToList();
            return true;
        }
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            if (this.focusId == 'ncRcvrWoPn') {
                this.focusId = 'workOrder';
            }

            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    clickWarningOk() {
        this.doFocus();
    }

    canDelete() {
        if (this.newNcList.length > 0 && this.cmnfListIdx >= 0 && !this.changed) {
            return true;
        }
        return false;
    }

    canSaveOrCancel() {
        if (this.changed) {
            return true;
        }
        return false;
    }

    cancelChangesWarn() {
        this.warningMessage = this.lang.CANCEL_CHANGES;
        this.yesnoChoice = 'cancel';
        showModal(this.copyMultiNcYesNoWarnMess.nativeElement);
    }

    cancelChanges() {
        // when cancel x is clicked
        let ncsn = this.newNc.ncsn;
        let idx = this.newNcList.findIndex((e) => {
            return e.ncsn == ncsn;
        });
        if (idx > -1) {
            this.selectNewNcListGridRow(idx);
        } else {
            this.ncCounter = ncsn - 1;
            this.createNc();
        }
        this.changed = false;
        this.redBorder = {};
    }

    buildNonconformanceDTO(row, lineArr) {
        let params: NonconformanceDTO = {};
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;
        params.ncsn = 0;
        params.ncnumber = row.ncnumber;
        params.ncType = row.ncType;
        params.ncTypeRev = row.ncTypeRev;
        params.ncStatus = row.ncStatus;
        params.ncWhoResp = row.ncWhoResp;
        params.ncInspector = row.ncInspector;
        params["dueDate"] = row.dueDate ? dateToFrmtDate(row.dueDate) : null;
        params.workOrder = row.workOrder;
        params.ncPn = row.ncPn;
        params.ncPnRev = row.ncPnRev;
        params.ncContract = row.ncContract;
        params.ncProject = row.ncProject;
        params.ncPriority = row.ncPriority;
        params.ncSummary = row.ncSummary;
        params.customerNumber = row.customerNumber;
        params["lotNumber"] = row.lotNumber;
        params["ncEndItemSn"] = row.ncEndItemSn;
        params.ncRecNum = row.ncRecNum;
        params.ncPo = row.ncPo;
        params.ncLn = row.ncLn;
        params.ncLocation = row.ncLocation;
        params.binLocationCode = row.binLocationCode;
        params.workCenter = row.workCenter;
        params.ncFactoryCode = row.ncFactoryCode;
        params.ncLotQty = row.ncLotQty;
        params.ncQtyInsp = row.ncQtyInsp;
        params.ncQtyNc = row.ncQtyNc;
        params.operationCode = row.operationCode;
        params.manufacturer = row.manufacturer;
        params.ncSupplier = row.ncSupplier;
        params.ncSupPn = row.ncSupPn;
        params.ncDrawNum = row.ncDrawNum;
        params.ncDrawRev = row.ncDrawRev;
        params.ncProgramcode = row.ncProgramcode;
        params["processCode"] = row.processCode;
        params["ncReferenceDoc"] = row.ncReferenceDoc;
        params.validateOnly = false;
        params.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
        params.ncline = [];
        for (let i = 0; i < lineArr.length; i++) {
            let line = lodash.cloneDeep(lineArr[i]);
            line.ncsn = 0;
            line.loginId = this.userData.loginId;
            line.businessUnit = this.userData.businessUnit;
            params.ncline.push(line);
        }

        return params;
    }

    buildTrialReq() {
        let params: NonconformanceDTO = this.buildNonconformanceDTO(this.newNc, this.newNcLines);
        params.validateOnly = true;
        return params;
    }

    saveToListCheck() {
        $log.info("saveToListCheck");
        if (!this.localValidate()) {
            return;
        }
        // validate
        let request: NonconformanceDTO = this.buildTrialReq();
        if (request.workOrder) {
            this.dataService.addMRUEntry("workOrderMRU", request.workOrder);
        }
        if (request.ncPn) {
            this.dataService.addMRUEntry("partNumberMRU", request.ncPn);
        }
        if (request.customerNumber) {
            this.dataService.addMRUEntry("customerNumberMRU", request.customerNumber);
        }
        if (request.ncRecNum) {
            this.dataService.addMRUEntry("receiverNumberMRU", request.ncRecNum);
        }
        if (request.workCenter) {
            this.dataService.addMRUEntry("workCenterMRU", request.workCenter);
        }
        if (request.ncSupplier) {
            this.dataService.addMRUEntry("supplierMRU", request.ncSupplier);
        }

        this.dataService.nonconformanceCreate(request).then(data => {
            $log.info("nonconformanceCreate", data);
            if (data.data.message) {
                this.handleValidationErrors(data.data.message);
            } else {
                this.saveToList();
                this.refreshCmnfGrid();
            }
        });
    }

    saveToList() {
        $log.info("saveToList");
        // see if already in list
        let ncsn = this.newNc.ncsn;
        let idx = this.newNcList.findIndex((e) => {
            return e.ncsn == ncsn;
        });
        if (idx < 0) {
            this.newNcList.push(lodash.cloneDeep(this.newNc));
            this.newNcListLines.set(ncsn, this.newNcLines);
            this.cmnfLastRecord();
        } else {
            this.newNcList[idx] = lodash.cloneDeep(this.newNc);
            this.newNcListLines.set(ncsn, this.newNcLines);
            this.newNcLines = [];
            this.newLinesFromOld(ncsn);
            this.cmnfListIdx = idx;
            this.selectNewNcListGridRow(idx);
        }
        this.changed = false;
        this.userAcceptedAllWarnings = false;
    }

    deleteWarning() {
        //
        let t = this.lang.NONCONFORMANCE;
        let w = this.lang.YES_NO_VARIABLE_DELETE;
        this.warningMessage = w.replace("%1%", t);
        this.yesnoChoice = 'delete';
        showModal(this.copyMultiNcYesNoWarnMess.nativeElement);
    }

    deleteNC() {
        let ncsn = this.newNc.ncsn;
        // find index
        let idx = this.newNcList.findIndex((e) => {
            return e.ncsn == ncsn;
        });
        if (idx >= 0) {
            this.newNcList.splice(idx, 1);
            this.newNcListLines.delete(ncsn);
        }
        // navigate to first
        if (this.newNcList.length > 0) {
            this.cmnfFirstRecord();
        } else {
            this.ncCounter = 0;
            this.createNc();
            this.copyEntry.nativeElement.click();
        }
    }

    softWarningMessageClickYes() {
        switch (this.yesnoChoice) {
            case 'delete':
                this.deleteNC();
                break;
            case 'cancel':
                this.cancelChanges();
                break;
            case 'message': {
                let index = this.savedDataWarningMsgs.indexOf(this.focusId);
                if (index > -1) {
                    this.savedDataWarningMsgs.splice(index, 1);
                }
                this.showNextWarningMessage();
                break;
            }
            case 'endSession':
                //TODO export report to
                this.readyToExit = true;
                if (this.cmnfMainGrid) {
                    this.cmnfMainGrid.exportToExcel(false);
                }
                break;
            case 'cancelSession':
                this.allDone();
                break;
            default:
                break;
        }
        this.yesnoChoice = "";
    }

    softWarningMessageClickNo() {
        switch (this.yesnoChoice) {
            case 'message':
                this.doFocus();
                break;
            case 'endSession':
                this.allDone();
                break;
            default:
                break;
        }
        this.yesnoChoice = "";
    }

    loadNewNcFromDb(row) {
        this.newNc.ncsn = row.ncsn;
        this.newNc.ncnumber = row.ncnumber;
        this.newNc.ncType = row.ncType;
        this.newNc.ncTypeRev = row.ncTypeRev;
        this.newNc.ncStatus = row.ncStatus;
        this.newNc.ncWhoResp = row.ncWhoResp;
        this.newNc.ncDateCreat = row.ncDateCreat ? frmtDateToDate(row.ncDateCreat) : null;
        this.newNc.dueDate = row.dueDate ? frmtDateToDate(row.dueDate) : null;
        this.newNc.workOrder = row.workOrder;
        this.newNc.ncPn = row.ncPn;
        this.newNc.ncPnRev = row.ncPnRev;
        this.newNc.ncContract = row.ncContract;
        this.newNc.ncProject = row.ncProject;
        this.newNc.ncPriority = row.ncPriority;
        this.newNc.ncSummary = row.ncSummary;
        this.newNc.customerNumber = row.customerNumber;
        this.newNc.lotNumber = row.lotNumber;
        this.newNc.ncEndItemSn = row.ncEndItemSn;
        this.newNc.ncRecNum = row.ncRecNum;
        this.newNc.ncPo = row.ncPo;
        this.newNc.ncLn = row.ncLn;
        this.newNc.ncLocation = row.ncLocation;
        this.newNc.binLocationCode = row.binLocationCode;
        this.newNc.workCenter = row.workCenter;
        this.newNc.ncFactoryCode = row.ncFactoryCode;
        this.newNc.ncLotQty = row.ncLotQty;
        this.newNc.ncQtyInsp = row.ncQtyInsp;
        this.newNc.ncQtyNc = row.ncQtyNc;
        this.newNc.operationCode = row.operationCode;
        this.newNc.manufacturer = row.manufacturer;
        this.newNc.ncSupplier = row.ncSupplier;
        this.newNc.ncSupPn = row.ncSupPn;
        this.newNc.ncDrawNum = row.ncDrawNum;
        this.newNc.ncDrawRev = row.ncDrawRev;
        this.newNc.ncProgramcode = row.ncProgramcode;
        this.newNc.processCode = row.processCode;
        this.newNc.ncReferenceDoc = row.ncRenferenceDoc;
    }

    copyNC() {
        if (this.newNcList.length == 0) {
            $log.info("copyNC from main nc list");
            //get from main
            this.newNc.isCopy = true;
            let mainrow = this.domain.getSelectedListRow();
            if (mainrow && mainrow != null) {
                let params = {
                    "ncsn": mainrow.ncsn,
                    "loginId": this.userData.loginId,
                    "businessUnit": this.userData.businessUnit,
                    "isNcViewOnly": true
                };
                this.dataService.getNonConformance(params).then(data => {
                    $log.info("getNonConformance", data);
                    if (data.data.message) {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        showModal(this.copyMultiNcWarningMess.nativeElement);
                    } else {
                        let row = data.data;
                        this.newNcLines = row.ncline;
                        this.loadNewNcFromDb(row.ncRecord);
                        this.setDefaultNcData();
                        this.lookupTypeCode(this.newNc.ncType);
                        this.ncTypeChanged();
                    }
                });
            }
        } else {
            $log.info("copyNC from new nc list");

            if (!this.cmnfSelectedRow || (this.cmnfSelectedRow.ncsn == this.newNc.ncsn)) {
                this.ncCounter++;
            }
            // get copy from last in list
            let idx = this.newNcList.length - 1;
            let old = this.newNcList[idx];

            this.newNc = lodash.cloneDeep(old);
            this.newNc.isCopy = true;
            // copy nclines
            this.newNcLines = [];
            this.newLinesFromOld(old.ncsn);
            this.setDefaultNcData();
            this.lookupTypeCode(this.newNc.ncType);
            this.ncTypeChanged();
        }
        this.userAcceptedAllWarnings = false;
    }

    newLinesFromOld(ncsn) {
        let oldLines = this.newNcListLines.get(ncsn);
        for (let i = 0; i < oldLines.length; i++) {
            let newLine = lodash.cloneDeep(oldLines[i]);
            this.newNcLines.push(newLine);
        }
    }

    localValidate() {
        let base = this.lang.ENTER_VALID_VARIABLE;
        let t;
        let sub;
        let message = "";

        if (this.typeCode.woValidate === 'V' && !this.newNc.workOrder) {
            t = this.lang.WORK_ORDER;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDisPre == 'T' && !this.newNcLines[0].disposition) {
            t = this.lang.PREDISPOSITION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDefectQty == 'T' && !this.newNcLines[0].defectQty) {
            t = this.lang.DEFECT_QTY;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forcePartRevision == 'T' && !this.newNc.ncPnRev) {
            t = this.lang.PART_REVISION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceNcSummary == 'T' && !this.newNc.ncSummary) {
            t = this.lang.SUMMARY;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceLotCode == 'T' && !this.newNc.lotNumber) {
            t = this.lang.LOT_CODE;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceInspectQty == 'T' && !this.newNc.ncQtyInsp) {
            t = this.lang.QUANTITY_INSPECTED;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDrawingNum == 'T' && !this.newNc.ncDrawNum) {
            t = this.lang.DRAWING_NUMBER;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDrawingRev == 'T' && !this.newNc.ncDrawRev) {
            t = this.lang.DRAWING_REVISION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceReferenceDoc == 'T' && !this.newNc.ncReferenceDoc) {
            t = this.lang.REFERENCE_DOCUMENT;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (message.length > 0) {
            this.warningMessage = message;
            showModal(this.copyMultiNcWarningMess.nativeElement);
            return false;
        }
        return true;
    }

    // Record Navigation

    cmnfAllowPrev() {
        if (this.cmnfListIdx > 0 && !this.changed) {
            return true;
        } else {
            return false;
        }
    }

    cmnfAllowNext() {
        if (this.cmnfListIdx < (this.newNcList.length - 1) && !this.changed) {
            return true;
        } else {
            return false;
        }
    }

    cmnfPrevRecord() {
        this.selectNewNcListGridRow(this.cmnfListIdx - 1);
    }

    cmnfNextRecord() {
        this.selectNewNcListGridRow(this.cmnfListIdx + 1);
    }

    cmnfFirstRecord() {
        this.selectNewNcListGridRow(0);
    }

    cmnfLastRecord() {
        this.selectNewNcListGridRow(this.newNcList.length - 1);
    }

    selectNewNcListGridRow(index) {
        if (index > -1) {
            this.cmnfListIdx = index;
            this.cmnfSelectedRow = this.newNcList[this.cmnfListIdx];
            if (this.cmnfSelectedRow) {
                let dataGrid = this.copyMultiNcListGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.cmnfListIdx]);
                this.cmnfCurrentLines = this.newNcListLines.get(this.cmnfSelectedRow.ncsn);
                this.newNc = lodash.cloneDeep(this.cmnfSelectedRow);
                this.newNcLines = [];
                this.newLinesFromOld(this.newNc.ncsn);
                this.redBorder = {};
                this.changed = false;
            }
        }
    }

    endSession() {
        $log.info("endSession");
        this.userAcceptedAllWarnings = true;
        let createArr: NonconformanceDTO[] = [];
        // build list
        for (let i = 0; i < this.newNcList.length; i++) {
            let row = this.newNcList[i];
            let lineArr = this.newNcListLines.get(row.ncsn);
            createArr.push(this.buildNonconformanceDTO(row, lineArr));
        }

        let params: CreateMultiNcDTO = {
            "ncList": createArr
        };

        this.angularDataService.ncMultiCreate(params)
            .pipe(map(response => response.body)).subscribe(data => {
            $log.info("ncMultiCreate results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal(this.copyMultiNcWarningMess.nativeElement);
            } else {
                // handle return
                let ncList = data.ncList;
                this.newNcList = [];
                this.newNcListLines = new Map();
                //angular.element('#copy_List').trigger('click');
                for (let i = 0; i < ncList.length; i++) {
                    this.newNc = {};
                    this.loadNewNcFromDb(ncList[i]);
                    this.newNcLines = ncList[i].ncline;
                    this.newNcList.push(this.newNc);
                    this.newNcListLines.set(this.newNc.ncsn, this.newNcLines);
                }
                this.cmnfFirstRecord();

                this.warningMessage = this.lang.PRINT_CREATED_NC;
                this.yesnoChoice = 'endSession';
                showModal(this.copyMultiNcYesNoWarnMess.nativeElement);
            }
        });
    }

    allDone() {
        // angular.element('#copyMultiNcModal').modal('hide');
        hideModal(this.copyMultiNcModal.nativeElement);
        this.ncCounter = 1;
        this.newNcList = [];
        this.newNcListLines = new Map();
        this.cmnfListIdx = -1;
        this.typeCode = null;
        this.newNc = {};
        this.newNcLines = [];
        this.newNcLines[0] = {};
        this.redBorder = {};
        this.newNc.isCopy = false;
        this.setDefaultNcData();
        this.cmnfSelectedRow = null;
        this.cmnfCurrentLines = null;
        this.changed = false;
        this.userAcceptedAllWarnings = false;
        this.readyToExit = false;
    }

    cancelSessionWarn() {
        if (this.newNcList.length > 0) {
            this.warningMessage = this.lang.CANCEL_SESSION_CHANGES;
            this.yesnoChoice = 'cancelSession';
            showModal(this.copyMultiNcYesNoWarnMess.nativeElement);
        } else {
            this.cancelSession();
        }
    }

    cancelSession() {
        $log.info("cancelSession");
        //
        // angular.element('#copyMultiNcModal').modal('hide');
        hideModal(this.copyMultiNcModal.nativeElement);
        this.allDone();
    }

    // lookup calls
    lookupAssignedTo() {
        $log.info("lookupAssignedTo");
        // openLoginIdFindForm(this, false);
        // angular.element('#loginIdQuery').modal('show');
        this.loginIdFindFormComponent.showFindForm(null, false);
    }
    loginIdFindFormGridClickOK(rows: FindFormLoginIdDTO[]) {
        // angular.element('#loginIdQuery').modal('hide');
        if (this.newNc.ncWhoResp != rows[0].loginId) {
            this.newNc.ncWhoResp = rows[0].loginId;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupWorkOrder() {
        $log.info("lookupWorkOrder");
        // openWorkOrderFindForm(this, null, null);
        // angular.element('#WorkOrderFind').modal('show');
        this.workOrderFindFormComponent.showFindForm();
    }
    selectWorkOrderFind(selectedRows: SfeWorkOrderDTO[]) {
        // angular.element('#WorkOrderFind').modal('hide');
        let selectedRow = selectedRows[0];
        this.newNc.workOrder = selectedRow.workOrder;
        this.newNc.ncPn = selectedRow.partNumber;
        this.newNc.ncProject = selectedRow.project;
        this.newNc.ncPnRev = selectedRow.partRevision;
        this.newNc.planner = selectedRow.planner;
        this.newNc.ncPnDesc = selectedRow.partDesc;
        this.newNc.ncPartCriticality = selectedRow.partCriticalityCode;
        this.newNc.mslLevel = selectedRow.moistureSensitivityLevel;
        this.newNc.unitOfMeasure = selectedRow.unitOfMeasure;
        this.newNc.productGroup = selectedRow.productGroup;
        this.newNc.productSubgroup = selectedRow.productSubgroup;
        this.newNc.fracasIdentifier = selectedRow.fracasIdentifier;
        this.newNc.warehouse = selectedRow.warehouse;
        this.newNc.ncFactoryCode = selectedRow.factoryCode;
        this.newNc.ncModelNumber = selectedRow.modelNumber;
        this.newNc.ncCommodity = selectedRow.commodityCode;
        this.newNc.ncBuyer = selectedRow.partBuyer;
        this.newNc.partFamily = selectedRow.partFamily;
        this.newNc.ncPriority = selectedRow.priorityRating;
        this.newNc.ncContract = selectedRow.contract;
        this.newNc.ncDrawNum = selectedRow.drawingNumber;

        this.setChanged();
        this.copyEntry.nativeElement.click();
    }

    lookupPartNumber() {
        $log.info("lookupPartNumber");
        // openPartNumberFindForm(this, true);
        this.partNumberFindFormComponent.showFindForm();
    }
    partNumberFindFormGridClickOK(rows: GItemMaster[]) {
        // angular.element('#partNumberQuery').modal('hide');
        if (this.newNc.ncPn != rows[0].partNumber || this.newNc.ncPnRev != rows[0].partRevision) {
            this.newNc.ncPn = rows[0].partNumber;
            this.newNc.ncPnRev = rows[0].partRevision;
            this.newNc.ncPartCriticality = rows[0].partCriticalityCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupContract() {
        $log.info("lookupContract");
        // openContractFindForm(this, false);
        // angular.element('#contractQuery').modal('show');
        this.contractFindFormComponent.showFindForm();
    }
    contractFindFormGridClickOK(rows: GProject[]) {
        // angular.element('#contractQuery').modal('hide');
        if (this.newNc.ncContract != rows[0].contract) {
            this.newNc.ncContract = rows[0].contract;
            this.newNc.ncProject = rows[0].project;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupProject() {
        $log.info("lookupProject");
        if (!this.typeCode) {
            this.warningMessage = this.lang.PLEASE_ENTER_NC_TYPE;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        } else {
            let params = {
                "useProgramToProject": this.typeCode.useProgramToProject,
                "programCode": this.newNc.ncProgramcode
            };
            // openProjectFindForm(this, params, false);
            // angular.element('#projectQuery').modal('show');
            this.projectFindFormComponent.showFindForm(params, false);
        }
    }

    projectFindFormGridClickOK(rows: GProject[]) {
        // angular.element('#projectQuery').modal('hide');
        if (this.newNc.ncProject != rows[0].project) {
            this.newNc.ncProject = rows[0].project;
            this.newNc.ncContract = rows[0].contract;
            this.newNc.priorityRating = rows[0].priorityRating;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupCustomer() {
        $log.info("lookupCustomer");
        // openCustomerFindForm(this, 'NC');
        // angular.element('#customerQuery').modal('show');
        this.customerFindFormComponent.showFindForm('NC');
    }
    customerFindFormGridClickOK(rows: FindFormCustomerResponseDTO[]) {
        // angular.element('#customerQuery').modal('hide');
        // openReceiverFindForm(this);
        this.receiverFindFormComponent.showFindForm(this);
        if (this.newNc.customerNumber != rows[0].customer) {
            this.newNc.customerNumber = rows[0].customer;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupReceiver() {
        $log.info("lookupReceiver");
        // openReceiverFindForm(this);
        // angular.element('#receiverQuery').modal('show');
        this.receiverFindFormComponent.showFindForm(this);
    }
    receiverFindFormGridClickOK(rows: RiRecord[]) {
        // angular.element('#receiverQuery').modal('hide');
        let row = rows[0];
        if (this.newNc.ncRecNum != row.receiverNum) {
            this.newNc.ncRecNum = row.receiverNum;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupPO() {
        $log.info("lookupPO");
        // openPoNumberFindForm(this);
        // angular.element('#poNumberQuery').modal('show');
        this.poNumberFindFormComponent.showFindForm(this);
    }
    poNumberFindFormGridClickOK(rows: RiPoLineItemDTO[]) {
        // angular.element('#poNumberQuery').modal('hide');
        if (this.newNc.ncPo != rows[0].poNumber || this.newNc.ncLn != rows[0].poLine) {
            this.newNc.ncPo = rows[0].poNumber;
            this.newNc.ncLn = rows[0].poLine;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupLocation() {
        $log.info("lookupLocation");
        if (!this.typeCode) {
            this.warningMessage = this.lang.PLEASE_ENTER_NC_TYPE;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        }
        let params = {
            "useContractToLocation": this.typeCode.useContractToLocation,
            "contract": this.newNc.ncContract
        };
        // openLocationFindForm(this, params, false);
        // angular.element('#locationQuery').modal('show');
        this.locationFindFormComponent.showFindForm(params, false);
    }
    locationFindFormGridClickOK(rows: GLocationCodes[]) {
        // angular.element('#locationQuery').modal('hide');
        if (this.newNc.ncLocation != rows[0].locateCode) {
            this.newNc.ncLocation = rows[0].locateCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupBinLocation() {
        $log.info("lookupBinLocation");
        // openBinLocationFindForm(this);
        // angular.element('#binLocationQuery').modal('show');
        this.binLocationFindFormComponent.showFindForm();
    }
    binLocFindFormGridClickOK(rows: BinLocationDTO[]) {
        $log.info("binLocFindFormGridClickOK", rows);
        // angular.element('#binLocationQuery').modal('show');
        if (this.newNc.binLocationCode != rows[0].binLocationCode) {
            this.newNc.binLocationCode = rows[0].binLocationCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupWorkCenter() {
        $log.info("lookupWorkCenter");
        // openWorkCenterFindForm(this);
        // angular.element('#workCenterQuery').modal('show');
        this.workCenterFindFormComponent.showFindForm();
    }
    workCenterFindFormGridClickOK(rows: GWorkCenter[]) {
        // angular.element('#workCenterQuery').modal('hide');
        let row = rows[0];
        if (this.newNc.workCenter != row.workCenter) {
            this.newNc.workCenter = row.workCenter;
            this.newNc.workCenterDesc = row.wcDesc;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupFactory() {
        $log.info("lookupFactory");
        // openFactoryFindForm(this, 'NC', false);
        // angular.element('#factoryQuery').modal('show');
        this.factoryFindFormComponent.showFindForm('NC', false);
    }
    factoryFindFormGridClickOK(rows: GFactoryCode[]) {
        // angular.element('#factoryQuery').modal('hide');
        if (this.newNc.ncFactoryCode != rows[0].factoryCode) {
            this.newNc.ncFactoryCode = rows[0].factoryCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupOperation() {
        $log.info("lookupOperation");
        if (!this.typeCode) {
            this.warningMessage = this.lang.PLEASE_ENTER_NC_TYPE;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        }
        this.operationFindFormParams = {
            "useFactoryToOperation": this.typeCode.useFactoryToOperation,
            "factory": this.newNc.ncFactoryCode
        };
        // openOperationFindForm(this, params, false);
        // angular.element('#OperationFind').modal('show');
        this.operationFindFormComponent.showFindForm(false);
    }
    selectOperationFind(rows: GOperation[]) {
        // angular.element('#OperationFind').modal('hide');
        if (this.newNc.operationCode != rows[0].operationCode) {
            this.newNc.operationCode = rows[0].operationCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupManufacturer() {
        $log.info("lookupManufacturer");
        // openManufacturerFindForm(this);
        // angular.element('#manufacturerQuery').modal('show');
        this.manufacturerFindFormComponent.showFindForm();
    }
    manufacturerFindFormGridClickOK(rows: GManufacturer[]) {
        // angular.element('#manufacturerQuery').modal('hide');
        if (this.newNc.manufacturer != rows[0].manufacturer) {
            this.newNc.manufacturer = rows[0].manufacturer;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupSupplier() {
        $log.info("lookupSupplier");
        // openSupplierFindForm(this);
        // angular.element('#supplierQuery').modal('show');
        this.supplierFindFormComponent.showFindForm(this);
    }
    supplierFindFormGridClickOK(rows: FindSupplierRecordDataDTO[]) {
        // angular.element('#supplierQuery').modal('hide');
        let row = rows[0];
        if (this.newNc.ncSupplier != row.supplierNumber) {
            this.newNc.ncSupplier = row.supplierNumber;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupProgramCode() {
        $log.info("lookupProgramCode");
        if (!this.typeCode) {
            this.warningMessage = this.lang.PLEASE_ENTER_NC_TYPE;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        } else {
            let params = {
                "useContractToProgram": this.typeCode.useContractToProgram,
                "contract": this.newNc.ncContract,
                "useProjectToProgram": this.typeCode.useProjectToProgram,
                "project": this.newNc.ncProject
            };
            // openProgramFindForm(this, params, false);
            // angular.element('#programQuery').modal('show');
            this.programFindFormComponent.showFindForm(params, false);
        }
    }

    programFindFormGridClickOK(rows: GProgramCode[]) {
        // angular.element('#programQuery').modal('hide');
        if (this.newNc.ncProgramcode != rows[0].programCode) {
            this.newNc.ncProgramcode = rows[0].programCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupProcessCode() {
        $log.info("lookupProcessCode");
        // openProcessCodeFindForm(this);
        // angular.element('#processCodeQuery').modal('show');
        this.processFindFormComponent.showFindForm();
    }
    processCodeFindFormGridClickOK(rows: GProcessCode[]) {
        // angular.element('#processCodeQuery').modal('hide');
        if (this.newNc.processCode != rows[0].processCode) {
            this.newNc.processCode = rows[0].processCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    // grid setup

    getCopyMultiNcGridConfig(self) {
        let h = Math.round((this.wh - 180) * .75 * .5);
        let gridConfig = GridComponent.getGridDefaultConfig(this.copyMultiNcListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getCopyMultiNcListGridColumns(this.lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = h;
        // gridConfig.bindingOptions = {
        //     'dataSource': 'vm.results',
        //     'editing.allowUpdating': false,
        //     'editing.allowDeleting': false,
        //     'editing.allowAdding': false,
        // };
        gridConfig.editing = {
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding': false,
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.copyMultiNcListGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && this.newNcList.length > 0) {
                if (this.cmnfListIdx < 0) {
                    this.cmnfListIdx = 0;
                }
                e.component.selectRowsByIndexes([this.cmnfListIdx]);
                this.cmnfSelectedRow = e.component.getSelectedRowsData()[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.cmnfSelectedRow = e.data;
                if (this.cmnfSelectedRow) {
                    let ncsn = this.cmnfSelectedRow.ncsn;
                    this.cmnfListIdx = this.newNcList.indexOf(e.data);
                    this.newNc = lodash.cloneDeep(this.cmnfSelectedRow);
                    this.cmnfCurrentLines = this.newNcListLines.get(ncsn);
                    this.newNcLines = [];
                    this.newLinesFromOld(ncsn);
                    // this.newNcLines =
                    this.changed = false;
                    this.redBorder = {};
                    this.copyEntry.nativeElement.click();
                }
            }
        };
        gridConfig.onExported = (e) => {
            $log.info('exported', e);
            if (this.readyToExit) {
                this.allDone();
            }
        };
        return gridConfig;
    }

    getCopyMultiNcLineGridConfig(self) {
        let h = Math.round((this.wh - 180) * .75 * .25);
        let gridConfig = GridComponent.getGridDefaultConfig(this.copyMultiNcListLineGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getCopyMultiNcLineGridColumns(this.lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = h;
        // gridConfig.bindingOptions = {
        //     'dataSource': 'vm.results',
        //     'editing.allowUpdating': false,
        //     'editing.allowDeleting': false,
        //     'editing.allowAdding': false,
        // };
        gridConfig.editing = {
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding': false,
        }
        return gridConfig;
    }

    refreshCmnfGrid() {
        if (!this.cmnfMainGrid) {
            if (!this.copyMultiNcListGridConfig) {
                this.copyMultiNcListGridConfig = this.getCopyMultiNcGridConfig(this);
            }
            this.cmnfMainGrid = this.copyMultiNcListGrid.getGridInstance();
        }
        this.cmnfMainGrid.refresh();
        if (!this.cmnfLineGrid) {
            if (!this.copyMultiNcListLineGridConfig) {
                this.copyMultiNcListLineGridConfig = this.getCopyMultiNcLineGridConfig(this);
            }
            this.cmnfLineGrid = this.copyMultiNcListLineGrid.getGridInstance();
        }
        this.cmnfLineGrid.refresh();
    }

    getCopyMultiNcListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption": lang.NCSN,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption": lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncType',
                "caption": lang.TYPE,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncTypeRev',
                "caption": lang.TYPE_REV,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption": lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'ncInspector',
                "caption": lang.AUTHOR,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType": 'date',
                "caption": lang.DATE_CREATED,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncWhoResp',
                "caption": lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'ncPn',
                "caption": lang.PART_NUMBER,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "caption": lang.SUPPLIER,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncSupPn',
                "caption": lang.SUPPLIER_PART_NUMBER,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncFactoryCode',
                "caption": lang.FACTORY_CODE,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "caption": lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'binLocationCode',
                "caption": lang.BIN_LOC_CODE,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncContract',
                "caption": lang.CONTRACT,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "caption": lang.PROJECT,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncPriority',
                "caption": lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "caption": lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncLotQty',
                "caption": lang.LOT_QTY,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "caption": lang.QTY_NC,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption": lang.MANUFACTURER,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption": lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption": lang.WORK_CENTER,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "caption": lang.SUMMARY,
                "allowExporting": false
            }
        ];
        return columns;
    }

    getCopyMultiNcLineGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption": lang.NCSN
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption": lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption": lang.LINE_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption": lang.DEFECT_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption": lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'disposition',
                "caption": lang.DISPOSITION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption": lang.CAUSE_CODE
            }
        ];
        return columns;
    }

    IsJsonString(str) {
        if (str.indexOf('{') < 0) {
            return false;
        }
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    getVariMessage(message) {
        let warning;
        if (this.lang[message]) {
            warning = this.lang[message];
        } else {
            warning = message;
        }
        return warning;
    }

    changeWorkOrderDesc() {
        this.setChanged();
        if (this.newNc.workCenterDesc && this.newNc.workCenterDesc != null && this.newNc.workCenterDesc != "") {
            let params = {
                "description": this.newNc.workCenterDesc,
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.findWorkCenterList(params)
                .pipe(map(response => response.body)).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        // angular.element('#warningMess').modal('show');
                        this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage),
                            this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.workCenterList && data.workCenterList.length > 0) {
                            this.newNc.workCenterDesc = data.workCenterList[0].wcDesc;
                            this.newNc.workCenter = data.workCenterList[0].workCenter;
                        }
                    }
                });
        }
    }

    changeWorkOrder() {
        this.setChanged();
        if (this.newNc.workCenter && this.newNc.workCenter != null && this.newNc.workCenter != "") {
            let params: WorkCenterListRequestDTO = {
                "workCenter": this.newNc.workCenter,
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.findWorkCenterList(params)
                .pipe(map(response => response.body)).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        // angular.element('#warningMess').modal('show');
                        this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage),
                            this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.workCenterList && data.workCenterList.length > 0) {
                            this.newNc.workCenterDesc = data.workCenterList[0].wcDesc;
                            this.newNc.workCenter = data.workCenterList[0].workCenter;
                        }
                    }
                });
        }
    }

    // Purchasing Detail Button
    getPurchasingDetailInfo() {
        let ncRecord = this.newNc;
        this.purchasingDetailsData = [];
        if (ncRecord && this.userData.businessUnit && ncRecord.ncRecNum && ncRecord.ncPo && ncRecord.ncLn > 0) {
            let params: PurchasingDetailRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "receiverNumber": ncRecord.ncRecNum,
                "poNumber": ncRecord.ncPo,
                "poLine": ncRecord.ncLn
            };
            this.angularDataService.getPurchasingDetailForByReceiver(params)
                .pipe(map(response => response.body)).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal(this.copyMultiNcWarningMess.nativeElement);
                    } else {
                        this.purchasingDetailsData = data.receipts || [];
                        // angular.element("#purchasingDetailModal2").modal("show");
                        showModal(this.purchasingDetailModal2.nativeElement)
                        this.loadPurchasingDetailGrid();
                    }
                });
        }
    }

    loadPurchasingDetailGrid() {
        this.purchasingDetailGridContainer = this.enums.PURCHASING_DETAILS_FOR_NC_CONTAINER_2;
        this.purchasingDetailGenericName = this.enums.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME_2;
        this.purchasingDetailGridConfig = this.getPuchasingDetailGridConfig();
    }

    getPuchasingDetailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.purchasingDetailGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getReceiptsGridColumns(this.lang);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
        // gridConfig['stateStoring'] = initGridStateStoring(this, this.purchasingDetailGridContainer, this.purchasingDetailGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.purchasingDetailGridContainer, this.purchasingDetailGenericName, this.gridConfigList, this.lang);
        return gridConfig;
    }

    getReceiptsGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption": lang.RECEIVER_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption": lang.PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption": lang.PO_LINE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType": 'date',
                "caption": lang.DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'transactionType',
                "caption": lang.TRANSACTION_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption": lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'poDistributionId',
                "caption": lang.PO_DISTRIBUTION_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "caption": lang.PROJECT_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'taskId',
                "caption": lang.TASK_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption": lang.LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOrdered',
                "caption": lang.QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDelivered',
                "caption": lang.QUANTITY_DELIVERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyCancelled',
                "caption": lang.QUANTITY_CANCELED,
            },
            {
                "alignment": 'center',
                "dataField": 'hostMrpType',
                "caption": lang.HOST_MRP_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption": lang.HOST_LAST_IMP_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption": lang.HOST_ORGANIZATION,
            }
        ];
        return columns;
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.setChanged();
                }
            });
        };
        editorConfig.readOnly = false;
        // editorConfig.bindingOptions = {
        //     "value": 'vm.newNcLines[0].description',
        //     "readOnly": 'false',
        //     "disabled": 'false'
        // };
        setHtmlConfigToComponent(this.descriptionEditor, editorConfig);
    }

    openCopyMultiNcForm() {
        showModal(this.copyMultiNcModal.nativeElement);
        let h;
        if (this.parentScope.win) {
            h = this.parentScope.win.innerHeight;
            $log.info("h:", h);
        }
        this.wh = (h ? h : 800);
        this.cmnfInitialize();
        this.copyEntry.nativeElement.click();
    }

    openTab(event, displayName, tabName) {
        $log.info("openTan");
        // TODO: openTab function is in app.html
    }
}
