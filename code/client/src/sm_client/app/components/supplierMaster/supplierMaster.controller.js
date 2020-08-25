// LINT_TAG 58DBED83748169ED484337934D5D448B2643F4705BC1D955DBABE6C2B68A094E
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SupplierMasterController extends ComponentController {
    constructor(name, dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $element, $timeout) {
        super(name, dataService, $state, $q, $scope, suppliermasterdomain);
        this.domain = suppliermasterdomain;
        //    this.domain.smRecords.smResults = {};
        // this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.$state = $state;
        this.findFormLoaded = {};
        this.userData = this.dataService.getUser().getUserData();
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        this.buildAccessMap();

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("suppliermaster tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.getSuppliers();

        this.getPwadmin();
    }

    goDone() {
        let sn = this.domain.fromSn;
        let to = this.domain.doneReturn;
        this.clearDone();
        this.$state.go(to, { "sn": sn });
    }

    clearDone() {
        this.domain.fromSn = null;
        this.domain.doneReturn = null;
    }

    buildAccessMap() {
        if ( !this.domain.accessMap ) {
            this.domain.accessMap = {};
            this.domain.accessMap.tsGeneralInfo7 = this.checkUserPermission("tsGeneralInfo7");
            this.domain.accessMap.tsAddress7 = this.checkUserPermission("tsAddress7");
            this.domain.accessMap.tsRatingHistory7 = this.checkUserPermission("tsRatingHistory7");
            this.domain.accessMap.tsSurveyResults7 = this.checkUserPermission("tsSurveyResults7");
            this.domain.accessMap.tsSupplierRecovery7 = this.checkUserPermission("tsSupplierRecovery7");
            this.domain.accessMap.tsProcessCapability7 = this.checkUserPermission("tsProcessCapability7");
            this.domain.accessMap.tsCurrentRatings7 = this.checkUserPermission("tsCurrentRatings7");
            this.domain.accessMap.tsStatusUpdates7 = this.checkUserPermission("tsStatusUpdates7");
            this.domain.accessMap.tsReportSetup7 = this.checkUserPermission("tsReportSetup7");
            this.domain.accessMap.tsPartStatus7 = this.checkUserPermission("tsPartStatus7");
            this.domain.accessMap.tsCommCodeStatus7 = this.checkUserPermission("tsCommCodeStatus7");
            this.domain.accessMap.tsPnCertifications7 = this.checkUserPermission("tsPnCertifications7");
            this.domain.accessMap.tsAssocDox7 = this.checkUserPermission("tsAssocDox7");
            this.domain.accessMap.tsSubtierlist7 = this.checkUserPermission("tsSubtierlist7");
            if ( this.userData.restrictSupplier || this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" ) {
                this.domain.accessMap.qic = "V";
            } else {
                this.domain.accessMap.qic = "E";
            }
        }
    }

    checkUserPermission(module) {
        let permName = "SR" + module;
        if ( !this.userData.menuAccessMap[permName] ) {
            return "";
        } else if ( this.userData.menuAccessMap[permName].accessType == "V" ) {
            return "V";
        } else {
            return "E";
        }
    }

    getSupplierCurrentIndex() {
        this.currentSupplier = this.domain.getCurrentSupplier();
        if ( this.currentSupplier === undefined) {
            return 0;
        }
        // this.suppliers = this.domain.getSupplierList();
        return this.domain.currentGridResults.indexOf(this.currentSupplier);
    }

    selectSupplierByIndex(index) {
        this.domain.currentRecordIndex = index;
        let newSup = this.domain.currentGridResults[index];
        this.setupDomainValues(newSup);
        this.setHeaderInfo(newSup);
        this.scope.$broadcast('SUPPLIER_CHANGED');
    }

    setupDomainValues(newSup) {
        this.domain.setSmRecord(newSup);
        this.domain.setCurrentSupplier(newSup);
        this.domain.setSupplierSelected(true);
        this.domain.setCurrentSiteCode(newSup.siteCode ? newSup.siteCode : (this.userData.businessUnitObj.activateSupplierBySiteCode !== 'T' ? this.userData.businessUnitObj.defaultSiteCode : ""));
        this.domain.setCurrentSupplierNumber(newSup.supplier);
        this.domain.setSupplierBusinessUnit(newSup.businessUnit);
        this.domain.setSupplierReadOnly((newSup.businessUnit == this.userData.businessUnit && newSup.rstatus == 'A') ? false : true);
    }

    deepCopy (arr) {
        var out = [];
        for (var i = 0, len = arr.length; i < len; i++) {
            var item = arr[i];
            var obj = {};
            for (var k in item) {
                obj[k] = item[k];
            }
            out.push(obj);
        }
        return out;
    }

    getSuppliers() {
        if (this.domain.smRecords) {
            let selectedRows = this.domain.getSmRecord();
            if (selectedRows && !this.domain.suppliers) {
                /* let params = {
                    supplierNumber: selectedRows.supplier,
                    businessUnit: this.userData.businessUnit,
                    loginId: this.userData.loginId,
                }
                this.dataService.getSuppliers(params)
                    .then(data => {
                        $log.info('Received: ', data);
                        this.domain.setSupplierList(data.data.supplierList);
                        if(data.data.supplierList.length > 0){
                            this.domain.setCurrentSupplier(data.data.supplierList[0]);
                        }
                    }); */
            }
        }
    }

    //Set the header information using jQuery.
    setHeaderInfo(smRecord) {
        var supplierText = '';

        // if (smRecord.supplier != null) {
        //     supplierText = smRecord.supplier + ' - ' + smRecord.supplierName;
        // }

        $("#headerMrpStatus").text(smRecord.mrp_Status);
        $("#headerSuppStatus").text(smRecord.supplierStatus);
        $("#headerBusinessUnit").text(smRecord.businessUnit);
        // $("#headerSupplierMaster").text(supplierText);
        // $("#headerSupplierCode").text(smRecord.siteCode);
        $("#SM_LAST_RECEIPT").text(smRecord.lastReceipt);
    }

    navigateToFirstAvailable(params) {
        if ( this.domain.accessMap.tsGeneralInfo7 ) {
            this.$state.go('app.suppliermaster.smgeneral', params);
        } else if ( this.domain.accessMap.tsAddress7  ) {
            this.$state.go('app.suppliermaster.smaddress', params);
        } else if ( this.domain.accessMap.tsRatingHistory7  ) {
            this.$state.go('app.suppliermaster.smratinghistory', params);
        } else if ( this.domain.accessMap.tsSurveyResults7  ) {
            this.$state.go('app.suppliermaster.smsurveyresults', params);
        } else {
            this.$state.go('app.suppliermaster.smqualitativeanalysis', params);
        }
        // if a perm is added for qualitative analysis, this will have to be built out for the following
        // tabs as well
    }

    processSm(params) {
        return this.dataService.processSm(params).then(result => result.data);
    }

    getCurrentIndex() {
        this.currentSiteCode = this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() :  (!this.activateBySiteCode ? this.userData.businessUnitObj.defaultSiteCode : "");
        this.siteCodes = this.domain.getSiteCodeList();
        if (this.siteCodes && this.siteCodes.length > 0) {
            return this.siteCodes.indexOf(this.currentSiteCode);
        }
        return 0;
    }

    selectSiteCodeByIndex(index, element) {
        this.domain.setCurrentSiteCode(this.domain.siteCodes[index] ? this.domain.siteCodes[index] : (!this.activateBySiteCode ? this.userData.businessUnitObj.defaultSiteCode : "") );
        this.scope.$broadcast('SITE_CODE_CHANGED');
    }

    //TODO remove supplier site retrieval
    getSupplierSites() {
        if (this.domain.smRecords) {
            let selectedRows = this.domain.getSmRecord();
            if (selectedRows && !this.domain.siteCodes) { //If site code is already exist in domain, then don't call server to get sitecode every time we go to different tab in supplier master
                // if(selectedRows){
                let params = {
                    "supplierNumber": selectedRows.supplier,
                    "businessUnit":   selectedRows.businessUnit,
                    "loginId":        this.userData.loginId,
                };
                this.dataService.getSupplierSites(params)
                    .then(data => {
                        $log.info('Received: ', data);
                        this.domain.setSiteCodeList(data.data.siteCodeList ? data.data.siteCodeList : []);
                        this.domain.setCurrentSiteCode(selectedRows.siteCode);
                        this.domain.currentSiteCode = this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() :  (!this.activateBySiteCode ? this.userData.businessUnitObj.defaultSiteCode : "") ;
                    });
            }
        }
    }

    viewReactivateButton() {
        let canReactivate = false;
        if (this.domain.getCurrentSupplier() && this.domain.getCurrentSupplier().businessUnit == this.userData.businessUnit && this.domain.getCurrentSupplier().rstatus == 'I') {
            canReactivate = true;
        }
        return canReactivate;
    }

    reactivateSupplier(confirmed) {
        if (confirmed) {
            let params = {
                "supplierNumber": this.domain.getCurrentSupplier().supplier,
                "businessUnit":   this.domain.getCurrentSupplier().businessUnit
            };
            this.dataService.reactivateSupplier(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.$state.go('error', { "data": this.warningMessage });
                } else {
                    this.domain.getCurrentSupplier().rstatus = 'A';
                    this.scope.$broadcast('SUPPLIER_CHANGED');
                }
            });
        } else {
            angular.element('#confirmMess').modal('show');
        }
    }

    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getDmPwAdmin( params )
            .then( data => {
                $log.info( 'get pwadmin: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.setDmPwadmin( data.data.dmPwadmin );
                    this.dmPwadmin = data.data.dmPwadmin;
                }
            } );
    }

    createSupplier() {
        this.domain.isCreating = true;
        if (this.$state.current.name.includes('smgeneral')) {
            this.domain.dataEdited = true;
            this.scope.$broadcast('SR_RECORD_CREATE');
        } else {
            this.domain.dataEdited = true;
            this.$state.go("app.suppliermaster.smgeneral");
        }

        if ( this.domain.smRecords && this.domain.smRecords.smResults ) {
            this.domain.smRecords.smResults = null;
        }
    }

    saveChanges() {
        this.scope.$broadcast('SR_RECORD_SAVE');
    }

    cancelChanges() {
        this.domain.dataEdited = false;
        this.domain.isCreating = false;
        if (this.domain.supplierSelected) {
            this.scope.$broadcast('SR_RECORD_CANCEL');
        } else {
            this.$state.go("app.suppliermaster.supplierquery");
        }
    }

    hasPrevSup() {
        return this.domain.currentRecordIndex > 0 ? true : false;
    }

    hasNextSup() {
        return ( (this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) ? true : false );
    }

    moveToFirstSupplier() {
        $log.info('clickFirstSupplier');
        let index = this.getSupplierCurrentIndex();
        if (index <= 0) {
            return;
        } else {
            this.selectSupplierByIndex(0);
        }
    }

    moveToPrevSupplier() {
        $log.info('clickPrevSupplier');
        let index = this.getSupplierCurrentIndex();
        if (index <= 0) {
            return;
        } else {
            this.selectSupplierByIndex(index - 1);
        }
    }

    moveToNextSupplier() {
        $log.info('clickNextSupplier');
        let index = this.getSupplierCurrentIndex();
        if (index >= this.domain.currentGridResults.length - 1) {
            return;
        } else {
            this.selectSupplierByIndex(index + 1);
        }
    }

    moveToLastSupplier() {
        $log.info('clickLastSupplier');
        let index = this.getSupplierCurrentIndex();
        if (index >= this.domain.currentGridResults.length - 1) {
            return;
        } else {
            this.selectSupplierByIndex(this.domain.currentGridResults.length - 1);
        }
    }

    navToAddressTab(warningMess) {
        angular.element("#" + warningMess).modal('hide');
        this.$state.go('app.suppliermaster.smaddress');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#smWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "supplierNumber": this.domain.currentSupplier.supplier,
            "businessUnit":   this.domain.currentSupplier.businessUnit
        };
        this.dataService.deleteSmRecord(params).then(data => {
            $log.info('Received: ', data);
            data = data.data;
            if (data.message) {
                this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
            } else {
                this.domain.supplierList.splice(this.domain.supplierList.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]), 1);
                this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                if (this.domain.supplierList.length > 0) {
                    if (this.domain.currentRecordIndex == 0) {
                        this.domain.currentSupplier = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        //this.domain.currentSelectedRecord = this.domain.supplierList[this.domain.currentRecordIndex];
                    } else {
                        this.domain.currentRecordIndex--;
                        this.domain.currentSupplier = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('DELETE_DATA');
                } else {
                    this.domain.currentSupplier = null;
                    this.domain.saveCancel();
                }
            }
        });
    }
}
export default SupplierMasterController;
