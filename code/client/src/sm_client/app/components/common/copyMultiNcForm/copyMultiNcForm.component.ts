'use strict';

import { Component, DestroyRef, inject, OnInit, AfterViewInit, ViewChild, ElementRef, Input, Output, EventEmitter, input } from "@angular/core";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as lodash from 'lodash';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { makeModalResizableAndDraggable, showModal, hideModal, openTabFunction } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { frmtDateToDate, dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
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
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import { PurchasingDetailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/purchasingDetailRequestDTO.model';
import { WorkCenterListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workCenterListRequestDTO.model';
// import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';
import { LoginIdFindFormComponent } from "../findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { PartNumberFindFormComponent } from "../findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { FactoryFindFormComponent } from "../findFormAngular/factoryFindForm/factoryFindForm.component";
import { LocationFindFormComponent } from "../findFormAngular/locationFindForm/locationFindForm.component";
import { ProjectFindFormComponent } from "../findFormAngular/projectFindForm/projectFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "../findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { OperationFindFormComponent } from "../findFormAngular/operationFindForm/operationFindForm.component";
import { WorkCenterFindFormComponent } from "../findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { ProgramFindFormComponent } from "../findFormAngular/programFindForm/programFindForm.component";
import { ContractFindFormComponent } from "../findFormAngular/contractFindForm/contractFindForm.component";
import { ReceiverFindFormComponent } from "../findFormAngular/receiverFindForm/receiverFindForm.component";
import { SupplierFindFormComponent } from "../findFormAngular/supplierFindForm/supplierFindForm.component";
import { CustomerFindFormComponent } from "../findFormAngular/customerFindForm/customerFindForm.component";
import { ManufacturerFindFormComponent } from "../findFormAngular/manufacturerFindForm/manufacturerFindForm.component";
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
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import {Enums, GRID_CONTAINERS_GENERIC_NAMES} from '../enums-angular';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { NonconformanceGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'tip-copy-multi-nc-form',
    templateUrl: './copyMultiNcForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        LoginIdFindFormComponent,
        PartNumberFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        ProjectFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        WorkCenterFindFormComponent,
        ProgramFindFormComponent,
        ContractFindFormComponent,
        ReceiverFindFormComponent,
        SupplierFindFormComponent,
        CustomerFindFormComponent,
        ManufacturerFindFormComponent,
        PoNumberFindFormComponent,
        ProcessFindFormComponent,
        BinLocationFindFormComponent
    ]
})
export class CopyMultiNcFormComponent implements OnInit, AfterViewInit {
    private destroyRef = inject(DestroyRef);
    lang = input<any>();
    @Input() parentScope: any;
    @Output() onCancelClicked = new EventEmitter<any[]>();
    name: string;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    thisScope: CopyMultiNcFormComponent;
    fromModuleScreen: string;
    enums: Enums;
    cmnfMainGrid: any;
    cmnfLineGrid: any;
    copyMultiNcListGridContainer: string;
    copyMultiNcListLineGridContainer: string;
    copyMultiNcListGridConfig: TipGridConfig<any>;
    copyMultiNcListLineGridConfig: TipGridConfig<any>;
    readyToExit: boolean;
    sessionInProgress: boolean = false;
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
    typeCodeValue: string;
    purchasingDetailsData: PurchasingDetailReceipt[];
    operationFindFormParams: any;
    @ViewChild('copyMultiNcModal') copyMultiNcModal: ElementRef;
    @ViewChild('copyMultiNcWarningMess') copyMultiNcWarningMess: ElementRef;
    @ViewChild('copy_Entry') copyEntry: ElementRef;
    @ViewChild('copyMultiNcYesNoWarnMess') copyMultiNcYesNoWarnMess: ElementRef;
    @ViewChild('purchasingDetailModal2') purchasingDetailModal2: ElementRef;
    @ViewChild('copyMultiNcListGrid') copyMultiNcListGrid: GridComponent;
    @ViewChild('copyMultiNcListLineGrid') copyMultiNcListLineGrid: GridComponent;
    @ViewChild('purchasingDetailGrid') purchasingDetailGrid: GridComponent;
    @ViewChild("descriptionEditor") descriptionEditor: DxHtmlEditorComponent;
    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    siteCodeList: string[];
    partCriticalityList: { id: string; name: string; }[];
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormComponentInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormComponentInit(element: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(element);
    }
    factoryFindFormComponent = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormComponentInit(element: FactoryFindFormComponent) {
        this.factoryFindFormComponent.componentSetter(element);
    }
    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormComponentInit(element: LocationFindFormComponent) {
        this.locationFindFormComponent.componentSetter(element);
    }
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormComponentInit(element: ProjectFindFormComponent) {
        this.projectFindFormComponent.componentSetter(element);
    }
    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormComponentInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindFormComponent.componentSetter(element);
    }
    operationFindFormComponent = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormComponentInit(element: OperationFindFormComponent) {
        this.operationFindFormComponent.componentSetter(element);
    }
    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormComponentInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(element);
    }
    programFindFormComponent = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormComponentInit(element: ProgramFindFormComponent) {
        this.programFindFormComponent.componentSetter(element);
    }
    contractFindFormComponent = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormComponentInit(element: ContractFindFormComponent) {
        this.contractFindFormComponent.componentSetter(element);
    }
    receiverFindFormComponent = new LazyLoadedChildHelper<ReceiverFindFormComponent>();
    @ViewChild(ReceiverFindFormComponent) set receiverFindFormComponentInit(element: ReceiverFindFormComponent) {
        this.receiverFindFormComponent.componentSetter(element);
    }
    supplierFindFormComponent = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormComponentInit(element: SupplierFindFormComponent) {
        this.supplierFindFormComponent.componentSetter(element);
    }
    customerFindFormComponent = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormComponentInit(element: CustomerFindFormComponent) {
        this.customerFindFormComponent.componentSetter(element);
    }
    manufacturerFindFormComponent = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormComponentInit(element: ManufacturerFindFormComponent) {
        this.manufacturerFindFormComponent.componentSetter(element);
    }
    poNumberFindFormComponent = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormComponentInit(element: PoNumberFindFormComponent) {
        this.poNumberFindFormComponent.componentSetter(element);
    }
    processFindFormComponent = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processFindFormFormComponentInit(element: ProcessFindFormComponent) {
        this.processFindFormComponent.componentSetter(element);
    }
    binLocationFindFormComponent = new LazyLoadedChildHelper<BinLocationFindFormComponent>();
    @ViewChild(BinLocationFindFormComponent) set binLocationFindFormComponentInit(element: BinLocationFindFormComponent) {
        this.binLocationFindFormComponent.componentSetter(element);
    }

    constructor(private tipSharedService: TipSharedService) {
    }

    ngOnInit(): void {
        this.thisScope = this;
        this.name = 'copyMultiNcForm';
        this.angularDataService = this.tipSharedService.angularDataService;
        this.angularDataService = this.tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.enums = new Enums();

        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.receiverNumberMRUValues = this.angularDataService.getMRUList("receiverNumberMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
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
        this.typeCodeValue = "";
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
    }

    ngAfterViewInit(): void {
        this.setDefaultNcData();
        this.buildIdDisplayMap();
        this.setEditorConfig();

        makeModalResizableAndDraggable(this.copyMultiNcModal.nativeElement);
    }

    cmnfInitialize(): Promise<void[]> {
            // TODO: Fix hlog usage - $log.info("cmnfInitialize");
            this.domain = this.parentScope.domain;
            let promises: Promise<void>[] = [];
            // this.typeCodeList = this.domain.typeCodeList;
            if (!this.typeCodeList || this.typeCodeList.length == 0) {
                let params: NcTypeRequestDTO = {};
                params.businessUnit = this.userData.businessUnit;
                params.modLinkFrom = "";
                params.typeSrClass = "";
                let promise1 =  new Promise<void>(resolve =>{
                    firstValueFrom(this.angularDataService.getNcTypeList(params)
                    .pipe(map(response => response.body))).then(data => {
                        // TODO: Fix hlog usage - $log.info("getNcTypeList", data);
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal(this.copyMultiNcWarningMess.nativeElement);
                        } else {
                            data.ncTypeList = data.ncTypeList.filter(ncType => {
                                return ncType.appliesToMultipleNc === "T";
                            });
                            this.domain.typeCodeList = data.ncTypeList;
                            this.typeCodeList = data.ncTypeList;
                        }
                        resolve();
                    });
                })
                promises.push(promise1);
            }
            this.processCodeList = this.domain.processCodeList;
            if (!this.processCodeList) {
                let promise2 = new Promise<void>(resolve => {
                    firstValueFrom(this.angularDataService.getSrProcessCodes()
                    .pipe(map(response => response.body))).then(data => {
                        // TODO: Fix hlog usage - $log.info("getSrProcessCodes", data);
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal(this.copyMultiNcWarningMess.nativeElement);
                        } else {
                            this.domain.processCodeList = data.processCodesList;
                            this.processCodeList = data.processCodesList;
                        }
                        resolve();
                    });
                })
                promises.push(promise2);
            }

            this.partCriticalityList = [ {
                "id":   '',
                "name": ''
            } ];
            let params = {
                "businessUnit": this.userData.businessUnit,
                "rstatus":      'A'
            };
            let promise3 = new Promise<void>(resolve => {
                let partCriticalityPromise: Promise<any> = firstValueFrom(this.angularDataService.listPartCriticalities(params).pipe(map(response => response.body)));
                partCriticalityPromise.then(data => {
                    if (data.partCriticalityList) {
                        data.partCriticalityList.forEach(code => {
                            let item = {
                                "id":   code.partCriticalityCode,
                                "name": `${code.partCriticalityCode} - ${code.partCriticalityDesc}`
                            };
                            this.partCriticalityList.push(item);
                        });
                        this.partCriticalityList.sort((a, b) => (a.name > b.name) ? 1 : -1);
                    }
                    resolve();
                });
            })
            promises.push(promise3);

            let h = Math.round((this.wh - 180) * .75) + 'px';
            this.pheight = {
                'height': h,
                'overflow': 'auto'
            };
            // TODO: Fix hlog usage - $log.info("pheight", this.pheight);
            return Promise.all(promises);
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
        this.idDisplayMap.set("siteCode", "SITE_CODE");
        this.idDisplayMap.set("ncType", "NC_TYPE");
        this.idDisplayMap.set("ncTypeRev", "TYPE_REV");
        this.idDisplayMap.set("ncWhoResp", "ASSIGNED_TO");
        this.idDisplayMap.set("ncnumber", "NC_NUMBER");
        this.idDisplayMap.set("ncsn", "NCSN");
        this.idDisplayMap.set("operationCode", "OPERATION");
        this.idDisplayMap.set("processCode", "PROCESS_CODE");
        this.idDisplayMap.set("workCenter", "WORK_CENTER");
        this.idDisplayMap.set("workOrder", "WORK_ORDER");
        this.idDisplayMap.set("ncPartCriticality", "PART_CRITICALITY");
    }

    lookupTypeCode(tc: string) {
        let tempType = this.typeCodeList.find((e) => {
            return e.typeCode == tc;
        });
        if (tempType && tempType != this.typeCode) {
            this.typeCode = tempType;
            this.typeCodeValue = this.typeCode.typeCode;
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
        this.typeCode = this.typeCodeList.find(code => code.typeCode == this.typeCodeValue);
        this.newNc.ncType = this.typeCode.typeCode;
        this.newNc.ncTypeRev = this.typeCode.typeRev;
        this.setChanged();
        this.addRedBorderForRequiredFields();
        this.addRedBorderForValidationFields();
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
                .pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
                    // TODO: Fix hlog usage - $log.info("nonconformanceDispositionCodes", data);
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
                .pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
                    // TODO: Fix hlog usage - $log.info("getCauseCodesForNcType ", data);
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
        this.defRes.pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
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

    supplierValueChanged() {
        this.setChanged();
        this.updateSiteCode();
    }

    updateSiteCode(): void {
        this.siteCodeList = [];
        if (this.userData.restrictSupplier) {
            let ncSupplier = this.newNc.ncSupplier;
            for (var i in this.userData.supplierSiteCodeMap[ncSupplier]) {
                this.siteCodeList.push(this.userData.supplierSiteCodeMap[ncSupplier][i]);
            }
            //Clear the sitecode on supplier number change
            if (this.siteCodeList && this.newNc.siteCode && this.siteCodeList.indexOf(this.newNc.siteCode) < 0) {
                this.newNc.siteCode = "";
            }
            this.siteCodeList.sort();
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.newNc && this.newNc.ncSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.newNc.ncSupplier
            };
            let tempSiteCode = this.newNc.siteCode;
            this.angularDataService.getSupplierName(params).pipe(map(result => result.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                this.newNc.siteCode = tempSiteCode;
                if (this.siteCodeList && tempSiteCode && this.siteCodeList.indexOf(this.newNc.siteCode) < 0) {
                    this.newNc.siteCode = "";
                }
                this.siteCodeList.sort();
            });
        }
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
        let str = this.lang()?.ENTER_VALID_VARIABLE;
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
                        errorMsg = this.lang()?.RCVR_WO_PN_ERROR;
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
                this.warningMessage = this.lang()?.RCVR_WO_PN_WARN;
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
        this.warningMessage = this.lang()?.CANCEL_CHANGES;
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
        params.releaseNum = row.releaseNum;
        params.siteCode = row.siteCode;
        for (let i = 0; i < lineArr.length; i++) {
            let line = lodash.cloneDeep(lineArr[i]);
            line.ncsn = 0;
            line.loginId = this.userData.loginId;
            line.businessUnit = this.userData.businessUnit;
            params.ncline.push(line);
        }
        params.ncPartCriticality = row.ncPartCriticality;

        return params;
    }

    buildTrialReq() {
        let params: NonconformanceDTO = this.buildNonconformanceDTO(this.newNc, this.newNcLines);
        params.validateOnly = true;
        params.fromNCCopyModal = true;
        return params;
    }

    saveToListCheck(event, displayName, tabName) {
        // TODO: Fix hlog usage - $log.info("saveToListCheck");
        if (!this.localValidate()) {
            return;
        }
        // validate
        let request: NonconformanceDTO = this.buildTrialReq();
        if (request.workOrder) {
            this.angularDataService.addMRUEntry("workOrderMRU", request.workOrder);
        }
        if (request.ncPn) {
            this.angularDataService.addMRUEntry("partNumberMRU", request.ncPn);
        }
        if (request.customerNumber) {
            this.angularDataService.addMRUEntry("customerNumberMRU", request.customerNumber);
        }
        if (request.ncRecNum) {
            this.angularDataService.addMRUEntry("receiverNumberMRU", request.ncRecNum);
        }
        if (request.workCenter) {
            this.angularDataService.addMRUEntry("workCenterMRU", request.workCenter);
        }
        if (request.ncSupplier) {
            this.angularDataService.addMRUEntry("supplierMRU", request.ncSupplier);
        }

        this.angularDataService.nonconformanceCreate(request).pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("nonconformanceCreate", data);
            if (data.message) {
                this.handleValidationErrors(data.message);
            } else {
                this.saveToList();
                this.refreshCmnfGrid();
            }
        });
        openTabFunction(event, displayName, tabName);
    }

    saveToList() {
        // TODO: Fix hlog usage - $log.info("saveToList");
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
        let t = this.lang()?.NONCONFORMANCE;
        let w = this.lang()?.YES_NO_VARIABLE_DELETE;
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
                this.exportNcListToExcel();
                this.allDone();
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
        this.newNc.dueDate = row.dueDate ? dateToFrmtDateYyyyMmDd(row.dueDate) : null;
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
        this.newNc.workCenterDesc = row.workCenterDesc;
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
        this.newNc.ncReferenceDoc = row.ncReferenceDoc;
        this.newNc.releaseNum = row.releaseNum;
        this.newNc.siteCode = row.siteCode;
        this.newNc.ncPartCriticality = row.ncPartCriticality;
    }

    getSelectedNcRecordData(): void {
        // TODO: Fix hlog usage - $log.info("copyNC from main nc list");
        //get from main
        this.newNc.isCopy = true;
        let mainrow = this.domain.getSelectedListRow();
        if (mainrow && mainrow != null) {
            let params: NonconformanceGetRequestDTO = {
                "ncsn": mainrow.ncsn,
                "loginId": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "isNcViewOnly": true,
                "shouldFetchWorkCenterDescription": true
            };
            this.angularDataService.getNonConformance(params).pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("getNonConformance", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal(this.copyMultiNcWarningMess.nativeElement);
                } else {
                    let row = data;
                    this.newNcLines = row.ncline;
                    this.loadNewNcFromDb(row.ncRecord);
                    this.updateSiteCode();
                    this.setDefaultNcData();
                    this.lookupTypeCode(this.newNc.ncType);
                    this.ncTypeChanged();
                }
            });
        }
    }

    copyNC() {
        if (this.newNcList.length == 0) {
            this.getSelectedNcRecordData();
        } else {
            // TODO: Fix hlog usage - $log.info("copyNC from new nc list");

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
            this.newNcLines[0] = {};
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

    addRedBorderForRequiredFields(): void {
        let requiredFields: string[] = [];
        this.redBorder = {};
        
        if (this.typeCode.forceNcSummary === 'T') {
            requiredFields.push('ncSummary');
        }

        if (this.typeCode.forcePartRevision === 'T') {
            requiredFields.push('ncPnRev');
        }

        if (this.typeCode.forceDrawingNum === 'T') {
            requiredFields.push('ncDrawNum');
        }

        if (this.typeCode.forceDrawingRev === 'T') {
            requiredFields.push('ncDrawRev');
        }

        if (this.typeCode.forceDrawingRev === 'T') {
            requiredFields.push('ncDrawRev');
        }

        if (this.typeCode.forceReferenceDoc === 'T') {
            requiredFields.push('ncReferenceDoc');
        }

        if (this.typeCode.forceInspectQty === 'T') {
            requiredFields.push('ncQtyInsp');
        }

        if(this.typeCode.forceDefectQty === 'T') {
            requiredFields.push('defectQty');
        } 
        
        requiredFields.forEach(key => {
            this.redBorder[key] = true;
        });
    }

    localValidate() {
        let base = this.lang()?.ENTER_VALID_VARIABLE;
        let t;
        let sub;
        let message = "";

        if (this.typeCode.woValidate === 'V' && !this.newNc.workOrder) {
            t = this.lang()?.WORK_ORDER;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDisPre == 'T' && !this.newNcLines[0].disposition) {
            t = this.lang()?.PREDISPOSITION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDefectQty == 'T' && !this.newNcLines[0].defectQty) {
            t = this.lang()?.DEFECT_QTY;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forcePartRevision == 'T' && !this.newNc.ncPnRev) {
            t = this.lang()?.PART_REVISION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceNcSummary == 'T' && !this.newNc.ncSummary) {
            t = this.lang()?.SUMMARY;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceLotCode == 'T' && !this.newNc.lotNumber) {
            t = this.lang()?.LOT_CODE;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceInspectQty == 'T' && !this.newNc.ncQtyInsp) {
            t = this.lang()?.QUANTITY_INSPECTED;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDrawingNum == 'T' && !this.newNc.ncDrawNum) {
            t = this.lang()?.DRAWING_NUMBER;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDrawingRev == 'T' && !this.newNc.ncDrawRev) {
            t = this.lang()?.DRAWING_REVISION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceReferenceDoc == 'T' && !this.newNc.ncReferenceDoc) {
            t = this.lang()?.REFERENCE_DOCUMENT;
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
                this.updateSiteCode();
                this.newNcLines = [];
                this.newLinesFromOld(this.newNc.ncsn);
                this.redBorder = {};
                this.changed = false;
            }
        }
    }

    endSession() {
        // TODO: Fix hlog usage - $log.info("endSession");
        // Set flag to disable "OK (End Session)" button and prevent duplicate creation
        this.sessionInProgress = true;
        this.userAcceptedAllWarnings = true;
        let createArr: NonconformanceDTO[] = [];
        // build list
        for (let i = 0; i < this.newNcList.length; i++) {
            let row = this.newNcList[i];
            let lineArr = this.newNcListLines.get(row.ncsn);
            createArr.push(this.buildNonconformanceDTO(row, lineArr));
            createArr.at(i).fromNCCopyModal = true;
        }

        let params: CreateMultiNcDTO = {
            "ncList": createArr
        };

        this.angularDataService.ncMultiCreate(params)
            .pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("ncMultiCreate results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal(this.copyMultiNcWarningMess.nativeElement);
            } else {
                // handle return
                let ncList = data.ncList;
                this.newNcList = [];
                this.newNcListLines = new Map();
                for (let i = 0; i < ncList.length; i++) {
                    this.newNc = {};
                    this.loadNewNcFromDb(ncList[i]);
                    this.newNcLines = ncList[i].ncline;
                    this.newNcList.push(this.newNc);
                    this.newNcListLines.set(this.newNc.ncsn, this.newNcLines);
                }
                this.cmnfFirstRecord();

                this.warningMessage = this.lang()?.PRINT_CREATED_NC;
                this.yesnoChoice = 'endSession';
                showModal(this.copyMultiNcYesNoWarnMess.nativeElement);
            }
        });
    }

    allDone() {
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
        this.sessionInProgress = false;
    }

    exportNcListToExcel() {
        const workbook = new Workbook();
        const worksheet = workbook.addWorksheet('NC List');
        const columns: any = this.getCopyMultiNcListGridColumns(this.lang);
        worksheet.addRow(columns.map((col: any) => col.caption));
        this.newNcList.forEach(nc => {
            worksheet.addRow(columns.map((col: any) => nc[col.dataField]));
        });
        workbook.xlsx.writeBuffer().then((buffer) => {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'ncMultiCreate.xlsx');
        });
    }

    cancelSessionWarn() {
        if (this.newNcList.length > 0) {
            this.warningMessage = this.lang()?.CANCEL_SESSION_CHANGES;
            this.yesnoChoice = 'cancelSession';
            showModal(this.copyMultiNcYesNoWarnMess.nativeElement);
        } else {
            this.cancelSession();
        }
    }

    cancelSession() {
        // TODO: Fix hlog usage - $log.info("cancelSession");
        hideModal(this.copyMultiNcModal.nativeElement);
        this.allDone();
    }

    // lookup calls
    lookupAssignedTo() {
        // TODO: Fix hlog usage - $log.info("lookupAssignedTo");
        this.loginIdFindFormComponent.loadComponent().then(element => {
            element.showFindForm(null, false);
        });
    }
    loginIdFindFormGridClickOK(rows: FindFormLoginIdDTO[]) {
        if (this.newNc.ncWhoResp != rows[0].loginId) {
            this.newNc.ncWhoResp = rows[0].loginId;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupWorkOrder() {
        // TODO: Fix hlog usage - $log.info("lookupWorkOrder");
        this.workOrderFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    selectWorkOrderFind(selectedRow: WorkOrderFindFormEvent) {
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
        // TODO: Fix hlog usage - $log.info("lookupPartNumber");
        this.partNumberFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    
    partNumberFindFormGridClickOK(rows: GItemMaster[]) {
        if (this.newNc.ncPn != rows[0].partNumber || this.newNc.ncPnRev != rows[0].partRevision) {
            this.newNc.ncPn = rows[0].partNumber;
            this.newNc.ncPnRev = rows[0].partRevision;
            this.newNc.ncPartCriticality = rows[0].partCriticalityCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupContract() {
        // TODO: Fix hlog usage - $log.info("lookupContract");
        this.contractFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    
    contractFindFormGridClickOK(rows: GProject[]) {
        if (this.newNc.ncContract != rows[0].contract) {
            this.newNc.ncContract = rows[0].contract;
            this.newNc.ncProject = rows[0].project;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupProject() {
        // TODO: Fix hlog usage - $log.info("lookupProject");
        if (!this.typeCode) {
            this.warningMessage = this.lang()?.PLEASE_ENTER_NC_TYPE;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        } else {
            let params = {
                "useProgramToProject": this.typeCode.useProgramToProject,
                "programCode": this.newNc.ncProgramcode
            };
            this.projectFindFormComponent.loadComponent().then(element => {
                element.showFindForm(params, false);
            });
        }
    }

    projectFindFormGridClickOK(rows: GProject[]) {
        if (this.newNc.ncProject != rows[0].project) {
            this.newNc.ncProject = rows[0].project;
            this.newNc.ncContract = rows[0].contract;
            this.newNc.priorityRating = rows[0].priorityRating;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupCustomer() {
        // TODO: Fix hlog usage - $log.info("lookupCustomer");
        this.customerFindFormComponent.loadComponent().then(element => {
            element.showFindForm('NC');
        });
    }
    
    customerFindFormGridClickOK(rows: FindFormCustomerResponseDTO[]) {
        this.receiverFindFormComponent.loadComponent().then(element => {
            element.showFindForm(this);
        });
        if (this.newNc.customerNumber != rows[0].customer) {
            this.newNc.customerNumber = rows[0].customer;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupReceiver() {
        // TODO: Fix hlog usage - $log.info("lookupReceiver");
        this.receiverFindFormComponent.loadComponent().then(element => {
            element.showFindForm(this);
        });
    }
    
    receiverFindFormGridClickOK(rows: RiRecord[]) {
        let row = rows[0];
        if (this.newNc.ncRecNum != row.receiverNum) {
            this.newNc.ncRecNum = row.receiverNum;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupPO() {
        // TODO: Fix hlog usage - $log.info("lookupPO");
        this.poNumberFindFormComponent.loadComponent().then(element=> {
            element.showFindForm(this);
        });
    }
    
    poNumberFindFormGridClickOK(rows: RiPoLineItemDTO[]) {
        if (this.newNc.ncPo != rows[0].poNumber || this.newNc.ncLn != rows[0].poLine) {
            this.newNc.ncPo = rows[0].poNumber;
            this.newNc.ncLn = rows[0].poLine;
            this.newNc.releaseNum = rows[0].releaseNum;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupLocation() {
        // TODO: Fix hlog usage - $log.info("lookupLocation");
        if (!this.typeCode) {
            this.warningMessage = this.lang()?.PLEASE_ENTER_NC_TYPE;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        }
        let params = {
            "useContractToLocation": this.typeCode.useContractToLocation,
            "contract": this.newNc.ncContract
        };
        this.locationFindFormComponent.loadComponent().then(element => {
            element.showFindForm(params, false);
        });
    }
    
    locationFindFormGridClickOK(rows: GLocationCodes[]) {
        if (this.newNc.ncLocation != rows[0].locateCode) {
            this.newNc.ncLocation = rows[0].locateCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupBinLocation() {
        // TODO: Fix hlog usage - $log.info("lookupBinLocation");
        this.binLocationFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    
    binLocFindFormGridClickOK(rows: BinLocationDTO[]) {
        // TODO: Fix hlog usage - $log.info("binLocFindFormGridClickOK", rows);
        if (this.newNc.binLocationCode != rows[0].binLocationCode) {
            this.newNc.binLocationCode = rows[0].binLocationCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupWorkCenter() {
        // TODO: Fix hlog usage - $log.info("lookupWorkCenter");
        this.workCenterFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    
    workCenterFindFormGridClickOK(rows: GWorkCenter[]) {
        let row = rows[0];
        if (this.newNc.workCenter != row.workCenter) {
            this.newNc.workCenter = row.workCenter;
            this.newNc.workCenterDesc = row.wcDesc;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupFactory() {
        // TODO: Fix hlog usage - $log.info("lookupFactory");
        this.factoryFindFormComponent.loadComponent().then(element => {
            element.showFindForm('NC', false);
        });
    }
    
    factoryFindFormGridClickOK(rows: GFactoryCode[]) {
        if (this.newNc.ncFactoryCode != rows[0].factoryCode) {
            this.newNc.ncFactoryCode = rows[0].factoryCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupOperation() {
        // TODO: Fix hlog usage - $log.info("lookupOperation");
        if (!this.typeCode) {
            this.warningMessage = this.lang()?.PLEASE_ENTER_NC_TYPE;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        }
        this.operationFindFormParams = {
            "useFactoryToOperation": this.typeCode.useFactoryToOperation,
            "factory": this.newNc.ncFactoryCode
        };
        this.operationFindFormComponent.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }
    
    selectOperationFind(rows: GOperation[]) {
        if (this.newNc.operationCode != rows[0].operationCode) {
            this.newNc.operationCode = rows[0].operationCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupManufacturer() {
        // TODO: Fix hlog usage - $log.info("lookupManufacturer");
        this.manufacturerFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    
    manufacturerFindFormGridClickOK(rows: GManufacturer[]) {
        if (this.newNc.manufacturer != rows[0].manufacturer) {
            this.newNc.manufacturer = rows[0].manufacturer;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupSupplier() {
        // TODO: Fix hlog usage - $log.info("lookupSupplier");
        this.supplierFindFormComponent.loadComponent().then(element => {
            element.showFindForm(this);
        });
    }
    
    supplierFindFormGridClickOK(rows: FindSupplierRecordDataDTO[]) {
        let row = rows[0];
        if (this.newNc.ncSupplier != row.supplierNumber) {
            this.newNc.ncSupplier = row.supplierNumber;
            this.newNc.siteCode = row.siteCode;
            this.updateSiteCode();
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupProgramCode() {
        // TODO: Fix hlog usage - $log.info("lookupProgramCode");
        if (!this.typeCode) {
            this.warningMessage = this.lang()?.PLEASE_ENTER_NC_TYPE;
            showModal(this.copyMultiNcWarningMess.nativeElement);
        } else {
            let params = {
                "useContractToProgram": this.typeCode.useContractToProgram,
                "contract": this.newNc.ncContract,
                "useProjectToProgram": this.typeCode.useProjectToProgram,
                "project": this.newNc.ncProject
            };
            this.programFindFormComponent.loadComponent().then(element => {
                element.showFindForm(params, false);
            });
        }
    }

    programFindFormGridClickOK(rows: GProgramCode[]) {
        if (this.newNc.ncProgramcode != rows[0].programCode) {
            this.newNc.ncProgramcode = rows[0].programCode;
            this.setChanged();
        }
        this.copyEntry.nativeElement.click();
    }

    lookupProcessCode() {
        // TODO: Fix hlog usage - $log.info("lookupProcessCode");
        this.processFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    
    processCodeFindFormGridClickOK(rows: GProcessCode[]) {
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
        gridConfig.columns = this.getCopyMultiNcListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = h;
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
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.cmnfSelectedRow = e.data;
                if (this.cmnfSelectedRow) {
                    let ncsn = this.cmnfSelectedRow.ncsn;
                    this.cmnfListIdx = this.newNcList.indexOf(e.data);
                    this.newNc = lodash.cloneDeep(this.cmnfSelectedRow);
                    this.updateSiteCode();
                    this.cmnfCurrentLines = this.newNcListLines.get(ncsn);
                    this.newNcLines = [];
                    this.newLinesFromOld(ncsn);
                    this.changed = false;
                    this.redBorder = {};
                    this.copyEntry.nativeElement.click();
                }
            }
        };
        gridConfig.onExported = (e) => {
            // TODO: Fix hlog usage - $log.info('exported', e);
            // Export completes in background - modal already closed
        };
        return gridConfig;
    }

    getCopyMultiNcLineGridConfig() {
        let h = Math.round((this.wh - 180) * .75 * .25);
        let gridConfig = GridComponent.getGridDefaultConfig(this.copyMultiNcListLineGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getCopyMultiNcLineGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = h;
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
                this.copyMultiNcListLineGridConfig = this.getCopyMultiNcLineGridConfig();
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
        if (this.lang()?.[message]) {
            warning = this.lang()?.[message];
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
                .pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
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
                .pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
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
                .pipe(map(response => response.body), takeUntilDestroyed(this.destroyRef)).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal(this.copyMultiNcWarningMess.nativeElement);
                    } else {
                        this.purchasingDetailsData = data.receipts || [];
                        showModal(this.purchasingDetailModal2.nativeElement)
                        this.loadPurchasingDetailGrid();
                    }
                });
        }
    }

    loadPurchasingDetailGrid() {
        this.purchasingDetailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PURCHASING_DETAILS_FOR_NC_CONTAINER_2;
        this.purchasingDetailGenericName = GRID_CONTAINERS_GENERIC_NAMES.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME_2;
        this.purchasingDetailGridConfig = this.getPuchasingDetailGridConfig();
    }

    getPuchasingDetailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.purchasingDetailGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getReceiptsGridColumns(this.lang());
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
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
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = false;
        setHtmlConfigToComponent(this.descriptionEditor, editorConfig);
    }

    openCopyMultiNcForm() {
        showModal(this.copyMultiNcModal.nativeElement);
        let h;
        if (this.parentScope.win) {
            h = this.parentScope.win.innerHeight;
            // TODO: Fix hlog usage - $log.info("h:", h);
        }
        this.wh = (h ? h : 800);
        this.cmnfInitialize().then(()=> {
            let selectedNcRec = this.domain.getSelectedListRow();
            if(selectedNcRec && selectedNcRec.ncType) {
                let isRecTypeInList = this.typeCodeList.find(code => code.typeCode == selectedNcRec.ncType);
                if(!isRecTypeInList) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("NO_NC_TYPE_WITH_CREATING_MULTI_NC_TRUE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelSession();
                    return;
                }
    
            }
            this.copyEntry.nativeElement.click();
            this.getSelectedNcRecordData();
        });
    }

    openTab(event, displayName, tabName) {
        // TODO: Fix hlog usage - $log.info("openTan");
        // TODO: openTab function is in app.html
        openTabFunction(event, displayName, tabName);
    }

    getValidationFieldList () {
        let fieldValidationMap = [ 
           
            {"validateField": "wcValidate", "fieldName": "workCenter" },
            {"validateField": "woValidate", "fieldName": "workOrder" },
            {"validateField": "pnValidate", "fieldName": "ncPn" },
            {"validateField": "contractValidate", "fieldName": "ncContract" },
            {"validateField": "projectValidate", "fieldName": "ncProject" },
            {"validateField": "customerNumberValidate", "fieldName": "customerNumber" },
            {"validateField": "rNmbrValidate", "fieldName": "ncRecNum" },
            {"validateField": "poNumberValidate", "fieldName": "ncPo" },
            {"validateField": "locationValidate", "fieldName": "ncLocation" },
            {"validateField": "binLocationValidate", "fieldName": "binLocationCode" },
            {"validateField": "factryCdValidate", "fieldName": "ncFactoryCode" },
            {"validateField": "operValidate", "fieldName": "operationCode" },
            {"validateField": "mfgValidate", "fieldName": "manufacturer" },
            {"validateField": "snValidate", "fieldName": "ncSupplier" },
            {"validateField": "processValidate", "fieldName": "processCode" },
            {"validateField": "programValidate", "fieldName": "ncProgramcode" },
            {"validateField": "siteCodeValidate", "fieldName": "siteCode" },
            {"validateField": "partCriticalityValidate", "fieldName": "ncPartCriticality" }

        ];

        return fieldValidationMap;
    }

    addRedBorderForValidationFields () {
        let requiredFields: string[] = [];
        let validatedFieldList = this.getValidationFieldList();
        
        validatedFieldList.forEach(data => {
            if (this.typeCode[data.validateField] === 'V') {
                requiredFields.push(data.fieldName);
            }
        });
       
        requiredFields.forEach(key => {
            this.redBorder[key] = true;
        });
    }
}
