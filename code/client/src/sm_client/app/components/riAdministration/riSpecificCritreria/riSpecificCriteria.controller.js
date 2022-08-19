// LINT_TAG ABBF683C35A27C4C06567E88081A8B61DFBBD5C49B5628A2CB46E6974F341E24
'use strict';
import $log from 'hlog';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSkillLevelFindForm } from '../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import ComponentController from '../../components.controller';
import GridController, { activatePivotGrid, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

var inputElem = null;

class RiSpecificCriteriaController extends ComponentController {
    constructor ( name, dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, rispecificcriteriadomain);
        this.domain = rispecificcriteriadomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.clickedHeaderValuesYes = false;
        this.attachmentBarsToSave = [];

        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        // this.rispecificcriteriadomain = rispecificcriteriadomain

        if (!this.vari) {
            this.initLanguage($timeout);
        }
        let self = this;

        // if (!$state.current.name.includes('rispecificcriteria')) {
        this.domain.requiredToolsList = [];
        //     this.domain.requiredToolsListNeedsLoading = false;
        // }

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            getGridInstance(self.specCritWizListGridContainer).option('columns', self.getListGridColumns(self.vari[0]));
            getGridInstance(self.newSpecCritGridContainer).option('columns', self.getListGridColumns(self.vari[0], self.showError));
            getGridInstance(self.prevSpecCritGridContainer).option('columns', self.getListGridColumns(self.vari[0]));
        });

        $scope.$on('SET_ATTACHMENT_BARS_TO_SAVE', (event, arg) => {
            self.attachmentBarsToSave = arg;
        });

        $scope.$emit('SET_ATTACHMENT_BARS_TO_SAVE', []);

        this.lookupObj = {
            "partNumber":    "PART_NUMBER",
            "operationCode": "OPERATION_CODE",
            "processCode":   "PROCESS_CODE",
            "supplier":      "SUPPLIER",
            "manufacturer":  "MANUFACTURER"
        };

        this.getRiPwAdmin();
        this.getRiSetup();
        this.gridCanEdit = false;
        this.specCritWizList = [];
        this.specCritWizListGridContainer = this.enums.SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.specCritWizListGridConfig = this.getSpecCritWizListGridConfig();
        this.specCritWizListGenericName = this.enums.SPEC_CRIT_WIZ_LIST_GENERIC_NAME;

        this.newSpecCritList = [];
        this.newSpecCritGridContainer = this.enums.NEW_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.newSpecCritGridConfig = this.getNewSpecCritWizListGridConfig();
        this.newSpecCritGenericName = this.enums.NEW_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;

        this.prevSpecCritList = [];
        this.prevSpecCritGridContainer = this.enums.PREV_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER;
        this.prevSpecCritGridConfig = this.getPrevSpecCritWizListGridConfig();
        this.prevSpecCritGenericName = this.enums.PREV_SPEC_CRIT_WIZ_LIST_GENERIC_NAME;
        this.isCritCreated = false;

        this.showError = false;

        this.setReadOnlyFlags();

        super.activate();
    }

    getRiSetup() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getRiSetup(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#specCriteriaParentWarningModal").modal("show");
            } else {
                this.domain.riSetup = data.data.riSetup;
            }
        });
        this.updateHeaderInfo();
    }

    getRiPwAdmin () {
        if ( !this.domain.riPwadmin) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getSiPwAdmin(params).then( data => {
                $log.info( "getRiPwAdmin: ", data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#specCriteriaParentWarningModal' ).modal( 'show' );
                } else {
                    this.domain.riPwadmin = data.data.riPwAdmin;
                }
            } );
        }
    }

    setRecord(record, scope) {
        this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.recordCreationInProcess = false;
        this.domain.deleteDisable = this.domain.accessType != "E" ? true : false;
        this.domain.createNewDisable = this.domain.accessType != "E" ? true : false;
        this.domain.headerDisable = this.domain.accessType != "E" ? true : false;
        this.updateHeaderInfo(record);
        this.checkCustomTolerance(false);
        this.critCodeScope.$broadcast('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
    }

    checkIfUnsavedDataAvailable() {
        this.critCodeScope.$broadcast('UPDATE_DOMAIN_OBJ');
        if (this.domain.modifiedCritRecord && Object.keys(this.domain.modifiedCritRecord).length > 0) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element("#specCriteriaParentWarningModal").modal("show");
            return true;
        }
        return false;
    }

    // Navigation
    prevRecord() {
        $log.info('prevRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentCritRecordIndex > 0) {
                this.domain.currentCritRecordIndex--;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope);
            }
        }
    }

    nextRecord() {
        $log.info('nextRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentCritRecordIndex < this.domain.currentGridResults.length - 1) {
                this.domain.currentCritRecordIndex++;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope);
            }
        }
    }

    firstRecord() {
        $log.info('firstRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
                this.domain.currentCritRecordIndex = 0;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope);
            }
        }
    }

    lastRecord() {
        $log.info('lastRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord(this.domain.currentGridResults[this.domain.currentCritRecordIndex], this.Scope);
            }
        }
    }

    openSupplierFind() {
        this.findFormTarget = 'main';
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    openCopyCriteriaSupplierFind() {
        this.findFormTarget = 'copyCriteria';
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    openNewHeaderSupplierFind() {
        this.findFormTarget = 'newHeaderCriteria';
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (supplierRowData && supplierRowData.supplierNumber) {
            if (this.findFormTarget == 'main') {
                this.domain.headerData.supplier = supplierRowData.supplierNumber;
            } else if (this.findFormTarget == 'copyCriteria') {
                this.copyWizQuery.supplier = supplierRowData.supplierNumber;
            } else if (this.findFormTarget == 'newHeaderCriteria') {
                this.newHeaderObj.supplier = supplierRowData.supplierNumber;
            }
        }
    }

    validateSupplierAndGetSiteCodes(target) {
        if (!target) {
            target = this.findFormTarget;
        }
        //Some how siteCode was getting cleared on this server request
        let tempSiteCode;
        if (target == 'main') {
            this.domain.siteCodeList = [];
            tempSiteCode = this.domain.headerData.siteCode;
        } else if (target == 'copyCriteria') {
            this.copyWizSiteCodeList = [];
        } else {
            this.newHeaderSiteCodeList = [];
        }
        let params;

        if (target == 'main') {
            params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.headerData.supplier
            };
        } else if (target == 'copyCriteria') {
            params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.copyWizQuery.supplier
            };
        } else if (target == 'newHeaderCriteria') {
            params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.newHeaderObj.supplier
            };
        }
        this.dataService.getSupplierName(params).then(data => {
            if (target == 'main') {
                this.domain.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                this.domain.siteCodeList.sort();
                this.domain.headerData.siteCode = tempSiteCode;
            } else if (target == 'copyCriteria') {
                this.copyWizSiteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                this.copyWizSiteCodeList.sort();
            } else {
                this.newHeaderSiteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                this.newHeaderSiteCodeList.sort();
            }
        });
    }

    openHeaderManufacturerFindForm() {
        this.findFormTarget = 'header';
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }

    openCopyCriteriaManufacturerFind() {
        this.findFormTarget = 'copyCriteria';
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }

    openNewHeaderManufacturerFind() {
        this.findFormTarget = 'newHeaderCriteria';
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(selectRows) {
        angular.element('#manufacturerQuery').modal('hide');
        if (selectRows && selectRows.length > 0 && selectRows[0] && selectRows[0].manufacturer) {
            if (this.findFormTarget == 'copyCriteria') {
                this.copyWizQuery.manufacturer = selectRows[0].manufacturer;
            } else if (this.findFormTarget == 'newHeaderCriteria') {
                this.newHeaderObj.manufacturer = selectRows[0].manufacturer;
            } else if (this.findFormTarget == 'header') {
                this.domain.headerData.manufacturer = selectRows[0].manufacturer;
            }
        }
    }

    openPartFind() {
        this.findFormTarget = 'main';
        openPartNumberFindForm(this, true);
    }

    openCopyCriteriaPartFind() {
        this.findFormTarget = 'copyCriteria';
        openPartNumberFindForm(this, true);
    }

    openNewHeaderPartFind() {
        this.findFormTarget = 'newHeaderCriteria';
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].partNumber) {
            if (this.findFormTarget == 'main') {
                this.domain.headerData.partNumber = rowData[0].partNumber;
            } else if (this.findFormTarget == 'copyCriteria') {
                this.copyWizQuery.partNumber = rowData[0].partNumber;
                //this.copyWizQuery.partRevision = rowData[0].partRevision;
            } else if (this.findFormTarget == 'newHeaderCriteria') {
                this.newHeaderObj.partNumber = rowData[0].partNumber;
                if (this.domain.riSetup.ignorePartRev != 'T') {
                    this.newHeaderObj.partRevision = rowData[0].partRevision;
                }
            }
        }
    }

    openHeaderCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].customer) {
            this.domain.headerData.customerNumber = selectedRow[0].customer;
        }
    }

    saveRecord() {
        this.critCodeScope.$broadcast('UPDATE_DOMAIN_OBJ');
        if (this.domain.modifiedCritRecord) {
            this.domain.modifiedCritRecord.instText = this.removeHeadAndBodyTagsFromHTML(this.domain.modifiedCritRecord.instText);
            this.domain.modifiedCritRecord.reviewText = this.removeHeadAndBodyTagsFromHTML(this.domain.modifiedCritRecord.reviewText);
            if (this.domain.recordCreationInProcess) {
                this.mergeHeaderInfoToDataToBeSaved(this.domain.headerData, this.domain.modifiedCritRecord);
                if (!this.domain.modifiedCritRecord.critCode || this.domain.modifiedCritRecord.critCode.trim() == '') {
                    this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                    return;
                }
                if (this.checkIfHeaderValuesEmpty()) {
                    this.warningYesNoMessage = this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION;
                    angular.element("#specCriteriaYesNoParentWarningModal").modal("show");
                    return;
                } else {
                    this.clickedHeaderValuesYes = false;
                }
            }
            if (this.checkIfInspectionTypesSelected()) {
                this.warningYesNoMessage = this.vari[0].NONE_OF_INSPECTION_TYPES_SELECTED;
                angular.element("#specCriteriaYesNoParentWarningModal").modal("show");
                return;
            }
            if (this.checkIfNoMethodSpecified()) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
                angular.element("#specCriteriaParentWarningModal").modal("show");
                return;
            }
            if (this.checkIfNoQuantityOrPercentageSpecified()) {
                if (this.domain.modifiedCritRecord.planCode == 'F') {
                    this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
                }
                angular.element("#specCriteriaParentWarningModal").modal("show");
                return;
            }
            if (this.domain.modifiedCritRecord.preloadQtyType == 'S' && (!this.domain.modifiedCritRecord.numberRowsPerPiece || this.domain.modifiedCritRecord.numberRowsPerPiece < 1)) {
                this.warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
                angular.element("#specCriteriaParentWarningModal").modal("show");
                return;
            }
            this.domain.userAcceptedWarnings = [];
            this.checkCustomTolerance(true);
        }
    }

    cancelEdit() {
        this.domain.modifiedCritRecord = null;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.recordCreationInProcess = false;
        this.domain.headerDisable = false;
        this.domain.headerData = {};
        this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
        cancelAttachmentBars(this.attachmentBarsToSave);
        this.critCodeScope.$broadcast('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
    }

    createNewCrit() {
        // this.critCodeScope.$broadcast( 'CREATE_NEW_CRIT' );
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.selectedListRow = null;
        this.domain.recordCreationInProcess = true;
        this.$state.go("app.rispecificcriteria.rispecificcriteriadetail", {}, { "reload": 'app.rispecificcriteria.rispecificcriteriadetail' });
    }

    copyHeader() {
        this.critCodeScope.$broadcast('COPY_HEADER');
    }

    removeHeadAndBodyTagsFromHTML(memoText) {
        let htmlText = memoText;
        $log.info('Original text :' + htmlText);
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        memoText = wrapped.html();
        $log.info('Modified text with Head and Body removed :' + memoText);
        return memoText;
    }

    updateHeaderInfo(critRecord) {
        this.domain.headerData.operationCode = critRecord ? critRecord.operationCode : "";
        this.domain.headerData.partNumber = critRecord ? critRecord.partNumber : "";
        this.domain.headerData.processCode = critRecord ? critRecord.processCode : "";
        this.domain.headerData.stepOrder = critRecord ? critRecord.stepOrder : "";
        this.domain.headerData.stepOrderSub = critRecord ? critRecord.stepOrderSub : "";
        this.domain.headerData.customerNumber = critRecord ? critRecord.customerNumber : "";
        this.domain.headerData.critStatus = critRecord ? critRecord.critStatus : "";
        this.domain.headerData.partRevision = critRecord ? critRecord.partRevision : "";
        this.domain.headerData.supplier = critRecord ? critRecord.supplier : "";
        this.domain.headerData.manufacturer = critRecord ? critRecord.manufacturer : "";
        this.domain.headerData.poNumber = critRecord ? critRecord.poNumber : "";
        this.domain.headerData.poLine = critRecord ? critRecord.poLine : "";
        this.domain.headerData.siteCode = critRecord ? critRecord.siteCode : "";
        if (critRecord) {
            this.validateSupplierAndGetSiteCodes('main');
        }
    }

    mergeHeaderInfoToDataToBeSaved(objToBeMerged, objToBeMergedWith) {
        $log.info("mergeHeaderInfoToDataToBeSaved");
        Object.keys(objToBeMerged).forEach(function (key) {
            objToBeMergedWith[key] = objToBeMerged[key];
        });
        return objToBeMergedWith;
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.processingSpecificOrCommonCriteriaDelete(this, null, this.domain.riSetup.reqCritApproval,
            this.domain.riSetup.approvalGroup, this.softWarningMessageClickYes, this.softWarningMessageClickNo);
    }

    deleteRecord(self = this) {
        if (self.domain.selectedListRow && self.domain.selectedListRow.critSn > 0) {
            let params = {
                "critRecord":   self.domain.selectedListRow,
                "businessUnit": self.userData.businessUnit,
                "isDeleting":   true
            };
            self.dataService.saveRiCriteriaRecord(params).then(data => {
                if (data.data.message) {
                    self.warningMessage = self.getVariMessage(data.data.message);
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                } else {
                    if (self.domain.criteriaGridData && self.domain.criteriaGridData.length > 0) {
                        let rowIndex = self.domain.criteriaGridData.indexOf(self.domain.selectedListRow);
                        if (rowIndex > -1) {
                            self.domain.criteriaGridData.splice(rowIndex, 1);
                        }
                    }
                    if (self.domain.currentGridResults && self.domain.currentGridResults.length > 0) {
                        let rowIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                        if (rowIndex > -1) {
                            self.domain.currentGridResults.splice(rowIndex, 1);
                        }
                    }
                    self.domain.selectedListRow = null;
                    self.domain.modifiedCritRecord = null;
                    self.updateHeaderInfo();
                    self.$state.go("app.rispecificcriteria.rispecificcriterialist", {}, { "reload": 'app.rispecificcriteria.rispecificcriterialist' });
                }
            });
        }
    }

    reactivateRecord() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.critSn > 0) {
            let params = {
                "critRecord":     this.domain.selectedListRow,
                "businessUnit":   this.userData.businessUnit,
                "isReactivating": true
            };
            this.dataService.saveRiCriteriaRecord(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element("#specCriteriaParentWarningModal").modal("show");
                } else {
                    if (this.domain.criteriaGridData && this.domain.criteriaGridData.length > 0) {
                        let rowIndex = this.domain.criteriaGridData.indexOf(this.domain.selectedListRow);
                        if (rowIndex > -1) {
                            this.domain.criteriaGridData.splice(rowIndex, 1);
                        }
                    }
                    if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                        let rowIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
                        if (rowIndex > -1) {
                            this.domain.currentGridResults.splice(rowIndex, 1);
                        }
                    }
                    this.domain.selectedListRow = null;
                    this.domain.modifiedCritRecord = null;
                    this.updateHeaderInfo();
                    this.$state.go("app.rispecificcriteria.rispecificcriterialist", {}, { "reload": 'app.rispecificcriteria.rispecificcriterialist' });
                }
            });
        }
    }

    saveDataToDb() {
        saveAttachmentBars(this.attachmentBarsToSave).then(() => {
            if (this.domain.charDimPropertiesChanged) {
                this.prepareCharDimPropertiesForDB();
            }
            this.domain.modifiedCritRecord.whoModified = this.userData.loginId;
            if ((!this.domain.modifiedCritRecord.riCriteriaPk || this.domain.modifiedCritRecord.riCriteriaPk == 0) && this.domain.headerData.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.headerData.partNumber);
            }
            if ((!this.domain.modifiedCritRecord.riCriteriaPk || this.domain.modifiedCritRecord.riCriteriaPk == 0) && this.domain.headerData.customerNumber) {
                this.dataService.addMRUEntry('customerNumberMRU', this.domain.headerData.customerNumber);
            }
            if ((!this.domain.modifiedCritRecord.riCriteriaPk || this.domain.modifiedCritRecord.riCriteriaPk == 0) && this.domain.headerData.supplier) {
                this.dataService.addMRUEntry('supplierMRU', this.domain.headerData.supplier);
            }
            let params = {
                "critRecord":           this.domain.modifiedCritRecord,
                "requiredToolsList":    this.domain.requiredToolsList,
                "businessUnit":         this.userData.businessUnit,
                "isCreating":           (this.domain.modifiedCritRecord.riCriteriaPk != 0 && this.domain.modifiedCritRecord.riCriteriaPk > 0) ? false : true,
                "isUpdating":           this.domain.modifiedCritRecord.riCriteriaPk > 0 ? true : false,
                "userAcceptedWarnings": this.domain.userAcceptedWarnings,
                "customElement":        this.domain.customDataEdited ? this.domain.segmentRecord : null
            };

            return this.dataService.saveRiCriteriaRecord( params ).then( data =>{
                $log.info( "saveDataToDb result: ", data );
                let isSuccess = false;
                if ( data.data.message ) {
                    if ( data.data.message == "RI_CRIT_EXIST" ) {
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element("#specCriteriaParentWarningModal").modal("show");
                    } else if (data.data.message == "RI_CRIT_NOT_FOUND") {
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element("#specCriteriaParentWarningModal").modal("show");
                    } else {
                        this.saveFunc = this.saveDataToDb;
                        this.handleValidationErrors(data.data.message);
                    }
                } else {
                    isSuccess = true;
                    let modifiedRowIndex = this.domain.criteriaGridData.findIndex(row => row.riCriteriaPk == this.domain.modifiedCritRecord.riCriteriaPk);
                    // this.domain.modifiedCritRecord = null;
                    if (params.isUpdating) {
                        if (modifiedRowIndex > -1) {
                            this.domain.criteriaGridData[modifiedRowIndex] = data.data.critRecord;
                        }
                        this.domain.currentGridResults[this.domain.currentCritRecordIndex] = data.data.critRecord;
                    } else {
                        this.domain.criteriaGridData.push(data.data.critRecord);
                        this.domain.currentGridResults.push(data.data.critRecord);
                        this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                        // this.domain.criteriaGridData.push( data.data.critRecord );
                        // this.domain.headerDisable = false
                    }
                    // if ( params.isUpdating ) {
                    //     this.domain.criteriaGridData[this.domain.currentCritRecordIndex] = data.data.critRecord;
                    // } else {
                    //     this.domain.criteriaGridData.push( data.data.critRecord );
                    //     this.domain.currentCritRecordIndex = this.domain.criteriaGridData.length - 1;
                    //     this.domain.criteriaGridData.push(data.data.critRecord);
                    // }
                    this.setRecord(data.data.critRecord, this.Scope);
                }
                return isSuccess;
            });
        });
    }

    getRequiredToolsGridList(record) {
        let params = {
            "critSn":       record.critSn,
            "critCode":     record.critCode,
            "critRev":      record.critRev,
            "businessUnit": record.businessUnit
        };
        return this.dataService.getRiCriteriaReqToolList(params).then(data => data.data).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // this.domain.requiredToolsListNeedsLoading = false;
                this.domain.requiredToolsList = res.riCritRequiredToolsList ? res.riCritRequiredToolsList : [];
            }
        });
    }

    preventWarningMessageClickOk() {
        switch (this.warningMessage) {
            case this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING:
                this.timeout(() => $( '#critCode' ).focus(), 10);
                break;
            case this.vari[0].IP_CRIT_EXIST:
                this.timeout(() => $( '#operationCode' ).focus(), 10);
                break;
            case this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE'):
                this.timeout(() => $( '#numberRowsPerPiece' ).focus(), 10);
                break;
            default:
                break;
        }
    }

    softWarningMessageClickYes(self = this) {
        switch (self.warningYesNoMessage) {
            case self.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                self.clickedHeaderValuesYes = true;
                self.saveRecord();
                break;
            case self.vari[0].DELETE_RECORD_CONFIRM:
                self.deleteRecord(self);
                break;
            case self.vari[0].NONE_OF_INSPECTION_TYPES_SELECTED:
                break;
            case self.vari[0].DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA:
                self.createCritFromWizard();
                break;
            case self.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA:
                angular.element('#copyWizardModal').modal('hide');
                break;
            default: {
                let scope = self;
                let index = self.domain.savedDataWarningMsgs.findIndex(function (element) {
                    return element[0] == scope.domain.focusId;
                });

                if (index > -1) {
                    self.domain.savedDataWarningMsgs.splice(index, 1);
                    self.domain.userAcceptedWarnings.push(self.domain.focusId);
                }
                angular.element("#specCriteriaYesNoParentWarningModal").modal("hide");
                self.showNextWarningMessage();
                break;
            }
        }
    }

    softWarningMessageClickNo(self = this) {
        switch (self.warningYesNoMessage) {
            case self.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
            case self.vari[0].NONE_OF_INSPECTION_TYPES_SELECTED:
                break;
            case self.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA:
                break;
            case self.vari[0].DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA:
                self.initializeWizardObjs();
                break;
            default:
                self.doFocus();
                break;
        }
    }

    handleValidationErrors(message) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            this.warningMessage = this.getVariMessage(message);
            angular.element('#specCriteriaParentWarningModal').modal('show');
        } else {
            this.warningMessage = '';
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    self.validData = false;
                    //
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.lookupObj[key];
                    errorMsg += (str.replace("%1%", self.vari[0][dkey] ? self.vari[0][dkey] : dkey) + '\n');
                    if (self.domain.focusId == "") {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataWarningMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#specCriteriaParentWarningModal').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage() {
        if (this.domain.savedDataWarningMsgs.length) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let ekey = this.domain.savedDataWarningMsgs[0][1];
            let dkey = this.lookupObj[key];

            this.domain.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            this.warningYesNoMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
            angular.element('#specCriteriaYesNoParentWarningModal').modal('show');
            return false;
        } else {
            $log.info("showNextWarn-save: ", this.domain.ipDto);
            this.saveFunc();
            return true;
        }
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            $('#' + this.domain.focusId).focus();
            this.domain.focusId = "";
        }
    }

    checkIfHeaderValuesEmpty() {
        $log.info("checkIfHeaderValuesEmpty");
        if (!this.domain.headerData || (this.isEmptyOrNull(this.domain.headerData.partNumber) && this.isEmptyOrNull(this.domain.headerData.poNumber)
            && this.isEmptyOrNull(this.domain.headerData.customerNumber) && this.isEmptyOrNull(this.domain.headerData.partRevision)
            && this.isEmptyOrNull(this.domain.headerData.supplier) && this.isEmptyOrNull(this.domain.headerData.manufacturer)
            && this.isEmptyOrNull(this.domain.headerData.siteCode) && !this.clickedHeaderValuesYes)) {
            return true;
        }
        return false;
    }

    checkIfInspectionTypesSelected() {
        $log.info("checkIfInspectionTypesSelected");
        let result = false;
        if ("F" == this.domain.modifiedCritRecord.firstarticle && "F" == this.domain.modifiedCritRecord.lotByLot &&
            "F" == this.domain.modifiedCritRecord.periodicInsp && "F" == this.domain.modifiedCritRecord.engineering &&
            "F" == this.domain.modifiedCritRecord.sourceInsp) {
            result = true;
        }
        return result;
    }

    checkIfNoMethodSpecified () {
        return !this.domain.modifiedCritRecord.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.domain.modifiedCritRecord.planCode == 'F' || this.domain.modifiedCritRecord.planCode == '%') && (!this.domain.modifiedCritRecord.percentQty || this.domain.modifiedCritRecord.percentQty < 1 || Math.ceil(this.domain.modifiedCritRecord.percentQty) != this.domain.modifiedCritRecord.percentQty);
    }

    isEmptyOrNull(fieldValue) {
        if (!fieldValue || fieldValue.trim() == "") {
            return true;
        }
    }

    dataChangedParentClass() {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    checkGoingToStateToSaveModifiedData() {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.rispecificcriteria.rispecificcriteriadetail"
            || goingToState == "app.rispecificcriteria.rispecificcriteriareview"
            || goingToState == "app.rispecificcriteria.rispecificcriteriausage"
            || goingToState == "app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritdetail"
            || goingToState == "app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritreview"
            || goingToState == "app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritusage") {
            return false;
        }
        return true;
    }

    checkSaveDataFlag() {
        return this.domain.saveDataDisable;
    }

    // Copy Wizard
    openCopyWizard() {
        this.copyWizQuery = {};
        angular.element("#copyWizardModal").modal("show");
        this.initializeWizardObjs();
    }

    initializeWizardObjs() {
        this.copyWizSiteCodeList = [];
        this.newHeaderSiteCodeList = [];
        this.copyWizQuery = {};
        this.specCritWizList = [];
        this.newHeaderObj = {};
        this.selectedCritCopyFromList = [];
        this.isCritCreated = false;
        this.prevSpecCritList = [];
        this.newSpecCritList = [];
        // $("#critQueryResultTab").hide();
        // $("#newHeaderTab").hide();
        // $("#copyCriteriaResultTab").hide();
        // angular.element("#critQueryTab").tab('show');
        angular.element("#fndContQuery").trigger('click');
    }

    queryCriteria() {
        if (this.copyWizQuery.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.copyWizQuery.partNumber);
        }
        if (this.copyWizQuery.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.copyWizQuery.supplier);
        }
        let params = {
            "critCode":     this.copyWizQuery.critCode ? this.copyWizQuery.critCode.toUpperCase() : "",
            "partNumber":   this.copyWizQuery.partNumber ? this.copyWizQuery.partNumber.toUpperCase() : "",
            "partRevision": this.copyWizQuery.partRevision ? this.copyWizQuery.partRevision.toUpperCase() : "",
            "supplier":     this.copyWizQuery.supplier ? this.copyWizQuery.supplier.toUpperCase() : "",
            "siteCode":     this.copyWizQuery.siteCode ? this.copyWizQuery.siteCode.toUpperCase() : "",
            "manufacturer": this.copyWizQuery.manufacturer ? this.copyWizQuery.manufacturer.toUpperCase() : "",
            "poNumber":     this.copyWizQuery.poNumber ? this.copyWizQuery.poNumber.toUpperCase() : "",
            "poLine":       this.copyWizQuery.poLine,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        this.dataService.getRiSpecCriteriaList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#specCriteriaParentWarningModal").modal("show");
            } else {
                this.specCritWizList = [];
                this.newHeaderObj = {};
                this.selectedCritCopyFromList = [];
                this.isCritCreated = false;
                this.specCritWizList = data.data.riCriteriaRecords ? data.data.riCriteriaRecords : [];
                // angular.element("#critQueryResultTab").tab('show');
                setTimeout(() => {
                    angular.element("#fndContResult").trigger('click');
                }, 100);
                this.refreshQueryResultGrid();
            }
        });
    }

    refreshQueryResultGrid() {
        setTimeout(() => {
            getGridInstance(this.specCritWizListGridContainer).refresh();
            setTimeout(() => {
                getGridInstance(this.specCritWizListGridContainer).updateDimensions();
            }, 100);
        }, 50);
    }

    refreshCopyCritResultGrids() {
        setTimeout(() => {
            getGridInstance(this.newSpecCritGridContainer).refresh();
            getGridInstance(this.prevSpecCritGridContainer).refresh();
            setTimeout(() => {
                getGridInstance(this.newSpecCritGridContainer).updateDimensions();
                getGridInstance(this.prevSpecCritGridContainer).updateDimensions();
            }, 100);
        }, 50);
    }

    getSpecCritWizListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.height = window.innerHeight - 205;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (e.component.getSelectedRowKeys().length == 0) {
                e.component.selectRowsByIndexes([ 0 ]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // self.domain.clear();
            this.selectedCritCopyFromList = e.selectedRowsData;
            this.prevSpecCritList = angular.copy(e.selectedRowsData);
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.specCritWizListGridContainer, this.specCritWizListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.specCritWizListGridContainer, this.specCritWizListGenericName, this.gridConfigList, this.vari[0], false);
        };
        return gridConfig;
    }

    getNewSpecCritWizListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0], this.showError);
        gridConfig.height = 400;
        gridConfig.stateStoring = initGridStateStoring(this, this.newSpecCritGridContainer, this.newSpecCritGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.newSpecCritGridContainer, this.newSpecCritGenericName, this.gridConfigList, this.vari[0], false);
        };
        return gridConfig;
    }

    getPrevSpecCritWizListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.stateStoring = initGridStateStoring(this, this.prevSpecCritGridContainer, this.prevSpecCritGenericName);
        gridConfig.height = 400;
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.prevSpecCritGridContainer, this.prevSpecCritGenericName, this.gridConfigList, this.vari[0], false);
        };
        return gridConfig;
    }

    openNewHeader() {
        if (this.selectedCritCopyFromList && this.selectedCritCopyFromList.length > 0) {
            // $("#newHeaderTab").show();
            // angular.element("#newHeaderTab").tab('show');
            angular.element("#fndContNewHeader").trigger('click');
        } else {
            this.warningMessage = this.vari[0].SELECT_ATLEAST_ONE_CRITERIA_TO_PROCEED;
            angular.element("#specCriteriaParentWarningModal").modal("show");
        }
    }

    clearNewHeader() {
        this.newHeaderObj = {};
    }

    openCopyCritResult() {
        if (!this.validateNewHeaderEntry()) {
            this.warningMessage = this.vari[0].AT_LEAST_ONE_SPEC_CRIT_HEADER_VALUE_NEEDS_TO_BE_PROVIDED;
            angular.element("#specCriteriaParentWarningModal").modal("show");
        } else {
            // angular.element("#copyCriteriaResultTab").tab('show');
            setTimeout(() => {
                angular.element("#fndContCopyCriteria").trigger('click');
            }, 100);
            if (this.newHeaderObj.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.newHeaderObj.partNumber);
            }
            if (this.newHeaderObj.supplier) {
                this.dataService.addMRUEntry('supplierMRU', this.newHeaderObj.supplier);
            }
            this.validateNewCritEntries();
        }
    }

    validateNewHeaderEntry() {
        if (!this.newHeaderObj || (this.isEmptyOrNull(this.newHeaderObj.partNumber) && this.isEmptyOrNull(this.newHeaderObj.supplier)
            && this.isEmptyOrNull(this.newHeaderObj.partRevision) &&
            this.isEmptyOrNull(this.newHeaderObj.siteCode) && this.isEmptyOrNull(this.newHeaderObj.manufacturer) &&
            this.isEmptyOrNull(this.newHeaderObj.poLine) && this.isEmptyOrNull(this.newHeaderObj.poNumber))) {
            return false;
        }
        return true;
    }

    validateNewCritEntries() {
        this.mergeNewHeaderWithSelectedCritRows();
        let params = {
            "riCritList":   this.selectedCritCopyFromList,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.validateRiSpecCritList(params).then(data => {
            if (data.data.message && data.data.message != "RI_CRIT_EXIST") {
                this.warningMessage = data.data.message;
                angular.element("#specCriteriaParentWarningModal").modal("show");
                this.refreshCopyCritResultGrids();
            } else {
                if (data.data.message == "RI_CRIT_EXIST") {
                    this.showError = true;
                } else if (!data.data.message) {
                    this.showError = false;
                }
                this.newSpecCritList = data.data.riCritList;
                getGridInstance(this.newSpecCritGridContainer).option('columns', this.getListGridColumns(this.vari[0], this.showError));
                // this.newSpecCritGridConfig = this.getNewSpecCritWizListGridConfig();
                // angular.element("#copyCriteriaResultTab").tab('show');
                setTimeout(() => {
                    angular.element("#fndContCopyCriteria").trigger('click');
                }, 100);
                this.refreshCopyCritResultGrids();
            }
        });
    }

    mergeNewHeaderWithSelectedCritRows() {
        if (this.selectedCritCopyFromList) {
            for (let i = 0; i < this.selectedCritCopyFromList.length; i++) {
                this.selectedCritCopyFromList[i].partNumber = this.newHeaderObj.partNumber ? this.newHeaderObj.partNumber : null;
                this.selectedCritCopyFromList[i].partRevision = this.newHeaderObj.partRevision ? this.newHeaderObj.partRevision : null;
                this.selectedCritCopyFromList[i].supplier = this.newHeaderObj.supplier ? this.newHeaderObj.supplier : null;
                this.selectedCritCopyFromList[i].siteCode = this.newHeaderObj.siteCode ? this.newHeaderObj.siteCode : null;
                this.selectedCritCopyFromList[i].manufacturer = this.newHeaderObj.manufacturer ? this.newHeaderObj.manufacturer : null;
                this.selectedCritCopyFromList[i].poNumber = this.newHeaderObj.poNumber ? this.newHeaderObj.poNumber : null;
                this.selectedCritCopyFromList[i].poLine = this.newHeaderObj.poLine ? this.newHeaderObj.poLine : null;
                this.selectedCritCopyFromList[i].critRev = 1;
                this.selectedCritCopyFromList[i].dateApproved = null;
                this.selectedCritCopyFromList[i].dateCompleted = null;
                this.selectedCritCopyFromList[i].critDate = null;
                this.selectedCritCopyFromList[i].approvedBy = this.domain.riSetup.reqCritApproval == 'T' ? null : this.userData.loginId;
                this.selectedCritCopyFromList[i].completedBy = null;
                this.selectedCritCopyFromList[i].whoModified = this.userData.loginId;
                this.selectedCritCopyFromList[i].critStatus = this.domain.riSetup.reqCritApproval == 'T' ? "W" : "A";
            }
        }
    }

    createCritFromWizard() {
        let params = {
            "riCritList":   this.newSpecCritList,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.createMultipleRiCriteriaFromCopyWiz(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#specCriteriaParentWarningModal").modal("show");
            } else {
                this.isCritCreated = true;
                angular.element("#copyWizardModal").modal("hide");
            }
        });
    }

    againFunction() {
        if (!this.isCritCreated) {
            this.warningYesNoMessage = this.vari[0].DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_CRITERIA;
            angular.element("#specCriteriaYesNoParentWarningModal").modal("show");
        } else {
            this.initializeWizardObjs();
        }
    }

    copyCritCancelClick() {
        if (!this.isCritCreated) {
            this.warningYesNoMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA;
            angular.element("#specCriteriaYesNoParentWarningModal").modal("show");
        } else {
            angular.element("#copyWizardModal").modal("hide");
        }
    }

    navBackTab(backToTabName) {
        //angular.element("#"+backToTabName).tab('show')
        //angular.element("#"+backToTabName).click();
        if (backToTabName == "critQueryResultTab") {
            this.initializeWizardObjs();
        }
    }

    navigateToDetailPage() {
        this.$state.go("app.rispecificcriteria.rispecificcriteriadetail");
    }

    getListGridColumns(lang, errorVisible) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'error',
                "caption":   lang.ERROR,
                "visible":   errorVisible ? true : false
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.SPECIFIC_CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.CRITERIA_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang.AQL
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang.MINIMUM_DECIMAL_PRECISION
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang.TARGET
            },
            {
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang.NEGATIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang.BILETERAL_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang.POSITIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang.ATTRIBUTE_VARIABLE
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceControl',
                "caption":   lang.TOLERANCE_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang.UNIT_OF_MEASURE,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang.FIRST_ARTICLE
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang.ENGINEERING
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang.STANDARD_LOT
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang.INSPECTION_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'periodicInspection',
                "caption":   lang.PERIODIC_INSPECTION,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY_OR_PERCENTAGE
            },
            {
                "alignment": 'center',
                "dataField": 'method',
                "caption":   lang.METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCertify',
                "caption":   lang.CERTIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'sourceInsp',
                "caption":   lang.SOURCE_INSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang.SPC_CRITERIA_SN
            },
            {
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang.SCHEDULE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang.FREQUENCY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang.FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang.PEICES_AND_LOTS
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang.DATE_EXPIRES
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang.CRITERIA_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.APPROVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang.DATE_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang.ACCOUNTABILITY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang.REFERENCE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'preloadDataCaptureGrid',
                "caption":   lang.PRELOAD_DATA_CAPTURE_GRID
            },
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang.NUMBER_OF_ROWS_PER_PIECE
            },
            {
                "alignment":    'center',
                "dataField":    'gdtPrimary',
                "caption":      lang.GDT,
                "cellTemplate": function (cellElement, cellInfo) {
                    cellElement.append("<div>" + cellInfo.text + "</div>")
                        .css("font-family", "verisurfgdt");
                },
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang.GDT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang.REQUIRE_TOOL_NUMBER_ENTRY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang.MINIMUM_NUM_OF_TOOL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang.COMPONENT_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'showMeasurementLimits',
                "caption":   lang.SHOW_MEASUREMENT_LIMITS
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    openSkillLevelFindFormModal() {
        angular.element('#skillLevelQuery').modal('show');
        openSkillLevelFindForm(this, "RI");
    }

    skillLevelFindFormGridClickOK(rowData) {
        angular.element('#skillLevelQuery').modal('hide');
        if (rowData) {
            this.domain.queryObject.skillLevel = rowData.skillLevel;
        }
    }

    importRiCriteria() {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadCriteriaFile()" );
            inputElem.setAttribute( "accept", ".qif, .xml" );

            var self = this;
            inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                var fileRef = selectedFiles[0];
                self.uploadCriteriaFile(fileRef);
                evt.target.value = null;
            }, false );
        }
        inputElem.click();
    }

    uploadCriteriaFile(file) {
        if ( !file ) {
            return;
        }
        var reader = new FileReader();
        reader.onload = (e) => {
            var xmlData = e.target.result;
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "xmlString":    xmlData
            };
            this.dataService.uploadRiCriteria(params).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", file.name);
                    angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
                } else {
                    data.data.savedCriteriaRecords = data.data.riCriteriaList ? data.data.riCriteriaList : [];
                    data.data.savedCriteriaRecords.forEach(criteria => {
                        this.domain.currentGridResults.push( criteria.critRecord );
                        this.uploadedCritRecord = criteria.critRecord;
                    });
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.length - 1;
                    this.setRecord(this.uploadedCritRecord, this.Scope);
                }
            });
        };
        reader.readAsText(file);
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    checkCustomTolerance(saveToDb) {
        let record = {};
        if (saveToDb == true || (this.domain.modifiedCritRecord && this.domain.modifiedCritRecord.toleranceType)) {
            record = this.domain.modifiedCritRecord;
        } else {
            record = this.domain.selectedListRow;
        }
        if (!record) {
            return;
        }
        if (record.toleranceType == "C") {
            if (!this.domain.customDataEdited) {
                let params = {
                    "moduleFk":   record.riCriteriaPk,
                    "moduleRev":  record.critRev,
                    "moduleName": "RIS",
                };
                if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                    return this.dataService.getAllCustomElements(params).then(data => {
                        let message = data.data.message;
                        if (message) {
                            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (!data.data.elements || data.data.elements.length == 0) {
                                this.customToleranceWarning(saveToDb, false, record);
                            } else {
                                this.customToleranceWarning(saveToDb, true, record);
                            }
                        }
                    });
                } else {
                    this.customToleranceWarning(saveToDb, false, record);
                }
            } else {
                this.customToleranceWarning(saveToDb, true, record);
            }
        } else {
            this.customToleranceWarning(saveToDb, true, record);
        }
    }

    customToleranceWarning(saveToDb, hasElement, record) {
        if (hasElement) {
            if (saveToDb) {
                this.saveDataToDb();
            }
            this.displayToleranceWarning = false;
        } else {
            this.displayToleranceWarning = true;
            if (saveToDb && record.isApprovedByModified && record.isApprovedByModified == 'T') {
                let warningMessage = this.vari[0].NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA_APPROVAL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (saveToDb) {
                let warningMessage = this.vari[0].NO_REQUIRED_DATA_COLLECTION_EXISTS_FOR_THIS_CRITERIA;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveDataToDb();
                        }
                    });
            }
        }
    }

    setReadOnlyFlags() {
        this.domain.deleteDisable = this.domain.accessType != "E" ? true : false;
        this.domain.createNewDisable = this.domain.accessType != "E" ? true : false;
        this.domain.headerDisable = this.domain.accessType != "E" ? true : false;
    }

    allowPrev() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentCritRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentCritRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    prepareCharDimPropertiesForDB() {
        this.domain.charDimPropertiesChanged = false;
        let charDimProperties;
        if (this.isNullOrEmptyString(this.domain.modifiedCritRecord.charDimensionProperties)) {
            charDimProperties = {};
        } else {
            charDimProperties = JSON.parse(this.domain.modifiedCritRecord.charDimensionProperties);
        }
        if (this.domain.modifiedCritRecord.toleranceType == "P") {
            charDimProperties.dimXMax = this.domain.modifiedCritRecord.dimXMax;
            charDimProperties.dimXMin = this.domain.modifiedCritRecord.dimXMin;
            charDimProperties.dimYMax = this.domain.modifiedCritRecord.dimYMax;
            charDimProperties.dimYMin = this.domain.modifiedCritRecord.dimYMin;
        }
        this.domain.modifiedCritRecord.charDimensionProperties = JSON.stringify(charDimProperties);
    }
}

export default RiSpecificCriteriaController;
