// LINT_TAG 51AEF30671326D2714383B7D53F3AFEAADF506F53FE7DACB123909FB3DA06075
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';
import ReceivingInspectionController from '../../receivingInspection.controller';
import { openRISerialNumberModal } from '../RISerialNumber/RISerialNumber.controller';
import { openRITraceabilityModal } from '../RITraceability/RITraceability.controller';
import { openRIAssociatedSubTierSuppliersListingModal } from './../riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.controller';
import { openTraceableElementSelectModal } from './../riTraceableElementSelect/riTraceableElementSelect.controller';

var riic;
class RIInitiationController extends ReceivingInspectionController {
    constructor(RIInitiationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("RIInitiation", RIInitiationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.RIInitiationService = RIInitiationService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.modalHeader = '';
        this.headerList = {
            'F': 'FIRST_ARTICLE_INSPECTION_REQUIRED',
            'L': 'STANDARD_LOT_INSPECTION',
            'P': 'PERIODIC_INSPECTION',
            'E': 'ENGINEERING_INSPECTION',
        };
        let self = this;
        this.inspectionTypeList = [ 'F', 'L', 'P', 'E' ];
        this.savedManufacturer = null;
        // this.setInspectParams();
        this.initializeUILayout();
        this.scope.$on('RECEIVING_INSPECTION_INITIALIZE_LAYOUT', () => {
            self.getDefaultUIConfig();
            self.assignUILayoutDataSources(self.criticalView);
        });
        riic = this;
    }

    clickOK() {
        let promise = this.$q.resolve([]);
        this.reinspectionConfirmed = false;
        if (this.savedManufacturer != this.inspectionParams.manufacturer) {
            promise = this.manufacturerChanged();
        }
        promise.then(() => {
            this.transactList = this.domain.modifiedRiIdentRec.transactList;
            let hasSerialNumber = this.transactList.filter(item => item.beginningSn).length > 0;
            this.transactList.forEach(item => {
                if (item.shelfLifeExpire != null) {
                    item.shelfLifeExpire = this.dateToFrmtDate(item.shelfLifeExpire);
                }
            });
            this.saveRITransactList(hasSerialNumber, true, true).then(res => {
                if (res.yes) {
                    this.reinspectRecord();
                }
                this.domain.modifiedRiIdentRec.transactList = res.transactList;
                this.domain.initiationData = angular.copy(this.inspectionParams);
                this.domain.initiationRecordsSavedLocally = false;
                this.okOrCancelClickedInInitiationModal = true;
                this.saveRiRecord().then(() => {
                    this.parentscope[this.okfunction]();
                });
            });
        });
    }

    clickCancel() {
        this.domain.riAssociatedSubTierSuppliersGridData = [];
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsCriticalView = {
            "connectWith": '#RIInitiationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateRIIdentification(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        if (this.userData.isWebAdmin == false) {
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
        }
    }

    initializeUILayout(immediate = false) {
        let promise = null;
        if (this.objectIsEmpty(this.domain.modifiedRiIdentRec) && !this.objectIsEmpty(this.domain.currentSelectedRI)) {
            let params = {};
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            promise = this.dataService.getRIIdent(params).then(result => {
                let data = result.data;
                $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#warningMessRiIdent').modal('show');
                } else {
                    data.riRecord.dateInsp = data.riRecord.dateInsp ? new Date(data.riRecord.dateInsp) : null;
                    this.domain.riIdentRec = data;
                    if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                        this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                    }
                    this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                    this.initializeUILayout(true);
                }
            });
        }
        if (promise) {
            promise.then( () => {
                this.updateSiteCode();
                this.getDefaultUIConfig();
                this.initUISortingOptions();
                this.assignUILayoutDataSources(this.criticalView);
                this.setInspectParams();
                if (immediate) {
                    this.defaultInspectionTypeSet = true;
                    this.setDefaultInspectionType();
                } else {
                    this.timeout(() => {
                        if (!this.defaultInspectionTypeSet) {
                            this.defaultInspectionTypeSet = true;
                            this.setDefaultInspectionType();
                        }
                    }, 100);
                }
                this.originalTransactList = angular.copy(this.domain.modifiedRiIdentRec.transactList);
            });
        } else {
            this.updateSiteCode();
            this.getDefaultUIConfig();
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.criticalView);
            this.setInspectParams();
            if (immediate) {
                this.defaultInspectionTypeSet = true;
                this.setDefaultInspectionType();
            } else {
                this.timeout(() => {
                    if (!this.defaultInspectionTypeSet) {
                        this.defaultInspectionTypeSet = true;
                        this.setDefaultInspectionType();
                    }
                }, 100);
            }
            this.originalTransactList = angular.copy(this.domain.modifiedRiIdentRec.transactList);
        }
    }

    getMaster() {
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        params.use = "S";
        this.RIInitiationService.getRiMaster(params).then( data => {
            $log.info("getMaster response: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                $log.error(this.warningMessage);
            } else {
                this.domain.skipMaster = data.riMaster;
            }
        });
    }

    checkInspectType() {
        let deferred = this.$q.defer();

        let months = this.domain.riSetup.newFaiMonthsNoReceipts;
        let proms = [];

        let doReactivate = false;
        let reactivateReason = '';
        let completeFai = null;

        // get list of fai
        let riFaiList = [];
        let params = {
            "businessUnit":              this.domain.currentSelectedRI.businessUnit ? this.domain.currentSelectedRI.businessUnit : this.userData.businessUnit,
            "partNumber":                this.domain.currentSelectedRI.partNumber,
            "partRevision":              this.domain.riSetup.ignorePartRev != 'T' ? this.domain.currentSelectedRI.partRevision : null,
            "vnumber":                   this.domain.currentSelectedRI.supplier,
            "siteCode":                  this.domain.currentSelectedRI.siteCode,
            "manufacturer":              this.domain.currentSelectedRI.manufacturer,
            "includeMbu":                false, // this.userData.businessUnitObj.inspMbuLevel == 'T'
            "filterWithFirstRcptKeyRel": true
        };
        let faiPromise = this.dataService.queryRiFai(params).then( result => {
            riFaiList = result.data.riFaiList;
            let first = true;
            for (let fai of riFaiList) {
                if (first) {
                    doReactivate = fai.faiComplete == 'T' && fai.forceFiOnNextR == 'T';
                    reactivateReason = fai.reasonForReactivation;
                    first = false;
                }
                if (fai.faiComplete == 'T') {
                    completeFai = fai;
                    break;
                }
            }
        });
        proms.push(faiPromise);

        let hasReg = false;
        let regPromise = null;
        let refDate = null;
        if (months) {
            let milliMonth = 2628028800; //(1000 * 60 * 60 * 24 * 30.417)
            let now = new Date().getTime();
            refDate = new Date(now - (milliMonth * this.domain.riSetup.newFaiMonthsNoReceipts));
            $log.info("refDate: ", refDate);

            params.dateCompleted = this.dateToFrmtDate(refDate);
            regPromise = this.dataService.riRecordsinRange(params).then( result => {
                hasReg = result.data.success;
            });
            proms.push(regPromise);
        }

        let result = {};
        Promise.all(proms).then( () => {
            result.riFaiList = riFaiList;
            result.hasReg = hasReg;
            result.doReactivate = doReactivate;
            result.reactivateReason = reactivateReason ? reactivateReason : '';
            result.completeFai = completeFai;
            result.refDate = refDate;

            deferred.resolve(result);
        });

        return deferred.promise;
    }

    checkIfFirstReceipt() {
        if (this.domain.riSetup.firstReceipt == 'T') {
            let params = {};
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            params.use = "F";
            return this.RIInitiationService.getRiMaster(params).then( data => {
                $log.info("getMaster response: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    $log.error(this.warningMessage);
                } else {
                    if (!data.riMaster && this.domain.riSetup.forceFiIfFirst == 'T') {
                        if (!this.isSourceInspRecord()) {
                            this.inspectionParams.iitype = 'F';
                            this.oldIitype = 'F';
                        }
                        this.setIITypeRO();
                    }
                }
            });
        } else {
            return new Promise((resolve, reject) => {
                resolve({});
            });
        }
    }

    setDefaultInspectionType () {
        let self = this;
        if (!this.isSourceInspRecord()) {
            self.oldIiType = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
            self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
        }
        self.inspectionParams.faiIncomplete = 'F';
        if (self.criticalView) {
            self.criticalView.forEach(obj => {
                if (obj.bindValue == 'iitype') obj.isReadOnly = false;
            });
        }
        self.assignUILayoutDataSources(self.criticalView);

        // let checkIfFirstReceiptPromise = self.checkIfFirstReceipt();
        // Promise.all([ checkIfFirstReceiptPromise ]).then(() => {
        let params1 = {
            "businessUnit": self.domain.currentSelectedRI.businessUnit ? self.domain.currentSelectedRI.businessUnit : self.userData.businessUnit,
            "partNumber":   self.domain.currentSelectedRI.partNumber
        };
        self.dataService.getItemMaster(params1).then(result => result.data).then(data1 => {
            if (data1.message) {
                self.messageDialogBoxService.show(data1.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (self.domain.riSetup.deactivateFaiForCots == 'T' && data1.itemMaster.cotsItem == 'T' ) {
                if ( !this.isSourceInspRecord() ) {
                    self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
                }
            } else if (self.domain.riSetup.activateFirstArticle == 'T') {
                // We are using first article inspections
                self.checkInspectType().then( chkData => {
                    let dateCompleted = null;
                    if (chkData.completeFai && chkData.completeFai.dateCompleted) {
                        dateCompleted = new Date(chkData.completeFai.dateCompleted);
                    }
                    self.inspectionParams.faiIncomplete = chkData.completeFai ? false : true;
                    if (chkData.completeFai && chkData.refDate && dateCompleted && dateCompleted < chkData.refDate && !chkData.hasReg) {
                        if ( !this.isSourceInspRecord() ) {
                            self.inspectionParams.iitype = 'F';
                        }
                        self.initialFaiMessage('FAI_EXPIRED');
                    } else if (!chkData.completeFai) {
                        if ( !this.isSourceInspRecord() ) {
                            self.inspectionParams.iitype = 'F';
                        }
                        self.initialFaiMessage('FAI_NOT_ON_FILE');
                    } else if (chkData.doReactivate) {
                        let line1 = self.getVariMessage('REACTIVATED_FAI_1');
                        let line2 = self.getVariMessage('REACTIVATED_FAI_2').replace('%1%', chkData.reactivateReason);
                        let line3 = self.getVariMessage('REACTIVATED_FAI_3');
                        self.messageDialogBoxService.show(`${line1}\n\n${line2}\n\n${line3}`, self.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(choice => {
                            if (choice == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                if (!this.isSourceInspRecord()) {
                                    self.inspectionParams.iitype = 'F';
                                }
                            } else if (choice == self.enums.MESSAGE_DIALOG_BOX.NO) {
                                if (!this.isSourceInspRecord()) {
                                    self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
                                }
                            } else if (choice == self.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                                self.cancelChanges();
                                angular.element('#riinitiationmodal').modal('hide');
                            }
                            self.modalHeader = self.vari[0][self.headerList[self.inspectionParams.iitype]];
                        });
                    }
                    self.modalHeader = self.vari[0][self.headerList[self.inspectionParams.iitype]];
                });
                if (!this.isSourceInspRecord()) {
                    self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
                }
            } else {
                if (!this.isSourceInspRecord()) {
                    self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
                }
                self.modalHeader = self.vari[0][self.headerList[self.inspectionParams.iitype]];
            }
        });
        // });
        self.modalHeader = self.vari[0][self.headerList[self.inspectionParams.iitype]];
    }

    setInspectParams() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            this.inspectionParams = {
                "partRevision":  this.domain.currentSelectedRI.partRevision,
                "manufacturer":  this.domain.currentSelectedRI.manufacturer,
                "factoryCode":   this.domain.currentSelectedRI.factoryCode,
                "location":      this.domain.currentSelectedRI.location,
                "supplier":      this.domain.currentSelectedRI.supplier,
                "siteCode":      this.domain.currentSelectedRI.siteCode,
                "iitype":        this.domain.currentSelectedRI.iitype ? this.domain.currentSelectedRI.iitype : (this.domain.riSetup.inspTypeDflt ? this.domain.riSetup.inspTypeDflt : 'L'),
                "reinspect":     this.domain.currentSelectedRI.reinspect == 'T' ? true : false,
                "faiIncomplete": 'F'
            };
            this.savedManufacturer = this.domain.currentSelectedRI.manufacturer;
            this.oldIitype = this.inspectionParams.iitype;
            this.modalHeader = this.vari[0][this.headerList[this.inspectionParams.iitype]];
            // this.inspectionTypeChanged();
        }
    }

    manufacturerChanged () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "manufacturer": this.inspectionParams.manufacturer
        };
        return this.dataService.getManufacturer(params, true).then(result => result.data).then(data => {
            let manufacturer = this.inspectionParams.manufacturer;
            let manufacturerDesc = null;
            if (data.manufacturer) {
                manufacturer = data.manufacturer.manufacturer;
                manufacturerDesc = data.manufacturer.manufacturerDesc;
            }
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.transactList) {
                this.domain.modifiedRiIdentRec.transactList.forEach(transact => {
                    if (!transact.manufacturer || transact.manufacturer == this.savedManufacturer) {
                        transact.manufacturer = manufacturer;
                        transact.manufacturerDesc = manufacturerDesc;
                    }
                });
            }
            this.savedManufacturer = manufacturer;
        });
    }

    updateSerialList(data) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(true, true).then(res => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (data.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (data.length) ? 'T' : 'F';
            angular.element('#riserialnumber').modal('hide');
            this.saveRiRecord();
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#riserialnumber').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.reinspectRecord();
            }
        });
    }

    cancelChanges() {
        this.domain.cancelChanges();
        this.okOrCancelClickedInInitiationModal = true;
        if (this.domain.initiationRecordsSavedLocally) {
            this.domain.modifiedRiIdentRec.transactList = angular.copy(this.originalTransactList);
        }
        if (this.parentscope.RIInitiationClickCancel) {
            this.parentscope.RIInitiationClickCancel();
        }
    }

    getDefaultUIConfig() {
        this.criticalView = [
            {
                "id":                      "partRevisionInitiation",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.allowModPartRev == 'F',
                "isRequired":              false,
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partRevision'],
                "dataSourceName":          "inspectionParams",
                "maxlength":               20,
                "bindValue":               "partRevision",
                "ngChangeEventName":       "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "manufacturerInitiation",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.manufactrValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['manufacturer'],
                "dataSourceName":          "inspectionParams",
                "maxlength":               255,
                "bindValue":               "manufacturer",
                "ngBlurEventName":         "manufacturerChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "ngClickEventName":        "openManufacturerFindForm"
            },
            {
                "id":                      "factoryCodeInitiation",
                "elementType":             "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.factoryValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['factoryCode'],
                "dataSourceName":          "inspectionParams",
                "maxlength":               255,
                "bindValue":               "factoryCode",
                "ngChangeEventName":       "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "ngClickEventName":        "openFactoryFindForm"
            },
            {
                "id":                      "locationInitiation",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.locationValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['location'],
                "dataSourceName":          "inspectionParams",
                "maxlength":               255,
                "bindValue":               "location",
                "ngChangeEventName":       "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "ngClickEventName":        "openLocationFindForm"
            },
            {
                "id":                      "supplierInitiation",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              this.domain.riSetup.supplierValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['supplier'],
                "dataSourceName":          "inspectionParams",
                "maxlength":               255,
                "bindValue":               "supplier",
                "ngChangeEventName":       "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "supplierDrillDownOpen"
            },
            {
                "id":                      "siteCodeInitiation",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.lockSiteCode == 'T',
                "isRequired":              this.domain.riSetup.supplierValidate == 'V' && this.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['siteCode'],
                "dataSourceName":          "inspectionParams",
                "maxlength":               255,
                "bindValue":               "siteCode",
                "ngChangeEventName":       "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "dropdownselection":       'siteCodeList'
            },
            {
                "id":                      "iitypeInitiation",
                "elementType":             "dropdown",
                "displayLabelID":          "INSPECTION_TYPE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "inspectionParams",
                "maxlength":               255,
                "bindValue":               "iitype",
                "ngChangeEventName":       "inspectionTypeChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "dropdownselection":       this.inspectionTypeList,
            },
            {
                "id":                      "reinspectInitiation",
                "elementType":             "uicheckbox",
                "displayLabelID":          "REINSPECTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "inspectionParams",
                "maxlength":               255,
                "bindValue":               "reinspect",
                "ngChangeEventName":       "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        ];
    }

    updateSiteCode() {
        if (this.inspectionParams) {
            this.inspectionParams.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.inspectionParams && this.inspectionParams.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.inspectionParams.supplier
            };
            this.dataService.getSupplierName(params).then(data => {
                this.inspectionParams.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.inspectionParams.siteCodeList && this.inspectionParams.siteCode && this.inspectionParams.siteCodeList.indexOf(this.inspectionParams.siteCode) < 0) {
                    this.inspectionParams.siteCode = "";
                }
            });
        }
    }

    initialFaiMessage (key) {
        if (this.domain.riSetup.notifyFai == 'T') {
            let msg = this.vari[0][key];
            msg = msg.replace( "%1%", this.domain.modifiedRiIdentRec.riRecord.partNumber );
            this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.isSourceInspRecord()) {
                        this.inspectionParams.iitype = 'F';
                        this.oldIitype = 'F';
                    }
                    if (this.domain.riSetup.forceFiIfFirstArticle == 'T') {
                        this.setIITypeRO();
                    }
                } else {
                    this.inspectionParams.iitype = this.oldIiType;
                    $('#iitypeInitiation').focus();
                }
                this.modalHeader = this.vari[0][this.headerList[this.inspectionParams.iitype]];
            });
        }
    }

    setIITypeRO() {
        if (this.criticalView) {
            this.criticalView.forEach(obj => {
                if (obj.bindValue == 'iitype') obj.isReadOnly = true;
            });
        }
        this.assignUILayoutDataSources(this.criticalView);
    }

    inspectionTypeChanged() {
        if (this.oldIitype == 'F' && this.inspectionParams.iitype != 'F' && this.domain.riSetup.notifyFai == 'T') {
            let msg = this.vari[0].FAI_NOT_ON_FILE.replace( "%1%", this.domain.modifiedRiIdentRec.riRecord.partNumber );
            this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.isSourceInspRecord()) {
                        this.inspectionParams.iitype = 'F';
                        this.oldIitype = 'F';
                    }
                    this.modalHeader = this.vari[0][this.headerList['F']];
                } else {
                    this.oldIitype = this.inspectionParams.iitype;
                    this.modalHeader = this.vari[0][this.headerList[this.inspectionParams.iitype]];
                    $('#iitypeInitiation').focus();
                }
            });
        } else {
            this.oldIitype = this.inspectionParams.iitype;
            this.modalHeader = this.vari[0][this.headerList[this.inspectionParams.iitype]];
        }
    }

    // find forms

    openFactoryFindForm() {
        openFactoryFindForm(this);
    }
    factoryFindFormGridClickOK(rowData) {
        this.inspectionParams.factoryCode = rowData[0].factoryCode;
        angular.element('#factoryQuery').modal('hide');
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
    }
    locationFindFormGridClickOK(rowData) {
        this.inspectionParams.location = rowData[0].locateCode;
        angular.element('#locationQuery').modal('hide');
    }

    openManufacturerFindForm() {
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }
    manufacturerFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0) {
            this.inspectionParams.manufacturer = rowData[0].manufacturer;
            this.manufacturerChanged();
        }
        angular.element('#manufacturerQuery').modal('hide');
    }

    supplierDrillDownOpen() {
        // TODO: replace UNKNOWN with the correct value
        this.showInfoDrilldownFrom(this.inspectionParams.supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.UNKNOWN);
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.domain.currentSelectedRI.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    // Other modals

    openAddOrRemoveSerialModal() {
        if (this.isEligibleToOpenSerialModal()) {
            let uniqueTraceableElementList = this.getUniqueTraceableElementList();
            if (uniqueTraceableElementList.length > 0) {
                this.takeConfirmationToOpenTraceableElementSelectModal().then(confirm => {
                    if (confirm) {
                        openTraceableElementSelectModal(this, uniqueTraceableElementList);
                    }
                });
            } else {
                openRISerialNumberModal({ "parentscope":          this,
                    "saveevent":            "updateSerialList",
                    "confirmModalYesEvent": "reinspectRecord",
                    "confirmModalNoEvent":  "",
                    "warningModalOkEvent":  "reinspectRecord" });
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("SERIAL_NUMBERS_CANNOT_BE_ASSIGNED_WITH_ONLY_PARTIAL_TRACEABLE_ELEMENTS"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openRITraceabilityModal() {
        if (this.isEligibleToOpenTraceabilityModal()) {
            openRITraceabilityModal(true, { "parentscope": this, "saveevent": 'updateTransactList' });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("TRACEABLE_ELEMENTS_CANNOT_BE_ADDED_WITH_ONLY_PARTIAL_SERIAL_NUMBER_ASSIGNMENT"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    canAddOrRemoveTraceability() {
        //return true;
        if (this.isSourceInspRecord()) {
            return !this.isSourceInspAndNotLotControlled();
        }
        return ((this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T') ? (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length) : true);
    }

    openRIAssociatedSubTierModal() {
        if (this.domain.riAssociatedSubTierSuppliersGridData && this.domain.riAssociatedSubTierSuppliersGridData.length > 0) {
            this.openRiAssociatedSubTierSuppliersModal();
            return;
        }

        let associatedSubtiersRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "supplierNumber": this.domain.currentSelectedRI.supplier,
            "siteCode":       this.domain.currentSelectedRI.siteCode
        };
        this.dataService.getSupplierSubtiersList(associatedSubtiersRequestDTO)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riAssociatedSubTierSuppliersGridData = data.data.subtiers ? data.data.subtiers : [];
                    this.openRiAssociatedSubTierSuppliersModal();
                }
            });
    }

    openRiAssociatedSubTierSuppliersModal() {
        this.domain.associatedSubtiersIndices = [];
        angular.element('#riinitiationmodal').modal('hide');
        openRIAssociatedSubTierSuppliersListingModal('RIInitiation');
    }

    RIAssociatedSubTierSuppliersClickCancel() {
        angular.element('#riinitiationmodal').modal('show');
    }

    disableAddSubTier() {
        return this.domain.riSetup.activateSupplierDetail == "D" || this.isSourceInspRecord();
    }

    isSourceInspRecord() {
        return this.domain.currentSelectedRI && this.domain.currentSelectedRI.inspOrigin == 'S';
    }

    isEligibleToOpenSerialModal() {
        let lotQty = lodash.get(this, 'domain.currentSelectedRI.lotQty');
        let transactList = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        transactList = transactList.filter(item => this.isNullOrEmptyString(item.beginningSn));
        let totalQty = this.getTotalQtyOfTransactList(transactList);
        return totalQty == 0 || totalQty == lotQty;
    }

    isEligibleToOpenTraceabilityModal() {
        let lotQty = lodash.get(this, 'domain.currentSelectedRI.lotQty');
        let transactList = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        transactList = transactList.filter(item => item.beginningSn);
        return transactList.length == 0 || transactList.length == lotQty;
    }

    getTotalQtyOfTransactList(transactList) {
        let totalQty = 0;
        transactList.forEach(item => totalQty += item.qtySn);
        return totalQty;
    }

    setOriginalTransactListIfEscapeButtonClicked(modalId) {
        $("#" + modalId).on("hide.bs.modal", () => {
            if (!this.okOrCancelClickedInInitiationModal) {
                this.domain.cancelChanges();
                this.domain.modifiedRiIdentRec.transactList = angular.copy(this.originalTransactList);
            }
            $("#" + modalId).off('hide.bs.modal');
        });
    }

    isSourceInspAndNotSerialize() {
        return this.isSourceInspRecord()
                && this.domain.currentSelectedRI.isSerialized != 'T';
    }

    isSourceInspAndNotLotControlled() {
        return this.isSourceInspRecord()
                && this.domain.currentSelectedRI.isLotControlled != 'T';
    }
}

export function openRIInitiationModal() {
    angular.element('#riinitiationmodal').modal('show');
    riic.getMaster();
    riic.defaultInspectionTypeSet = false;
    riic.initializeUILayout();
    riic.okOrCancelClickedInInitiationModal = false;
    riic.setOriginalTransactListIfEscapeButtonClicked('riinitiationmodal');
}

export default RIInitiationController;
