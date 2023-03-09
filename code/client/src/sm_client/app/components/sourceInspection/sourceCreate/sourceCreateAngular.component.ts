// LINT_TAG 24EC2296AA17B358074A282758938609DDBF8A2C3E660B06384F5BBEA6E9E0BF

import $log from 'hlog';
import { OnInit, OnDestroy, Component, ViewChild, Input, Output, EventEmitter, ElementRef } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SourceCreateService } from './sourceCreate.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from '../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from '../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { UIRouter } from '@uirouter/core';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { SiCreateBeginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/siCreateBeginRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MessageDialogBoxAngularService } from '../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import Enums from '../../common/enums';
import { SupplierContactDTO } from 'src/sm_client/app/common/dataservice/dto/supplierContactDTO.model';
import { SiRecordsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/siRecordsRequestDTO.model';
import { RiPoLineItem } from 'src/sm_client/app/common/dataservice/domain/riPoLineItem.model';
import { GItemMaster } from 'src/sm_client/app/common/dataservice/domain/gItemMaster.model';
import { RiPoLineShipment } from 'src/sm_client/app/common/dataservice/domain/riPoLineShipment.model';
import { dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { SiCreateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/siCreateResponseDTO.model';
import { SiCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/siCreateRequestDTO.model';
import { FindFormPoListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormPoListRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';

@Component({
  selector: 'source-create',
  templateUrl: './sourceCreate.html'
})
export class SourceCreateComponent implements OnInit, OnDestroy {
    @Input() lang: any;
    @Output() siCreateCallback = new EventEmitter<SiCreateResponseDTO>();
    userData: any;
    dataService: DataService;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    enums: Enums;
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    partNumberMRUValues: string[];
    supplierMRUValues: string[];
    uiRouter: UIRouter;
    siConfigData: RiSetup;
    canCreateSiSetup: boolean;
    riPwAdmin: RiPwadmin;
    canCreateSiModule: boolean;
    internalUser: boolean;
    initPromises: Promise<void>[];
    supplierLength: number;
    supplier: string;
    disableSupplierField: boolean;
    siteCode: string;
    poNumberValidate: string;
    siPoLock: boolean;
    reqPoLineSI: boolean;
    siPoLineLock: boolean;
    appliesToSiPoNumber: boolean;
    editPartRev: boolean;
    siPomfgPartNumber: string;
    disManDropDown: boolean;
    internalContact: string;
    siPartTraceBySerialNumber: string;
    isLotControlled: string;
    invalidSiteCode: boolean;
    defaultContacts: SupplierContactDTO[];
    poLineReq: string;
    invalidPO: boolean;
    invalidPOLine: boolean;
    invalidInput: boolean;
    siPoRecord: RiPoLineItem;
    siPartRecord: GItemMaster = {};
    siPoPartNumber: string;
    poLineNumber: number;
    shipmentList: RiPoLineShipment[];
    createdQty: number;
    siScheduleDate: Date;
    siPoPartRevision: string;
    poNumber: string;
    releaseNum: number;
    siteCodeList: string[];
    InspQtyError: boolean;
    minusQty: boolean;
    zeroQty: boolean;
    shipmentQty: number;
    inspectionQty: number;
    availableQty: number;
    inspQty: number;
    newWhoResp: string;
    invalidSupplier: boolean;
    requiredInspQty: boolean;
    manufactureReq: boolean;
    disPartTraceBySerialNumber: boolean;
    invalidContacts: boolean;
    @ViewChild(SupplierFindFormComponent) set SupplierFindFormInit(e: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(e);
    }

    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set PoNumberFindFormInit(e: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(e);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set PartNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set ManufacturerFindFormInit(e: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(e);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    @ViewChild("reassignModel") reassignModel: ElementRef;
    @ViewChild("siCreateModal") siCreateModal: ElementRef;


	constructor(public sourceCreateService: SourceCreateService, public tipSharedService: TipSharedService) {
		this.dataService = tipSharedService.dataService;
        this.uiRouter = tipSharedService.uiRouter;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.enums = new Enums();
        this.clear();
	}

    ngOnInit(): void {
        $log.info('SourceCreate On Init');
        if (!this.userData) {
            this.userData = this.dataService.getUser().getUserData();
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.initPromises = [ this.getPwadmin(), this.riSetupData() ];
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
    }

    ngOnDestroy(): void {
        $log.info('SourceCreate On Destroy');
    }

    clear () {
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
        this.invalidContacts = false;
    }

    riSetupData() {
        let params: SiCreateBeginRequestDTO = {
            businessUnit: this.userData.businessUnit,
        };
        return firstValueFrom(this.sourceCreateService.getSIConfig(params)).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message
                this.uiRouter.stateService.go('error', { "data": warningMessage });
            } else {
                this.siConfigData = data.riSetup;
                this.canCreateSiSetup = this.siConfigData.activateSrcInsp == 'T';
            }
        });
    }

    getPwadmin() {
        let params: pwAdminRequestDTO = {
            loginId:      this.userData.loginId,
            businessUnit: this.userData.businessUnit
        };
        return firstValueFrom(this.sourceCreateService.getSiPwAdmin(params)).then(data => {
            $log.info('get pwadmin: ', data);
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message
                this.uiRouter.stateService.go('error', { "data": warningMessage });
            } else {
                this.riPwAdmin = data.riPwAdmin;
                this.canCreateSiModule = (this.riPwAdmin && this.riPwAdmin.recordSourceInsp == 'T');
            }
        });
    }

    createSI() {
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
        if (this.siConfigData.appliesToSiPoNumber == 'T') {
            this.appliesToSiPoNumber = true;
        } else {
            this.appliesToSiPoNumber = false;
        }
        this.editPartRev = true;
        if (this.supplier && this.siConfigData.autofillManWSup == "T") {
            this.siPomfgPartNumber = this.supplier;
        } else {
            this.siPomfgPartNumber = "";
        }
        // if (this.siConfigData.appliesToSiMan == "F") {
        this.disManDropDown = false;
        // }
        this.internalContact = this.userData.loginId;

        $log.info('RESULTS: ', this.siConfigData);
        showModal(this.siCreateModal.nativeElement);
    }

    setDefaultSerialLotTraceability(itemMasterRecord) {
        if (!itemMasterRecord) {
            this.siPartTraceBySerialNumber = 'F';
            this.isLotControlled = 'F';
            return;
        }
        this.siPartTraceBySerialNumber = itemMasterRecord.traceBySerialNumber;
        this.isLotControlled = (itemMasterRecord.traceByHeatCode == 'T' || itemMasterRecord.traceByLotCode == 'T'
                || itemMasterRecord.traceByDateCode == 'T') ? 'T' : 'F';
    }

    getDefaultContacts() {
        this.invalidSiteCode = false;
        if ( this.supplier ) {
            let params = {
                supplier:     this.supplier,
                siteCode:     isNullOrEmpty(this.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.siteCode,
                businessUnit: this.userData.businessUnit
            };
            this.sourceCreateService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang.VIEW_PERSON_APPR_GRP;
                    this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        if (this.poNumber != null && this.poLineNumber != null && this.poLineNumber != 0 && this.releaseNum != null) {
            this.populateData();
        }
    }

    populateData() {
        this.poLineReq = this.siConfigData.reqPoLineNumSi;
        let params: SiRecordsRequestDTO = {
            "supplier":           this.supplier,
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit,
            "poNumber":           this.poNumber,
            "poLine":             this.poLineNumber,
            "releaseNum":         this.releaseNum,
            "siteCode":           this.siteCode,
            "reqPoLineNumSi":     ( this.poLineReq == 'T' && this.siPoLineLock ) ? "F" : this.poLineReq
        };
        this.sourceCreateService.getSIRecord(params)
            .subscribe(data => {
                $log.info('Received: ', data);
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
                    this.siPartRecord = data.siPartRecord ? data.siPartRecord : {};
                    this.setDefaultSerialLotTraceability(this.siPartRecord);
                    this.siPoPartNumber = this.siPoRecord.partNumber;
                    this.poLineNumber = this.poLineNumber ? this.poLineNumber : this.siPoRecord.poLine;
                    this.shipmentList = data.shipmentList;
                    this.createdQty = data.createdQty;
                    this.siScheduleDate = this.siScheduleDate ? this.siScheduleDate : this.siPoRecord.scheduleDate;
                    this.formatDate();
                    if (this.siPoRecord.partRevision) {
                        this.siPoPartRevision = this.siPoRecord.partRevision;
                    } else {
                        this.siPoPartRevision = this.siConfigData.substPartRev;
                    }

                    this.internalContact = this.userData.loginId;
                    this.invalidInput = false;
                    this.invalidPO = false;
                    this.invalidPOLine = false;
                    //Auto populate supplier and sitecode associated to po line and disable the input field.
                    this.supplier = this.siPoRecord.supplier;
                    this.siteCode = this.siPoRecord.siteCode;
                    this.updateSiteCode();
                    if (this.supplier) {
                        this.disableSupplierField = true;
                    }
                }
                $log.info('RESULTS: ', this.siPoRecord, this.siPartRecord);
            });
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.siScheduleDate = this.siScheduleDate ? frmtDateToDate(this.siScheduleDate) : null;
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

    validateInspQty(inspQty?: number) {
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
                let infoMessage = this.lang.NO_INTERNAL_CONTACTS;
                this.messageDialogBoxAngularService.show(infoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.siPartTraceBySerialNumber = this.siPartRecord.traceBySerialNumber;
                    }
                });
            } else {
                showModal(this.reassignModel.nativeElement);
            }
        }
    }

    siCreate() {
        this.siValidate().then(() => this.siDbCreate()).catch(() => {});
    }

    siDbCreate(overrideWarn?: boolean) {
        if (this.siPoPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.siPoPartNumber);
        }
        if (this.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.supplier);
        }
        let params: SiCreateRequestDTO = {
            "supplier":        this.supplier,
            "businessUnit":    this.userData.businessUnit,
            "siteCode":        this.siteCode,
            "whoModified":     this.userData.loginId,
            "inspOrigin":      "S",
            "poNumber":        this.poNumber,
            "dueDate":         this.siScheduleDate ? dateToFrmtDateYyyyMmDd(this.siScheduleDate) : null,
            "lineNumber":      this.poLineNumber,
            "partNumber":      this.siPoPartNumber,
            "partRevision":    this.siPoPartRevision,
            "lotQty":          this.inspQty,
            "manufacturer":    this.siPomfgPartNumber,
            "isSerialized":    this.siPartTraceBySerialNumber,
            "whoResp":         this.internalContact,
            "releaseNum":      this.releaseNum,
            "overrideWarn":    overrideWarn ? true : false,
            "isLotControlled": this.isLotControlled
        };
        return firstValueFrom(this.sourceCreateService.setSICreate(params)).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                if (data.message != 'SUPPLIER_STATUS_WARN') {
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return data;
                } else {
                    let supplierStatus = data.supplierStatus;
                    if (supplierStatus == 'A') {
                        supplierStatus = this.lang['AUD_APPROVED'] ? this.lang['AUD_APPROVED'] : 'AUD_APPROVED';
                    } else if (supplierStatus == 'D') {
                        supplierStatus = this.lang['AUD_DISAPPROVED'] ? this.lang['AUD_DISAPPROVED'] : 'AUD_DISAPPROVED';
                    } else if (supplierStatus == 'U') {
                        supplierStatus = this.lang['AUD_UNAPPROVED'] ? this.lang['AUD_UNAPPROVED'] : 'AUD_UNAPPROVED';
                    }
                    let warningMessage = this.lang[data.message]? this.lang[data.message] : data.message;
                    warningMessage = warningMessage.replace('%1%', supplierStatus);
                    return this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return this.siDbCreate(true);
                        } else {
                            return data;
                        }
                    });
                }
            } else {
                return data;
            }
        }).then(data => {
            if (data.isSuccess) {
                hideModal(this.siCreateModal.nativeElement);
                this.clearModelFields();
                this.siCreateCallback.emit(data);
            }
            $log.info('SI CREATE RESULTS: ', data.isSuccess);
        });
    }

    siValidate() {
        return new Promise<void>((resolve, reject) => {
            let isValid = true;
            if (!this.siPoPartNumber) {
                let warningMessage = this.lang.PART_CERTIFICATION_BLANK_WARN;
                this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                isValid = false;
            }
            if (!this.poLineNumber && this.reqPoLineSI) {
                let warningMessage = this.lang.PO_LINE_CAN_NOT_BE_LEFT_BLANK;
                this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                isValid = false;
            }
            if (!this.poNumber) {
                let warningMessage = this.lang.PO_NUMBER_CAN_NOT_BE_LEFT_BLANK;
                this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                isValid = false;
            }
            if (!this.supplier) {
                let warningMessage = this.lang.SUPPLIER_CAN_NOT_BE_LEFT_BLANK;
                this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                isValid = false;
            }
            if (!this.siPoLineLock && this.reqPoLineSI && this.poLineNumber == null && this.appliesToSiPoNumber) {
                this.invalidPOLine = true;
                isValid = false;
            }
            if (this.inspQty == null) {
                this.requiredInspQty = true;
                let warningMessage = this.lang.INSP_QTY_REQ;
                this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    this.focusInspQty();
                });
                isValid = false;
            } else {
                this.requiredInspQty = false;
            }
            this.validateInspQty(0);
            if ( this.invalidInput ) {
                isValid = false;
                let warningMessage = this.lang.SI_QUANTITY_IS_LARGER_THEN_AVALIABLE;
                this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.focusInspQty();
                    } else {
                        this.siDbCreate();
                    }
                });
            }
            if (isValid) {
                resolve();
            } else {
                reject();
            }
        });
    }

    validatePO ( params ) {
        return this.dataService.validatePO( params ).then( result => result.data );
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
        this.isLotControlled = null;
    }

    cancelSI() {
        this.clearModelFields();
    }

    updateSiteCode() {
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

    validateSupplierAndGetSiteCodes() {
        if (this.supplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.supplier
            };
            this.sourceCreateService.getSupplierName(params).subscribe(data => {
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

    updatePartTraceBySerialNum() {
        if (this.siPartTraceBySerialNumber == "F" && this.siPartRecord.traceBySerialNumber == "T") {
            switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
                case "M":
                    this.messageDialogBoxAngularService.show(this.lang.NON_SERIALIZED_WARN_MSG, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
            }
        }
    }

    poNumberBlur () {
        if (!this.poNumber) {
            return;
        }
        let params: FindFormPoListRequestDTO = {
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
        } );
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        if (selectedRow != null) {
            this.disableSupplierField = false;
            this.supplier = selectedRow[0].supplierNumber;
        }
    }

    openManufacturerFindForm() {
        this.manufacturerFindForm.loadComponent().then((element) => {
            element.showFindForm();
        });
    }

    manufacturerFindFormGridClickOK(selectedRow: ManufacturerFindFormEvent) {
        this.siPomfgPartNumber = selectedRow[0].manufacturer;
    }

    openPoNumberFindForm() {
        this.poNumberFindForm.loadComponent().then((element) => {
            element.showFindForm();
        });
    }

    poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.poNumber = selectedRow[0].poNumber;
            this.poLineNumber = selectedRow[0].poLine;
            this.releaseNum = selectedRow[0].releaseNum;
            this.populateFields();
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent().then((element) => {
            element.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent) {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.siPoPartNumber = selectedRow[0].partNumber;
            this.siPoPartRevision = selectedRow[0].partRevision;
            this.setDefaultSerialLotTraceability(selectedRow[0]);
        }
    }

    drilldownModal(value: string, label: string, type: string): void {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.lang[label], {
                    drilldownType:  this.enums.INFO_DRILLDOWN_TYPE[type],
                    drilldownValue: value,
                    businessUnit:   this.userData.businessUnit
                });
            })
    }

    populatePartRelatedFields() {
        const params: ItemMasterRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.siPoPartNumber
        };
        this.sourceCreateService.getItemMaster( params ).subscribe( (data) => {
            this.setDefaultSerialLotTraceability(data.itemMaster);
        });
    }

    focusInspQty () {
        document.getElementById('inspQty').focus();
    }

    openSourceCreateModal() {
        Promise.all(this.initPromises).then(() => {
            if (this.canCreateSiSetup && this.canCreateSiModule) {
                this.createSI();
            }
        });
    }

}
