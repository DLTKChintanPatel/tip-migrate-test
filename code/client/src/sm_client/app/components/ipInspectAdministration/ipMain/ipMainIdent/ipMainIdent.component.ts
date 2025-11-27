import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipQaUiLabelComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.component';
import { ValidationSetupComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/validation-setup/validation-setup.component";
import { TipQaUiDropDownComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-drop-down/tip-qa-ui-drop-down.component";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import * as lodash from 'lodash';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty, isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { CommodityFindFormComponent, CommodityFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { FracasIdentifierFindFormComponent, fracasIdentifierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { PartCriticalityFindFormComponent, PartCriticalityFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component";
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { IpMainDomain } from "../ipMain.domain";
import { IpMainService } from "../ipMain.service";
import { IpMainCommonController } from "../ipMainCommon.controller";
import { IpMainIdentService } from "./ipMainIdent.service";
import { ProcessFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipAuditTrailComponent } from "../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipZoomMemoFormComponent, ZoomElementDataType, ZoomMemoFormResponse } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { IpType } from "src/sm_client/app/common/dataservice/domain/ipType.model";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { IpRecordToProcDTO } from "src/sm_client/app/common/dataservice/dto/ipRecordToProcDTO.model";
import { GetGWorkOrderOperationStepsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model";
import { LocationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { GLocationCodes } from "src/sm_client/app/common/dataservice/domain/gLocationCodes.model";
import { FactoryFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationFactoryRelDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
    selector: 'ip-main-ident',
    templateUrl: './ipMainIdent.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiComponent,
        TipQaUiLabelComponent,
        ValidationSetupComponent,
        TipQaUiDropDownComponent,
        TipAttributeDirectivesModule,
        WorkOrderFindFormComponent,
        TipUiSortableComponent,
        TipZoomMemoFormComponent,
        TipAuditTrailComponent,
        GridComponent,
        CustomerFindFormComponent,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        SupplierFindFormComponent,
        TipInfoDrilldownComponent,
        LoginIdFindFormComponent,
        PartNumberFindFormComponent,
        CommodityFindFormComponent,
        PartGroupFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        ContractFindFormComponent,
        WorkCenterFindFormComponent,
        ProcessFindFormComponent,
        FracasIdentifierFindFormComponent,
        PartCriticalityFindFormComponent,
        OperationFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent
    ],
})
export class IpMainIdentComponent extends IpMainCommonController implements OnInit, OnDestroy {

    inspectionIdentProcessCodeGridContainer: string;
    criticalView: TipQaUiElement[];
    adminDrawerView: any;
    idSwitch: string;
    myType: IpType;
    disableProcessCodeDelete: boolean;
    inspectionIdentProcessCodeGridConfig: TipGridConfig<IpRecordToProcDTO>;
    lookUpCreateElementById:  Map<string|number, TipQaUiElement>;
    selectedProcessCodeIndex: number;
    ynSelect: string;
    ipInspectYesNoMessage: string;
    workOrderModified: boolean;
    validData: boolean;
    element: any;
    auditTrailWarningMessage: string;
    processCodeEditing: boolean;
    sortableOptionsCriticalView: TipUiSortableOptions;
    lookUpParams: any = {};

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    operationCodeModified: boolean;
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindForm.componentSetter(element);
    }

    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindForm.componentSetter(element);
    }

    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(element: PartGroupFindFormComponent) {
        this.partGroupFindForm.componentSetter(element);
    }

    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    @ViewChild(ProductGroupFindFormComponent) set productGroupFindFormInit(element: ProductGroupFindFormComponent) {
        this.productGroupFindForm.componentSetter(element);
    }

    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    @ViewChild(ProductSubGroupFindFormComponent) set productSubGroupFindFormInit(element: ProductSubGroupFindFormComponent) {
        this.productSubGroupFindForm.componentSetter(element);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    fracasIdentifierFindForm = new LazyLoadedChildHelper<FracasIdentifierFindFormComponent>();
    @ViewChild(FracasIdentifierFindFormComponent) set fracasIdentifierFindFormInit(element: FracasIdentifierFindFormComponent) {
        this.fracasIdentifierFindForm.componentSetter(element);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }

    partCriticalityFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    @ViewChild(PartCriticalityFindFormComponent) set partCriticalityFindFormInit(element: PartCriticalityFindFormComponent) {
        this.partCriticalityFindForm.componentSetter(element);
    }

    processCodeFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processCodeFindFormInit(element: ProcessFindFormComponent) {
        this.processCodeFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set LocationFindFormInit(e:LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }

    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set FactoryFindFormInit(e: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(e);
    }

    constructor(private ipMainIdentService: IpMainIdentService,public domain: IpMainDomain, tipSharedService: TipSharedService
        , ipMainService: IpMainService, router: Router) {
            super('ipMainIdent', ipMainService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain,'IP_RECORD_CHANGED', () => {
            this.getData();
        });
       this.subscribeToEventQueueService(this.domain,'IP_RECORD_SAVE', () => {
            this.saveIpIdent();
        });
       this.subscribeToEventQueueService(this.domain,'IP_RECORD_CREATE', () =>{
            this.createNewIpSetup();
        });
       this.subscribeToEventQueueService(this.domain,'IP_RECORD_CANCEL', () => {
            this.cancelIpIdent();
        });
        this.getIpSetup();
    }
    ngOnDestroy(): void {
       super.onDestroy();

    }

    onConstructor(): void {

       this.inspectionIdentProcessCodeGridContainer = "inspectionIdentProcessCodeGridContainer";
       this.activate();

        if (this.domain.createIP) {
            this.createNewIpSetup();
        }
    }

    activate(): void {
        super.activate();
        if (!this.domain.createIP) {
            this.getData();
        }
    }

    createNewIpSetup(): void {
        this.domain.createIP = true;
        this.domain.recordEdited = true;
        this.setDataForNewRecord();
        this.getData();
    }

    setDataForNewRecord(): void {
        this.domain.inspectDetails.ipRec = {};
        this.domain.inspectDetails.ipRec.ipsn = 0;
        this.domain.inspectDetails.ipRec.revision = 0;
        this.domain.inspectDetails.ipRec.lotQty = 0;
        this.domain.inspectDetails.ipRec.reinspect = 'F';
        this.domain.inspectDetails.ipRec.qtyAccepted = 0;
        this.domain.inspectDetails.ipRec.qtyRejected = 0;
        this.domain.inspectDetails.ipRec.qtyMrb = 0;
        this.domain.inspectDetails.ipRec.inspStatus = 'W';
        this.domain.inspectDetails.ipRec.whoModified = this.userData.loginId;
        this.domain.inspectDetails.ipRec.startedBy = this.userData.loginId;
        this.domain.inspectDetails.ipRec.inspBy = this.userData.loginId;
        this.domain.inspectDetails.ipRec.businessUnit = this.userData.businessUnit;
        this.domain.inspectDetails.processCodeRel = [];
        this.domain.inspectDetails.ipRec.ipTypes = [];
        this.domain.inspectDetails.userAcceptedWarnings = [];
        this.domain.ipTypes.forEach(type => {
            this.domain.inspectDetails.ipRec.ipTypes.push({
                "id":   type.typeCode,
                "name": isNullOrEmptyString(type.typeDesc) ? type.typeCode : (type.typeCode + ' - ' + type.typeDesc)
            });
        });
        this.domain.inspectDetails.ipRec.ipTypes.sort((a, b) => (a.name > b.name) ? 1 : -1);
        if (this.userData.businessUnitObj.ipTypeCodeDefault) {
            this.domain.inspectDetails.ipRec.typeCode = this.userData.businessUnitObj.ipTypeCodeDefault;
            let ipType = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
            if (ipType) {
                this.domain.inspectDetails.ipRec.iptype = ipType.dfltNewInspType;
                this.domain.inspectDetails.ipRec.typeRev = ipType.typeRev;
            }
            this.domain.inspectDetails.ipTypeObj = ipType;
        }
    }

    getIPType(findType: string) {
        for (let i = 0; i < this.domain.ipTypes.length; i++) {
            if (this.domain.ipTypes[i].typeCode === findType) {
                return this.domain.ipTypes[i];
            }
        }
    }

    openZoomMemoForm = (e, element: ZoomElementDataType) => {
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    getData(): void {
        this.loadIPUILayout();
    }

    drilldownStartedBy(): void {
        this.viewInfoDrilldown(this.domain.inspectDetails.ipRec.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownWorkSupervisor(): void {
        this.viewInfoDrilldown(this.domain.inspectDetails.ipRec.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(value: string, caption: string, type: InfoDrillDownType): void {
        //caption is the title for said drilldown
        if (!isNullOrEmpty(value) && type != null) {
            let userData = this.angularDataService.getUser().getUserData();
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };

            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    setScreenViewOnly(): void {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    findPlanner(): void {
        this.idSwitch = 'planner';
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    findStartBy(): void {
        this.idSwitch = 'started';
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    findSuper(): void {
        this.idSwitch = 'super';
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    openLocationCodeFindForm() {
        let findFormParams: any = {};
        findFormParams.moduleType = "IP";
        this.locationFindForm.loadComponent().then(element => {
            element.showFindForm(findFormParams, false);
        });
    }

    locationFindFormGridClickOK(selectedRows: GLocationCodes[]) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].locateCode) {
            this.domain.inspectDetails.ipRec.location = selectedRows[0].locateCode;
            this.locationCodeOrFactoryCodeChanged();
        }
    }

    openFactoryCodeFindForm () {
        let useLocatioToFactoryRel = this.myType.useLocationFactoryRel == "T";
        this.factoryFindForm.loadComponent().then(element => {
            element.showFindForm("IP", false, useLocatioToFactoryRel ? this.domain.inspectDetails.ipRec.location : null);
        });
    }

    factoryFindFormGridClickOK (selectedRows) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].factoryCode) {
            this.domain.inspectDetails.ipRec.factoryCode = selectedRows[0].factoryCode;
            this.locationCodeOrFactoryCodeChanged();
        }
    }

    locationCodeOrFactoryCodeChanged(){
        let self = this;
        if(self.myType?.useLocationFactoryRel=='T'){
            if(!isNullOrEmptyString(self.domain.inspectDetails.ipRec.factoryCode) && !isNullOrEmptyString(self.domain.inspectDetails.ipRec.location)){
                let params: LocationCodeListRequestDTO = {
                    locateCode:     self.domain.inspectDetails.ipRec.location,
                    appliesToIp:    'T',
                    businessUnit:   self.userData.businessUnit,
                    queryLbu:       false,
                }
                self.ipMainIdentService.getLocationFactoryRelList(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = self.getVariMessage(data.message);
                        self.tipSharedService.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let relations: LocationFactoryRelDTO[] = data.locationFactoryRelList;
                        let isMatchFound = relations.some(relation => relation.factoryCode == self.domain.inspectDetails.ipRec.factoryCode);
                        if(!isMatchFound){
                            self.domain.inspectDetails.ipRec.factoryCode = "";
                            let warningMessage = self.getVariMessage("FACTORY_INVALID_AGAINST_LOCATION");
                            self.tipSharedService.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                });
            }
        }
        this.valChanged();
    }

    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent) {

        switch (this.idSwitch) {
            case 'planner':
                this.domain.inspectDetails.ipRec.partPlanner = rowData[0].loginId;
                break;
            case 'super':
                this.domain.inspectDetails.ipRec.workSupervisor = rowData[0].loginId;
                break;
            case 'started':
                this.domain.inspectDetails.ipRec.startedBy = rowData[0].loginId;
                break;
            default:
        }
    }

    openPartFind(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.partNumber = rowData[0].partNumber;
            this.domain.inspectDetails.ipRec.partDesc = rowData[0].partDesc;
            if (isNullOrEmpty(this.domain.inspectDetails.ipRec.partRevision)) {
                this.domain.inspectDetails.ipRec.partRevision = rowData[0].partRevision;
            }
            this.domain.inspectDetails.ipRec.partCriticalityCode = rowData[0].partCriticalityCode;
            this.autoFillProcessCodes();
            this.valChanged();
        }
    }

    partSubLoad(): void {
        this.domain.inspectDetails.ipRec.partDesc = null;
        this.autoFillProcessCodes();
        this.getPartNumberData();
    }

    getPartNumberData(): void {
        if (this.domain.inspectDetails.ipRec.partNumber) {
            let params = {
                "partNumber":   this.domain.inspectDetails.ipRec.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.ipMainIdentService.getItemMaster(params).subscribe( idata => {
                if ( idata.message ) {
                    this.tipSharedService.messageDialogBoxService.show(idata.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.part = null;
                } else {
                    if (idata.itemMaster) {
                        this.domain.part = idata.itemMaster;
                        this.domain.inspectDetails.ipRec.partDesc = this.domain.part.partDesc ? this.domain.part.partDesc : null;
                        if (isNullOrEmpty(this.domain.inspectDetails.ipRec.partRevision)) {
                            this.domain.inspectDetails.ipRec.partRevision = this.domain.part.partRevision;
                        }
                    }
                }
            });
        }
    }

    openProgramFind(): void {
        let params: any = {};
        params.moduleType = 'IP';
        if (this.domain.inspectDetails.ipRec.contract) {
            params.contract = this.domain.inspectDetails.ipRec.contract;
        }
        if (this.domain.inspectDetails.ipRec.project) {
            params.project = this.domain.inspectDetails.ipRec.project;
        }
        this.programFindForm.loadComponent().then(element => {
            element.showFindForm(params);
        })
    }

    programFindFormGridClickOK(rowData: ProgramFindFormEvent) {

        this.domain.inspectDetails.ipRec.programCode = rowData[0].programCode;
        this.valChanged();
    }

    openCommodityFind(): void {
        this.commodityFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    commodityFindFormGridClickOK(rowData: CommodityFindFormEvent) {

        this.domain.inspectDetails.ipRec.commRefNum = rowData[0].commRefNum;
        this.valChanged();
    }

    openPartGroupFind(): void {
        this.partGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    partGroupFindFormGridClickOK(rowData: PartGroupFindFormEvent) {
        this.domain.inspectDetails.ipRec.partGroup = rowData[0].partGroup;
        this.valChanged();
    }

    openProdGroupFind(): void {
        this.productGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    productGroupFindFormGridClickOK(rowData: ProductGroupFindFormEvent) {
        this.domain.inspectDetails.ipRec.productGroup = rowData[0].productGroup;
        this.valChanged();
    }

    openProdSubGroupFind(): void {
        this.productSubGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    productSubGroupFindFormGridClickOK(rowData: ProductSubGroupFindFormEvent) {

        this.domain.inspectDetails.ipRec.productSubgroup = rowData[0].productSubgroup;
        this.valChanged();
    }

    openWorkOrderFind(): void {
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm(false, false, 'parent');
        })
    }

    selectWorkOrderFind(rowData: WorkOrderFindFormEvent) {
        if (rowData) {
            this.setWorkOrderRelatedData(rowData);
            this.valChanged();
        }
    }

    setWorkOrderRelatedData(woRec: WorkOrderFindFormEvent) {
        this.domain.selectedWO = woRec;
        this.domain.inspectDetails.ipRec.workOrder = woRec.workOrder;
        this.domain.inspectDetails.ipRec.partNumber = woRec.partNumber;
        this.domain.inspectDetails.ipRec.partRevision = woRec.partRevision;
        this.domain.inspectDetails.ipRec.lotQty = woRec.orderQty;
        this.domain.inspectDetails.ipRec.project = woRec.project;
        this.domain.inspectDetails.ipRec.lotCode = woRec.lotCode;
        this.domain.stepQty = woRec.orderQty;
        this.populateStepSubStep();
        this.getPartNumberData();
    }

    openContractFind(): void {
        // openContractFindForm(this, 'IP');
        // angular.element('#contractQuery').modal('show');

        this.contractFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    contractFindFormGridClickOK(rowData: ContractFindFormEvent) {

        this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
        this.valChanged();
    }

    openProjectFind(): void {
        let params: any = {};
        params.programCode = this.domain.inspectDetails.ipRec.programCode;

        this.projectFindForm.loadComponent().then(element => {
            element.showFindForm(params);
        })
    }

    projectFindFormGridClickOK(rowData: ProjectFindFormEvent) {

        this.domain.inspectDetails.ipRec.project = rowData[0].project;
        this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
        this.domain.inspectDetails.ipRec.priority = rowData[0].priorityRating;
        this.domain.inspectDetails.ipRec.projectDesc = rowData[0].projectDesc;
        this.valChanged();
    }

    getProjectData(): void {
        if (!isNullOrEmpty(this.domain.inspectDetails.ipRec.project)) {
            let params = {
                "project":      this.domain.inspectDetails.ipRec.project,
                "businessUnit": this.userData.businessUnit
            };
            this.ipMainIdentService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    openWorkCenterFind(): void {
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    workCenterFindFormGridClickOK(rowData: WorkCenterFindFormEvent) {

        this.domain.inspectDetails.ipRec.workCenter = rowData[0].workCenter;
        this.valChanged();
    }

    openCustomerFind(): void {
        // openCustomerFindForm(this, "IP");
        this.customerFindForm.loadComponent().then(element => {
            element.showFindForm("IP");
        })
    }

    customerFindFormGridClickOK(rowData :CustomerFindFormEvent) {

        this.domain.inspectDetails.ipRec.customerNumber = rowData[0].customer;
        this.valChanged();
    }

    openSupplierFind(): void {
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    supplierFindFormGridClickOK(rowData: SupplierFindFormEvent) {

        this.domain.inspectDetails.ipRec.supplier = rowData[0].supplierNumber;
        this.valChanged();
    }

    openFracasIdentifierFind(): void {
        this.fracasIdentifierFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    fracasIdentifierFindFormGridClickOK(rowData: fracasIdentifierFindFormEvent) {

        this.domain.inspectDetails.ipRec.fracasIdentifier = rowData[0].fracasIdentifier;
        this.valChanged();
    }

    openPartCriticalityForm(): void {
        this.partCriticalityFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    partCriticalityFindFormGridClickOK(rowData: PartCriticalityFindFormEvent) {

        this.domain.inspectDetails.ipRec.partCriticalityCode = rowData[0].partCriticalityCode;
        this.valChanged();
    }

    openOperationFind(): void {

        this.lookUpParams.appliesTo = [];
        if (this.myType && this.myType.filterOpcodeFindForm === 'T') {
            this.lookUpParams.filterOpcodeFindForm = "T";
        }
        this.lookUpParams.appliesTo.push("APPLIES_TO_IP");
        this.lookUpParams.workOrder = this.domain.inspectDetails.ipRec.workOrder;
        // openOperationFindForm(this, findFormParams);
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    selectOperationFind(rowData: OperationFindFormEvent) {

        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.operationCode = rowData[0].operationCode;
            this.domain.inspectDetails.ipRec.stepOrder = null;
            this.domain.inspectDetails.ipRec.stepOrderSub = null;
            this.operationCodeModified = true;
            this.autoFillProcessCodes();
            this.populateStepSubStep();
            this.valChanged();
        }
    }

    getOperationCodeData() {
        if (this.operationCodeModified && this.domain.inspectDetails.ipRec.operationCode) {
            this.domain.inspectDetails.processCodeRel = [];
            this.domain.inspectDetails.ipRec.stepOrder = null;
            this.domain.inspectDetails.ipRec.stepOrderSub = null;
            let oparm = {
                "operation":    this.domain.inspectDetails.ipRec.operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.ipMainIdentService.getOperation(oparm).subscribe( data => {
                if (data.message) {
                    const isInvalidOpCode = data.message === "INVALID_OPERATION_CODE";
                    const isNotDefaultOpCode = this.domain.ipSetup.dfltKeyValue !== this.domain.inspectDetails.ipRec.operationCode;
                    if (isInvalidOpCode && isNotDefaultOpCode) {
                        this.domain.inspectDetails.ipRec.operationCode = "";
                    }
                    if (!isInvalidOpCode || isNotDefaultOpCode) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.operationCodeModified = false;
                    this.domain.operation = data;
                    this.autoFillProcessCodes();
                    this.populateStepSubStep();
                }
            });
        }
    }

    operationCodeChanged() {
        this.operationCodeModified = true;
        this.valChanged();
    }

    populateStepSubStep(): void {
        if (!isNullOrEmpty(this.domain.inspectDetails.ipRec.workOrder) && !isNullOrEmpty(this.domain.inspectDetails.ipRec.operationCode)) {
            this.getWoOpStep();
        }
    }

    cancelIpIdent(): void {
        this.domain.inspectDetails = lodash.cloneDeep(this.domain.origDetails);
        if(this.isNullOrUndefined(this.domain.inspectDetails.ipRec)){
            this.domain.inspectDetails.ipRec = {};
            this.domain.inspectDetails.ipRec.dateModified = "";
        }
        this.domain.recordEdited = false;
        this.domain.createIP = false;
        this.loadIPUILayout();
    }

    valChanged(): void {
        this.domain.recordEdited = true;
    }

    inpspectionIdentProcessCodeModal(): void {
        if (this.domain.inspectDetails.processCodeRel.length == 0) {
            this.disableProcessCodeDelete = true;
        }

        showModal("#inspectionIdentProcessCodeModal");
        this.inspectionIdentProcessCodeGridConfig = this.getInspectionIdentProcessCodeConfig();
    }

    getInspectionIdentProcessCodeConfig(): TipGridConfig<IpRecordToProcDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.inspectionIdentProcessCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipMainIdentService.getInspectionIdentProcessCodeColumns(this.vari[0]);
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowRemoved = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoved', e);
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.canDeleteProcessCode(e.data);
                this.selectedProcessCodeIndex = e.rowIndex;
            }
        };
        return gridConfig;
    }

    canDeleteProcessCode(processCodeRowData) {
        if (processCodeRowData) {
            if (processCodeRowData.canDelete == true) {
                this.disableProcessCodeDelete = false;
            } else {
                this.disableProcessCodeDelete = true;
            }
        } else {
            this.disableProcessCodeDelete = true;
        }
    }

    openProcessCodeGridFindForm(): void {

        let params = {
            name: "ipInspect"
        }

        this.processCodeFindForm.loadComponent().then(element => {
            element.showFindForm(params);
        })
    }

    processCodeFindFormGridClickOK(rowData) {

        let add = 0;
        for (let i = 0; i < this.domain.inspectDetails.processCodeRel.length; i++) {
            if (this.domain.inspectDetails.processCodeRel[i].processCode == rowData[0].processCode) {
                add++;
            }
        }
        if (add > 0) {
            let warningMessage = this.getVariMessage("DUPLICATE_PROCESS_CODE"); // to do
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let element = {
                "ipsn":             0,
                "processCode":      rowData[0].processCode,
                "businessUnit":     this.userData.businessUnit,
                "whoModified":      this.userData.loginId,
                "dateModified":     null,
                "ipRecordToProcPk": 0,
                "processDesc":      rowData[0].processDesc,
                "processSpec":      rowData[0].processSpec,
                "customerApproval": rowData[0].customerApproval,
                "specialProcess":   rowData[0].specialProcess,
                "canDelete":        true
            };
            this.domain.inspectDetails.processCodeRel.push(element);
            this.valChanged();
        }
    }

    removeProcessCode(): void {
        this.domain.inspectDetails.processCodeRel.splice(this.selectedProcessCodeIndex, 1);
        this.valChanged();
    }

    autoFillProcessCodes(): void {
        if (!isNullOrEmpty(this.domain.inspectDetails.ipRec.operationCode) && !isNullOrEmpty(this.domain.inspectDetails.ipRec.partNumber)) {
            this.domain.inspectDetails.processCodeRel = [];
            let ipType = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
            let params = {
                "partNumber":    this.domain.inspectDetails.ipRec.partNumber,
                "operationCode": this.domain.inspectDetails.ipRec.operationCode,
                "businessUnit":  this.userData.businessUnit
            };
            this.ipMainIdentService.getAutoFillingInspectionProcessCodes(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.processCodeList) {
                        this.domain.inspectDetails.processCodeRel = data.processCodeList.map(pCode => {
                            pCode.ipsn = 0;
                            pCode.ipRecordToProcPk = 0;
                            pCode.canDelete = ipType.lockProcessCode == "T" ? true : false;
                            return pCode;
                        });
                    }
                }
            });
        }
    }

    validateIpChanges(): boolean {
        if (this.domain.inspectDetails.ipRec.lotQty === 0 ||
            (!isNullOrEmpty(this.domain.inspectDetails.ipRec.workOrder) && this.domain.inspectDetails.ipRec.lotQty > this.domain.stepQty)) {
            let warningMessage = this.getVariMessage("INSP_QTY_WARNING_IP_CREATE");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.domain.focusId = 'lotQty';
                    this.doFocusOnField();
                }
            });
            return false;
        }
        if (isNullOrEmpty(this.domain.inspectDetails.ipRec.comments)) {
            let warningMessage = this.getVariMessage("PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.domain.focusId = 'comments';
                    this.doFocusOnField();
                }
            });
            return false;
        }
        let list = [];
        for (let key in this.lookUpCreateElementById) {
            let item = this.lookUpCreateElementById[key];
            if (item.isRequired != null && item.isRequired === true && !item.dataSource[item.bindValue]) {
                list.push(this.vari[0][item.displayLabelID]);
                item.drawRedBorder = true;
            } else {
                item.drawRedBorder = false;
            }
        }
        if (list.length) {
            let message =  this.vari[0].MISSING + ": " + list.join(', ');
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveIpIdent(): void {
        if (!this.validateIpChanges()) {
            return;
        }

        let params = {
            "ipRec":                this.domain.inspectDetails.ipRec,
            "serialList":           this.domain.inspectDetails.serialList,
            "processCodeList":      this.domain.inspectDetails.processCodeRel.map(obj => obj.processCode),
            "updateComment":        (this.domain.createIP || this.domain.origDetails.ipRec.comments != this.domain.inspectDetails.ipRec.comments),
            "userAcceptedWarnings": this.domain.inspectDetails.userAcceptedWarnings,
            "isFromIpMaintainance": true
        };
        params.ipRec.orderDate = dateToFrmtDate(this.domain.inspectDetails.ipRec.orderDate);
        params.ipRec.dueDate = dateToFrmtDate(this.domain.inspectDetails.ipRec.dueDate);
        params.ipRec.dateInsp = dateToFrmtDate(this.domain.inspectDetails.ipRec.dateInsp);
        params.ipRec.dateCompleted = dateToFrmtDate(this.domain.inspectDetails.ipRec.dateCompleted);
        this.ipMainIdentService.saveIpIdent(params, this.domain.createIP).subscribe(data => {
            if (data.message) {
                if (data.message == "DUPLICATE_WARNING") {
                    let ipInspectMessage = "";
                    if (data.duplicateWarning.duplicateWarning == "NO_REMAINING_QTY_TO_INSPECT") {
                        ipInspectMessage = this.vari[0].NO_REMAINING_QTY_TO_INSPECT.replace("%1%", this.domain.inspectDetails.ipRec.operationCode);
                    } else if (data.duplicateWarning.duplicateWarning == "SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION") {
                        ipInspectMessage = this.vari[0].SINGLE_INSPECT_CAN_NOT_HAVE_ORIG_AND_REINSPECTION.replace("%1%", data.duplicateWarning.reinspectionWarnData);
                    } else if (data.duplicateWarning.duplicateWarning == "IP_DUPLICATE_NON_REINSPECT") {
                        ipInspectMessage = this.vari[0].IP_DUPLICATE_NON_REINSPECT.replace("%1%", data.duplicateWarning.reinspectionWarnData);
                    } else {
                        ipInspectMessage = this.getVariMessage(data.duplicateWarning.duplicateWarning);
                    }
                    this.tipSharedService.messageDialogBoxService.show(ipInspectMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message == "TRACEABLE_WARNING") {
                    let ipType = this.getIPType(  this.domain.inspectDetails.ipRec.typeCode );
                    let validationType = "P";
                    if (ipType.ipTypeExt) {
                        validationType = ipType.ipTypeExt.invokeTraceabilityControlIp;
                    }
                    if (validationType == "P") {
                        let warningMessage = data.traceableWarningMessage;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let ipInspectYesNoMessage = data.traceableWarningMessage;
                        this.ynSelect = "traceableWarn";
                        this.tipSharedService.messageDialogBoxService.show(ipInspectYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                            if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.clickWarningYes();
                            } else {
                                this.clickWarningNo();
                            }
                        })
                    }
                } else {
                    this.setLookupObj(this.lookUpCreateElementById);
                    this.handleValidationErrors(data.message);
                }
            } else {

                if(!this.isNullOrUndefined(this.domain.origDetails.ipRec) && this.domain.origDetails.ipRec.partNumber !== data.ipRec.partNumber) {
                    this.applyDmWhereUsedChanges(this.userData.businessUnit, "IP", this.domain.ipSelectRow.ipsn, this.domain.ipSelectRow.ipsn, data.ipRec.partNumber);
                }
                this.domain.inspectDetails = data;
                this.domain.inspectDetails.ipRec.orderDate = frmtDateToDate(this.domain.inspectDetails.ipRec.orderDate);
                this.domain.inspectDetails.ipRec.dueDate = frmtDateToDate(this.domain.inspectDetails.ipRec.dueDate);
                this.domain.inspectDetails.ipRec.dateInsp = frmtDateToDate(this.domain.inspectDetails.ipRec.dateInsp);
                this.domain.inspectDetails.ipRec.dateCompleted = frmtDateToDate(this.domain.inspectDetails.ipRec.dateCompleted);
                this.domain.origDetails = lodash.cloneDeep(this.domain.inspectDetails);
                if (this.domain.createIP) {
                    this.updateOrAddInGrid();
                }
                this.getSerialNumbers();
                this.cancelIpIdent();
                this.domain.selectedWO = data.workOrder;
            }
        });
    }

    defaultUiFields(): void {

        this.domain.inspectDetails.ipRec.ipTypeSelectionList = ['F', 'L', 'E', 'P']
        this.criticalView = [
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":      this.domain.inspectDetails.ipRec,
                "bindValue":      "ipsn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            },
            {
                "id":                "inspStatus",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_STATUS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "inspStatus",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "INSPECTION_STATUS"
            },
            {
                "id":                "iptype",
                "elementType":       "dropdown",
                "displayLabelID":    "DEFAULT_INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "iptype",
                "ngChangeEvent": this.valChanged.bind(this),
                "dropdownselection": "ipTypeSelectionList",
                "helpdoc_key":       "INSPECTION_TYPE"
            },
            {
                "id":                "typeCode",
                "elementType":       this.domain.createIP ? "dropdownOper" : "input",
                "displayLabelID":    "IP_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.domain.createIP ? false : true,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "typeCode",
                "ngChangeEvent": this.typeCodesShift.bind(this),
                "dropdownselection": "ipTypes",
                "helpdoc_key":       "INSPECTION_TYPE"
            },
            {
                "id":                "typeCodeRev",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_TYPE_REVISION",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "typeRev",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "INSPECTION_TYPE_REVISION"
            },
            {
                "id":                "partNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "partNumber",
                "ngClickEvent":  this.openPartFind.bind(this),
                "ngChangeEvent": this.valChanged.bind(this),
                "ngBlurEvent":    this.partSubLoad.bind(this),
                "helpdoc_key":       "PART_NUMBER"
            },
            {
                "id":                "partDesc",
                "elementType":       "input",
                "displayLabelID":    "PART_DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "partDesc",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "PART_DESCRIPTION"
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.domain.inspectDetails.ipRec,
                "bindValue":         "partRevision",
                "maxlength":         20,
                "ngChangeEvent":     this.valChanged.bind(this),
                "helpdoc_key":       "PART_REVISION"
            },
            {
                "id":                "drawingRev",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "drawingRev",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "DRAWING_REVISION"
            },
            {
                "id":                "orderDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_RELEASED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "orderDate",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "DATE_RELEASED"
            },
            {
                "id":                "supplier",
                "elementType":       "searchableinput",
                "displayLabelID":    "SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "supplier",
                "ngChangeEvent":  this.valChanged.bind(this),
                "ngClickEvent":   this.openSupplierFind.bind(this),
                "helpdoc_key":       "SUPPLIER"
            },
            {
                "id":                "dateInsp",
                "elementType":       "date",
                "displayLabelID":    "DATE_INSPECTION_STARTED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "dateInsp",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "DATE_STARTED"
            },
            {
                "id":                    "lotQty",
                "elementType":           "input",
                "displayLabelID":        "INSPQTY",
                "isVisible":             true,
                "isReadOnly":            false,
                "isRequired":            false,
                "drawRedBorder":         false,
                "isRequiredIconVisible": true,
                "dataSource":        this.domain.inspectDetails.ipRec,
                "bindValue":             "lotQty",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":           "INSPECTION_QUANTITY"
            },
            {
                "id":                "qtyAccepted",
                "elementType":       "input",
                "displayLabelID":    "QUANTITY_ACCEPTED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "qtyAccepted",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "QUANTITY_ACCEPTED"
            },
            {
                "id":                "qtyScrap",
                "elementType":       "input",
                "displayLabelID":    "QUANTITY_SCRAPPED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "qtyScrap",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "QUANTITY_SCRAPPED"
            },
            {
                "id":                "country",
                "elementType":       "input",
                "displayLabelID":    "COUNTRY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "country",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "COUNTRY"
            },
            {
                "id":                "currentOperation",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "currentOperation",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "CURRENT_OPERATION",
                "maxlength":               20
            },
            {
                "id":                "currentOperDesc",
                "elementType":       "input",
                "displayLabelID":    "OPERATION_DESC",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "currentOperDesc",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "DESCRIPTION"
            },
            {
                "id":                "drawingNumber",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "drawingNumber",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "DRAWING_NUMBER"
            },
            {
                "id":                "additionalChanges",
                "elementType":       "input",
                "displayLabelID":    "ADDITIONAL_CHANGES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "additionalChanges",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "ADDITIONAL_CHANGES"
            },
            {
                "id":                "mfgProcessRef",
                "elementType":       "input",
                "displayLabelID":    "MFG_PROCESS_REF",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "mfgProcessRef",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "MANUFACTURING_PROCESS_REF"
            },
            {
                "id":                "supplierPartNumber",
                "elementType":       "input",
                "displayLabelID":    "SUPPLIER_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "supplierPartNumber",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                "mfgPartNumber",
                "elementType":       "input",
                "displayLabelID":    "MANUFACTURING_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "mfgPartNumber",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "MANUFACTURING_PART_NUMBER"
            },
            {
                "id":                "fracasIdentifier",
                "elementType":       "searchableinput",
                "displayLabelID":    "FRACAS_IDENTIFIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "ngClickEvent":  this.openFracasIdentifierFind.bind(this),
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "fracasIdentifier",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "FRACAS_IDENTIFIER"
            },
            {
                "id":                "productGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "productGroup",
                "ngClickEvent":   this.openProdGroupFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "PRODUCT_GROUP"
            },
            {
                "id":                "productSubgroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_SUB_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "productSubgroup",
                "ngClickEvent":   this.openProdSubGroupFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "PRODUCT_SUB_GROUP"
            },
            {
                "id":                "orgLotQty",
                "elementType":       "input",
                "displayLabelID":    "ORIGINAL_LOT_QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "origLotQty",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "LOT_QUANTITY"
            },
            {
                "id":                "location",
                "elementType":       "searchableinput",
                "displayLabelID":    "LOCATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.domain.inspectDetails.ipRec,
                "bindValue":         "location",
                "ngChangeEvent":     this.valChanged.bind(this),
                "ngClickEvent":      this.openLocationCodeFindForm.bind(this),
                "ngBlurEvent":       this.locationCodeOrFactoryCodeChanged.bind(this),
                "helpdoc_key":       "LOCATION_CODE"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "workOrder",
                "ngClickEvent":   this.openWorkOrderFind.bind(this),
                "ngChangeEvent":  this.workOrderChanged.bind(this),
                "ngBlurEvent":    this.getWorkOrderData.bind(this),
                "helpdoc_key":       "WORK_ORDER"
            },
            {
                "id":                "warehouse",
                "elementType":       "input",
                "displayLabelID":    "WAREHOUSE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "warehouse",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "WAREHOUSE"
            },
            {
                "id":                "dueDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETE_SCHED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "dueDate",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "DATE_COMPLETION_SCHEDULED"
            },
            {
                "id":                "dateComp",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "dateCompleted",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "DATE_COMPLETED"
            },
            {
                "id":                "factoryCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "FACTORY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "factoryCode",
                "ngChangeEvent":     this.valChanged.bind(this),
                "ngClickEvent":      this.openFactoryCodeFindForm.bind(this),
                "ngBlurEvent":       this.locationCodeOrFactoryCodeChanged.bind(this),
                "helpdoc_key":       "FACTORY_CODE"
            },
            {
                "id":                "contract",
                "elementType":       "searchableinput",
                "displayLabelID":    "CONTRACT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "contract",
                "ngClickEvent":   this.openContractFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "CONTRACT"
            },
            {
                "id":                "project",
                "elementType":       "searchableinput",
                "displayLabelID":    "PROJECT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "project",
                "ngClickEvent":   this.openProjectFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "ngBlurEvent":    this.getProjectData.bind(this),
                "helpdoc_key":       "PROJECT_NUMBER"
            },
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.inspectDetails.ipRec,
                "bindValue":               "projectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "operationCode",
                "ngClickEvent":   this.openOperationFind.bind(this),
                "ngBlurEvent":    this.getOperationCodeData.bind(this),
                "ngChangeEvent":  this.operationCodeChanged.bind(this),
                "helpdoc_key":       "OPERATION_CODE",
                "maxlength":               15,
            },
            {
                "id":                "stepOrder",
                "elementType":       "number",
                "displayLabelID":    "STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "stepOrder",
                "ngBlurEvent":   this.getWoOpStep.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "STEP_ORDER_SUB_STEP_ORDER",
                "numMaxValue":       9999999999,
                "numMinValue":       -9999999999
            },
            {
                "id":                "stepOrderSub",
                "elementType":       "number",
                "displayLabelID":    "SUB_STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "stepOrderSub",
                "ngChangeEvent":  this.valChanged.bind(this),
                "ngBlurEvent":   this.getWoOpStep.bind(this),
                "helpdoc_key":       "STEP_ORDER_SUB_STEP_ORDER",
                "numMaxValue":       9999999999,
                "numMinValue":       -9999999999
            },
            {
                "id":                "programCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "PROGRAM_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "programCode",
                "ngClickEvent":   this.openProgramFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "PROGRAM_CODE"
            },
            {
                "id":                "workCenter",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_CENTER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "workCenter",
                "ngClickEvent":   this.openWorkCenterFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "WORK_CENTER"
            },
            {
                "id":                "commRefNum",
                "elementType":       "searchableinput",
                "displayLabelID":    "COMMODITY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "commRefNum",
                "ngClickEvent":  this.openCommodityFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "COMMODITY_CODE"
            },
            {
                "id":                "partGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "partGroup",
                "ngClickEvent":   this.openPartGroupFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "PART_GROUP"
            },
            {
                "id":                "hostOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "HOST_ORDER_NUMBER",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "hostOrderNumber",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "HOST_ORDER_NUMBER"
            },
            {
                "id":                "partCriticalityCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_CRITICALITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "ngClickEvent":  this.openPartCriticalityForm.bind(this),
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "partCriticalityCode",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "PART_CRITICALITY"
            },
            {
                "id":                "salesOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "salesOrderNumber",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "SALES_ORDER_NUMBER"
            },
            {
                "id":                "salesOrderLineNumber",
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_LINE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "salesOrderLineNumber",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                      "workSupervisor",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":               this.domain.inspectDetails.ipRec,
                "bindValue":               "workSupervisor",
                "ngClickEvent":            this.findSuper.bind(this),
                "ngChangeEvent":          this.valChanged.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent":   this.drilldownWorkSupervisor.bind(this),
                "helpdoc_key":             "WORK_SUPERVISOR"
            },
            {
                "id":                "customerNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "customerNumber",
                "ngClickEvent":   this.openCustomerFind.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "CUSTOMER_NUM"
            },
            {
                "id":                "partPlanner",
                "elementType":       "searchableinput",
                "displayLabelID":    "PLANNER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "partPlanner",
                "ngClickEvent":   this.findPlanner.bind(this),
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "PLANNER"

            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.inspectDetails.ipRec,
                "bindValue":               "startedBy",
                "ngChangeEvent":        this.valChanged.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownStartedBy.bind(this),
                "helpdoc_key":             "STARTED_BY"
            },
            {
                "id":                "comments",
                "elementType":       "textareaForTextSummary",
                "displayLabelID":    "COMMENTS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":         this.domain.inspectDetails.ipRec,
                "maxlength":         255,
                "bindValue":         "comments",
                "ngChangeEvent":     this.valChanged.bind(this),
                "zoomMemoEvent":     this.openZoomMemoForm.bind(this),
                "isSummaryElement":  true,
                "helpdoc_key":       "COMMENTS_GLOBAL"
            },
            // {
            //     "id":                      "comments",
            //     "elementType":             "textarea",
            //     "displayLabelID":          "SCHEDULE_COMMENTS",
            //     "isVisible":               true,
            //     "isReadOnly":              false,
            //     "dataSource":              this.domain.inspectDetails.ipRec,
            //     "ngChangeEvent":           this.valChanged.bind(this),
            //     "bindValue":               "scheduleComments",
            //     "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
            //     "isLockIconVisible":       false,
            //     "isRequiredIconVisible":   false,
            //     "isLookupIconVisible":     false,
            //     "isNullIconVisible":       false,
            //     "isValidationIconVisible": false,
            //     "helpdoc_key":             "COMMENTS_GLOBAL"
            // },
            {
                "id":                "reinspect",
                "elementType":       "checkbox",
                "displayLabelID":    "REINSPECTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "reinspect",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "REINSPECTION_CB"
            },
            {
                "id":                "fromHost",
                "elementType":       "checkbox",
                "displayLabelID":    "FROM_HOST",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.domain.inspectDetails.ipRec,
                "bindValue":         "fromHost",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "FROM_HOST"
            }
    ];
    }

    typeCodesShift(): void {
        this.domain.inspectDetails.ipTypeObj = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
        this.myType = this.domain.inspectDetails.ipTypeObj;
        this.domain.inspectDetails.ipRec.typeRev = this.myType.typeRev;
        this.setConditionalAttributes(this.domain.inspectDetails.ipRec, this.lookUpCreateElementById);
        this.setConditionalValues();
    }

    loadIPUILayout(): void {
        this.defaultUiFields();
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
        let combinedArrayOfAllSection = [ this.criticalView ];
        this.lookUpCreateElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        if (this.domain.inspectDetails.ipTypeObj) {
            this.myType = this.domain.inspectDetails.ipTypeObj;
        }
        this.setConditionalAttributes(this.domain.inspectDetails.ipRec, this.lookUpCreateElementById);
        this.setConditionalValues();
    }

    setConditionalAttributes(rec, luobj:  Map<string|number, TipQaUiElement>) {
        if (this.myType && rec.ipsn !== null) {
            let item: any;

            // work order
            item = luobj.get('workOrder');
            item.isVisible = this.myType.woValidate === 'D' ? false : true;
            item.isRequired = this.myType.woValidate === 'V' ? true : false;

            // part number
            item = luobj.get('partNumber');
            item.isVisible = true;
            luobj.get('partDesc').isVisible = true;
            luobj.get('partRevision').isVisible = true;
            item.isRequired = this.myType.pnValidate === 'V' ? true : false;
            item.isReadOnly = this.myType.editPn === 'T' ? false : true;

            if (this.myType.pnValidate === 'D') {
                item.isVisible = false;
                luobj.get('partDesc').isVisible = false;
                luobj.get('partRevision').isVisible = false;
            }

            // operation code
            item = luobj.get('operationCode');
            item.isVisible = this.myType.operationValidate === 'D' ? false : true;
            item.isRequired = this.myType.operationValidate === 'V' ? true : false;

            // step order
            item = luobj.get('stepOrder');
            item.isVisible = true;
            item.isRequired = false;
            if (this.myType.operationValidate === 'D') {
                item.isVisible = false;
            }
            if (this.myType.requireStepOrder === 'T') {
                item.isRequired = true;
                item.isVisible = true;
            }

            // sub step order
            item = luobj.get('stepOrderSub');
            item.isVisible = true;
            item.isRequired = false;
            if (this.myType.operationValidate === 'D') {
                item.isVisible = false;
            }
            if (this.myType.requireStepOrderSub === 'T') {
                item.isRequired = true;
                item.isVisible = true;
            }

            // factoryCode
            item = luobj.get('factoryCode');
            item.isVisible = this.myType.factoryValidate === 'D' ? false : true;
            item.isRequired = this.myType.factoryValidate === 'V' ? true : false;

            // warehouse
            item = luobj.get('warehouse');
            item.isVisible = this.myType.warehouseValidate === 'D' ? false : true;
            item.isRequired = this.myType.warehouseValidate === 'V' ? true : false;

            // work center
            item = luobj.get('workCenter');
            item.isVisible = this.myType.wcValidate === 'D' ? false : true;
            item.isRequired = this.myType.wcValidate === 'V' ? true : false;

            // program
            item = luobj.get('programCode');
            item.isVisible = this.myType.programValidate === 'D' ? false : true;
            item.isRequired = this.myType.programValidate === 'V' ? true :  false;

            // project
            item = luobj.get('project');
            item.isVisible = this.myType.projectValidate === 'D' ? false : true;
            item.isRequired = this.myType.projectValidate === 'V' ? true : false;
            item.isReadOnly = this.myType.editProject === 'T' ? false : true;

            // contract
            item = luobj.get('contract');
            item.isVisible = this.myType.contractValidate === 'D' ? false : true;
            item.isRequired = this.myType.contractValidate === 'V' ? true : false;
            item.isReadOnly = this.myType.editContract === 'T' ? false : true;

            // location
            item = luobj.get('location');
            item.isVisible = this.myType.locationValidate === 'D' ? false : true;
            item.isRequired = this.myType.locationValidate === 'V' ? true : false;

            // part revision
            item = luobj.get('partRevision');
            item.isReadOnly = this.myType.allowModPartRev === 'T' ? false : true;
            item.isVisible = this.myType.allowModPartRev === 'T' ? true : false;

            // Host order Number
            item = luobj.get('hostOrderNumber');
            item.isReadOnly = this.myType.hostOrderNumValidate === 'D' ? true : false;
            item.isVisible = this.myType.hostOrderNumValidate === 'D' ? false : true;

            // partPlanner
            item = luobj.get('partPlanner');
            item.isVisible = this.myType.plannerValidate == 'D' ? false : true;

            // part group
            item = luobj.get('partGroup');
            item.isVisible = this.myType.partgroupValidate == 'D' ? false : true;

            // supplier part number
            item = luobj.get('supplierPartNumber');
            item.isVisible = this.myType.supplierPartNumValidate == 'D' ? false : true;

            //manufacturing part number
            item = luobj.get('mfgPartNumber');
            item.isVisible = this.myType.manPartNumValidate == 'D' ? true : false;

            //fracas
            item = luobj.get('fracasIdentifier');
            item.isVisible = this.myType.fracasIdValidate == 'D' ? true : false;

            //product group
            item = luobj.get('productGroup');
            item.isVisible = this.myType.productGroupValidate == 'D' ? true : false;

            //product sub group
            item = luobj.get('productSubgroup');
            item.isVisible = this.myType.productSubGroupValidate == 'D' ? true : false;

            //sales order
            item = luobj.get('salesOrderNumber');
            item.isVisible = this.myType.salesOrdNumValidate == 'D' ? true : false;

            //sales order line
            item = luobj.get('salesOrderLineNumber');
            item.isVisible = this.myType.salesOrdLineNumValidate == 'D' ? true : false;

            //commodity code ref
            item = luobj.get('commRefNum');
            item.isVisible = this.myType.commCodeValidate == 'D' ? true : false;

            // Inspection Type
            if (!lodash.size(this.domain.inspectDetails.ipRec.iptype) && this.myType.dfltNewInspType) {
                this.domain.inspectDetails.ipRec.iptype = this.myType.dfltNewInspType;
            }
        }

        this.lookUpCreateElementById.forEach((value, key) => {
            value.isReadOnly = (this.domain.readOnly || this.domain.inactiveList || this.domain.inspectDetails.ipRec.ipsn == null) ? true : value.isReadOnly;
        })
    }

    setConditionalValues (): void {
        if (this.domain.inspectDetails.ipRec.ipsn) {
            this.myType = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
            if (this.myType && this.myType.defaultManProcRefToWo === 'T') {
                this.domain.inspectDetails.ipRec.mfgProcessRef = this.domain.inspectDetails.ipRec.workOrder;
            }
        }
    }

    setLookupObj(val: Map<string|number, TipQaUiElement>) {
        this.domain.lookupObj = val;
    }

    workOrderChanged(): void {
        this.workOrderModified = true;
        this.domain.recordEdited = true;
    }

    getWorkOrderData(): void {
        let ipType = this.getIPType(this.domain.inspectDetails.ipRec.typeCode);
        if (this.domain.inspectDetails.ipRec.workOrder && this.workOrderModified) {
            let params = {
                "workOrder":    this.domain.inspectDetails.ipRec.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.ipMainIdentService.getWorkOrder(params).subscribe(data => {
                if (data.message) {
                    if (ipType.woValidate == "V" || ipType.woValidate == "N") {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (data.workOrder) {
                        this.setWorkOrderRelatedData(data.workOrder);
                        this.workOrderModified = false;
                    }
                }
            });
        } else {
            if (ipType.woValidate == "V" || ipType.woValidate == "N") {
                let warningMessage = this.vari[0].ENTER_VALID_WORK_ORDER;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            }
        }
    }

    getLookupObj (): Map<string|number, TipQaUiElement> {
        return this.domain.lookupObj;
    }

    handleValidationErrors (message: string): void {
        let errors;
        let isJson = true;

        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            let warningMessage = this.getVariMessage(message);
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.inspectDetails.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    this.validData = false;
                    this.getLookupObj().get(key).drawRedBorder = true;
                    //
                    ekey = errors[key][1];
                    str = this.getVariMessage(ekey);
                    dkey = this.getLookupObj().get(key).displayLabelID;
                    if (!dkey) {
                        dkey = key;
                    }
                    errorMsg += (str.replace("%1%", this.getVariMessage(dkey)) + '\n');
                    if (this.domain.focusId == "") {
                        this.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.domain.savedDataWarningMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.tipSharedService.messageDialogBoxService.show(errorMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataWarningMsgs.length > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage (): boolean {

        if (this.domain.savedDataWarningMsgs.length) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.getLookupObj().get(key).displayLabelID;
            if (!dkey) {
                dkey = key;
            }
            this.domain.focusId = key;
            let createWarningMessage = this.getVariMessage(ekey);
            createWarningMessage = createWarningMessage.replace("%1%", this.getVariMessage(dkey));
            this.tipSharedService.messageDialogBoxService.show(createWarningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let index = this.domain.savedDataWarningMsgs.findIndex((element) => {
                        return element[0] == this.domain.focusId;
                    });
                    if (index > -1) {
                        this.domain.savedDataWarningMsgs.splice(index, 1);
                        this.domain.inspectDetails.userAcceptedWarnings.push(this.domain.focusId);
                    }
                    this.showNextWarningMessage();
                } else {
                    this.doFocusOnField();
                }
            });
            return false;
        } else {
            this.saveIpIdent();
            return true;
        }
    }

    clickWarningYes (): void {
        switch ( this.ynSelect ) {
            case "traceableWarn":
                this.domain.inspectDetails.userAcceptedWarnings.push("TRACEABLE_WARNING");
                this.saveIpIdent();
                break;
            default:
                break;
        }
        this.ynSelect = "";
    }

    clickWarningNo (): void {
        switch ( this.ynSelect ) {
            default:
                this.doFocusOnField();
                break;
        }
        this.ynSelect = "";
    }

    doFocusOnField(): void {
        if (this.domain.focusId) {
            this.doFocus('#' + this.domain.focusId)
        }
    }

    showAuditTrail(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("IP", this.domain.inspectDetails.ipRec.ipsn, this.domain.inspectDetails.ipRec.businessUnit)
            })

    }

    getWoOpStep() {
        let params: GetGWorkOrderOperationStepsListRequestDTO = {
            "workOrder":     this.domain.inspectDetails.ipRec.workOrder,
            "operationCode": this.domain.inspectDetails.ipRec.operationCode,
            "stepOrder":     this.domain.inspectDetails.ipRec.stepOrder,
            "stepOrderSub":  this.domain.inspectDetails.ipRec.stepOrderSub,
            "businessUnit":  this.userData.businessUnit
        };
        this.ipMainIdentService.getWorkOrderOperationStepsListFindForm(params).subscribe(data => {
            if (data) {
                if (data.operationCode != null && data.operationCode !== "") {
                    this.domain.inspectDetails.ipRec.operationCode = data.operationCode;
                }
                if (data.stepOrder != null && data.stepOrder != 0) {
                    this.domain.inspectDetails.ipRec.stepOrder = data.stepOrder;
                }
                if (data.stepOrderSub != null && data.stepOrderSub != 0) {
                    this.domain.inspectDetails.ipRec.stepOrderSub = data.stepOrderSub;
                }
                this.domain.inspectDetails.ipRec.lotQty = data.stepQty ? data.stepQty : this.domain.inspectDetails.ipRec.lotQty;
                this.setStepQty(data.stepQty);
            }
        });
    }

    setStepQty(stepQty: number) {
        this.domain.stepQty = stepQty ? stepQty : this.domain.selectedWO ? this.domain.selectedWO.orderQty : null;
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    getIpSetup () : void {
        this.ipMainIdentService.getIpSetup().subscribe( data => {
            if ( data.message ) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
            } else {
                this.domain.ipSetup = data.ipSetup;
            }
        } );
    }

}

export { IpMainIdentComponent as IpMainIdent };
