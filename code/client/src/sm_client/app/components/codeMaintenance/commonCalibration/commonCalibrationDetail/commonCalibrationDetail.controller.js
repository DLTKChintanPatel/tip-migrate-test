// LINT_TAG 9AA5A0E419F0BAFEBC08A7767F776B1D1935F3D167FD09D148CD11C2196758FE
'use strict';
import $log from 'hlog';
import CommonCalibrationController from '../commonCalibration.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridDoubleClick, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';

class CommonCalibrationListController extends CommonCalibrationController {
    constructor(commonCalibrationDetailService, dataService, commoncalibrationdomain, commonCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, $compile) {
        super('commonCalibrationDetail', dataService, commoncalibrationdomain, commonCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$compile = $compile;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.commoncalibrationdomain = commoncalibrationdomain;
        this.commonCalibrationDetailService = commonCalibrationDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.assetClasificationRecords = [];
        this.gdtPrimaryList = [ "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        this.numberRowsPerPiece = true;
        this.minimumDecimalDisable = true;
        this.commonCalibrationListGridContainer = this.enums.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.commonCalibrationListGenericName = this.enums.IP_COMMON_CRITERIA_LIST_GENERIC_NAME;
        this.commonCalibrationHistoryListGridContainer = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.commonCalibrationHistoryListGenericName = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.critRecord = {};
        this.critRecord.instText = "";
        var self = this;

        this.toolNumberBtnDisable = {
            "add":    true,
            "delete": true,
            "save":   true,
            "cancel": true
        };

        this.searchOnAssetType = "assetNumber";
        this.searchOnAssetNumber = true;
        this.searchOnAssetFamily = false;
        this.requiredToolsEdit = false;
        this.customEditField = {};
        this.requiredToolsList = [];
        this.warningMessage = "";

        this.requiredToolsGridContainer = this.enums.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = this.enums.REQUIRED_TOOLS_GENERIC_NAME;
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig(this);

        $scope.$on('tip:logout', () => {
            $log.info("commonCalibrationDetail tip:logout");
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

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('UPDATE_DOMAIN_OBJ', function (event, arg) {
            self.updateDomainCritObjectOnTabChange();
        });

        $scope.$on('CREATE_NEW_CRIT', function (event, arg) {
            self.createNewCrit();
        });

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function (event, arg) {
            self.isDataModified = false;
            self.emptyDescriptionFields();
            self.loadDataOnScreen();
        });

        //this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.qtyTypeList = [ "", "P", "L" ];

        this.initAttachmentBars();
        this.loadDescriptionListsData().then(() => {
            this.isDataModified = false;
            if (this.commoncalibrationdomain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        });

        this.commoncalibrationdomain.createNewDisable = false;
        this.commoncalibrationdomain.deleteDisable = false;
        this.updateButtons();

        // $( '#frequency' ).on( 'input', function () {
        //     var value = $( this ).val();
        //     if ( ( value !== '' ) && ( value.indexOf( '.' ) === -1 ) ) {
        //         $( this ).val( Math.max( Math.min( value, 9999 ), 0 ) );
        //         self.dataChanged();
        //     }
        // } );

        // $( '#quantity' ).on( 'input', function () {
        //     var value = $( this ).val();
        //     if ( ( value !== '' ) ) {
        //         $( this ).val( parseFloat( value ).toFixed( 4 ) );
        //         self.dataChanged();
        //     }
        // } );

        $('#minimumDecimalPrecision').on('input', function () {
            var value = $(this).val();
            if ((value !== '') && (value.indexOf('.') === -1)) {
                $(this).val(Math.max(Math.min(value, 6), 1));
                self.dataChanged();
            }
        });
    }

    getRequiredToolsGridList(critRecord) {
        let params = {
            "critSn":       critRecord.critSn,
            "critCode":     critRecord.critCode,
            "critRev":      critRecord.critRev,
            "businessUnit": critRecord.businessUnit
        };
        this.commonCalibrationDetailService.getRequiredToolsGridList(params).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredToolsList = res.gtCritRequiredTools ? res.gtCritRequiredTools : [];
                this.toolNumberBtnDisable.delete = !this.critRecord || this.critRecord.toolNumbersRequired === 'F' || this.requiredToolsList.length == 0;
            }
        });
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        angular.element('#assetNumberQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            if (this.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolNum;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolNum;
            this.assetRecordType = 'N';
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element('#assetFamilyQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            if (this.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
        }
    }

    openSearchOnTypeFindForm(showOrHide) {
        if (showOrHide == "hideOkay") {
            if (this.searchOnAssetType == "assetNumber") {
                angular.element("#assetNumberQuery").modal("show");
                openAssetNumberFindForm(this, false);
            } else {
                angular.element("#assetFamilyQuery").modal("show");
                openAssetFamilyFindForm(this, false);
            }
            angular.element('#assetTypeModal').modal('hide');
        } else {
            angular.element('#assetTypeModal').modal(showOrHide);
        }
    }

    handleAssetType() {
        if (this.searchOnAssetType == "assetNumber") {
            this.searchOnAssetNumber = true;
            this.searchOnAssetFamily = false;
        } else if (this.searchOnAssetType == "assetFamily") {
            this.searchOnAssetFamily = true;
            this.searchOnAssetNumber = false;
        }
    }

    requiredToolsListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.commonCalibrationDetailService.getrequiredToolsGridColumns(this.vari[0]);
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'assetName') {
                    col.editCellTemplate = (container, options) => {
                        let template = `<div class="row"><div class="col-sm-10"><input type="text" class="form-control"`;
                        template += `class="form-control input-sm" `;
                        template += `ng-model="vm.customEditField.assetName" ng-disabled = "true"/>`;
                        template += `</div><div class="col-sm-1 text-center">`;
                        template += `<i class="fa fa-ellipsis-v text-center cell-findform" ng-click = "vm.openSearchOnTypeFindForm('show')">`;
                        template += `</i></div>`;
                        container.append(self.$compile(template)(self.scope));
                    };
                }
            });
        };

        gridConfig['editing'] = {
            "mode": 'column',
        };

        gridConfig.onRowInserted = (e) => {
        };

        gridConfig.onRowRemoved = (e) => {
        };

        gridConfig.onSelectionChanged = (e) => {
        };
        gridConfig.onRowClick = (e) => {
            this.reToolsEditRowIndex = e.rowIndex;
            if (this.critRecord.toolNumbersRequired === 'F') return;
            if (gridDoubleClick(e)) {
                this.requiredToolsEdit = true;
                self.customEditField.assetName = e.data.assetName;
                e.component.editRow(e.rowIndex);
                this.toolNumberBtnDisable.add = true;
                this.toolNumberBtnDisable.delete = true;
                this.toolNumberBtnDisable.save = false;
                this.toolNumberBtnDisable.cancel = false;
                this.dataChanged();
            }
        };

        //Setup the data items
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.height = 300;
        gridConfig.pageSize = 10;

        return gridConfig;
    }

    addNewRequiredTool() {
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.customEditField.assetName = "";
        let datagrid = getGridInstance(this.requiredToolsGridContainer);
        datagrid.addRow();
        this.dataChanged();
    }

    deleteRequiredTool() {
        this.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.requiredToolsList.length == 0) {
            this.toolNumberBtnDisable.delete = true;
        }
        this.dataChanged();
    }

    saveRequiredToolRecord() {
        if (!this.requiredToolsEdit) {
            let NewRecord = {};
            NewRecord.assetName = this.customEditField.assetName;
            NewRecord.assetType = this.assetRecordType;
            NewRecord.saveItem = true;
            this.requiredToolsList.push(angular.copy(NewRecord));
            this.customEditField.assetName = '';
            this.assetRecordType = '';
            if (this.critRecord.minimumNumberToolsRequired < this.requiredToolsList.length) {
                this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            this.requiredToolsList[this.reToolsEditRowIndex].assetName = this.customEditField.assetName;
            this.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
            this.requiredToolsList[this.reToolsEditRowIndex].saveItem = true;
        }
        this.cancelEdit();
    }

    cancelEdit() {
        let datagrid = getGridInstance(this.requiredToolsGridContainer);
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
    }

    initAttachmentBars() {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true
        };

        this.visibleAttachmentSettings = {
            "isViewOnly":             false,
            "moduleType":             "GT",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.setupAttachBars(this.visibleAttachmentSettings);
        this.setupAttachBars(this.instructionAttachSettings);
    }

    loadDataOnScreen() {
        // this.gdtPrimaryList = ["~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\"];
        let self = this;
        this.dataLoading = true;
        this.critRecord = this.commoncalibrationdomain.modifiedCritRecord ? angular.copy(this.commoncalibrationdomain.modifiedCritRecord) : angular.copy(this.commoncalibrationdomain.selectedListRow);
        if (this.critRecord) {
            this.critDate = this.frmtDateToDate(this.critRecord.critDate);
            this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
            this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
            this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
            this.classCodeChanged();
            this.skillLevelChanged();
            //this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.handleTolearenceTypeSelection();
            this.methodChanged();
            this.inspectLevelChanged();
            if (!this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F") {
                this.loadInstructionMemoText();
            }
            this.updateHeaderInfo(this.critRecord);
            this.getRequiredToolsGridList(this.critRecord);
            this.toolNumberBtnDisable.add = !this.critRecord || this.critRecord.toolNumbersRequired === 'F';
        } else {
            this.commoncalibrationdomain.deleteDisable = true;
            this.updateHeaderInfo();
        }
        this.manageScreenAccess();
        this.getAssetClasification();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    instTextEdited() {
        if (!this.dataLoading) {
            this.critRecord.isInstTextRevised = 'T';
            this.dataChanged();
        }
    }

    manageScreenAccess() {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        this.commoncalibrationdomain.saveDataDisable = this.commoncalibrationdomain.modifiedCritRecord || this.isDataModified ? false : true;
        if (this.commoncalibrationdomain.accessType != "E" || (this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit)) {
            // this.isScreenReadOnly = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
            this.commoncalibrationdomain.deleteDisable = true;
            if (this.commoncalibrationdomain.accessType != "E") {
                this.commoncalibrationdomain.createNewDisable = true;
            }
        } else if (this.commoncalibrationdomain.modifiedCritRecord || this.isDataModified) {
            this.commoncalibrationdomain.createNewDisable = true;
            this.commoncalibrationdomain.deleteDisable = true;
        } else if (this.commoncalibrationdomain.selectedListRow) {
            this.commoncalibrationdomain.createNewDisable = false;
            this.commoncalibrationdomain.deleteDisable = false;
        }
        // this.updateButtons();
    }

    getAssetClasification() {
        // let params = {
        //     businessUnit: this.userData.businessUnit,
        // };
        // this.dataService.listAssetClassification(params)
        //     .then(data => {
        //         data = data.data
        //         $log.info('listAssetClassification: ', data);
        //         if (data.message) {
        //             this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
        //             angular.element('#warningMesslistAssetClassificationQuery').modal('show');
        //         } else {
        //             this.assetClasificationRecords = data.gtToolClassList;
        //         }
        //     });
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.getClassCodeList(params)
            .then( data => {
                data = data.data;
                $log.info( 'criteriaClassificationList: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetClassificationQuery').modal('show');
                } else {
                    this.assetClasificationRecords = data.classCodeList;
                }
            } );
    }

    convertStringToBoolean(property) {
        return property == "T" ? true : false;
    }

    enableDisableMeasurmentReq() {
        if (this.critRecord.measurementType == "A") {
            this.toleranceControlDisable = true;
            this.measurementReqDisable = true;
            this.critRecord.allowAttributeSpecs = "F";
            //this.critRecord.minimumDecimalPrecision = "F";
            this.critRecord.measurementReq = "F";
            // this.critRecord.allowAttributeSpecs = "F"
            this.emptyCharecteristicFields();
        } else {
            this.toleranceControlDisable = false;
            //this.critRecord.minimumDecimalPrecision = "F";
            this.measurementReqDisable = false;
            this.critRecord.measurementReq = "F";
            this.critRecord.allowAttributeSpecs = "F";
            this.emptyCharecteristicFields();
            // if (!this.dataLoading) {
            //     this.critRecord.measurementReq == "F";
            // }
        }
        // this.defaultPreloadDataCaptureInfo();
        // this.dataChanged();
    }

    changeMeasurementReq() {
        if (this.critRecord.measurementReq == "T") {
            this.minimumDecimalDisable = false;
            this.toleranceControlDisable = false;
            //this.critRecord.minimumDecimalPrecision = "F";
            this.fieldSet = false;
            this.mesureMentClicks = false;
            if (!this.dataLoading) {
                //this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
        } else if (this.critRecord.allowAttributeSpecs == "T") {
            this.mesureMentClicks = false;
            this.minimumDecimalDisable = false;
            this.toleranceControlDisable = true;
            //this.critRecord.minimumDecimalPrecision = "F";
            this.fieldSet = false;
            if (!this.dataLoading) {
                //this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
        } else {
            this.fieldSet = true;
            this.toleranceControlDisable = true;
            // this.measurementReqDisable = true;
            //this.critRecord.allowAttributeSpecs = "F";
            //this.critRecord.minimumDecimalPrecision = null;
            this.critRecord.measurementReq = "F";
            this.mesureMentClicks = true;
            this.minimumDecimalDisable = true;
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            //this.targetDisable = true;
            if (!this.dataLoading) {
                //this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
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
        this.commonCalibrationDetailService.getDescriptionListsData().then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#commonCalibrationDetailWarningModal").modal("show");
                deferred.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects(this.classCodeList, this.classCodeElementArrayList, "classification");
                this.generateElementArrayFromObjects(this.skillLevelList, this.skillLevelElementArrayList, "skillLevel");
                this.generateElementArrayFromObjects(this.defectLocationList, this.defectLocationElementArrayList, "defectLocation");
                this.generateElementArrayFromObjects(this.methodList, this.methodElementArrayList, "planCode");
                deferred.resolve();
            }
        });
        return deferred.promise;
    }

    classCodeChanged() {
        this.populateDescriptionField("classificationCodeDesc", "description", "classification", this.assetClasificationRecords);
        // if (this.critRecord.planCode == "1916") {
        //     this.classificationCodeDesc = ;
        // }
        this.dataChanged();
    }

    skillLevelChanged() {
        this.populateDescriptionField("skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList);
        this.dataChanged();
    }

    methodChanged() {
        if (this.critRecord.planCode == "1916") {
            if (!this.critRecord.classification || !this.getFieldValue("classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList)) {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                angular.element("#commonCalibrationDetailWarningModal").modal("show");
                return;
            }
        }
        this.populateDescriptionField("methodDesc", "planName", "planCode", this.methodList);
        // this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.dataChanged();
    }

    // frequencyChanged ( val ) {
    //     console.log( val );
    //     if ( this.critRecord.frequency < 0 || this.critRecord.frequency > 9999 ) {
    //         return false;
    //     }
    //     this.dataChanged();
    // }

    resetMethod() {
        let sampMethod = this.commoncalibrationdomain.ipSetup.sampMthdDflt ? this.commoncalibrationdomain.ipSetup.sampMthdDflt : "";
        $log.info("resetMethod: ", sampMethod);
        this.critRecord.planCode = sampMethod;
        this.populateDescriptionField("methodDesc", "planName", "planCode", this.methodList);
    }

    inspectLevelChanged() {
        $log.info("inspectLevelChanged");
        this.populateDescriptionField("inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList);
        this.dataChanged();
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
                this.generateElementArrayFromObjects(tempArray, this.classCodeElementArrayList, "classification");
                tarr = this.levelList.filter(item => item.planCode == "1916");
                this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel");

                switch (level) {
                    case 'Minor':
                        this.critRecord.inspectionLevel = this.commoncalibrationdomain.ipSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.commoncalibrationdomain.ipSetup.initMajorSampLvl1916;
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                        this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel");
                        this.critRecord.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }

                this.populateDescriptionField("inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList);
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects(this.classCodeList, this.classCodeElementArrayList, "classification");
                tarr = this.levelList.filter(item => item.planCode == pcode);
                this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel");
                break;
        }
    }

    enableDisableBasedOnPlanCode() {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        this.percentQtyDisable = false;
        if (this.critRecord.planCode == "%" || this.critRecord.planCode == "F") {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.percentQtyDisable = false;
        } else if (this.critRecord.planCode == "Z14") {
            if (this.commoncalibrationdomain.ipSetup.lockoutZCritAql == "T") {
                this.aqlDisable = true;
                this.critRecord.aql = null;
            } else {
                this.aqlDisable = false;
            }

            if (this.commoncalibrationdomain.ipSetup.lockoutZCritInspLevel == "T") {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else if (this.critRecord.planCode == "1916") {
            let cls = this.critRecord.classification;
            let level = this.getFieldValue("classCriticalityCode", cls, "classification", this.classCodeList);
            switch (level) {
                case 'Minor':
                case 'Major':
                case 'Critical':
                    this.aqlDisable = true;
                    this.percentQtyDisable = true;
                    break;
                default:
                    this.aqlDisable = false;
                    this.percentQtyDisable = false;
                    break;
            }
        }
    }

    defaultPreloadDataCaptureInfo() {
        // if (!this.dataLoading) {
        //     if (this.critRecord.measurementType == "A") {
        //         this.critRecord.preloadQtyType = "1";
        //     } else if (this.critRecord.measurementType == "V") {
        //         this.critRecord.preloadQtyType = "M";
        //     }
        // }
    }

    requiredToolChanged() {
        if (this.critRecord.toolNumbersRequired == "T") {
            this.critRecord.minimumNumberToolsRequired = 1;
            this.isToolNumberDisable = false;
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.critRecord.minimumNumberToolsRequired = 0;
            this.isToolNumberDisable = true;
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
        this.dataChanged();
    }

    loadInstructionMemoText() {
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            return this.commonCalibrationDetailService.getMemoText(memoTextReqDto)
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

    generateElementArrayFromObjects(objectArrayToBeConverted, resultElementArrayList, fieldName) {
        if (objectArrayToBeConverted) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push("");
            for (let i = 0; i < objectArrayToBeConverted.length; i++) {
                resultElementArrayList.push(objectArrayToBeConverted[i][fieldName]);
            }
        }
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

    populateDescriptionField(descToBeSet, descProperty, codePropertyNeedToBeMatched, listOfObjects) {
        console.log();
        let value = this.getFieldValue(descProperty, this.critRecord[codePropertyNeedToBeMatched], codePropertyNeedToBeMatched, listOfObjects);
        $log.info("populateDescriptionField: ", value);
        this[descToBeSet] = value;
        this.dataChanged();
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
    }

    updateDomainCritObjectOnTabChange() {
        if (this.critRecord) {
            if (this.isDataModified && !this.isScreenReadOnly) {
                // this.assignBooleanFieldToStringProperty();
                // this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                this.commoncalibrationdomain.modifiedCritRecord = this.critRecord;
                this.critRecord.requiredToolsList = this.requiredToolsList;
            } else {
                this.commoncalibrationdomain.modifiedCritRecord = this.commoncalibrationdomain.modifiedCritRecord ? this.commoncalibrationdomain.modifiedCritRecord : null;
            }
        }
    }

    // assignBooleanFieldToStringProperty(){
    //     this.critRecord.prvntIfPriorCritIncmp = this.convertBooleanPropertiesToString(this.prvntIfPriorCritIncmp);
    //     this.critRecord.requireRevision = this.convertBooleanPropertiesToString(this.requireRevision);
    //     this.critRecord.firstarticle = this.convertBooleanPropertiesToString(this.firstarticle);
    //     this.critRecord.rework = this.convertBooleanPropertiesToString(this.rework);
    //     this.critRecord.engineering = this.convertBooleanPropertiesToString(this.engineering);
    //     this.critRecord.lotByLot =  this.convertBooleanPropertiesToString(this.lotByLot);
    //     this.critRecord.measurementReq = this.convertBooleanPropertiesToString(this.measurementReq);
    //     this.critRecord.allowAttributeSpecs = this.convertBooleanPropertiesToString(this.allowAttributeSpecs);
    //     this.critRecord.toolNumbersRequired = this.convertBooleanPropertiesToString(this.toolNumbersRequired);
    // }

    convertBooleanPropertiesToString(property) {
        return property == true ? "T" : "F";
    }

    dataChanged() {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
            this.commoncalibrationdomain.saveDataDisable = false;
            this.commoncalibrationdomain.createNewDisable = true;
            this.commoncalibrationdomain.deleteDisable = true;
            this.updateButtons();
        }
    }

    createNewCrit() {
        this.specMinDisable = true;
        this.specMaxDisable = true;
        this.fieldSet = true;
        this.bilateralToleranceDisable = true;
        this.positiveToleranceDisable = true;
        this.negativeToleranceDisable = true;
        this.minimumDecimalDisable = true;
        this.targetDisable = true;
        this.mesureMentClicks = true;
        this.commoncalibrationdomain.doCreateNew = false;
        this.commoncalibrationdomain.recordCreationInProcess = true;
        this.commoncalibrationdomain.saveDataDisable = false;
        this.commoncalibrationdomain.deleteDisable = true;
        this.commoncalibrationdomain.createNewDisable = true;
        this.critRecord = {};
        this.critRecord.measurementType = "A";
        this.critRecord.preloadQtyType = "1";
        this.critRecord.attachmentGrpViewable = 0;
        this.critRecord.attachmentGrp = 0;
        this.critRecord.attachmentGrpTemplate = 0;
        this.critRecord.toolNumbersRequired = "F";
        this.critRecord.minimumNumberToolsRequired = 0;
        this.critRecord.critRev = 0;
        this.critRecord.allowAttributeSpecs = "F";
        this.critRecord.alwNumValues = "F";
        this.critRecord.appliesToPmNewArticle = "F";
        this.critRecord.appliesToPmQuarterly = "F";
        this.critRecord.appliesToPmWeekly = "F";
        this.critRecord.appliesToPmSemiAnnual = "F";
        this.critRecord.appliesToPmMonthly = "F";
        this.critRecord.appliesToPmAnnual = "F";
        this.critRecord.appliesToPmIntervals = "F";
        this.critRecord.toolNumbersRequired = "F";
        this.critRecord.appliesToPmUses = "F";
        this.critRecord.newArticle = "F";
        this.critRecord.calArticle = "F";
        this.critRecord.passFailRequired = "F";
        this.critRecord.critSn = 0;
        this.critRecord.measurementReq = "F";
        this.critRecord.newArticle = "F";
        this.critRecord.calArticle = "F";
        this.critRecord.businessUnit = this.userData.businessUnit;
        //this.critRecord.periodType = "N";
        // this.critRecord.accountability = "C";
        // this.critRecord.critStatus = this.getCritStatusBasedOnParams();
        this.critRecord.toleranceType = "T";
        // this.critRecord.dateExpires = null;
        // this.dateExpires = null;
        this.critRecord.critDate = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.isToolNumberDisable = true;
        this.critRecord.instText = "";
        this.emptyDescriptionFields();
        //this.enableDisableFrequencyFields();
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        this.updateHeaderInfo(this.critRecord);
        if (this.critRecord.classification) {
            this.populateDescriptionField("classificationCodeDesc", "description", "classification", this.classCodeList);
        }
        this.updateButtons();
        this.dataChanged();
    }

    getCritStatusBasedOnParams() {
        let critStatus = "";
        if (this.commoncalibrationdomain.ipSetup.reqCritApproval === "F") {
            critStatus = "A";
        } else {
            if (this.commoncalibrationdomain.ipSetup.reqNewCritReadyAppr === "F") {
                critStatus = "W";
                this.critRecord.completedBy = this.userData.loginId;
                this.critRecord.isCompletedByModified = "T";
            } else {
                critStatus = "N";
            }
        }

        return critStatus;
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

    convertToDecimalPlaces(fieldValue) {
        if (fieldValue && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0) {
            return parseFloat(fieldValue).toFixed(this.critRecord.minimumDecimalPrecision);
        }
        return fieldValue;
    }

    openCommonCalibrationHistory() {
        if (this.critRecord && this.critRecord.critCode) {
            let params = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.commonCalibrationDetailService.getIpCommonCriteriaHistory(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#commonCalibrationDetailWarningModal").modal("show");
                } else {
                    angular.element("#commonCalibrationAuditTrailModal").modal("show");
                    this.commonCalibrationHistoryListGridConfig = this.listGetGridConfig(this);
                    this.commonCalibrationHistoryList = [];
                    if (data.commonCalibrationHistList) {
                        this.commonCalibrationHistoryList = data.commonCalibrationHistList;
                    }
                }
            });
        }
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.commonCalibrationDetailService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // self.domain.clear();
        };
        gridConfig.onRowClick = (e) => {

        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.commonCalibrationListGridContainer, self.commonCalibrationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.commonCalibrationListGridContainer, self.commonCalibrationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
            //Add pivot grid button
            activatePivotGrid(e, self.vari[0], self.pivotGridConfig, self.ncListGridData);
        };
        return gridConfig;
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkGoingToStateToSaveModifiedData() && (this.isDataModified || this.commoncalibrationdomain.modifiedCritRecord)) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#commonCalibrationDetailWarningModal').modal('show');
                } else {
                    this.updateDomainCritObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK() {
        switch (this.okExecute) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    onSpecificSelection() {
        console.log('onSpecificSelection');
        this.numberRowsPerPiece = false;
    }

    openGTCommonCriteriaHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.dataService.getCommonCalibrationHist( params ).then( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#commonCalibrationDetailWarningModal" ).modal( "show" );
                } else {
                    angular.element( "#commonCalibrationAuditTrailModal" ).modal( "show" );
                    this.commonCalibrationListGridConfig = this.listGetGridConfig( this );
                    this.commonCalibrationHistoryList = [];
                    if ( data.data.gtCommCritHistResponseList ) {
                        this.commonCalibrationHistoryList = data.data.gtCommCritHistResponseList;
                    }
                }
            } );
        }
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
}

export default CommonCalibrationListController;
