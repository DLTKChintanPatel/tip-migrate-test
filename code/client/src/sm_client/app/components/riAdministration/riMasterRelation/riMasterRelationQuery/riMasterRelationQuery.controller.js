// LINT_TAG 57DAB0620838D5568C4D1FE06AF7886FB0D8E06D6FF53E08A617290460602CA9
'use strict';
import $log from 'hlog';
import RiMasterRelationController from '../riMasterRelation.controller';
import GridController from '../../../grid/grid.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openPartCriticalityFindForm } from '../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiMasterRelationQueryController extends RiMasterRelationController {
    constructor(riMasterRelationQueryService, dataService, $state, rimasterrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riMasterRelationQuery', dataService, rimasterrelationdomain, riMasterRelationQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = rimasterrelationdomain;
        this.riMasterRelationQueryService = riMasterRelationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riMasterRelationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        this.directionArray = [ '', 'T', 'R' ];
        this.sourceArray = [ '', 'I', 'N', 'R', 'U' ];
        this.siteCodeArray = [];

        if (!this.$state.previousState.name.includes('rimasterrelation')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.riMasterRelGridData);
    }

    initializeVariables() {
        this.domain.queryObject.rstatus = "T";
        // this.activeDeactive = true;
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.partRev = "";
        this.domain.queryObject.supplier = "";
        this.domain.queryObject.siteCode = "";
        this.domain.queryObject.manufacturer = "";
        this.domain.queryObject.defectLocation = "";
        this.domain.queryObject.partFamily = "";
        this.domain.queryObject.dateOfFirstReceipt = null;
        this.domain.queryObject.partCriticalityCode = "";
        this.domain.queryObject.recordUsedInFirstRcptChk = undefined;

        this.domain.queryObject.lotsSkipped = null;
        this.domain.queryObject.qualificationLots = null;
        this.domain.queryObject.skipLots = null;
        this.domain.queryObject.qualifyingLotsReq = null;
        this.domain.queryObject.overrideNumberOfDays = null;
        this.domain.queryObject.reasonChangedSkipLot = "";
        this.domain.queryObject.dateLastInspected = null;
        this.domain.queryObject.dateLastSkipped = null;
        this.domain.queryObject.recordUsedInSkipLotChk = undefined;

        this.domain.queryObject.currentLevel = "";
        this.domain.queryObject.previousLevel = "";
        this.domain.queryObject.changeDirection = "";
        this.domain.queryObject.revisedBy = "";
        this.domain.queryObject.changeSource = "";
        this.domain.queryObject.reasonChangedSampling = "";
        this.domain.queryObject.currentLevelRevision = "";
        this.domain.queryObject.dateRevised = null;
        this.domain.queryObject.disContSampl = undefined;
        this.domain.queryObject.recordUsedInSampling = undefined;

        // this.domain.deleteDisable = true;
        // this.domain.createNewDisable = true;
        // this.domain.saveDataDisable = true;
    }

    performQuery() {
        if (this.domain.queryObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        }
        if (this.domain.queryObject.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.queryObject.supplier);
        }
        let params = {
            "businessUnit":             this.userData.businessUnit,
            "partNumber":               this.domain.queryObject.partNumber,
            "partRev":                  this.domain.queryObject.partRev,
            "supplier":                 this.domain.queryObject.supplier,
            "siteCode":                 this.domain.queryObject.siteCode,
            "manufacturer":             this.domain.queryObject.manufacturer,
            "partFamily":               this.domain.queryObject.partFamily,
            "dateOfFirstReceipt":       this.domain.queryObject.dateOfFirstReceipt ? this.dateToFrmtDate(this.domain.queryObject.dateOfFirstReceipt) : this.domain.queryObject.dateOfFirstReceipt,
            "partCriticalityCode":      this.domain.queryObject.partCriticalityCode,
            "lotsSkipped":              this.domain.queryObject.lotsSkipped,
            "qualificationLots":        this.domain.queryObject.qualificationLots,
            "skipLots":                 this.domain.queryObject.skipLots,
            "qualifyingLotsReq":        this.domain.queryObject.qualifyingLotsReq,
            "overrideNumberOfDays":     this.domain.queryObject.overrideNumberOfDays,
            "reasonChangedSkipLot":     this.domain.queryObject.reasonChangedSkipLot,
            "dateLastInspected":        this.domain.queryObject.dateLastInspected ? this.dateToFrmtDate(this.domain.queryObject.dateLastInspected) : this.domain.queryObject.dateLastInspected,
            "dateLastSkipped":          this.domain.queryObject.dateLastSkipped ? this.dateToFrmtDate(this.domain.queryObject.dateLastSkipped) : this.domain.queryObject.dateLastSkipped,
            "currentLevel":             this.domain.queryObject.currentLevel,
            "previousLevel":            this.domain.queryObject.previousLevel,
            "changeDirection":          this.domain.queryObject.changeDirection,
            "revisedBy":                this.domain.queryObject.revisedBy,
            "changeSource":             this.domain.queryObject.changeSource,
            "reasonChangedSampling":    this.domain.queryObject.reasonChangedSampling,
            "currentLevelRevision":     this.domain.queryObject.currentLevelRevision,
            "dateRevised":              this.domain.queryObject.dateRevised ? this.dateToFrmtDate(this.domain.queryObject.dateRevised) : this.domain.queryObject.dateRevised,
            "disContSampl":             this.domain.queryObject.disContSampl ? (this.domain.queryObject.disContSampl == true ? "T" : "F") : null,
            "recordUsedInSampling":     this.domain.queryObject.recordUsedInSampling ? (this.domain.queryObject.recordUsedInSampling == true ? "T" : "F") : null,
            "recordUsedInFirstRcptChk": this.domain.queryObject.recordUsedInFirstRcptChk ? (this.domain.queryObject.recordUsedInFirstRcptChk == true ? "T" : "F") : null,
            "recordUsedInSkipLotChk":   this.domain.queryObject.recordUsedInSkipLotChk ? (this.domain.queryObject.recordUsedInSkipLotChk == true ? "T" : "F") : null,
            "rStatus":                  this.domain.queryObject.rstatus == "T" ? "A" : "I"
        };
        this.riMasterRelationQueryService.getRiMasterRelationQueryResult(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element("#riMasterRelationQueryWarningModal").modal("show");
            } else {
                this.domain.clear();
                this.domain.headerFlagsReset();
                this.domain.riMasterRelGridData = data.riMasterRelationList;
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                // this.domain.clear();
                this.$state.go( 'app.rimasterrelation.rimasterrelationlist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.queryObject && this.domain.queryObject.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryObject.supplier
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodeArray = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.siteCodeArray && this.siteCodeArray.indexOf(this.domain.queryObject.siteCode) == -1) {
                    this.domain.queryObject.siteCode = '';
                }
                this.siteCodeArray.sort();
            });
        }
    }

    openPartFindForQuery () {
        this.findPartFamily = false;
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            if (this.findPartFamily) {
                this.domain.queryObject.partFamily = rowData[0].partNumber;
            } else {
                this.domain.queryObject.partNumber = rowData[0].partNumber;
                this.domain.queryObject.partCriticalityCode = rowData[0].partCriticalityCode;
            }
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openManufacturerFindFormModalForQuery() {
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(rowData) {
        this.domain.queryObject.manufacturer = rowData[0].manufacturer;
        angular.element('#manufacturerQuery').modal('hide');
    }

    openPartFamilyFindFormModalForQuery() {
        this.findPartFamily = true;
        openPartNumberFindForm( this, true );
    }
    // partFamilyFindFormGridClickOK(data) {
    //     angular.element('#partFamilyQuery').modal('hide');
    // }

    openSupplierFindFormModalForQuery() {
        if (!this.isRiMasterViewOnly()) {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(supplierRowData) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        if (supplierRowData && supplierRowData.supplierNumber) {
            this.domain.queryObject.supplier = supplierRowData.supplierNumber;
        }
    }

    openLoginIdFindFormForQuery() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        if (rowData && rowData[0].loginId) {
            this.domain.queryObject.revisedBy = rowData[0].loginId;
        }
    }

    openPartCriticalityFindForm() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(rowData) {
        if (rowData && rowData.partCriticalityCode) {
            this.domain.queryObject.partCriticalityCode = rowData.partCriticalityCode;
        }
    }
}

export default RiMasterRelationQueryController;
