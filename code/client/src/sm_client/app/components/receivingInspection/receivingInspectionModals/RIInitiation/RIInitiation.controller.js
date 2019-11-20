// LINT_TAG CD6DA6398C7915BD63675E258DD374F9480D5DDEB8C6CC8EBA8C8EB750E72AFA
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
        this.setInspectParams();
        this.updateSiteCode();
        this.getDefaultUIConfig();
        this.initUISortingOptions();
        this.assignUILayoutDataSources(this.criticalView);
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

    setInspectParams() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            this.inspectionParams = {
                "partRevision": this.domain.currentSelectedRI.partRevision,
                "manufacturer": this.domain.currentSelectedRI.manufacturer,
                "factoryCode":  this.domain.currentSelectedRI.factoryCode,
                "location":     this.domain.currentSelectedRI.location,
                "supplier":     this.domain.currentSelectedRI.supplier,
                "siteCode":     this.domain.currentSelectedRI.siteCode,
                "iitype":       this.domain.currentSelectedRI.iitype ? this.domain.currentSelectedRI.iitype : this.domain.riSetup.inspTypeDflt,
                "reinspect":    this.domain.currentSelectedRI.reinspect == 'T' ? true : false,
            };
            this.inspectionTypeChanged();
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
        this.modalHeader = this.vari[0][this.headerList[this.inspectionParams.iitype]];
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
        this.saveRITransactList(true).then(res => {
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

    updateTransactList(data) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(false).then(res => {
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
        return ((this.domain.riIdentRec && this.domain.riIdentRec.traceBySerialNumber == 'T') ? (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length) : true);
    }

    openRIAssociatedSubTierModal() {
        let associatedSubtiersRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "supplierNumber": this.domain.currentSelectedRI.supplier,
            "siteCode":       this.domain.currentSelectedRI.siteCode
        };

        let prevAssociatedSubtiersRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "riRecordPk":   this.domain.currentSelectedRI.riRecordPk
        };
        this.dataService.getSupplierSubtiersList(associatedSubtiersRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.domain.riAssociatedSubTierSuppliersGridData = data.data.subtiers;
                    this.dataService.getAssociatedSupplierSubtiersList(prevAssociatedSubtiersRequestDTO)
                        .then(associatedData => {
                            $log.info('Received: ', associatedData);
                            if (associatedData.message) {
                                this.$state.go('error', { "data": associatedData.message });
                            } else {
                                this.domain.associatedSubtiers = associatedData.data.subtiers;
                                this.domain.associatedSubtiersIndices = [];
                                /**
                                 * Not sure why the team has two calls and two lists here. Adding this so the grid is displayed.
                                 * As of now, the associatedSubtiers does not get displayed at all once the window is closed.
                                 */

                                for (let i = 0; i < this.domain.riAssociatedSubTierSuppliersGridData.length; i++) {
                                    let findIndex = this.domain.associatedSubtiers.findIndex((record) => {
                                        return record.subTierNumber === this.domain.riAssociatedSubTierSuppliersGridData[i].supplierNumber;
                                    });
                                    if (findIndex == -1) {
                                        this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = false;
                                    } else {
                                        this.domain.associatedSubtiersIndices.push(i);
                                        this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = true;
                                    }
                                }
                                for (let i = 0; i < this.domain.associatedSubtiers.length; i++) {
                                    let findIndex = this.domain.riAssociatedSubTierSuppliersGridData.findIndex((record) => {
                                        return record.supplierNumber === this.domain.associatedSubtiers[i].subTierNumber;
                                    });
                                    if (findIndex == -1) {
                                        this.domain.associatedSubtiers[i].associatedToReceipt = true;
                                        this.domain.associatedSubtiers[i].supplierNumber = this.domain.associatedSubtiers[i].subTierNumber;
                                        this.domain.associatedSubtiers[i].supplierName = this.domain.associatedSubtiers[i].subTierName;
                                        //this.domain.associatedSubtiers[i].businessUnit = this.userData.businessUnit;
                                        this.domain.associatedSubtiers[i].siteCode = this.domain.currentSelectedRI.siteCode;
                                        this.domain.riAssociatedSubTierSuppliersGridData.push(this.domain.associatedSubtiers[i]);
                                        this.domain.associatedSubtiersIndices.push(this.domain.riAssociatedSubTierSuppliersGridData.length - 1);
                                    }
                                }
                            }
                            angular.element('#riinitiationmodal').modal('hide');
                            openRIAssociatedSubTierSuppliersListingModal();
                        });
                }
            });
    }

    validateAssociatedSubTierSuppliers() {
        let partStatusRequestDTO = {
            "partNumber":     this.domain.currentSelectedRI.partNumber,
            "businessUnit":   this.userData.businessUnit,
            "supplierNumber": this.domain.currentSelectedRI.supplier,
            "siteCode":       this.domain.currentSelectedRI.siteCode,
        };
        return this.dataService.getPartStatusRecord(partStatusRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                // this.smPartStatusGridData = data.data;
                    this.smPartStatusData = data.data;
                    // countOfRecords += 1;
                    if (this.domain.queryCheckBoxData.completedInspection ||
                        this.smPartStatusData.usesSubTierSuppliers == 'F' ||
                        (this.domain.riSetup.activateSubTierSupplier == "R" &&
                        this.domain.currentSelectedAssociatedSubTierSuppliers.length == 0)) {
                        let msg = this.vari[0].PART_RECEIVED_IS_FLAGED_FOR_USING_SUB_TIER_SUPPLIER_AND_SYSTEM_IS_SETUP_TO_REQUIRE_SUB_TIRE_ENTRY;
                        msg = msg.replace("%1%", this.domain.currentSelectedRI.partNumber);
                        this.showWarningMessage(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    } else {
                        return true;
                    }
                }
            });
    }

    RIAssocaitedSubTierSuppliersCLickOk() {
        angular.element('#riinitiationmodal').modal('show');
        this.validateAssociatedSubTierSuppliers().then(response => {
            if (response) {
                let riSubTierAssociations =  [];
                var i = 0;
                for (; i < this.domain.currentSelectedAssociatedSubTierSuppliers.length; i++) {
                    let associatedSubTier = {};
                    let index = riSubTierAssociations.findIndex(row => row.subTierNumber === this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierNumber);
                    if (index != -1) {
                        continue;
                    }
                    associatedSubTier.riRecordPk = this.domain.currentSelectedRI.riRecordPk;
                    associatedSubTier.businessUnit = this.userData.businessUnit;
                    associatedSubTier.subTierName = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierName;
                    associatedSubTier.subTierNumber = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierNumber;
                    riSubTierAssociations.push(associatedSubTier);
                }
                let params = {
                    "riRecordPk":            this.domain.currentSelectedRI.riRecordPk,
                    "riSubTierAssociations": riSubTierAssociations,
                    "businessUnit":          this.userData.businessUnit
                };
                this.RIInitiationService.saveRiSubTierAssociation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    }
                });
            }
        });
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
