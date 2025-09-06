import { Component, Input, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SourceCreateService } from "./sourceCreate.service";
import $log from 'hlog'
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { RiSetup } from "src/sm_client/app/common/dataservice/domain/riSetup.model";
import { RiPwadmin } from "src/sm_client/app/common/dataservice/domain/riPwadmin.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { RiPoLineItem } from "src/sm_client/app/common/dataservice/domain/riPoLineItem.model";
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { RiPoLineShipment } from "src/sm_client/app/common/dataservice/domain/riPoLineShipment.model";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import BaseComponentController from "../../baseComponent.controller";
import { SiIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationRequestDTO.model";
import { SiCreateBeginRequestDTO } from "src/sm_client/app/common/dataservice/dto/siCreateBeginRequestDTO.model";
import { frmtDateToDate } from "../../../utils/dateUtils";
import * as lodash from 'lodash';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'source-create',
	templateUrl: './sourceCreate.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        PoNumberFindFormComponent,
        ManufacturerFindFormComponent,
        SupplierFindFormComponent,
        PartNumberFindFormComponent,
        TipInfoDrilldownComponent,
        TipAttributeDirectivesModule
    ]
})
export class SourceCreateComponent extends BaseComponentController implements OnInit, OnDestroy {
    @Input() parentScope: any;
    @Input()lang: any;
    initPromises: Promise<any>[];
    internalUser: boolean;
    partNumberMRUValues: string[];
    supplierMRUValues: string[];
    defaultContacts: SupplierContactDTO[];
    poNumber: string;
    poLineNumber: number;
    siPoPartNumber: string;
    internalContact: string;
    disPartTraceBySerialNumber: boolean;
    siScheduleDate: Date | any;
    minusQty: boolean;
    InspQtyError: boolean;
    inspQty: number;
    siPoPartRevision: string;
    releaseNum: number;
    createFlag: boolean;
    deleteFlag: boolean;
    saveFlag: boolean;
    cancelFlag: boolean;
    createHide: boolean;
    deleteHide: boolean;
    saveHide: boolean;
    cancelHide: boolean;
    siConfigData: RiSetup;
    canCreateSiSetup: boolean;
    riPwAdmin: RiPwadmin;
    canCreateSiModule: boolean;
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
    siPartTraceBySerialNumber: string;
    isLotControlled: string;
    invalidSiteCode: boolean;
    poLineReq: string;
    siPoRecord: RiPoLineItem;
    invalidPO: boolean;
    invalidPOLine: boolean;
    invalidInput: boolean;
    siPartRecord: GItemMaster | ItemMasterDTO;
    shipmentList: RiPoLineShipment[];
    createdQty: number;
    zeroQty: boolean;
    inspectionQty: number;
    shipmentQty: number;
    availableQty: number;
    newWhoResp: string;
    infoMessage: string;
    invalidSupplier: boolean;
    siteCodeList: string[];
    requiredInspQty: boolean;
    manufactureReq: boolean;
    invalidContacts: boolean;

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set manufactuerFindFormInit(element: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(element);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(public sourceCreateService: SourceCreateService, tipSharedService: TipSharedService, router: Router)  {
        super("sourceCreate", tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
       
        this.vari = this.angularDataService.returnLanguage();
        this.initPromises = [ this.getPwadmin(), this.riSetupData() ];
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
       
        this.clear();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
 
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    clear(): void {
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
        this.createFlag = false;
        this.deleteFlag = false;
        this.saveFlag = false;
        this.cancelFlag = false;
        this.createHide = false;
        this.deleteHide = false;
        this.saveHide = false;
        this.cancelHide = false;
    }

    riSetupData(): Promise<void> {
        let params: SiCreateBeginRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.sourceCreateService.getSIConfig(params)).then(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                this.router.navigate(['error'], { queryParams: { "data": this.getVariMessage(data.message) } });
            } else {
                this.siConfigData = data.riSetup;
                this.canCreateSiSetup = this.siConfigData.activateSrcInsp == 'T';
            }
        });
    }

    getPwadmin(): Promise<void> {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        return firstValueFrom(this.sourceCreateService.getSiPwAdmin(params)).then(data => {
            // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
            if (data.message) {
                this.router.navigate(['error'], { queryParams: { "data": this.getVariMessage(data.message) } });
            } else {
                this.riPwAdmin = data.riPwAdmin;
                this.canCreateSiModule = (this.riPwAdmin && this.riPwAdmin.recordSourceInsp == 'T');
            }
        });
    }

    createSI(): void {
        this.clear();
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
       
        this.siPoLineLock = false;
        // }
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
       
        this.disManDropDown = false;
        // }
        this.internalContact = this.userData.loginId;

        // TODO: Fix hlog usage - $log.info('RESULTS: ', this.siConfigData);
        showModal('#siCreate');
    }

    setDefaultSerialLotTraceability(itemMasterRecord: GItemMaster | ItemMasterDTO): void {
        if (!itemMasterRecord) {
            this.siPartTraceBySerialNumber = 'F';
            this.isLotControlled = 'F';
            return;
        }
        this.siPartTraceBySerialNumber = itemMasterRecord.traceBySerialNumber;
        this.isLotControlled = (itemMasterRecord.traceByHeatCode == 'T' || itemMasterRecord.traceByLotCode == 'T'
                || itemMasterRecord.traceByDateCode == 'T') ? 'T' : 'F';
        this.siPartRecord = itemMasterRecord;
    }

    openNcSupplierFindForm(): void {
      
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm(this, this.supplier);
        });
    }

    queryManufacturer(): void {
        this.manufacturerFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    manufacturerFindFormGridClickOK(rows: ManufacturerFindFormEvent): void {
        this.siPomfgPartNumber = this.singleValueFromArray(rows, 'manufacturer');
      
    }

    singleValueFromArray(array: ManufacturerFindFormEvent, field: string): string {
        return array && array.length > 0 && array[0][field] != undefined && array[0][field] != null ? array[0][field] : "";
    }

    getDefaultContacts(): void {
        this.invalidSiteCode = false;
        if ( this.supplier ) {
            let params = {
                "supplier":     this.supplier,
                "siteCode":     isNullOrEmpty(this.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.siteCode,
                "businessUnit": this.userData.businessUnit
            };
            this.sourceCreateService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    populateFields(): void {
        if (this.poNumber != null && this.poLineNumber != null && this.poLineNumber != 0 && this.releaseNum != null) {
            this.populateData();
        }
    }

    populateData(): void {
        this.poLineReq = this.siConfigData.reqPoLineNumSi;
        let requestData = {
            "poNumber":       this.poNumber.toUpperCase(),
            "poLineNumber":   this.poLineNumber,
            "releaseNum":     this.releaseNum,
            "reqPoLineNumSi": ( this.poLineReq == 'T' && this.siPoLineLock ) ? "F" : this.poLineReq
        };
        this.getSIRecordData(requestData)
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
                    this.siPartRecord = data.siPartRecord;
                    this.setDefaultSerialLotTraceability(this.siPartRecord);
                    // this.setSerialization();
                    this.siPoPartNumber = this.siPoRecord.partNumber;
                    this.poLineNumber = this.poLineNumber ? this.poLineNumber : this.siPoRecord.poLine;
                    this.shipmentList = data.shipmentList;
                    this.createdQty = data.createdQty;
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
                // TODO: Fix hlog usage - $log.info('RESULTS: ', this.siPoRecord, this.siPartRecord);
            });
    }

    validateSupplier(params: {businessUnit: string, supplier: string}) {
        return firstValueFrom(this.sourceCreateService.getSupplierName(params));
    }

    getSIRecordData(requestData: any): Promise<any> {
        let userData = this.userData;
        let request = {
            "supplier":           requestData.supplier,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "poNumber":           requestData.poNumber,
            "poLine":             requestData.poLineNumber,
            "releaseNum":         requestData.releaseNum,
            "siteCode":           requestData.siteCode,
            "reqPoLineNumSi":     requestData.reqPoLineNumSi
        };

        return firstValueFrom(this.sourceCreateService.getSIRecord(request));
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(): void {
        this.siScheduleDate = this.siScheduleDate ? frmtDateToDate(this.siScheduleDate) : null;
    }

    // setSerialization() {
    //     if (this.siPartRecord && this.siPartRecord.traceBySerialNumber == "T") {
    //         switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
    //             case "M":
    //                 this.siPartTraceBySerialNumber = this.siPartRecord.traceBySerialNumber;
    //                 this.disPartTraceBySerialNumber = false;
    //                 break;
    //             case "P":
    //                 this.siPartTraceBySerialNumber = "T";
    //                 this.disPartTraceBySerialNumber = true;
    //                 break;
    //         }
    //     }
    // }

    countAvailableQty(): void {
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

    validateInspQty(inspQty?: number): void {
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

    countPOQty(): void {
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

    populateInternalContact(): void {
        this.internalContact = this.newWhoResp;
    }

    getInternalContact(): void {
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
                this.infoMessage = this.vari[0].NO_INTERNAL_CONTACTS;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(
                    (res) => {
                        if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.setDefaultTraceBySerial();
                        }
                    }
                );
            } else {
                 showModal("#reassignModel");
            }
        }
    }

    siCreate(): void {
        this.siValidate().then(() => this.siDbCreate()).catch(() => {});
    }

    siDbCreate(): void {
        if (this.siPoPartNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.siPoPartNumber);
        }
        if (this.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.supplier);
        }
        let params = {
            "supplier":        this.supplier,
            "siteCode":        this.siteCode,
            "poNumber":        this.poNumber.toUpperCase(),
            "lineNumber":      this.poLineNumber,
            "partNumber":      this.siPoPartNumber,
            "dueDate":         this.siScheduleDate,
            "partRevision":    this.siPoPartRevision,
            "lotQty":          this.inspQty,
            "manufacturer":    this.siPomfgPartNumber,
            "isSerialized":    this.siPartTraceBySerialNumber,
            "isLotControlled": this.isLotControlled,
            "whoResp":         this.internalContact,
            "releaseNum":      this.releaseNum,
            "overrideWarn":    false
        };
         this.setSICreateData(params).then(data => {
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
                            return this.setSICreateData(params);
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
                    hideModal('#siCreate');
                    this.clearModelFields();
                    // this.siRecord = data;
                    this.parentScope.siCreateCallback(data1); 
                    // this.identificationOnCreate();
                }
            });
            // $log.info('SI CREATE RESULTS: ', this.successCreate);
        });
    }

    setSICreateData(params: any): Promise<any> {
        let userData = this.userData;
        let request = {
            "supplier":        params.supplier,
            "businessUnit":    userData.businessUnit,
            "siteCode":        params.siteCode,
            "whoModified":     userData.loginId,
            "inspOrigin":      "S",
            "poNumber":        params.poNumber,
            "dueDate":         params.dueDate,
            "lineNumber":      params.lineNumber,
            "partNumber":      params.partNumber,
            "partRevision":    params.partRevision,
            "lotQty":          params.lotQty,
            "manufacturer":    params.manufacturer,
            "isSerialized":    params.isSerialized,
            "whoResp":         params.whoResp,
            "releaseNum":      params.releaseNum,
            "overrideWarn":    params.overrideWarn,
            "isLotControlled": params.isLotControlled
        };

        return firstValueFrom(this.sourceCreateService.setSICreate(request));
    }

    siValidate(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            let isValid = true;
            if (!this.siPoPartNumber) {
                this.warningMessage = this.vari[0].PART_CERTIFICATION_BLANK_WARN;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                isValid = false;
            }
            if (!this.poLineNumber && this.reqPoLineSI) {
                this.warningMessage = this.vari[0].PO_LINE_CAN_NOT_BE_LEFT_BLANK;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                isValid = false;
            }
            if (!this.poNumber) {
                this.warningMessage = this.vari[0].PO_NUMBER_CAN_NOT_BE_LEFT_BLANK;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                isValid = false;
            }
            if (!this.supplier) {
                this.warningMessage = this.vari[0].SUPPLIER_CAN_NOT_BE_LEFT_BLANK;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                isValid = false;
            }
            if (!this.siPoLineLock && this.reqPoLineSI && this.poLineNumber == null && this.appliesToSiPoNumber) {
                this.invalidPOLine = true;
                isValid = false;
            }
            if (this.inspQty == null ) {
                this.requiredInspQty = true;
                this.warningMessage = this.vari[0].INSP_QTY_REQ;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                   this.doFocus('#inspQty')
                });
                isValid = false;
            } else {
                this.requiredInspQty = false;
            }
            this.validateInspQty(); 
            if ( this.invalidInput ) {
                isValid = false;
                this.warningMessage = this.vari[0].SI_QUANTITY_IS_LARGER_THEN_AVALIABLE;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                    if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.siDbCreate();
                    } else {
                        this.focusInspQty();
                    }
                });
            }
            if (isValid) {
                resolve(true);
            } else {
                reject('validation failed');
            }
        });
    }

    validatePO(params: any): Promise<any> {
        return firstValueFrom(this.sourceCreateService.validatePO( params ));
    }

    clearModelFields(): void {
        this.supplier = null;
        this.siteCode = null;
        this.poNumber = null;
        this.poLineNumber = null;
        this.siPoPartNumber = null;
        this.siScheduleDate = null;
        this.siPoPartRevision = null;
        this.inspQty = null;
        this.siPomfgPartNumber = null;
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
        this.isLotControlled = null;
    }

    cancelSI(): void {
        this.clearModelFields();
    }

    updateSiteCode(): void {
        if (this.userData.restrictSupplier) {
            this.siteCodeList = [];
            this.defaultContacts = [];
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
            this.invalidSupplier = false;
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.supplier
            };
            this.validateSupplier(params).then(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (!this.siteCode && this.siteCodeList && this.siteCodeList.length > 0) {
                    this.siteCodeList.sort();
                    this.siteCode = this.siteCodeList[0];
                }
                //Remove the site code if it doesn't exist in populated list
                if (this.siteCodeList && this.siteCode && this.siteCodeList.indexOf(this.siteCode) < 0) {
                    this.siteCode = "";
                }
            });
        }
    }

    // identificationOnCreate() {
    //     let siRecord = this.siRecord;
    //     let reqParams = {
    //         "risn":         siRecord.risn,
    //         "supplier":     siRecord.supplier,
    //         "siteCode":     siRecord.siteCode,
    //         "lotQty":       siRecord.lotQty,
    //         "poNumber":     lodash.toUpper(siRecord.poNumber),
    //         "poLine":       siRecord.lineNumber,
    //         "partNumber":   siRecord.partNumber,
    //         "manufacturer": siRecord.manufacturer,
    //         "inspStatus":   siRecord.inspStatus,
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     let defer = this.getSiIdentification(reqParams, false);
    //     defer.then(data => {
    //         $log.info('Received Selected Row Data: ', data);
    //         if (data.message) {
    //             this.router.navigate(['error'], { queryParams: { "data": data.message } });
    //         } else {
    //             if (data) {
    //                 parentScope.siCreateCallback(data);
    //             }
    //         }
    //     });
    // }

    getSiIdentification(rowData: any, lockRecord: boolean): Promise<any> {
        if (rowData) {
            return firstValueFrom(this.sourceCreateService.getSiIdentiData(rowData));
        }
    }

    validatePartTraceBySerialNum(): void {
        let message = "";
        if (this.siPartTraceBySerialNumber == "F" && this.siPartRecord?.traceBySerialNumber == "T") {
            switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
                case "P":
                    message = this.vari[0].NON_SERIALIZED_WARN_MSG_PREVENT;
                    message = message.replace("%1%", this.vari[0].SERIAL_NUMBERS);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.siPartTraceBySerialNumber = "T";
                    });
                    break;
                case "M":
                    message = this.vari[0].NON_SERIALIZED_WARN_MSG_SOFT;
                    message = message.replace("%1%", this.vari[0].SERIAL_NUMBERS);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.siPartTraceBySerialNumber = "T";
                        }
                    });
                    break; 
            }
        }
    }

    validatePartTraceByLot(): void {
        let message = "";
        if (this.isLotControlled == "F" && (this.siPartRecord?.traceByHeatCode == 'T' || this.siPartRecord?.traceByLotCode == 'T'
            || this.siPartRecord?.traceByDateCode == 'T')) {
            switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
                case "P":
                    message = this.vari[0].NON_SERIALIZED_WARN_MSG_PREVENT;
                    message = message.replace("%1%", this.vari[0].LOT_HEAT_DATE);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => { 
                        this.isLotControlled = "T";
                    });
                    break;
                case "M":
                    message = this.vari[0].NON_SERIALIZED_WARN_MSG_SOFT;
                    message = message.replace("%1%", this.vari[0].LOT_HEAT_DATE);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.isLotControlled = "T";
                        }
                    });
                    break; 
            }
        }
    }

    setDefaultTraceBySerial(): void {
        this.siPartTraceBySerialNumber = this.siPartRecord.traceBySerialNumber;
    }

    insertPoNumber(): void {
      
        this.poNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    supplierFindFormGridClickOK(supplier: SupplierFindFormEvent): void {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.disableSupplierField = false;
        this.supplier = supplier[0].supplierNumber;
        this.updateSiteCode();
    }

    poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent): void {
        this.poNumber = selectedRow[0].poNumber;
        this.poLineNumber = selectedRow[0].poLine;
        this.releaseNum = selectedRow[0].releaseNum;
        this.populateFields();
    }

    poNumberBlur(): void {
        if (!this.poNumber) {
            return;
        }
        let params = {
            "poNumber":     this.poNumber,
            "businessUnit": this.userData.businessUnit,
        };
        this.sourceCreateService.getPoNumberList( params ).subscribe( data =>{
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
        });
    }

    insertPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.siPoPartNumber = selectedRow[0].partNumber;
            this.siPoPartRevision = selectedRow[0].partRevision;
            this.setDefaultSerialLotTraceability(selectedRow[0]);
        }
    }

    getSiIdentificationData(params: any, lockRecord: boolean): Promise<any> {
        let userData = this.userData;
        let request: SiIdentificationRequestDTO = {
            "risn":                     params.risn,
            "supplier":                 params.supplier,
            "siteCode":                 params.siteCode,
            "businessUnit":             userData.businessUnit,
            "masterBusinessUnit":       userData.masterBusinessUnit,
            "lotQty":                   params.lotQty,
            "whoModified":              userData.loginId,
            "poNumber":                 params.poNumber,
            "poLine":                   params.lineNumber,
            "partNumber":               params.partNumber,
            "manufacturer":             params.manufacturer,
            "inspStatus":               params.inspStatus,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "securityGroups":           userData.securityGroups,
            "lockRecord":               lockRecord
        };

        return firstValueFrom(this.sourceCreateService.getSiIdentiData(request));
    }

    viewInfoDrilldown(value: string, caption: string, type: InfoDrillDownType): void {
        //caption is the title for said drilldown
        if (!isNullOrEmpty(value) && type != null) {
            let userData = this.userData;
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

    focusInspQty(): void {
       this.doFocus('#inspQty');
    }

    populatePartRelatedFields(): void {
        const params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.siPoPartNumber
        };
        this.sourceCreateService.getItemMaster( params ).subscribe( (data) => {
            this.siPoPartRevision = data.itemMaster?.partRevision;
            this.setDefaultSerialLotTraceability(data.itemMaster);
        });
    }

    openSourceCreateModal(): void {
        Promise.all(this.initPromises).then(() => {
            if(this.canCreateSiSetup && this.canCreateSiModule) {
                this.createSI();
            }
        });
    }
}

