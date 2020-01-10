// LINT_TAG 6984D8182FF0E2BC5511D903872BCD5E281123D9173E7B2F434E4AA45BB1284A
'use strict';
import $log from 'hlog';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';
import ReceivingInspectionController from '../../receivingInspection.controller';
import { openRISerialNumberModal } from '../RISerialNumber/RISerialNumber.controller';
import { openRITraceabilityModal } from '../RITraceability/RITraceability.controller';
import { openRIAssociatedSubTierSuppliersListingModal } from './../riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.controller';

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
        this.setInspectParams();
        this.initializeUILayout();
        this.scope.$on('RECEIVING_INSPECTION_INITIALIZE_LAYOUT', () => {
            this.getDefaultUIConfig();
            this.assignUILayoutDataSources(this.criticalView);
        });
        riic = this;
    }

    clickOK() {
        this.domain.initiationData = angular.copy(this.inspectionParams);
        this.parentscope[this.okfunction]();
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

    initializeUILayout() {
        if (this.objectIsEmpty(this.domain.modifiedRiIdentRec) && !this.objectIsEmpty(this.domain.currentSelectedRI)) {
            let params = {};
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            this.dataService.getRIIdent(params).then(result => {
                let data = result.data;
                $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#warningMessRiIdent').modal('show');
                } else {
                    data.riRecord.dateInsp = data.riRecord.dateInsp ? new Date(data.riRecord.dateInsp) : null;
                    this.domain.riIdentRec = data;
                    this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                    this.initializeUILayout();
                }
            });
        }
        this.updateSiteCode();
        this.getDefaultUIConfig();
        this.initUISortingOptions();
        this.assignUILayoutDataSources(this.criticalView);
        this.setInspectParams();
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

    setDefaultInspectionType () {
        this.inspectionParams.faiIncomplete = 'F';
        if (this.criticalView) {
            this.criticalView.forEach(obj => {
                if (obj.bindValue == 'iitype') obj.isReadOnly = false;
            });
        }
        this.assignUILayoutDataSources(this.criticalView);
        if (this.domain.riSetup.deactivateFaiForCots == 'T') {
            this.inspectionParams.iitype = this.domain.riSetup.inspTypeDflt ? this.domain.riSetup.inspTypeDflt : 'L';
        } else if (this.domain.riSetup.activateFirstArticle == 'T') {
            let params = {
                "businessUnit": this.domain.currentSelectedRI.businessUnit ? this.domain.currentSelectedRI.businessUnit : this.userData.businessUnit,
                "partNumber":   this.domain.currentSelectedRI.partNumber,
                "partRevision": this.domain.riSetup.ignorePartRev != 'T' ? this.domain.currentSelectedRI.partRevision : null,
                "vnumber":      this.domain.currentSelectedRI.supplier,
                "siteCode":     this.domain.currentSelectedRI.siteCode,
                "manufacturer": this.domain.currentSelectedRI.manufacturer,
                "includeMbu":   false // this.userData.businessUnitObj.inspMbuLevel == 'T'
            };
            this.dataService.queryRiFai(params).then(data => {
                this.inspectionParams.faiIncomplete = 'T';
                this.inspectionParams.iitype = 'F';
                if (data.data.riFaiList && data.data.riFaiList.length > 0) {
                    for (let fai of data.data.riFaiList) {
                        if (fai.faiComplete == 'T') {
                            this.inspectionParams.faiIncomplete = 'F';
                            if (this.domain.riSetup.newFaiMonthsNoReceipts) {
                                if (fai.dateCompleted) {
                                    let diff = Math.floor((new Date().getTime() - this.frmtDateToDate(fai.dateCompleted).getTime()) / (1000 * 60 * 60 * 24 * 30));
                                    if (diff > intValue(this.domain.riSetup.newFaiMonthsNoReceipts)) {
                                        this.inspectionParams.iitype = this.domain.riSetup.inspTypeDflt ? this.domain.riSetup.inspTypeDflt : 'L';
                                    }
                                }
                            } else {
                                this.inspectionParams.iitype = this.domain.riSetup.inspTypeDflt ? this.domain.riSetup.inspTypeDflt : 'L';
                            }
                        }
                    }
                } else {
                    this.inspectionParams.faiIncomplete = 'F';
                }
                this.oldIitype = this.inspectionParams.iitype;
                if (this.inspectionParams.iitype && this.domain.riSetup.forceFiIfFirstArticle == 'T') {
                    if (this.criticalView) {
                        this.criticalView.forEach(obj => {
                            if (obj.bindValue == 'iitype') obj.isReadOnly = true;
                        });
                    }
                    this.assignUILayoutDataSources(this.criticalView);
                }
                this.modalHeader = this.vari[0][this.headerList[this.inspectionParams.iitype]];
            });
            this.inspectionParams.iitype = this.domain.riSetup.inspTypeDflt ? this.domain.riSetup.inspTypeDflt : 'L';
        } else {
            this.inspectionParams.iitype = this.domain.riSetup.inspTypeDflt ? this.domain.riSetup.inspTypeDflt : 'L';
        }
        this.modalHeader = this.vari[0][this.headerList[this.inspectionParams.iitype]];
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
            this.oldIitype = this.inspectionParams.iitype;
            this.setDefaultInspectionType();
            this.modalHeader = this.vari[0][this.headerList[this.inspectionParams.iitype]];
            // this.inspectionTypeChanged();
        }
    }

    cancelChanges() {
        this.domain.cancelChanges();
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
                "maxlength":               255,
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
                "ngChangeEventName":       "",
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

    inspectionTypeChanged() {
        if (this.oldIitype == 'F' && this.inspectionParams.iitype != 'F' && this.domain.riSetup.notifyFai == 'T') {
            let msg = this.vari[0].FAI_NOT_ON_FILE.replace( "%1%", this.domain.modifiedRiIdentRec.riRecord.partNumber );
            this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.inspectionParams.iitype = 'F';
                    this.oldIitype = 'F';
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
        this.inspectionParams.manufacturer = rowData[0].manufacturer;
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
        openRISerialNumberModal();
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

    reinspectRecord() {
        this.domain.modifiedRiIdentRec.riRecord.reinspect = 'T';
        this.criticalView.forEach(obj => {
            if (obj.bindValue == 'reinspect') obj.isReadOnly = true;
        });
        this.assignUILayoutDataSources(this.criticalView);
    }

    openRITraceabilityModal() {
        openRITraceabilityModal();
    }

    updateTransactList(data, deleteMissing) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(false, deleteMissing).then(res => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
            angular.element('#riTraceabilityModal').modal('hide');
            this.saveRiRecord();
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#riTraceabilityModal').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                angular.element('#riTraceabilityModal').modal('hide');
            }
        });
    }

    saveRiRecord () {
        let params = angular.copy(this.domain.modifiedRiIdentRec);
        params.riRecord.dateInsp = this.dateToFrmtDateDetailed(new Date(params.riRecord.dateInsp));
        params.riRecord.dateCreated = this.dateToFrmtDateDetailed(new Date(params.riRecord.dateCreated));
        return this.receivingInspectionService.updateRiIdentificationRecord(params).then(data => {
            if (data.message) {
                return this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(result => false);
            } else {
                this.domain.riIdentRec = angular.copy(this.domain.modifiedRiIdentRec);
                return true;
            }
        });
    }

    canAddOrRemoveTraceability() {
        return true;
        // return ((this.domain.riIdentRec && this.domain.riIdentRec.traceBySerialNumber == 'T') ? (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length) : true);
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
        return this.domain.riSetup.activateSupplierDetail == "D";
    }
}

export function openRIInitiationModal() {
    angular.element('#riinitiationmodal').modal('show');
    riic.getMaster();
    riic.initializeUILayout();
}

export default RIInitiationController;
