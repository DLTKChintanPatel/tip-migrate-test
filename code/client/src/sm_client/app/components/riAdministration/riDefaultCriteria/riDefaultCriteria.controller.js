// LINT_TAG 633D9E3F246C0629E9DF4305ED60431D31768C41F6CF834009FEE8E135B0B0A7
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class RiDefaultCriteriaController extends ComponentController {
    constructor(name, dataService, ridefaultcriteriadomain, ridefaultcriteriaservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = ridefaultcriteriadomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.defaultCriteriaService = ridefaultcriteriaservice;
        this.vari = this.dataService.returnLanguage();
        this.riDefaultCriteriaHistoryListGridContainer = this.enums.RI_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.riDefaultCriteriaHistoryListGenericName = this.enums.RI_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.riDefaultCriteriaHistoryListGridConfig = this.listGetGridConfig(this);
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];

        this.critRecord = {};
        this.domain.allAttachmentBarSettings = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }
        let self = this;

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            if (this.userData.masterBusinessUnit && this.userData.masterBusinessUnit != this.userData.businessUnit) {
                this.isScreenReadOnly = true;
            } else {
                this.isScreenReadOnly = false;
            }
        } else {
            this.isScreenReadOnly = true;
        }

        $scope.$on('tip:logout', () => {
            $log.info("RiDefaultCriteriaController tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.initAttachmentBars();
        this.activate();
    }

    activate() {
        super.activate();
        this.getRiSetup();
        this.getDefaultCriteria();
    }

    getRiSetup() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getRiSetup(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#riCommCriteriaParentWarningModal").modal("show");
            } else {
                this.domain.riSetup = data.data.riSetup;
            }
        });
    }

    getDefaultCriteria() {
        let params = {
            "critSn":       1,
            "parentBu":     this.userData.masterBusinessUnit,
            "businessUnit": this.userData.businessUnit
        };
        this.defaultCriteriaService.getRiDefaultCriteria(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#riCommCriteriaParentWarningModal").modal("show");
                this.isScreenReadOnly = true;
                this.menuAccess();
            } else {
                //this.critRecord = data.criteria;
                this.domain.critRecord = angular.copy(this.critRecord);
                this.loadDescriptionListsData().then(() => {
                    this.recordEdited = false;
                    this.critRecord = data.criteria;
                    this.loadDataOnScreen();
                });
            }
        });
    }

    calculateToleranceFieldValues() {
        if (!this.dataLoading) {
            if (this.critRecord.toleranceType == "B" && this.critRecord.target != null) {
                this.critRecord.specMin = parseFloat(this.critRecord.target) - parseFloat(this.critRecord.bilateralTolerance);
                this.critRecord.specMax = parseFloat(this.critRecord.target) + parseFloat(this.critRecord.bilateralTolerance);
                this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
                this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
                this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            }
            if (this.critRecord.toleranceType == "U" && this.critRecord.target != null) {
                this.critRecord.specMin = parseFloat(this.critRecord.target) - parseFloat(this.critRecord.negativeTolerance);
                this.critRecord.specMax = parseFloat(this.critRecord.target) + parseFloat(this.critRecord.positiveTolerance);
                this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
                this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces(this.critRecord.negativeTolerance);
                this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            }
            this.dataChanged();
        }
    }

    menuAccess() {
        this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
        this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
        this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
    }

    initAttachmentBars() {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true,
            "excludeDocRev":       true
        };

        this.visibleAttachmentSettings = {
            "isViewOnly":             false,
            "moduleType":             "RI",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit,
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
            // "allowedFileTypes":    [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG" ]
        };

        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.setupAttachBars(this.visibleAttachmentSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.domain.allAttachmentBarSettings = [
            this.dmTemplateAttachmentSettings,
            this.visibleAttachmentSettings,
            this.instructionAttachSettings
        ];
    }

    loadDataOnScreen() {
        let self = this;
        this.dataLoading = true;
        if (this.critRecord) {
            this.accountabilityValues = [
                { "label": "", "value": "" },
                { "label": "C - Characteristic", "value": "C" },
                { "label": "P - Product", "value": "P" }
            ];
            this.critRecord.isInstTextRevised = "F";
            this.oldMethod = this.critRecord.planCode;
            this.oldClassification = this.critRecord.classification;
            this.critDate = this.frmtDateToDate(this.critRecord.critDate);
            this.dateExpires = this.critRecord.dateExpires ? this.frmtDateToDate(this.critRecord.dateExpires) : null;
            this.dateApproved = this.frmtDateToDate(this.critRecord.dateApproved);
            this.dateCompleted = this.frmtDateToDate(this.critRecord.dateCompleted);
            this.dateNextLoad = this.frmtDateToDate(this.critRecord.dateNextLoad);
            this.hostLastImportDate = this.frmtDateToDate(this.critRecord.hostLastImportDate);
            // this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
            // this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
            // this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
            // this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
            // this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
            this.classCodeChanged();
            this.skillLevelChanged();
            // this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection();
            this.methodChanged();
            this.loadInstructionMemoText();
        }
        this.menuAccess();
        this.recordEdited = false;
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    classCodeChanged() {
        // this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        if (this.critRecord.planCode == "1916") {
            if (this.critRecord.classification && this.getFieldValue("classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList)) {
                this.getAqlSampleListByPlanCode();
                this.enableDisableBasedOnPlanCode();
                this.dependentListPopulateDefault();
                this.oldClassification = this.critRecord.classification;
            } else {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "classCodeReset";
                angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
            }
        } else {
            this.oldClassification = this.critRecord.classification;
        }
        this.dataChanged();
    }

    skillLevelChanged() {
        // this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    dataChanged() {
        this.recordEdited = true;
    }

    loadInstructionMemoText() {
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            return this.defaultCriteriaService.getMemoText(memoTextReqDto)
                .then(data => {
                    if (data && data.memoHtml !== null && data.memoHtml !== "") {
                        this.instructionMemoText = data.memoHtml;
                        this.dataLoading = true;
                        this.critRecord.instText = this.instructionMemoText;
                    } else {
                        this.critRecord.instText = "";
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                });
        } else {
            this.critRecord.instText = "";
            deferred.resolve();
        }

        return deferred.promise;
    }

    saveRecord() {
        this.critRecord.instText = this.removeHeadAndBodyTagsFromHTML(this.critRecord.instText);
        if (this.domain.recordCreationInProcess) {
            if (!this.critRecord.critCode || this.critRecord.critCode.trim() == '') {
                this.warningMessage = this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING;
                angular.element("#riCommCriteriaParentWarningModal").modal("show");
                return;
            }
        }
        if (!this.validateCriteriaBeforeSaving()) {
            return;
        }
        // this.domain.userAcceptedWarnings = [];
        this.saveDataToDb();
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

    saveDataToDb() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.critRecord.dateApproved = this.frmtDateDetailedToDate(this.critRecord.dateApproved, false);
            this.critRecord.dateNextLoad = this.dateToFrmtDate(this.critRecord.dateNextLoad);
            this.critRecord.hostLastImportDate = this.dateToFrmtDate(this.critRecord.hostLastImportDate);
            this.critRecord.critDate = this.dateToFrmtDate(this.critRecord.critDate);
            this.critRecord.dateExpires = this.critRecord.dateExpires ? this.dateToFrmtDate(this.critRecord.dateExpires) : null;
            $log.info("saveDataToDb");
            let params = {
                "critRecord":   this.critRecord,
                "businessUnit": this.userData.businessUnit,
                "parentBu":     this.userData.masterBusinessUnit
            };
            this.dataService.updateRiDefaultCriteriaRecord(params).then(data => {
                $log.info("saveDataToDb result: ", data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#riCommCriteriaParentWarningModal").modal("show");
                } else {
                    this.activate();
                }
            });
        });
    }

    cancelEdit() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.emptyDescriptionFields();
            this.activate();
        });
    }

    requiredToolChanged() {
        if (this.critRecord.toolNumbersRequired == "T") {
            this.critRecord.minimumNumberToolsRequired = 1;
        } else {
            this.critRecord.minimumNumberToolsRequired = 0;
        }
        this.dataChanged();
    }

    loadDescriptionListsData() {
        this.skillLevelElementArrayList = [];
        this.skillLevelList = [];
        this.classCodeElementArrayList = [];
        this.classCodeList = [];
        this.defectLocationList = [];
        this.defectLocationElementArrayList = [];
        this.methodList = [];
        this.methodElementArrayList = [];
        this.levelList = [];
        this.inspectionLevelList = [];
        let deferred = this.$q.defer();
        this.defaultCriteriaService.getCommCritDescriptionListsData().then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
                deferred.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects(this.classCodeList, this.classCodeElementArrayList, "classification", "description");
                this.generateElementArrayFromObjects(this.skillLevelList, this.skillLevelElementArrayList, "skillLevel", "skillDesc");
                this.generateElementArrayFromObjects(this.defectLocationList, this.defectLocationElementArrayList, "defectLocation", "defectLocDesc");
                this.generateElementArrayFromObjects(this.methodList, this.methodElementArrayList, "planCode", "planName", false);
                deferred.resolve();
            }
        });
        return deferred.promise;
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted, resultElementArrayList, fieldName, fieldDesc, includeBlank = true ) {
        if ( objectArrayToBeConverted ) {
            if (fieldDesc) {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push({ "value": '', "label": '' });
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push( {
                        "value": objectArrayToBeConverted[i][fieldName],
                        "label": objectArrayToBeConverted[i][fieldName] + ' - ' + objectArrayToBeConverted[i][fieldDesc]
                    } );
                }
                resultElementArrayList.sort((a, b) => (a.label > b.label) ? 1 : -1);
            } else {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push( "" );
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
                }
                resultElementArrayList.sort();
            }
        }
    }

    methodChanged() {
        if (this.critRecord.planCode == "1916") {
            if (!this.critRecord.classification || !this.getFieldValue("classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList)) {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
                return;
            } else {
                this.oldMethod = this.critRecord.planCode;
            }
        } else {
            this.oldMethod = this.critRecord.planCode;
        }
        // this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.dataChanged();
    }

    populateDescriptionField(descToBeSet, descProperty, codePropertyNeedToBeMatched, listOfObjects) {
        let value = this.getFieldValue(descProperty, this.critRecord[codePropertyNeedToBeMatched], codePropertyNeedToBeMatched, listOfObjects);
        $log.info("populateDescriptionField: ", value);
        this[descToBeSet] = value;
        this.dataChanged();
    }

    getAqlSampleListByPlanCode() {
        var deferred = this.$q.defer();
        if (this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "planCode":     this.critRecord.planCode
            };
            this.defaultCriteriaService.getAqlSampleList(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
                    deferred.reject();
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.aqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.aqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                    deferred.resolve();
                }
            });
        }
        return deferred.promise;
    }

    enableDisableBasedOnPlanCode() {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        this.percentageQtyDisable = false;
        if (this.critRecord.planCode == "%" || this.critRecord.planCode == "F") {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.percentageQtyDisable = false;
            this.aql = null;
        } else if (this.critRecord.planCode == "Z14") {
            if (this.domain.riSetup.lockoutZCritAql == "T") {
                this.aqlDisable = true;
            } else {
                this.aqlDisable = false;
            }

            if (this.domain.riSetup.lockoutZCritInspLevel == "T") {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
            this.percentageQtyDisable = true;
        } else if (this.critRecord.planCode == "1916") {
            if (!this.critRecord.classification || !this.getFieldValue("classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList)) {
                this.aqlDisable = true;
                this.inspectionLevelDisable = true;
                this.percentQtyDisable = true;
            } else {
                let cls = this.critRecord.classification;
                let level = this.getFieldValue("classCriticalityCode", cls, "classification", this.classCodeList);
                switch (level) {
                    case 'Minor':
                    case 'Major':
                    case 'Critical':
                        this.aqlDisable = true;
                        this.percentageQtyDisable = true;
                        break;
                    default:
                        this.aqlDisable = false;
                        this.percentageQtyDisable = false;
                        break;
                }
            }
        }
    }

    dependentListPopulateDefault() {
        // dependent on planCode and classification
        let cls = this.critRecord.classification;
        let level = this.getFieldValue("classCriticalityCode", cls, "classification", this.classCodeList);
        let pcode = this.critRecord.planCode;
        let tarr;
        switch (pcode) {
            case "1916": {
                let tempArray = this.classCodeList.filter(item => item.classCriticalityCode);
                this.generateElementArrayFromObjects(tempArray, this.classCodeElementArrayList, "classification", "description");
                tarr = this.levelList.filter(item => item.planCode == "1916");
                this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel", "inspLevelName");

                switch (level) {
                    case 'Minor':
                        this.critRecord.inspectionLevel = this.domain.riSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.domain.riSetup.initMajorSampLvl1916;
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                        this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel", "inspLevelName");
                        this.critRecord.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }

                // this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects(this.classCodeList, this.classCodeElementArrayList, "classification", "description");
                tarr = this.levelList.filter(item => item.planCode == pcode);
                this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel", "inspLevelName");
                break;
        }
    }

    enableDisableMeasurmentReq() {
        this.measurementReqDisable = this.critRecord.measurementType == 'A';
        this.critRecord.measurementReq = this.critRecord.measurementType == 'A' ? "F" : this.critRecord.measurementReq;
        this.defaultPreloadDataCaptureInfo();
        this.dataChanged();
    }

    emptyCharecteristicFields() {
        if (!this.dataLoading) {
            this.critRecord.specMin = null;
            this.critRecord.specMax = null;
            this.critRecord.negativeTolerance = null;
            this.critRecord.positiveTolerance = null;
            this.critRecord.bilateralTolerance = null;
            this.critRecord.target = null;
        }
    }

    defaultPreloadDataCaptureInfo() {
        if (!this.dataLoading) {
            if (this.critRecord.measurementType == "A") {
                this.critRecord.preloadQtyType = "1";
            } else if (this.critRecord.measurementType == "V") {
                this.critRecord.preloadQtyType = "M";
            }
        }
    }

    handleTolearenceTypeSelection() {
        if (this.critRecord.toleranceType == "T") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if (this.critRecord.toleranceType == "D") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if (this.critRecord.toleranceType == "B") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if (this.critRecord.toleranceType == "U") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        } else if (this.critRecord.toleranceType == "N") {
            this.specMinDisable = false;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if (this.critRecord.toleranceType == "X") {
            this.specMinDisable = true;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if (this.critRecord.toleranceType == "M") {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        }
        this.emptyCharecteristicFields();
        this.dataChanged();
    }

    getFieldValue(fieldName, value, indexField, listOfObjects) {
        let val = null;
        if (listOfObjects && value) {
            let row = listOfObjects.find(function (item) {
                return item[indexField] == value;
            });
            if (row) {
                val = row[fieldName];
            }
        }
        $log.info("getFieldValue: ", val);
        return val;
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    instTextEdited() {
        this.critRecord.isInstTextRevised = "T";
        this.dataChanged();
    }

    validateCriteriaBeforeSaving() {
        let isValid = true;
        if (this.critRecord.planCode == '1916' && !this.critRecord.classification) {
            isValid = false;
            this.warningMessage = this.vari[0].ENTER_CLASSIFICATION_CODE;
            angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
        } else if (this.critRecord.planCode == '1916' && !this.critRecord.inspectionLevel) {
            isValid = false;
            this.warningMessage = this.vari[0].ENTER_INSPECTION_LEVEL;
            angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
        } else if (this.checkIfNoMethodSpecified()) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
            angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
            isValid = false;
        } else if (this.checkIfNoQuantityOrPercentageSpecified()) {
            if (this.critRecord.planCode == 'F') {
                this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_QUANTITY;
            } else {
                this.warningMessage = this.vari[0].SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
            }
            angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
            isValid = false;
        } else if (this.critRecord.preloadQtyType == 'S' && (!this.critRecord.numberRowsPerPiece || this.critRecord.numberRowsPerPiece < 1)) {
            this.warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
            angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
            isValid = false;
        }
        return isValid;
    }

    checkIfNoMethodSpecified () {
        return !this.critRecord.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.critRecord.planCode == 'F' || this.critRecord.planCode == '%') && (!this.critRecord.percentQty || this.critRecord.percentQty < 1 || Math.ceil(this.critRecord.percentQty) != this.critRecord.percentQty);
    }

    visibleAttachmentSaveEvent(attachmentGrp) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent(attachmentGrp) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent(attachmentGrp) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    openRiCriteriaHistory() {
        if (this.critRecord && this.critRecord.critSn > 0) {
            let params = {
                "critSn":       1,
                "businessUnit": this.critRecord.businessUnit
            };
            this.defaultCriteriaService.getRiSpecificCriteriaHistory(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#riCommCriteriaParentWarningModal").modal("show");
                } else {
                    angular.element("#criteriaAuditTrailModal").modal("show");
                    this.riDefaultCriteriaHistoryList = [];
                    if (data.riCriteriaRecords) {
                        this.riDefaultCriteriaHistoryList = data.riCriteriaRecords;
                        getGridInstance(this.riDefaultCriteriaHistoryListGridContainer).refresh();
                        getGridInstance(this.riDefaultCriteriaHistoryListGridContainer).repaint();
                    }
                }
            });
        }
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.defaultCriteriaService.getListGridColumns(this.vari[0]);
        gridConfig.height = 300;
        gridConfig.width = "100%";
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riDefaultCriteriaHistoryListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if ((!selectedRows || selectedRows.length == 0) && this.riDefaultCriteriaHistoryList) {
                dataGrid.selectRows(this.riDefaultCriteriaHistoryList[0], false);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.riDefaultCriteriaHistoryListGridContainer, self.riDefaultCriteriaHistoryListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riDefaultCriteriaHistoryListGridContainer, self.riDefaultCriteriaHistoryListGenericName, self.gridConfigList, self.vari[0], false);
        };
        return gridConfig;
    }

    warnClickOK() {
        switch (this.okExecute) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                if (this.warningMessage == this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE')) {
                    this.timeout(() => $('#numberRowsPerPiece').focus(), 10);
                }
                break;
        }
        this.okExecute = null;
    }

    resetClassification () {
        this.critRecord.classification = this.oldClassification;
    }

    resetMethod() {
        $log.info("resetMethod: ", this.oldMethod);
        this.critRecord.planCode = this.oldMethod;
        // this.critRecord.percentQty = null;
        // this.critRecord.aql = null;
        this.getAqlSampleListByPlanCode();
        if (this.critRecord.planCode != '1916') {
            this.enableDisableBasedOnPlanCode();
        }
        this.dependentListPopulateDefault();
        // this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            self.htmlEditor = instance;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.instTextEdited();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.critRecord.instText',
            "readOnly": 'vm.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    changeMeasurementReq () {
        this.toleranceControlDisable = this.critRecord.measurementReq != "T" && this.critRecord.allowAttributeSpecs != "T";
        this.dataChanged();
    }
}

export default RiDefaultCriteriaController;
