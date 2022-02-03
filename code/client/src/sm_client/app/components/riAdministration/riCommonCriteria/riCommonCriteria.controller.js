// LINT_TAG 25F26ECF75D0FED9087FAAA23A452E38BA4D8E6B7F7125E8255BF8B9912B71A0
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class RiCommonCriteriaController extends ComponentController {
    constructor ( name, dataService, ricommoncriteriadomain, ricommoncriteriaservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, ricommoncriteriadomain);
        this.domain = ricommoncriteriadomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.commonCriteriaService = ricommoncriteriaservice;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
        let self = this;

        // if (!$state.current.name.includes('ricommoncriteria')) {
        this.domain.requiredToolsList = [];
        // this.domain.requiredToolsListNeedsLoading = false;
        // }

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        this.getRiSetup();
        this.gridCanEdit = false;
        this.isCritCreated = false;
        this.domain.allAttachmentBarSettings = [];

        super.activate();
        this.validateUnAuthorizedAccess("RIfrmRICommCrit70");
    }

    getRiSetup () {
        if ( !this.domain.riSetup ||  !this.domain.riSetup.risetupSn ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getRiSetup( params ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#specCriteriaParentWarningModal" ).modal( "show" );
                } else {
                    this.domain.riSetup = data.data.riSetup;
                }
            } );
        }
    }

    setRecord(record, scope) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.recordModfied = false;
        this.domain.deleteDisable = this.domain.accessType != "E" ? true : false;
        this.domain.createNewDisable = this.domain.accessType != "E" ? true : false;
        this.domain.headerDisable = this.domain.accessType != "E" ? true : false;
        this.domain.customDataEdited = false;
        this.checkCustomTolerance(false);
        this.critCodeScope.$broadcast( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.recordModfied) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element("#riCommCriteriaParentWarningModal").modal("show");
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

    allowPrev() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentCritRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentCritRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    saveRecord() {
        // this.critCodeScope.$broadcast( 'UPDATE_DOMAIN_OBJ' );
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.instText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.instText);
            if (this.domain.recordCreationInProcess) {
                if (!this.domain.selectedListRow.critCode || this.domain.selectedListRow.critCode.trim() == '') {
                    this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                    angular.element("#riCommCriteriaParentWarningModal").modal("show");
                    return;
                }
            }
            if (!this.validateCriteriaBeforeSaving()) {
                return;
            }
            // this.domain.userAcceptedWarnings = [];
            this.checkCustomTolerance(true);
        }
    }

    validateCriteriaBeforeSaving() {
        let isValid = true;
        if (this.domain.selectedListRow.planCode == '1916' && !this.domain.selectedListRow.classification) {
            isValid = false;
            this.warningMessage = this.vari[0].ENTER_CLASSIFICATION_CODE;
            angular.element( "#riCommCriteriaParentWarningModal" ).modal( "show" );
        } else if (this.domain.selectedListRow.planCode == '1916' && !this.domain.selectedListRow.inspectionLevel) {
            isValid = false;
            this.warningMessage = this.vari[0].ENTER_INSPECTION_LEVEL;
            angular.element("#riCommCriteriaParentWarningModal").modal("show");
        } else if (this.checkIfNoApplies()) {
            this.warningMessage = this.vari[0].SPECIFY_APPLIES_TO_INSPECTION_TYPE;
            angular.element("#riCommCriteriaParentWarningModal").modal("show");
            isValid = false;
        } else if (this.checkIfNoMethodSpecified()) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
            angular.element("#riCommCriteriaParentWarningModal").modal("show");
            isValid = false;
        } else if (this.checkIfNoQuantityOrPercentageSpecified()) {
            if (this.domain.selectedListRow.planCode == 'F') {
                this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
            } else {
                this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
            }
            angular.element("#riCommCriteriaParentWarningModal").modal("show");
            isValid = false;
        } else if (this.domain.selectedListRow.preloadQtyType == 'S' && (!this.domain.selectedListRow.numberRowsPerPiece || this.domain.selectedListRow.numberRowsPerPiece < 1)) {
            this.warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
            angular.element("#riCommCriteriaParentWarningModal").modal("show");
            isValid = false;
        }
        return isValid;
    }

    checkIfNoApplies () {
        return (this.domain.selectedListRow.firstarticle != 'T' && this.domain.selectedListRow.lotByLot != 'T' && this.domain.selectedListRow.rework != 'T' && this.domain.selectedListRow.engineering != 'T' && this.domain.selectedListRow.sourceInsp != 'T' && this.domain.selectedListRow.appliesToCertify != 'T');
    }

    checkIfNoMethodSpecified () {
        return !this.domain.selectedListRow.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.domain.selectedListRow.planCode == 'F' || this.domain.selectedListRow.planCode == '%') && (!this.domain.selectedListRow.percentQty || this.domain.selectedListRow.percentQty < 1 || Math.ceil(this.domain.selectedListRow.percentQty) != this.domain.selectedListRow.percentQty);
    }

    cancelEdit() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.modifiedCritRecord = null;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.domain.headerDisable = false;
            this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
            this.critCodeScope.$broadcast('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        });
    }

    createNewCrit() {
        // this.critCodeScope.$broadcast( 'CREATE_NEW_CRIT' );
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.selectedListRow = null;
        this.domain.recordCreationInProcess = true;
        this.$state.go("app.ricommoncriteria.ricommoncriteriadetail", {}, { "reload": 'app.ricommoncriteria.ricommoncriteriadetail' });
    }

    //     copyHeader(){
    //         this.critCodeScope.$broadcast( 'COPY_HEADER' );
    //     }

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

    reactivateClickNo() {
        this.saveDataToDb(false, true, false);
    }

    reactivateClickYes() {
        this.saveDataToDb(false, true, true);
    }

    deleteWarning() {
        this.processingSpecificOrCommonCriteriaDelete(this, null, this.domain.riSetup.reqCritApproval,
            this.domain.riSetup.approvalGroup, this.deleteRecord);
    }

    deleteRecord(scope) {
        scope.saveDataToDb(true, false, false, scope);
    }

    saveDataToDb(isDeleting, isReactivating, useHistory, self = this) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            $log.info("saveDataToDb");
            let params = {
                "critRecord":        self.domain.selectedListRow,
                "requiredToolsList": self.domain.requiredToolsList,
                "businessUnit":      self.userData.businessUnit,
                "isCreating":        ( self.domain.selectedListRow.riCommCritPk != 0 && self.domain.selectedListRow.riCommCritPk > 0 ) ? false : true,
                "isUpdating":        !isDeleting && self.domain.selectedListRow.riCommCritPk > 0 ? true : false,
                "isDeleting":        isDeleting ? true : false,
                "isReactivating":    isReactivating ? true : false,
                "useHistory":        useHistory ? true : false,
                "customElement":     self.domain.customDataEdited ? self.domain.segmentRecord : null
            };
            return self.dataService.saveUpdateDeleteRiCommonCriteriaRecord( params ).then( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.data.message ) {
                    if ( data.data.message == "ACTIVE_RI_COMM_CRIT_EXIST" ) {
                        self.warningMessage = self.vari[0][data.data.message];
                        angular.element("#riCommCriteriaParentWarningModal").modal("show");
                    } else if (data.data.message == "DEACTIVE_RI_COMM_CRIT_EXIST") {
                        self.warningYesNoCancelMessage = self.vari[0][data.data.message];
                        angular.element("#reactivateRiCommCriteriaParentWarningModal").modal("show");
                    } else if (data.data.message == "RI_COMMON_CRIT_NOT_FOUND") {
                        self.warningMessage = self.vari[0][data.data.message];
                        angular.element("#riCommCriteriaParentWarningModal").modal("show");
                    } else {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        angular.element("#riCommCriteriaParentWarningModal").modal("show");
                    }
                } else {
                    self.fixDecimalPrecision(data.data.critRecord);
                    let index = self.domain.criteriaGridData.findIndex(row => row.critCode == self.domain.selectedListRow.critCode && row.businessUnit == self.domain.selectedListRow.businessUnit);
                    if (params.isUpdating) {
                        if (index != -1) {
                            this.domain.criteriaGridData[index] = data.data.critRecord;
                        }
                        self.domain.currentGridResults[self.domain.currentCritRecordIndex] = data.data.critRecord;
                    } else if (params.isCreating) {
                        self.domain.criteriaGridData.push(data.data.critRecord);
                        self.domain.currentGridResults.push(data.data.critRecord);
                        self.domain.currentCritRecordIndex = self.domain.currentGridResults.length - 1;
                    } else if (params.isDeleting) {
                        if (index != -1) {
                            self.domain.criteriaGridData.splice(index, 1);
                        }
                        if (self.domain.currentGridResults.length > 0) {
                            self.domain.currentGridResults.splice(self.domain.currentCritRecordIndex, 1);
                            if (self.domain.currentCritRecordIndex > 0) {
                                self.domain.currentCritRecordIndex--;
                            }
                        }

                        if (self.domain.criteriaGridData.length == 0) {
                            self.domain.selectedListRow = null;
                            self.domain.originalRecord = null;
                            self.$state.go("app.ricommoncriteria.ricommoncriteriaquery");
                        }

                        self.setRecord(self.domain.currentGridResults[self.domain.currentCritRecordIndex], self.Scope);
                        self.critCodeScope.$broadcast('DATA_DELETED');

                        return;
                    }

                    self.setRecord(data.data.critRecord, self.Scope );
                }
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
            case this.vari[0].ENTER_CLASSIFICATION_CODE:
                this.timeout(() => $( '#classification' ).focus(), 10);
                break;
            case this.vari[0].ENTER_INSPECTION_LEVEL:
                this.timeout(() => $( '#inspectionLevel' ).focus(), 10);
                break;
            case this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE'):
                this.timeout(() => $( '#numberRowsPerPiece' ).focus(), 10);
                break;
            default:
                break;
        }
    }

    dataChangedParentClass() {
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    checkSaveDataFlag() {
        return this.domain.saveDataDisable;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.CRITERIA_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang.REFERENCE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang.DATE_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.APPROVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang.CRITERIA_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.COMMON_CRITERIA_CODE,

            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.CRITERIA_DESC,

            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang.AQL,

            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED,

            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "caption":   lang.DATE_REVISED,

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
                "dataField": 'positiveTolerance',
                "caption":   lang.POSITIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang.BILETERAL_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang.FIRST_ARTICLE
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang.STANDARD_LOT
            },
            {
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang.REWORK
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang.ENGINEERING
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCertified',
                "caption":   lang.CERTIFIED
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
            //    {
            //        alignment: 'center',
            //        dataField: 'displayOrder',
            //        caption: lang.DISPLAY_ORDER
            //    },
            //    {
            //         alignment: 'center',
            //         dataField: 'critSn',
            //         caption: lang.SEQUENCE_NUMBER
            //     },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang.SPC_CRITERIA_SN
            },
            //    {
            //        alignment: 'center',
            //        dataField: 'periodType',
            //        caption: lang.SCHEDULE_TYPE
            //    },
            //    {
            //        alignment: 'center',
            //        dataField: 'frequencyType',
            //        caption: lang.FREQUENCY_TYPE
            //    },
            //    {
            //        alignment: 'center',
            //        dataField: 'frequency',
            //        caption: lang.FREQUENCY
            //    },
            //    {
            //        alignment: 'center',
            //        dataField: 'quantityType',
            //        caption: lang.PEICES_AND_LOTS
            //    },
            //    {
            //        alignment: 'center',
            //        dataField: 'quantity',
            //        caption: lang.QUANTITY
            //    },
            //    {
            //        alignment: 'center',
            //        dataField: 'dateExpires',
            //        dataType: "date",
            //        caption: lang.DATE_EXPIRES
            //    },
            {
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang.ACCOUNTABILITY_TYPE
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
            //    {
            //         alignment: 'center',
            //         dataField: 'isReviewTextRevised',
            //         caption: lang.REVISION_APPR_COMMENT_REVISED
            //     },
            // {
            //     alignment: 'center',
            //     dataField: 'forceCompReplacementCount',
            //     caption: lang.FORCE_COMPONENT_REPLACEMENT_VALUE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'prvntIfPriorCritIncmp',
            //     caption: lang.PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP
            // },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang.ATTRIBUTE_VARIABLE
            },
            // {
            //     alignment: 'center',
            //     dataField: 'requireRevision',
            //     caption: lang.CUSTOMER_NC_NUMBER
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'requireRevision',
            //     caption: lang.CUSTOMER_NC_NUMBER
            // },
        ];
        return columns;
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    fixDecimalPrecision(data) {
        if (data.minimumDecimalPrecision != null) {
            data.target = data.target ? data.target.toFixed(data.minimumDecimalPrecision) : data.target;
            data.specMin = data.specMin ? data.specMin.toFixed(data.minimumDecimalPrecision) : data.specMin;
            data.specMax = data.specMax ? data.specMax.toFixed(data.minimumDecimalPrecision) : data.specMax;
            data.positiveTolerance = data.positiveTolerance ? data.positiveTolerance.toFixed(data.minimumDecimalPrecision) : data.positiveTolerance;
            data.negativeTolerance = data.negativeTolerance ? data.negativeTolerance.toFixed(data.minimumDecimalPrecision) : data.negativeTolerance;
            data.bilateralTolerance = data.bilateralTolerance ? data.bilateralTolerance.toFixed(data.minimumDecimalPrecision) : data.bilateralTolerance;
        }
        return data;
    }

    checkCustomTolerance(saveToDb) {
        let record = this.domain.selectedListRow;
        if (!record) {
            return;
        }
        if (record.toleranceType == "C") {
            if (!this.domain.customDataEdited) {
                let params = {
                    "moduleFk":   record.riCommCritPk,
                    "moduleRev":  record.critRev,
                    "moduleName": "RIC",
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
}

export default RiCommonCriteriaController;
