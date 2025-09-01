import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { SourceInspectionDomain } from "./sourceInspection.domain";
import { SourceInspectionService } from "./sourceInspection.service";
import { SourceInspectionCommonController } from "./sourceInspectionCommon.controller";
// TODO: Fix hlog import - import $log from "hlog";
import { SupplierFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { firstValueFrom } from "../../utils/observableUtils";
import * as lodash from 'lodash';
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { frmtDateToDate } from "../../utils/dateUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { PoNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { ManufacturerFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component";
import { RiPoLineItem } from "src/sm_client/app/common/dataservice/domain/riPoLineItem.model";
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { RiSetup } from "src/sm_client/app/common/dataservice/domain/riSetup.model";
import { RiPoLineShipment } from "src/sm_client/app/common/dataservice/domain/riPoLineShipment.model";
import { SiIdentificationResponseDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationResponseDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { SiCreateBeginRequestDTO } from "src/sm_client/app/common/dataservice/dto/siCreateBeginRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { PoClauseDetailDTO } from "src/sm_client/app/common/dataservice/dto/poClauseDetailDTO.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { InfoDrillDownType, InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';

@Component({
    selector: 'source-inspection',
	templateUrl: './sourceInspection.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        TipDateFieldComponent,
        TipAttachmentBarComponent,
        GridComponent,
        FormsModule,
        TipAuditTrailComponent,
        SupplierFindFormComponent,
        PoNumberFindFormComponent,
        ManufacturerFindFormComponent
    ]
})
export class SourceInspectionComponent extends SourceInspectionCommonController implements OnInit, OnDestroy {

    poDetailGridContainer : string;
    inspectionQty: number;
    poDetailGridConfig: TipGridConfig<PoClauseDetailDTO>;
    poDetailGridData : PoClauseDetailDTO[];
    defaultContacts : SupplierContactDTO[];
    poNumber : string;
    poLineNumber : number;
    siPoPartNumber : string;
    internalContact : string;
    disPartTraceBySerialNumber : boolean;
    siScheduleDate : Date;
    minusQty : boolean;
    zeroQty: boolean;
    InspQtyError : boolean;
    shipmentQty: number;
    availableQty: number;
    inspQty : number;
    siPoPartRevision : string;
    releaseNum: number;
    createHide : boolean;
    deleteHide : boolean;
    saveHide : boolean;
    cancelHide : boolean;
    userData: any;
    poResolve : any;
    poReject : any;
    internalUser: boolean;
    siUserAuth: any = {};
    poDetailAttachSettings: TipAttachmentSettings;
    poLineAttachSettings: TipAttachmentSettings;
    siConfigData: RiSetup;
    supplierLength: number;
    supplier: string;
    disableSupplierField: boolean;
    siteCode: string;
    poNumberValidate: string;
    siPoLock: boolean;
    reqPoLineSI: boolean;
    siPoLineLock: boolean;
    appliesToSiPoNumber: boolean;
    siPomfgPartNumber: string;
    disManDropDown: boolean;
    invalidSiteCode: boolean;
    poLineReq: string;
    siPoRecord: any; // RiPoLineItem
    invalidPO: boolean;
    invalidPOLine: boolean;
    invalidInput: boolean;
    siPartRecord: GItemMaster = {};
    shipmentList: RiPoLineShipment[];
    createdQty: number;
    siPartTraceBySerialNumber: string;
    vendorDetail: any;
    newWhoResp: string;
    infoMessage: string;
    invalidSupplier: boolean;
    siteCodeList: string[];
    manufactureReq: boolean;
    requiredInspQty: boolean;
    siResultData: SiIdentificationResponseDTO;
    fromState: string;
    API_BASE_URL: string;
    businessUnit: string;
    poDetailObj: PoClauseDetailDTO;
    poDetailNotes: string;
    poLineNotes: string;
    poHeaderNotes: string;
    canCreate: boolean;
    poValidate: any; // usage only in html
    appliesToSiNumber: any // usage only in html
    invalidContacts: any; // usage olny in html
    suppliers: string[];

    @ViewChild("commentsAttachment") commentsAttachment: TipAttachmentBarComponent;
    @ViewChild("instructionAttachment") instructionAttachment: TipAttachmentBarComponent;

    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(element);
    }

    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set manufactuerFindFormInit(element: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(public sourceInspectionService: SourceInspectionService, domain: SourceInspectionDomain, tipSharedService: TipSharedService, private router: Router)  {
        super("sourceInspection", sourceInspectionService, domain, tipSharedService);

    }
    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.onConstructor();
        this.domain.onBusinessUnitUpdated(this.userData);
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        this.getPwadmin();
        this.suppliers = this.userData.suppliers;
        if (this.domain.siConfig == null) {
            this.riSetupData();
        }

        this.lang = this.vari[0];
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        // this.siInspection = siInspection;
        // this.labels = this.angularDataService.returnLanguage()[0];
        if (!this.vari) {
            this.initLanguage();
        }
        if (this.domain.getSIAuth()) {
            this.siUserAuth = this.domain.getSIAuth();
        }
        this.poDetailGridContainer = 'poDetailGridContainer';
        this.poDetailGridConfig = this.getPoDetailGridConfig();
        this.poDetailGridData = [];
        this.defaultContacts = [];
        this.poNumber = null;
        this.poLineNumber = null;
        this.siPoPartNumber = null;
        this.internalContact = null;
        this.disPartTraceBySerialNumber = false;
        this.siScheduleDate = null;
        this.minusQty = false;
        this.InspQtyError = false;
        this.inspQty = null;
        this.siPoPartRevision = null;
        this.releaseNum = 0;
        this.createHide = false;
        this.deleteHide = false;
        this.saveHide = false;
        this.cancelHide = false;
        this.poResolve = null;
        this.poReject = null;
        super.activate();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.poDetailAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.poLineAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.poDetailAttachSettings);
        this.setupAttachBars(this.poLineAttachSettings);
    }

    riSetupData() {
        let params: SiCreateBeginRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.sourceInspectionService.getSIConfig(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.router.navigate(['error'], { queryParams: { "data": data.message } });
                } else {
                    this.siConfigData = data.riSetup;
                    this.domain.enablePurchaseDetail = this.siConfigData.activatePurchDetail === 'D' ? false : true;  //D-disabled;O-pptional;R-required
                    this.domain.setSiConfig(this.siConfigData);
                }
            });
    }

    getPwadmin() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.sourceInspectionService.getSiPwAdmin(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.router.navigate(['error'], { queryParams: { "data": data.message } });
                } else {
                    this.domain.setRiPwadmin(data.riPwAdmin);
                    this.canCreate = false;
                    if (this.domain.getRiPwadmin() && this.domain.getRiPwadmin().recordSourceInsp == 'T') {
                        this.canCreate = true;
                    }
                }
            });
    }

    createSI() {
        this.supplierLength = this.userData.suppliers.length;
        if (this.supplierLength == 1) {
            //Auto select supplier if there is only one in list
            this.supplier = this.userData.suppliers[0];
            //Disable the supplier select field if businessunit is not manage by sitecode
            if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'F') {
                this.disableSupplierField = true;
            } else {
                this.updateSiteCode();
            }
        } else {
            //Auto select default supplier and site code if there is multiple available in list
            this.supplier = this.userData.restrictSupplier;
            this.siteCode  = this.userData.restrictSupplierSite;
            this.updateSiteCode();
        }
        this.siConfigData = this.domain.getSiConfig();
        // this.domain.setSiConfig(this.siConfigData);
        this.poNumberValidate = this.siConfigData.poNumberValidate;
        if (this.siConfigData.lockPoFld == 'T') {
            this.siPoLock = true;
        } else {
            this.siPoLock = false;
        }
        if (this.siConfigData.reqPoLineNumSi == 'T') {
            this.reqPoLineSI = true;
        } else {
            this.reqPoLineSI = false;
        }
        if (this.siConfigData.lockPoLineFld == "T") {
            this.siPoLineLock = true;
        } else {
            this.siPoLineLock = false;
        }
        if (this.siConfigData.appliesToSiPoNumber == 'T') {
            this.appliesToSiPoNumber = true;
        } else {
            this.appliesToSiPoNumber = false;
        }
        if (this.supplier && this.siConfigData.autofillManWSup == "T") {
            this.siPomfgPartNumber = this.supplier;
        } else {
            this.siPomfgPartNumber = "";
        }
        if (this.siConfigData.appliesToSiMan == "F") {
            this.disManDropDown = true;
        }
        this.internalContact = this.userData.loginId;

        // TODO: Fix hlog usage - $log.info('RESULTS: ', this.siConfigData);
        showModal('#siCreate');
    }

    openNcSupplierFindForm() {
   
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm(this, this.supplier);
        })
    }

    queryManufacturer() {
 
        this.manufacturerFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    manufacturerFindFormGridClickOK(rows) {
        this.siPomfgPartNumber = this.singleValueFromArray(rows, 'manufacturer');
    
    }

    singleValueFromArray(array, field) {
        return array && array.length > 0 && array[0][field] != undefined && array[0][field] != null ? array[0][field] : "";
    }

    getDefaultContacts() {
        this.invalidSiteCode = false;
        if ( this.supplier ) {
            let params = {
                "supplier":     this.supplier,
                "siteCode":     isNullOrEmpty(this.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.siteCode,
                "businessUnit": this.userData.businessUnit
            };
            this.sourceInspectionService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.contactList.length > 0) {
                        this.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    populateFields() {
        if (this.poNumber != null && (this.siConfigData.reqPoLineNumSi == 'F' || this.poLineNumber != null)) {
            this.populateData();
        }
    }

    populateData() {
        this.siConfigData = this.domain.getSiConfig();
        this.poLineReq = this.siConfigData.reqPoLineNumSi;
        let requestData = {
            "poNumber":       lodash.toUpper(this.poNumber),
            "poLineNumber":   this.poLineNumber,
            "releaseNum":     this.releaseNum,
            "reqPoLineNumSi": this.poLineReq
        };
        this.siPoRecord = firstValueFrom(this.sourceInspectionService.getSIRecordData(requestData))
            .then(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                this.disableSupplierField = false;
                if (data.message) {
                    this.invalidPO = true;
                    this.invalidPOLine = true;
                    this.invalidInput = true;
                    this.siPoPartNumber = null;
                    this.siScheduleDate = null;
                    this.siPoPartRevision = null;
                    this.internalContact = null;
                    this.siPartTraceBySerialNumber = null;
                } else {
                    this.siPoRecord = data.siRecord;
                    this.domain.setPORecord(this.siPoRecord);
                    this.siPartRecord = data.siPartRecord;
                    this.domain.setPartRecord(this.siPartRecord);
                    this.setSerialization();
                    this.siPoPartNumber = this.siPoRecord.partNumber;
                    this.shipmentList = data.shipmentList;
                    this.createdQty = data.createdQty;
                    this.domain.setShipmentList(this.shipmentList);
                    this.siScheduleDate = this.siScheduleDate ? this.siScheduleDate : this.siPoRecord.scheduleDate;
                    this.formatDate();
                    this.siPoPartRevision = this.siPoRecord.partRevision;
                    this.internalContact = this.userData.loginId;
                    this.invalidInput = false;
                    this.invalidPO = false;
                    this.invalidPOLine = false;
                    // this.countAvailableQty();
                    //Auto populate supplier and sitecode associated to po line and disable the input field.
                    this.supplier = this.siPoRecord.supplier;
                    this.siteCode = this.siPoRecord.siteCode;
                    this.updateSiteCode();
                    if (this.supplier) {
                        this.disableSupplierField = true;
                    }
                }
                // TODO: Fix hlog usage - $log.info('RESULTS: ', this.siPoRecord, this.siPartRecord, this.vendorDetail);
            });
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.siScheduleDate = this.siScheduleDate ? frmtDateToDate(this.siScheduleDate) : null;
    }

    setSerialization() {
        if (this.siPartRecord.traceBySerialNumber == "T") {
            switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
                case "M":
                    this.siPartTraceBySerialNumber = this.siPartRecord.traceBySerialNumber;
                    this.disPartTraceBySerialNumber = false;
                    break;
                case "P":
                    this.siPartTraceBySerialNumber = "T";
                    this.disPartTraceBySerialNumber = true;
                    break;
            }
        }
    }

    poNumberBlur () {
        if (!this.poNumber) {
            return;
        }
        let params = {
            "poNumber":     this.poNumber,
            "businessUnit": this.userData.businessUnit,
        };
        this.sourceInspectionService.getPoNumberList( params ).subscribe( data =>{
            if ( !data.message && data.poLineItemList && data.poLineItemList.length > 0) {
                let items = data.poLineItemList;
                if ((this.poLineNumber || this.poLineNumber === 0) && items.findIndex(item => item.poLine == this.poLineNumber) != -1) {
                    items = items.filter(item => item.poLine == this.poLineNumber);
                }
                if ((this.releaseNum || this.releaseNum === 0) && items.findIndex(item => item.releaseNum == this.releaseNum) != -1) {
                    items = items.filter(item => item.releaseNum == this.releaseNum);
                }
                if (items.length == 1) {
                    this.poNumber = items[0].poNumber;
                    this.poLineNumber = items[0].poLine;
                    this.releaseNum = items[0].releaseNum;
                    this.populateFields();
                }
            }
        } );
    }

    countAvailableQty() {
        this.countPOQty();
        this.InspQtyError = false;
        this.minusQty = false;
        this.zeroQty = false;
        this.inspectionQty = this.shipmentQty;
        this.availableQty = this.inspectionQty - this.createdQty;

        if (!this.inspQty) {
            this.inspQty = this.availableQty;
        }
    }

    validateInspQty(inspQty?) {
        this.invalidInput = false;
        // this.countAvailableQty();
        if (this.availableQty <= 0) {
            this.zeroQty = true;
            this.inspQty = 0;
            this.invalidInput = true;
        } else if (inspQty > this.availableQty) {
            this.InspQtyError = true;
            this.invalidInput = true;
        } else if (inspQty < 0) {
            this.minusQty = true;
            this.invalidInput = true;
        }
    }

    countPOQty() {
        let poQty = [];
        if ( this.shipmentList ) {
            for (let i = 0; i < this.shipmentList.length; i++) {
                poQty.push(this.shipmentList[i].shipmentQty);
            }
        }
        let shipmentQty = 0;
        for (let j = 0; j < poQty.length; j++) {
            shipmentQty = shipmentQty + poQty[j];
        }
        this.shipmentQty = shipmentQty;
    }

    populateInternalContact() {
        this.internalContact = this.newWhoResp;
    }

    getInternalContact() {
        this.infoMessage = "";
        if (!this.supplier) {
            this.invalidSupplier = true;
        } else if (!this.siteCode) {
            if (this.supplierLength == 1 && this.siteCodeList.length > 0) {
                this.invalidSiteCode = true;
            }
            if (this.supplierLength > 1 && this.userData.supplierSiteCodeMap[this.supplier].length > 0) {
                this.invalidSiteCode = true;
            }
        } else {
            if (this.defaultContacts.length == 0) {
                this.infoMessage = this.getVariMessage('REASSIGN_NO_INTERNAL_CONTACT_WARN');  // previously it was this.vari[0].NO_INTERNAL_CONTACTS. but it is undefined.
                this.tipSharedService.messageDialogBoxService.show(this.infoMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                showModal("#reassignModel");
            }
        }
    }

    siCreate() {
        this.siValidate().then(() => this.siDbCreate()).catch(() => {});
    }

    siDbCreate() {
        let params = {
            "supplier":     this.supplier,
            "siteCode":     this.siteCode,
            "poNumber":     lodash.toUpper(this.poNumber),
            "lineNumber":   this.poLineNumber,
            "partNumber":   this.siPoPartNumber,
            "dueDate":      this.siScheduleDate,
            "partRevision": this.siPoPartRevision,
            "lotQty":       this.inspQty,
            "manufacturer": this.siPomfgPartNumber,
            "isSerialized": this.siPartTraceBySerialNumber,
            "whoResp":      this.internalContact,
            "releaseNum":   this.releaseNum,
            "overrideWarn": false
        };
         firstValueFrom(this.sourceInspectionService.setSICreateData(params))
            .then(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                let promise;
                if (data.message) {
                    if (data.message != 'SUPPLIER_STATUS_WARN') {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        promise = Promise.resolve(data);
                    } else {
                        let supplierStatus = data.supplierStatus;
                        if (supplierStatus == 'A') {
                            supplierStatus = this.getVariMessage('AUD_APPROVED');
                        } else if (supplierStatus == 'D') {
                            supplierStatus = this.getVariMessage('AUD_DISAPPROVED');
                        } else if (supplierStatus == 'U') {
                            supplierStatus = this.getVariMessage('AUD_UNAPPROVED');
                        }
                        promise = this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message).replace('%1%', supplierStatus), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                params.overrideWarn = true;
                                return this.sourceInspectionService.setSICreateData(params);
                            } else {
                                return data;
                            }
                        });
                    }
                } else {
                    promise = Promise.resolve(data);
                }
                promise.then(data1 => {
                    if (data1.isSuccess) {
                        hideModal("#siCreate");
                        this.domain.setSIRecord(data1);
                        this.clearModelFields();
                        this.identificationOnCreate();
                    }
                });
                // $log.info('SI CREATE RESULTS: ', this.successCreate);
            });
    }
   
    siValidate() {
        return new Promise((resolve, reject) => {
            let isValid = true;
            if (this.siConfigData.appliesToSiMan == "T" && this.siConfigData.manufactrValidate == "V" && !this.siPomfgPartNumber) {
                this.manufactureReq = true;
                isValid = false;
            } else {
                this.manufactureReq = false;
            }
            if (!this.siPoLineLock && this.reqPoLineSI && this.poLineNumber == null && this.appliesToSiPoNumber) {
                this.invalidPOLine = true;
                isValid = false;
            }
            // if (this.releaseNum == null || this.releaseNum === '') {
            //     this.invalidPO = true;
            //     isValid = false;
            // }
            if (this.inspQty == null) {
                this.requiredInspQty = true;
                this.warningMessage = this.vari[0].INSP_QTY_REQ;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                  this.doFocus('#inspQty');
                });
                isValid = false;
            } else {
                this.requiredInspQty = false;
            }
            this.validateInspQty();
            if ( this.invalidInput ) {
                isValid = false;
                let warningMessage = this.vari[0].SI_QUANTITY_IS_LARGER_THEN_AVALIABLE;
               this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            if (isValid && this.appliesToSiPoNumber && !this.siPoLock) {
                if (this.poNumber && this.poLineNumber && (this.releaseNum || this.releaseNum == 0) && (this.poNumberValidate == "V" || this.poNumberValidate == "N")) {
                    let params: PartNumberRequestDTO = {
                        "businessUnit": this.userData.businessUnit,
                        "poNumber":     this.poNumber.toUpperCase(),
                        "poLine":       this.poLineNumber,
                        "releaseNum":   this.releaseNum
                    };
                    this.sourceInspectionService.validatePO(params).subscribe(data => {
                        let message = data.message;
                        if (message) {
                            this.invalidPO = true;
                            reject(this.warningMessage);
                        } else {
                            resolve(true);
                        }
                    });
                } else {
                    resolve(true);
                }
            } else {
                if (isValid) {
                    resolve(true);
                } else {
                    reject('validation failed');
                }
            }
        });
    }

    clearModelFields() {
        this.supplier = null;
        this.siteCode = null;
        this.poNumber = null;
        this.poLineNumber = null;
        this.siPoPartNumber = null;
        this.siScheduleDate = null;
        this.siPoPartRevision = null;
        this.inspQty = null;
        this.siPomfgPartNumber = null,
        this.siPartTraceBySerialNumber = null;
        this.internalContact = null;
        this.InspQtyError = false;
        this.minusQty = false;
        this.zeroQty = false;
        this.invalidPO = false;
        this.invalidPOLine = false;
        this.invalidInput = false;
        this.manufactureReq = false;
        this.requiredInspQty = false;
        this.disableSupplierField = false;
    }

    cancelSI() {
        this.clearModelFields();
    }

    updateSiteCode() {
        if (this.userData.restrictSupplier) {
            this.siteCodeList = [];            
            for (var i in this.userData.supplierSiteCodeMap[this.supplier]) {
                this.siteCodeList.push(this.userData.supplierSiteCodeMap[this.supplier][i]);
            }
            if (this.supplierLength && this.supplierLength == 1 && this.siteCodeList.length == 1) {
                this.disableSupplierField = true;
            }
            if (!this.siteCode && this.siteCodeList && this.siteCodeList.length > 0) {
                this.siteCode = this.siteCodeList[0];
            }
            //Remove the site code if it doesn't exist in populated list
            if (this.siteCodeList && this.siteCode && this.siteCodeList.indexOf(this.siteCode) < 0) {
                this.siteCode = "";
            }

            this.getDefaultContacts();
            this.invalidSupplier = false;
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.supplier
            };
            this.sourceInspectionService.validateSupplier(params).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (!this.siteCode && this.siteCodeList && this.siteCodeList.length > 0) {
                    this.siteCode = this.siteCodeList[0];
                }
                //Remove the site code if it doesn't exist in populated list
                if (this.siteCodeList && this.siteCode && this.siteCodeList.indexOf(this.siteCode) < 0) {
                    this.siteCode = "";
                }

                this.getDefaultContacts();
            });
        }
    }

    identificationOnCreate() {
        let siRecord = this.domain.getSIRecord();
        let reqParams = {
            "risn":         siRecord.risn,
            "supplier":     siRecord.supplier,
            "siteCode":     siRecord.siteCode,
            "lotQty":       siRecord.lotQty,
            "poNumber":     lodash.toUpper(siRecord.poNumber),
            "poLine":       siRecord.lineNumber,
            "partNumber":   siRecord.partNumber,
            "manufacturer": siRecord.manufacturer,
            "inspStatus":   siRecord.inspStatus,
            "businessUnit": this.userData.businessUnit
        };
        let defer = this.getSiIdentification(reqParams, true);
        defer.then(data => {
            // TODO: Fix hlog usage - $log.info('Received Selected Row Data: ', data);
            if (data.message) {
                this.router.navigate(['error'], { queryParams: { "data": data.message } });
            } else {
                if (data) {
                    this.domain.setDomainData(data);
                    this.siResultData = data;
                    this.domain.setResultData(this.siResultData);
                    var params = { "auditDTO": siRecord, "fromState": this.fromState };
                    this.setHeaderInfo(siRecord);
                    // TODO: Fix hlog usage - $log.info('navigateToAuditIdentification', params);
                    this.router.navigate([this.navigationService.getRouteForState('app.sourceinspection.sourceidentification')]), { queryParams: params });
                }
            }
        });
    }

    //**Get all the data to Initiate SI and store into domain for use in another tabs*/
    getSiIdentification(rowData, lockRecord) {
        if (rowData) {
            return firstValueFrom(this.sourceInspectionService.getSiIdentificationData(rowData, lockRecord));
        }
    }

    updatePartTraceBySerialNum() {
        if (this.siPartTraceBySerialNumber == "F" && this.siPartRecord.traceBySerialNumber == "T") {
            switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
                case "M":
                    this.infoMessage = this.vari[0].NON_SERIALIZED_WARN_MSG;
                    this.tipSharedService.messageDialogBoxService.show(this.infoMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                    break;
            }
        }
    }

    setDefaultTraceBySerial() {
        this.siPartTraceBySerialNumber = this.siPartRecord.traceBySerialNumber;
    }

    insertPoNumber() {
    
        this.poNumberFindForm.loadComponent().then(element => {
            element.showFindForm(this);
        })
    }

    supplierFindFormGridClickOK(supplier) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.disableSupplierField = false;
        this.supplier = supplier.supplierNumber;
    }

    poNumberFindFormGridClickOK(selectedRow) {
       
        this.poNumber = selectedRow[0].poNumber;
        this.poLineNumber = selectedRow[0].poLine;
        this.releaseNum = selectedRow[0].releaseNum;
        this.populateFields();
    }

    allowFirst() {
        let result = (this.domain.currentSiRecordIndex > 0 ? true : false);
        return result;
    }

    allowPrev() {
        let result = (this.domain.currentSiRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentSiRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        }
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentSiRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        }
        return result;
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSiRecordIndex > 0) {
            //this.unlockNc();
            this.domain.currentSiRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentSiRecordIndex], this);
            this.domain.dispatchEvent('SI_RECORD_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSiRecordIndex < this.domain.currentGridResults.length - 1) {
            //this.unlockNc();
            this.domain.currentSiRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentSiRecordIndex], this);
            this.domain.dispatchEvent('SI_RECORD_CHANGED');
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            //this.unlockNc();
            this.domain.currentSiRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentSiRecordIndex], this);
            this.domain.dispatchEvent('SI_RECORD_CHANGED');
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            //this.unlockNc();
            this.domain.currentSiRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentSiRecordIndex], this);
            this.domain.dispatchEvent('SI_RECORD_CHANGED');
        }
    }

    hideCreate() {
        return this.createHide;
    }
    hideDelete() {
        return this.deleteHide;
    }
    hideSave() {
        return this.saveHide;
    }
    hideCancel() {
        return this.cancelHide;
    }

    // canCreate() {
    //     var result = (this.domain.createFlag ? true : false);
    //     return result;
    // }

    setCanCreate(val) {
        this.domain.createFlag = val;
    }
    canDelete() {
        var result = (this.domain.deleteFlag ? true : false);
        return result;
    }
    setCanDelete(val) {
        this.domain.deleteFlag = val;
    }
    canSave() {
        var result = (this.domain.saveFlag ? true : false);
        return result;
    }
   
    canCancel() {
        var result = (this.domain.cancelFlag ? true : false);
        return result;
    }

    saveData () {
        this.domain.dispatchEvent('SAVE_SI_RECORD');
    }

    cancelData () {
        this.domain.dispatchEvent('CANCEL_CHANGES');
    }

    setRecord(record, scope) {
        let defer = this.getSiIdentificationData(record, true);
        defer.then(data => {
            // TODO: Fix hlog usage - $log.info('Received Selected Row Data: ', data);
            if (!data.message || data.messageType === 'INFO') {
                this.domain.setDomainData(data);
                this.siResultData = data;
                //this.changeSelectedRow();
                this.domain.setResultData(this.siResultData);
                this.setHeaderInfo(record);
                this.domain.setSelectedListRow(record);
                this.domain.dispatchEvent('SI_RECORD_CHANGED');
            }
        });
    }

    getSiIdentificationData(params, lockRecord) {
        let request = {
            "risn":                     params.risn,
            "supplier":                 params.supplier,
            "siteCode":                 params.siteCode,
            "businessUnit":             this.userData.businessUnit,
            "masterBusinessUnit":       this.userData.masterBusinessUnit,
            "lotQty":                   params.lotQty,
            "whoModified":              this.userData.loginId,
            "poNumber":                 params.poNumber,
            "poLine":                   params.lineNumber,
            "partNumber":               params.partNumber,
            "manufacturer":             params.manufacturer,
            "inspStatus":               params.inspStatus,
            "allowRiUseCriteriaStatus": this.userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "securityGroups":           this.userData.securityGroups,
            "lockRecord":               lockRecord
        };

        return firstValueFrom(this.sourceInspectionService.getSiIdentiData(request));
    }

    downloadReport() {
        if (this.validateRequestData()) {
            let form = this.constructDownloadForm();
            form.submit();
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        //Todo
        if (!this.risn) {
            // TODO: Fix hlog usage - $log.info("Select Source Inspection before continue.");
            isValid = false;
            // this.warningMessage = "Select Source Inspection before continue."
            // angular.element('#warningMess').modal('show');
        }
        return isValid;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.angularDataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'si/getReport';
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach((key) => {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport() {
        let params: any = {};
        params.risn = this.risn;
        params.businessUnit = this.businessUnit;
        return params;
    }

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.domain.headerData.whoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownRevisedBy() {
        this.viewInfoDrilldown(this.domain.headerData.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(value: string, caption: string, type: InfoDrillDownType): void {
        //caption is the title for said drilldown
        if (!isNullOrEmpty(value) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": value,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };

            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    getPoDetailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sourceInspectionService.getPoDetailGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 200;
      
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.poDetailObj = this.poDetailGridData[0];
                if (this.poDetailObj) {
                    this.setSelctedRowData(this.poDetailObj);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let index = this.poDetailGridData.indexOf(e.data);
                this.poDetailObj = this.poDetailGridData[index];
                if (this.poDetailObj) {
                    this.setSelctedRowData(this.poDetailObj);
                }
            }
        };

        return gridConfig;
    }

    setSelctedRowData(data) {
        this.poDetailAttachSettings.attachmentGrp = data.clauseAttachGrp;
        this.poDetailNotes = data.clauseMemoText;
    }

    openPoClauseDetail() {
        //Server call and get data
        let index = this.domain.currentSiRecordIndex;
        let insp = null;
        if (index >= 0) {
            insp = this.domain.siResults[index];
        }
        if (insp != null) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "risn":         this.risn,
                "poNumber":     insp.poNumber,
                "releaseNum":   insp.releaseNum,
                "poLine":       insp.lineNumber
            };
            this.sourceInspectionService.getPoClauseDetailData(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setPoData(data);
                    this.poDetailGridData = data.poClauseDetailList;
                    showModal('#poDetail')
                    // getGridInstance(this.poDetailGridContainer).refresh();
                }
            });
        }
    }

    setPoData(data) {
        this.poLineAttachSettings.attachmentGrp = data.poLineAttachGrp;
        this.poLineNotes = data.poLineMemoText;
        this.poHeaderNotes = data.poHeaderMemoText;
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent().then(element => {
            element.showAuditTrail( 'RI', this.risn, this.businessUnit);
        })
    }

    updateText() {

    }

    getContact() {
        return this.defaultContacts
    }

}
