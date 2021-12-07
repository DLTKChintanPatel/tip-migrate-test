// LINT_TAG 77611309507E1A3CB83464360768E8C0E0983372BE731AB092B611F340A34035
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

let parentScope;
let childScope;
class SourceCreateController extends ComponentController {
    constructor(dataService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super("sourcecreate", dataService, $state, $q, $scope);
        childScope = this;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.siscope = $scope;
        this.Scope = $scope.vm;
        this.vari = this.dataService.returnLanguage();
        this.initPromises = [ this.getPwadmin(), this.riSetupData() ];
        this.state = $state;
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.clear();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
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
        this.createFlag = false;
        this.deleteFlag = false;
        this.saveFlag = false;
        this.cancelFlag = false;
        this.createHide = false;
        this.deleteHide = false;
        this.saveHide = false;
        this.cancelHide = false;
        this.poResolve = null;
        this.poReject = null;
    }

    riSetupData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getSIConfig(params).then(result => {
            $log.info('Received: ', result.data);
            if (result.data.message) {
                this.$state.go('error', { "data": this.getVariMessage(result.data.message) });
            } else {
                this.siConfigData = result.data.riSetup;
                this.canCreateSiSetup = this.siConfigData.activateSrcInsp == 'T';
            }
        });
    }

    getPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        return this.dataService.getSiPwAdmin(params).then(data => {
            $log.info('get pwadmin: ', data.data);
            if (data.data.message) {
                this.$state.go('error', { "data": this.getVariMessage(data.data.message) });
            } else {
                this.riPwAdmin = data.data.riPwAdmin;
                this.canCreateSiModule = (this.riPwAdmin && this.riPwAdmin.recordSourceInsp == 'T');
            }
        });
    }

    createSI(riRecord) {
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
        // if (this.siConfigData.lockPoLineFld == "T") {
        //     this.siPoLineLock = true;
        // } else {
        this.siPoLineLock = false;
        // }
        if (this.siConfigData.appliesToSiPoNumber == 'T') {
            this.appliesToSiPoNumber = true;
        } else {
            this.appliesToSiPoNumber = false;
        }
        // if (this.siConfigData.allowModPartRev == "T") {
        this.editPartRev = true;
        // } else {
        //     this.editPartRev = false;
        // }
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
        angular.element('#siCreate').modal('show');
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

    openNcSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this, this.supplier);
    }

    queryManufacturer() {
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(rows) {
        this.siPomfgPartNumber = this.singleValueFromArray(rows, 'manufacturer');
        angular.element('#manufacturerQuery').modal('hide');
    }

    singleValueFromArray(array, field) {
        return array && array.length > 0 && array[0][field] != undefined && array[0][field] != null ? array[0][field] : "";
    }

    getDefaultContacts() {
        this.invalidSiteCode = false;
        if ( this.supplier ) {
            let params = {
                "supplier":     this.supplier,
                "siteCode":     this.isNullOrEmpty(this.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.siteCode,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element('#warnMess').modal('show');
                } else {
                    if (data.data.contactList.length > 0) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if (data.data.contactList[1]) {
                            this.defaultContacts[1] = data.data.contactList[1];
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
        let requestData = {
            "poNumber":       this.poNumber.toUpperCase(),
            "poLineNumber":   this.poLineNumber,
            "releaseNum":     this.releaseNum,
            "reqPoLineNumSi": ( this.poLineReq == 'T' && this.siPoLineLock ) ? "F" : this.poLineReq
        };
        this.siPoRecord = this.getSIRecordData(requestData)
            .then(data => {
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
                    this.siPartRecord = data.siPartRecord;
                    this.setDefaultSerialLotTraceability(this.siPartRecord);
                    // this.setSerialization();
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
                    // this.countAvailableQty();
                    //Auto populate supplier and sitecode associated to po line and disable the input field.
                    this.supplier = this.siPoRecord.supplier;
                    this.siteCode = this.siPoRecord.siteCode;
                    this.updateSiteCode();
                    if (this.supplier) {
                        this.disableSupplierField = true;
                    }
                }
                $log.info('RESULTS: ', this.siPoRecord, this.siPartRecord, this.vendorDetail);
            });
    }

    validateSupplier(params) {
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    getSIRecordData(requestData) {
        let userData = this.dataService.getUser().getUserData();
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

        return this.dataService.getSIRecord(request).then(result => result.data);
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.siScheduleDate = this.siScheduleDate ? this.frmtDateToDate(this.siScheduleDate) : null;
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

    validateInspQty(inspQty) {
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
                this.infoMessage = this.vari[0].NO_INTERNAL_CONTACTS;
                angular.element("#modalWarn").modal('show');
            } else {
                angular.element("#reassignModel").modal('show');
            }
        }
    }

    siCreate() {
        this.siValidate().then(() => this.siDbCreate()).catch(() => {});
    }

    siDbCreate() {
        if (this.siPoPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.siPoPartNumber);
        }
        if (this.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.supplier);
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
        this.siCreated = this.setSICreateData(params).then(data => {
            $log.info('Received: ', data);
            let promise;
            if (data.message) {
                if (data.message != 'SUPPLIER_STATUS_WARN') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    promise = this.$q.resolve(data);
                } else {
                    let supplierStatus = data.supplierStatus;
                    if (supplierStatus == 'A') {
                        supplierStatus = this.getVariMessage('AUD_APPROVED');
                    } else if (supplierStatus == 'D') {
                        supplierStatus = this.getVariMessage('AUD_DISAPPROVED');
                    } else if (supplierStatus == 'U') {
                        supplierStatus = this.getVariMessage('AUD_UNAPPROVED');
                    }
                    promise = this.messageDialogBoxService.show(this.getVariMessage(data.message).replace('%1%', supplierStatus), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            params.overrideWarn = true;
                            return this.setSICreateData(params);
                        } else {
                            return data;
                        }
                    });
                }
            } else {
                promise = this.$q.resolve(data);
            }
            promise.then(data1 => {
                if (data1.isSuccess) {
                    angular.element("#siCreate").modal('hide');
                    this.clearModelFields();
                    // this.siRecord = data;
                    parentScope.siCreateCallback(data1);
                    // this.identificationOnCreate();
                }
            });
            $log.info('SI CREATE RESULTS: ', this.successCreate);
        });
    }

    setSICreateData(params) {
        let userData = this.dataService.getUser().getUserData();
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

        return this.dataService.setSICreate(request).then(result => result.data);
    }

    siValidate() {
        return this.$q((resolve, reject) => {
            let isValid = true;
            if (!this.siPoPartNumber) {
                this.warningMessage = this.vari[0].PART_CERTIFICATION_BLANK_WARN;
                angular.element("#warnMess").modal('show');
                isValid = false;
            }
            if (!this.poLineNumber && this.reqPoLineSI) {
                this.warningMessage = this.vari[0].PO_LINE_CAN_NOT_BE_LEFT_BLANK;
                angular.element("#warnMess").modal('show');
                isValid = false;
            }
            if (!this.poNumber) {
                this.warningMessage = this.vari[0].PO_NUMBER_CAN_NOT_BE_LEFT_BLANK;
                angular.element("#warnMess").modal('show');
                isValid = false;
            }
            if (!this.supplier) {
                this.warningMessage = this.vari[0].SUPPLIER_CAN_NOT_BE_LEFT_BLANK;
                angular.element("#warnMess").modal('show');
                isValid = false;
            }
            if (!this.siPoLineLock && this.reqPoLineSI && this.poLineNumber == null && this.appliesToSiPoNumber) {
                this.invalidPOLine = true;
                isValid = false;
            }
            if (this.inspQty == null || this.inspQty === '') {
                this.requiredInspQty = true;
                this.warningMessage = this.vari[0].INSP_QTY_REQ;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    $('#inspQty').focus();
                });
                isValid = false;
            } else {
                this.requiredInspQty = false;
            }
            this.validateInspQty();
            if ( this.invalidInput ) {
                isValid = false;
                this.warningMessage = this.vari[0].SI_QUANTITY_IS_LARGER_THEN_AVALIABLE;
                angular.element("#modalQtyWarn").modal('show');
            }
            if (isValid) {
                resolve(true);
            } else {
                reject('validation failed');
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
    //         "poNumber":     angular.uppercase(siRecord.poNumber),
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
    //             this.$state.go('error', { "data": data.message });
    //         } else {
    //             if (data) {
    //                 parentScope.siCreateCallback(data);
    //             }
    //         }
    //     });
    // }

    getSiIdentification(rowData, lockRecord) {
        if (rowData) {
            return this.dataService.getSiIdentiData(rowData, lockRecord).then(result => result.data);
        }
    }

    updatePartTraceBySerialNum() {
        if (this.siPartTraceBySerialNumber == "F" && this.siPartRecord.traceBySerialNumber == "T") {
            switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
                case "M":
                    this.messageDialogBoxService.show(this.vari[0].NON_SERIALIZED_WARN_MSG, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
            }
        }
    }

    setDefaultTraceBySerial() {
        this.siPartTraceBySerialNumber = this.siPartRecord.traceBySerialNumber;
    }

    insertPoNumber() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
    }

    supplierFindFormGridClickOK(supplier) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.disableSupplierField = false;
        this.supplier = supplier.supplierNumber;
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        this.poNumber = selectedRow[0].poNumber;
        this.poLineNumber = selectedRow[0].poLine;
        this.releaseNum = selectedRow[0].releaseNum;
        this.populateFields();
    }

    poNumberBlur () {
        if (!this.poNumber) {
            return;
        }
        let params = {
            "poNumber":     this.poNumber,
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.getPoNumberList( params ).then( data =>{
            if ( !data.data.message && data.data.poLineItemList && data.data.poLineItemList.length > 0) {
                let items = data.data.poLineItemList;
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

    insertPartNumber() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.siPoPartNumber = selectedRow[0].partNumber;
            this.siPoPartRevision = selectedRow[0].partRevision;
            this.setDefaultSerialLotTraceability(selectedRow[0]);
        }
    }

    getSiIdentificationData(params, lockRecord) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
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

        return this.dataService.getSiIdentiData(request).then(result => result.data);
    }

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.whoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    focusInspQty () {
        $('#inspQty').focus();
    }

    populatePartRelatedFields() {
        const params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.siPoPartNumber
        };
        this.dataService.getItemMaster( params ).then( (data) => {
            this.setDefaultSerialLotTraceability(data.data.itemMaster);
        });
    }
}

export function openSourceCreateModal(pageScope) {
    parentScope = pageScope;
    childScope.$q.all(childScope.initPromises).then(() => {
        if (childScope.canCreateSiSetup && childScope.canCreateSiModule) {
            childScope.createSI();
        }
    });
}

export default SourceCreateController;
