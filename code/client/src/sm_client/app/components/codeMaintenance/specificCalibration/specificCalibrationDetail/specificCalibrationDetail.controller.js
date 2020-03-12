// LINT_TAG B0BFAA4F32CBA866C4A9100C37546221FE9442D4553284ABF9479367D7A32C6B
'use strict';
import $log from 'hlog';
import SpecificCalibrationController from '../specificCalibration.controller';
import GridController from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridDoubleClick, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';

class SpecificCalibrationListController extends SpecificCalibrationController {
    constructor ( specificCalibrationDetailService, dataService, specificcalibrationdomain, specificCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, $compile) {
        super( 'specificCalibrationDetail', dataService, specificcalibrationdomain, specificCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService  );
        this.scope = $scope;
        this.$compile = $compile;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.specificcalibrationdomain = specificcalibrationdomain;
        this.specificCalibrationDetailService = specificCalibrationDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        //this.critRecord.preloadQtyType=true;
        this.gdtPrimaryList = [ "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        var self = this;
        this.getValue = function() {
            if (this.critRecord.preloadQtyType == "S")
                this.preloadQtyType = false;
            else
                this.preloadQtyType = true;
        };
        // this.EnableDataCapture = function() {
        //     alert(this.DataCapture);
        // };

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
        this.specificcalibrationdomain.requiredToolChanged = false;
        this.customEditField = {};
        this.specificcalibrationdomain.requiredToolsList = [];
        this.warningMessage = "";

        this.requiredToolsGridContainer = this.enums.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = this.enums.REQUIRED_TOOLS_GENERIC_NAME;
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig(this);

        $scope.$on( 'tip:logout', () => {
            $log.info( "specificCalibrationDetail tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            self.updateDomainCritObjectOnTabChange();
        } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.specificcalibrationdomain.requiredToolChanged = false;
            self.specificcalibrationdomain.customDataEdited = false;
            self.cancelEdit();
            self.emptyDescriptionFields();
            self.loadDataOnScreen();
            self.updateSaveDisable();
        } );

        //this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.qtyTypeList = [ "", "P", "L" ];

        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            if (this.specificcalibrationdomain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        } );

        this.specificcalibrationdomain.createNewDisable = false;
        this.specificcalibrationdomain.deleteDisable = false;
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

        $( '#minimumDecimalPrecision' ).on( 'input', function () {
            var value = $( this ).val();
            if ( ( value !== '' ) && ( value.indexOf( '.' ) === -1 ) ) {
                $( this ).val( Math.max( Math.min( value, 6 ), 1 ) );
                self.dataChanged();
            }
        } );

        this.updateSaveDisable();
    }

    updateSaveDisable () {
        // this.specificcalibrationdomain.saveDisable = this.specificcalibrationdomain.saveDataDisable || this.specificcalibrationdomain.requiredToolChanged;
    }

    getRequiredToolsGridList(critRecord) {
        let params = {
            "critSn":       critRecord.critSn,
            "critCode":     critRecord.critCode,
            "critRev":      critRecord.critRev,
            "businessUnit": critRecord.businessUnit
        };
        this.specificCalibrationDetailService.getRequiredToolsGridList(params).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.specificcalibrationdomain.requiredToolsList = res.gtCritRequiredTools ? res.gtCritRequiredTools : [];
                this.toolNumberBtnDisable.delete = !this.critRecord || this.critRecord.toolNumbersRequired === 'F' || this.specificcalibrationdomain.requiredToolsList.length == 0;
            }
        });
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        angular.element('#assetNumberQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            if (this.specificcalibrationdomain.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolNum;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolNum;
            this.assetRecordType = 'N';
            this.specificcalibrationdomain.requiredToolChanged = true;
            this.updateSaveDisable();
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element('#assetFamilyQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            if (this.specificcalibrationdomain.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
            this.specificcalibrationdomain.requiredToolChanged = true;
            this.updateSaveDisable();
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
        gridConfig.columns = this.specificCalibrationDetailService.getrequiredToolsGridColumns(this.vari[0]);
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
                this.specificcalibrationdomain.requiredToolChanged = true;
                this.dataChanged();
            }
        };
        //**End */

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
        this.specificcalibrationdomain.requiredToolChanged = true;
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.customEditField.assetName = "";
        let datagrid = getGridInstance(this.requiredToolsGridContainer);
        datagrid.addRow();
        this.specificcalibrationdomain.saveDataDisable = true;
        // this.dataChanged();
    }

    deleteRequiredTool() {
        this.specificcalibrationdomain.requiredToolChanged = false;
        this.specificcalibrationdomain.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.specificcalibrationdomain.requiredToolsList.length == 0) {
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
            this.specificcalibrationdomain.requiredToolsList.push(angular.copy(NewRecord));
            this.customEditField.assetName = '';
            this.assetRecordType = '';
            if (this.critRecord.minimumNumberToolsRequired < this.specificcalibrationdomain.requiredToolsList.length) {
                this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            this.specificcalibrationdomain.requiredToolsList[this.reToolsEditRowIndex].assetName = this.customEditField.assetName;
            this.specificcalibrationdomain.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
            this.specificcalibrationdomain.requiredToolsList[this.reToolsEditRowIndex].saveItem = true;
        }
        this.cancelEdit();
        this.dataChanged();
    }

    cancelEdit() {
        let datagrid = getGridInstance(this.requiredToolsGridContainer);
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
        this.specificcalibrationdomain.requiredToolChanged = false;
        this.updateSaveDisable();
    }

    instTextEdited() {
        if ( !this.dataLoading ) {
            this.critRecord.isInstTextRevised = 'T';
            this.dataChanged();
        }
    }

    initAttachmentBars () {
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

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;this.preloadQtyType = true;this.toleranceControlDisable = true;
        this.measurementReqDisable = true;
        this.measurementShowDisable = true;
        this.critRecord = this.specificcalibrationdomain.modifiedCritRecord ? angular.copy( this.specificcalibrationdomain.modifiedCritRecord ) : angular.copy( this.specificcalibrationdomain.selectedListRow );
        if ( this.critRecord ) {
            this.specificcalibrationdomain.toolNum = this.critRecord.toolNum;
            this.critDate = this.frmtDateToDate( this.critRecord.critDate );
            this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
            this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
            this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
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
            if ( !this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F" ) {
                this.loadInstructionMemoText();
            }
            this.updateHeaderInfo( this.critRecord );
            this.getRequiredToolsGridList(this.critRecord);
            this.toolNumberBtnDisable.add = !this.critRecord || this.critRecord.toolNumbersRequired === 'F';
        } else {
            this.specificcalibrationdomain.deleteDisable = true;
            this.updateHeaderInfo();
            this.specificcalibrationdomain.toolNum = "";
        }
        this.manageScreenAccess();
        this.preloadQtyType = true;
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        //this.critRecord.preloadQtyType=true;
        this.specificcalibrationdomain.saveDataDisable = this.specificcalibrationdomain.modifiedCritRecord || this.isDataModified ? false : true;
        if ( this.specificcalibrationdomain.accessType != "E" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;this.preloadQtyType = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
            this.specificcalibrationdomain.deleteDisable = true;
            if ( this.specificcalibrationdomain.accessType != "E" ) {
                this.specificcalibrationdomain.createNewDisable = true;
            }
        } else if ( this.specificcalibrationdomain.modifiedCritRecord || this.isDataModified ) {
            this.specificcalibrationdomain.createNewDisable = true;
            this.specificcalibrationdomain.deleteDisable = true;
        } else if ( this.specificcalibrationdomain.selectedListRow ) {
            this.specificcalibrationdomain.createNewDisable = false;
            this.specificcalibrationdomain.deleteDisable = false;
        }
        this.updateButtons();
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
    }

    enableDisableMeasurmentReq (updateMeasurement = false) {
        if ( this.critRecord.measurementType == "A" ) {
        // if ( this.DataCapture == "A" ) {
            this.toleranceControlDisable = true;
            this.measurementReqDisable = true;
            this.measurementShowDisable = false;
            if (updateMeasurement) {
                this.critRecord.measurementReq = "F";
            }
            this.critRecord.allowAttributeSpecs = "F";
            this.emptyCharecteristicFields();
        } else {
            this.measurementReqDisable = false;
            this.measurementShowDisable = true;
            if (updateMeasurement) {
                this.critRecord.measurementReq = "T";
            }
            this.critRecord.allowAttributeSpecs = "F";
            this.toleranceControlDisable = false;
            if ( !this.dataLoading ) {
                this.critRecord.measurementReq == "F";
            }
        }
        this.defaultPreloadDataCaptureInfo();
        this.dataChanged();
    }

    changeMeasurementReq () {
        if ( this.critRecord.measurementReq == "T" ) {
            this.toleranceControlDisable = false;
            if ( !this.dataLoading ) {
                this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
        } else {
            this.toleranceControlDisable = false;
            if ( !this.dataLoading ) {
                this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
        }

        this.dataChanged();
    }

    loadDescriptionListsData () {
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
        this.specificCalibrationDetailService.getDescriptionListsData().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#specificCalibrationDetailWarningModal" ).modal( "show" );
                deferred.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification" );
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                this.generateElementArrayFromObjects( this.defectLocationList, this.defectLocationElementArrayList, "defectLocation" );
                this.generateElementArrayFromObjects( this.methodList, this.methodElementArrayList, "planCode" );
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }

    classCodeChanged () {
        this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        if ( this.critRecord.planCode == "1916" ) {
            this.dependentListPopulateDefault();
        }
        this.dataChanged();
    }

    skillLevelChanged () {
        this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    methodChanged () {
        if ( this.critRecord.planCode == "1916" ) {
            if ( !this.critRecord.classification || !this.getFieldValue( "classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList ) ) {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                angular.element( "#specificCalibrationDetailWarningModal" ).modal( "show" );
                return;
            }
        }
        this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
        this.getAqlSampleListByPlanCode();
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

    resetMethod () {
        let sampMethod = this.specificcalibrationdomain.ipSetup.sampMthdDflt ? this.specificcalibrationdomain.ipSetup.sampMthdDflt : "";
        $log.info( "resetMethod: ", sampMethod );
        this.critRecord.planCode = sampMethod;
        this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
    }

    inspectLevelChanged () {
        $log.info( "inspectLevelChanged" );
        this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
        this.dataChanged();
    }

    dependentListPopulateDefault () {
        // dependent on planCode and classification
        let cls = this.critRecord.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.critRecord.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916": {
                let tempArray = this.classCodeList.filter( item => item.classCriticalityCode );
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );

                switch ( level ) {
                    case 'Minor':
                        this.critRecord.inspectionLevel = this.specificcalibrationdomain.ipSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.specificcalibrationdomain.ipSetup.initMajorSampLvl1916;
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter( item => item.inspectionLevel == "1916-VII" );
                        this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );
                        this.critRecord.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }

                this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification" );
                tarr = this.levelList.filter( item => item.planCode == pcode );
                this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );
                break;
        }
    }

    enableDisableBasedOnPlanCode () {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        this.percentQtyDisable = false;
        if ( this.critRecord.planCode == "%" || this.critRecord.planCode == "F" ) {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.percentQtyDisable = false;
        } else if ( this.critRecord.planCode == "Z14" ) {
            if ( this.specificcalibrationdomain.ipSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable = true;
                this.critRecord.aql = null;
            } else {
                this.aqlDisable = false;
            }

            if ( this.specificcalibrationdomain.ipSetup.lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else if ( this.critRecord.planCode == "1916" ) {
            let cls = this.critRecord.classification;
            let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
            switch ( level ) {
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

    defaultPreloadDataCaptureInfo () {
        if ( !this.dataLoading ) {
            if ( this.critRecord.measurementType == "A" ) {
                this.critRecord.preloadQtyType = "1";
            } else if ( this.critRecord.measurementType == "V" ) {
                this.critRecord.preloadQtyType = "M";
            }
        }
    }

    handleRequiredToolChanged () {
        if ( this.critRecord.toolNumbersRequired == "T" ) {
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

    loadInstructionMemoText () {
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.specificCalibrationDetailService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.dataLoading = true;
                        this.critRecord.instText = data.memoHtml;
                    } else {
                        this.critRecord.instText = "";
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            this.critRecord.instText = "";
            deferred.resolve();
        }

        return deferred.promise;
    }

    getAqlSampleListByPlanCode () {
        var deferred = this.$q.defer();
        if ( this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit ) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "planCode":     this.critRecord.planCode
            };
            this.specificCalibrationDetailService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#specificCalibrationDetailWarningModal" ).modal( "show" );
                    deferred.reject();
                } else {
                    this.aqlArrayList = [];
                    this.aqlArrayList =  data.aqlSampleList;
                    deferred.resolve();
                }
            } );
        }
        return deferred.promise;
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted, resultElementArrayList, fieldName ) {
        if ( objectArrayToBeConverted ) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push( "" );
            for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
            }
        }
    }

    getFieldValue ( fieldName, value, indexField, listOfObjects ) {
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( function ( item ) {
                return item[indexField] == value;
            } );
            if ( row ) {
                val = row[ fieldName ];
            }
        }
        $log.info( "getFieldValue: ", val );
        return val;
    }

    populateDescriptionField ( descToBeSet, descProperty, codePropertyNeedToBeMatched, listOfObjects ) {
        console.log();
        let value = this.getFieldValue( descProperty, this.critRecord[codePropertyNeedToBeMatched], codePropertyNeedToBeMatched, listOfObjects );
        $log.info( "populateDescriptionField: ", value );
        this[descToBeSet] = value;
        this.dataChanged();
    }

    visibleAttachmentSaveEvent ( attachmentGrp ) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent ( attachmentGrp ) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp ) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            //if ( this.isDataModified && !this.isScreenReadOnly ) {
            if ( this.isDataModified) {
                // this.assignBooleanFieldToStringProperty();
                // this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                this.specificcalibrationdomain.modifiedCritRecord = this.critRecord;
                this.specificcalibrationdomain.modifiedCritRecord.toolNum = this.specificcalibrationdomain.toolNum;
                this.critRecord.requiredToolsList = this.specificcalibrationdomain.requiredToolsList;
            } else {
                this.specificcalibrationdomain.modifiedCritRecord = this.specificcalibrationdomain.modifiedCritRecord ? this.specificcalibrationdomain.modifiedCritRecord : null;
                if (this.specificcalibrationdomain.modifiedCritRecord) {
                    this.specificcalibrationdomain.modifiedCritRecord.toolNum = this.specificcalibrationdomain.toolNum ? this.specificcalibrationdomain.toolNum : null;
                }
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

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    dataChanged () {
        //if ( !this.dataLoading && !this.isScreenReadOnly ) {
        if ( !this.dataLoading ) {
            this.isDataModified = true;
            this.specificcalibrationdomain.saveDataDisable = false;
            this.specificcalibrationdomain.createNewDisable = true;
            this.specificcalibrationdomain.deleteDisable = true;
            this.updateButtons();
        }
        this.updateSaveDisable();
    }

    createNewCrit () {
        this.specificcalibrationdomain.doCreateNew = false;
        this.specificcalibrationdomain.recordCreationInProcess = true;
        this.specificcalibrationdomain.saveDataDisable = false;
        this.specificcalibrationdomain.deleteDisable = true;
        this.specificcalibrationdomain.createNewDisable = true;
        this.specificcalibrationdomain.toolNum = "";
        this.critRecord = {};
        this.critRecord.measurementType = "A";
        this.critRecord.planCode = this.specificcalibrationdomain.ipSetup.sampMthdDflt ? this.specificcalibrationdomain.ipSetup.sampMthdDflt : "";
        this.critRecord.aql = this.specificcalibrationdomain.ipSetup.aqlDflt ? this.specificcalibrationdomain.ipSetup.aqlDflt : "";
        this.critRecord.inspectionLevel = this.specificcalibrationdomain.ipSetup.inspLevelDflt ? this.specificcalibrationdomain.ipSetup.inspLevelDflt : "";
        this.critRecord.units2 = this.specificcalibrationdomain.ipSetup.defUnits ? this.specificcalibrationdomain.ipSetup.defUnits : "";
        this.critRecord.classification = this.specificcalibrationdomain.ipSetup.dfltClassification ? this.specificcalibrationdomain.ipSetup.dfltClassification : "";
        this.critRecord.firstarticle = this.specificcalibrationdomain.ipSetup.dfltFirstarticle == "T" ? "T" : "F";
        this.critRecord.lotByLot = this.specificcalibrationdomain.ipSetup.dfltLotByLot == "T" ? "T" : "F";
        this.critRecord.rework = this.specificcalibrationdomain.ipSetup.dfltRework == "T" ? "T" : "F";
        this.critRecord.engineering = this.specificcalibrationdomain.ipSetup.dfltEngineering == "T" ? "T" : "F";
        this.critRecord.partNumber = null;
        this.critRecord.operationCode = null;
        this.critRecord.processCode = null;
        this.critRecord.customerNumber = null;
        this.critRecord.preloadQtyType = "1";
        this.critRecord.forceCompReplacementCount = 0;
        this.critRecord.attachmentGrpViewable = 0;
        this.critRecord.attachmentGrp = 0;
        this.critRecord.attachmentGrpTemplate = 0;
        this.critRecord.toolNumbersRequired = "F";
        this.critRecord.minimumNumberToolsRequired = 0;
        this.critRecord.allowAttributeSpecs = "F";
        this.critRecord.requireRevision = "F";
        this.critRecord.alwNumValues = "F";
        this.critRecord.newArticle = "F";
        this.critRecord.calArticle = "F";
        this.critRecord.isReviewTextRevised = "F";
        this.critRecord.prvntIfPriorCritIncmp = "F";
        this.critRecord.passFailRequired = "F";
        this.critRecord.ipCriteriaPk = 0;
        this.critRecord.critSn = 0;
        this.critRecord.appliesToPmNewArticle = "F";
        this.critRecord.appliesToPmQuarterly = "F";
        this.critRecord.appliesToPmWeekly = "F";
        this.critRecord.appliesToPmSemiAnnual = "F";
        this.critRecord.appliesToPmMonthly = "F";
        this.critRecord.appliesToPmAnnual = "F";
        this.critRecord.appliesToPmIntervals = "F";
        this.critRecord.appliesToPmUses = "F";
        this.critRecord.measurementReq = "F";
        this.critRecord.businessUnit = this.userData.businessUnit;
        //this.critRecord.periodType = "N";
        this.critRecord.accountability = "C";
        this.critRecord.critStatus = this.getCritStatusBasedOnParams();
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
        this.updateHeaderInfo( this.critRecord );
        if ( this.critRecord.planCode ) {
            this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
            this.inspectLevelChanged();
        }
        if ( this.critRecord.classification ) {
            this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        }
        this.updateButtons();
        this.dataChanged();
    }

    getCritStatusBasedOnParams () {
        let critStatus = "";
        if ( this.specificcalibrationdomain.ipSetup.reqCritApproval === "F" ) {
            critStatus = "A";
        } else {
            if ( this.specificcalibrationdomain.ipSetup.reqNewCritReadyAppr === "F" ) {
                critStatus = "W";
                this.critRecord.completedBy = this.userData.loginId;
                this.critRecord.isCompletedByModified = "T";
            } else {
                critStatus = "N";
            }
        }

        return critStatus;
    }

    handleTolearenceTypeSelection () {
        if (this.critRecord.toleranceType == "T") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "D" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "B" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "U" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "N" ) {
            this.specMinDisable = false;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "X" ) {
            this.specMinDisable = true;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "M" ) {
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

    calculateToleranceFieldValues () {
        if ( !this.dataLoading ) {
            if ( this.critRecord.toleranceType == "B" && this.critRecord.target != null ) {
                this.critRecord.specMin = parseFloat( this.critRecord.target ) - parseFloat( this.critRecord.bilateralTolerance );
                this.critRecord.specMax = parseFloat( this.critRecord.target ) + parseFloat( this.critRecord.bilateralTolerance );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            if ( this.critRecord.toleranceType == "U" && this.critRecord.target != null ) {
                this.critRecord.specMin = parseFloat( this.critRecord.target ) - parseFloat( this.critRecord.negativeTolerance );
                this.critRecord.specMax = parseFloat( this.critRecord.target ) + parseFloat( this.critRecord.positiveTolerance );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces( this.critRecord.negativeTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            this.dataChanged();
        }
    }

    emptyCharecteristicFields () {
        if ( !this.dataLoading ) {
            this.critRecord.specMin = null;
            this.critRecord.specMax = null;
            this.critRecord.negativeTolerance = null;
            this.critRecord.positiveTolerance = null;
            this.critRecord.bilateralTolerance = null;
            this.critRecord.target = null;
        }
    }

    convertToDecimalPlaces ( fieldValue ) {
        if ( fieldValue && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0 ) {
            return parseFloat( fieldValue ).toFixed( this.critRecord.minimumDecimalPrecision );
        }
        return fieldValue;
    }

    openSpecificCalibrationHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.specificCalibrationDetailService.getSpecificCalibrationHist( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#specificCalibrationDetailWarningModal" ).modal( "show" );
                } else {
                    angular.element( "#specificCalibrationAuditTrailModal" ).modal( "show" );
                    this.specificCalibrationHistoryListGridConfig = this.listGetGridConfig( this );
                    this.specificCalibrationHistoryList = [];
                    if ( data.gtCalCriteriahst ) {
                        this.specificCalibrationHistoryList = data.gtCalCriteriahst;
                    }
                }
            } );
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.specificCalibrationDetailService.getListGridColumns( this.vari[0] );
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
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.specificCalibrationListGridContainer, self.specificCalibrationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.specificCalibrationListGridContainer, self.specificCalibrationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };
        return gridConfig;
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.isDataModified || this.specificcalibrationdomain.requiredToolChanged) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#specificCalibrationDetailWarningModal' ).modal( 'show' );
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
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(res) {
        if (res && res[0]) {
            this.critRecord.componentPartNumber = res[0].partNumber;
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

export default SpecificCalibrationListController;
