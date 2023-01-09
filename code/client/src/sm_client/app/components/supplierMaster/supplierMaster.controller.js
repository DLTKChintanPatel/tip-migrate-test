// LINT_TAG 90479231B6AD628FE1196096E004978D7D53BB78C31B070654276310C566E3B5
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import { openDataSegmentFindForm } from '../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openSupplierMasterAuditTrail } from './supplierMasterAuditTrail/supplierMasterAuditTrail.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';

class SupplierMasterController extends ComponentController {
    constructor(name, dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $element, $timeout) {
        super(name, dataService, $state, $q, $scope, suppliermasterdomain);
        this.domain = suppliermasterdomain;
        //    this.domain.smRecords.smResults = {};
        // this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;
        this.timeout = $timeout;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.$state = $state;
        this.findFormLoaded = {};
        this.domain.allAttachmentBarSettings = [];
        this.userData = this.dataService.getUser().getUserData();
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        this.buildAccessMap();
        super.activate();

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
            if ( this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" ) {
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
        this.getSrSetupRecord(newSup).then(data => {
            this.domain.setSrSetup(data);
            this.scope.$broadcast('SUPPLIER_CHANGED');
        });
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
                        this.domain.currentSiteCode = this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() :  (!this.activateBySiteCode ? this.userData.businessUnitObj.defaultSiteCode : "N/A") ;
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
        this.openSrCategoryModal();
    }

    openSrCategoryModal() {
        this.domain.selectedSrCategoryForNewSmRecord = null;
        this.populateSrCategoryListForCreatingSmRecord().then(() => {
            angular.element("#srCategorySelectionModal").modal('show');
        });
    }

    async okClickedFromSrCatergoryModal() {
        this.domain.isCreating = true;
        await this.setSrSetupAndPreserveOrigSrSetupRecord();
        this.actuallyCreateSupplier();
        angular.element("#srCategorySelectionModal").modal('hide');
    }

    async setSrSetupAndPreserveOrigSrSetupRecord() {
        this.domain.setOriginalSrSetup(this.domain.srSetup);
        let categoryInfo = {
            "srCategory":   this.domain.selectedSrCategoryForNewSmRecord,
            "businessUnit": this.userData.businessUnit
        };
        return this.getSrSetupRecord(categoryInfo).then(data => {
            this.domain.setSrSetup(data);
        });
    }

    actuallyCreateSupplier() {
        if (this.$state.current.name.includes('smgeneral')) {
            this.scope.$broadcast('SR_RECORD_CREATE');
        } else {
            this.$state.go("app.suppliermaster.smgeneral");
        }

        if ( this.domain.smRecords && this.domain.smRecords.smResults ) {
            this.domain.smRecords.smResults = null;
        }
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast('SR_RECORD_SAVE');
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dataEdited = false;
            this.domain.isCreating = false;
            this.domain.setSrSetup(this.domain.getOriginalSrSetup());
            if (this.domain.supplierSelected) {
                this.scope.$broadcast('SR_RECORD_CANCEL');
            } else {
                this.$state.go("app.suppliermaster.supplierquery");
            }
        });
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

    getSrSetupRecord(categoryInfo) {
        let request = {
            "supplierCategory": categoryInfo.srCategory,
            "businessUnit":     categoryInfo.businessUnit
        };
        return this.dataService.getSrSetup(request).then(result => result.data.supplierCategory);
    }

    /**Called when user click on Add Data segment from Sr Category setup */
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "SR"
        };
        openDataSegmentFindForm(this, false, findFormParams, this.timeout);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.messageDialogBoxService.show(this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    switch (this.name) {
                        case "smGeneral":
                            this.updateSMGeneral(this);
                            break;
                        case "smAddress":
                            this.updateSMAddress(this);
                            break;
                        case "smReportSetup":
                            this.updateSMReportSetup(this);
                            break;
                        case "smSurveyResults":
                            this.updateSMSurveyResults(this);
                            break;
                        case "smCurrentRating":
                            this.updateSMCurrentRating(this);
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView, isReadOnly) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = this.customElementDataReadOnly(isReadOnly);
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isReadOnly);
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings(isReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          this.customElementDataReadOnly(isReadOnly),
            "moduleType":          "SR",
            "canInsertAttachment": this.customElementDataReadOnly(isReadOnly),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let moduleFk = lodash.get(this.domain, 'srSetup.srSetupPk');
        let moduleRev = lodash.get(this.domain, 'srSetup.srCategoryRev');
        let moduleSn = 0;
        let params = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "SR",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dataService.getAllCustomElements(params).then(result => result.data).then(data => {
                let message = data.message;
                if (message) {
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i], false);
                            this.adminDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        } else {
            return this.$q.resolve([]);
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(smRecord, isVendorLevelSegment) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( let key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if (!this.isNullOrEmpty(smRecord) && !this.isNullOrEmpty(smRecord.supplier) && elementIdList.length > 0) {
            let params = {
                "elementIdList": elementIdList,
                "vnumber":       isVendorLevelSegment ? smRecord.supplier : smRecord.supplier + '|' + (smRecord.siteCode ? smRecord.siteCode : ""),
                "screenName":    this.name,
                "businessUnit":  smRecord.businessUnit
            };
            return this.dataService.getSavedCustomElementDataForSr( params ).then(result => result.data).then( data => {
                let message = data.message;
                if ( message ) {
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData );
                    }
                }
            } );
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'dropdown':
                            case 'radiogroup':
                            case 'checkbox':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = angular.copy(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = this.frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    getMemoTextByMtsn( mtsn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'SR',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText( params ).then(result => result.data).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (smRecord, isVendorLevelSegment) {
        let dataToSave = this.createCustomElemenetDataDto();
        return this.$q((resolve, reject) => {
            if (smRecord && !this.isNullOrEmpty(smRecord.supplier)) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "vnumber":            isVendorLevelSegment ? smRecord.supplier : smRecord.supplier + '|' + smRecord.siteCode,
                    "screenName":         this.name
                };
                this.dataService.saveCustomElementDataForSr(params).then(result => result.data).then(data => {
                    let message = data.message;
                    if (message) {
                        let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        case 'timeControlled':
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        let moduleFk = lodash.get(this.domain, 'srSetup.srSetupPk');
        let moduleRev = lodash.get(this.domain, 'srSetup.srCategoryRev');
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "SR",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.dataService.updateRecordsToElementsRelation(params).then(result => result.data).then(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    customElementDataReadOnly(isReadOnly) {
        let accessMap = '';
        switch (this.name) {
            case 'smGeneral':
                accessMap = this.domain.accessMap.tsGeneralInfo7;
                break;
            case 'smAddress':
                accessMap = this.domain.accessMap.tsAddress7;
                break;
            case 'smReportSetup':
                accessMap = this.domain.accessMap.tsReportSetup7;
                break;
            case 'smSurveyResults':
                accessMap = this.domain.accessMap.tsSurveyResults7;
                break;
            case 'smCurrentRating':
                accessMap = this.domain.accessMap.tsCurrentRatings7;
                break;
        }
        return (accessMap != 'E' || isReadOnly);
    }

    isAuditHistoryDisabled() {
        const supplier = this.domain.getCurrentSupplier();
        return !supplier || !supplier.supplier || !this.domain.getCurrentSiteCode();
    }

    openAuditTrail() {
        openSupplierMasterAuditTrail(this.domain.getCurrentSupplier().supplier,
            this.domain.getCurrentSiteCode(),
            this.userData.businessUnit,
            this.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
            this.domain.getCurrentSupplier().srCategory,
            this.name);
    }

    handleValidationErrors(message) {
        let notFoundFields = [];
        let invalidFields = [];
        let errors = JSON.parse(message);

        Object.keys(errors).forEach(key => {
            if (errors[key] == 'V' || errors[key] == 'N') {
                invalidFields.push(key);
            } else {
                notFoundFields.push(key);
            }
        });
        return this.getPreventOrWarningMessages(invalidFields, notFoundFields);
    }

    getPreventOrWarningMessages(invalidFields, notFoundFields) {
        let errorAndWarningMessageObj = {};
        if (invalidFields && invalidFields.length > 0) {
            errorAndWarningMessageObj["errorMessage"] = this.prepareErrorMessage(invalidFields);
        } else if (notFoundFields && notFoundFields.length > 0) {
            errorAndWarningMessageObj["warningMessage"] = this.prepareWarningMessage(notFoundFields);
        }
        return errorAndWarningMessageObj;
    }

    prepareErrorMessage(invalidFields) {
        let errorMessage = '';
        this.focusId = invalidFields[0];
        invalidFields.forEach(key => {
            let str = this.getVariMessage("ENTER_VALID_VARIABLE");
            errorMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
        });
        return errorMessage;
    }

    prepareWarningMessage(notFoundFields) {
        let warningMessage = '';
        this.focusId = notFoundFields[0];
        notFoundFields.forEach(key => {
            let str = this.getVariMessage("YES_NO_VARIABLE");
            warningMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
        });
        return warningMessage;
    }

    getDisplayLabel(key) {
        let displayLabelOfAllValidationRequiredField = this.getAllValidationRequiredFieldWithDisplayLabel();
        return displayLabelOfAllValidationRequiredField[key];
    }

    getAllValidationRequiredFieldWithDisplayLabel() {
        return {
            'supplierType':     'SM_SUPPLIER_TYPE',
            'parentSupplierID': 'SM_PARENT_SUPPLIER_ID'
        };
    }

    isUserAcceptedWarning(errorMessage, warningMessage) {
        if (!this.isNullOrEmpty(errorMessage)) {
            this.showErrorMessageForInvalidFields(errorMessage);
            return Promise.resolve(false);
        } else if (!this.isNullOrEmpty(warningMessage)) {
            return this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    setTimeout(() => {
                        this.doFocus();
                    }, 0);
                }
                return res == this.enums.MESSAGE_DIALOG_BOX.YES;
            });
        }
    }

    showErrorMessageForInvalidFields(errorMessage) {
        this.showMessageBox(errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(() => this.doFocus());
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    doFocus() {
        if (this.focusId) {
            angular.element('#' + this.focusId).trigger('focus');
            this.focusId = "";
        }
    }

    getSRCategoryList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return this.dataService.getSupplierList(request).then(result => result.data);
    }

    populateSrCategoryListForCreatingSmRecord() {
        return this.getSRCategoryList().then(data => {
            this.srCategoryList = data.srCategoryList;
            this.srCategoryList.forEach(item => {
                item.displayName = item.srCategory + (item.srCategoryDesc ? ' - ' + item.srCategoryDesc : '');
            });
            this.srCategoryList.sort((a, b) => a.srCategory - b.srCategory);
        });
    }
}
export default SupplierMasterController;
