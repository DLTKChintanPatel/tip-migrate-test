// LINT_TAG 714BB980D612A37E8B75AE0FC45902A4B4B4166F2601DF88DF3CB9CE11A8487C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';
import { openExportImportLogs } from './exportImportLog/exportImportLog.controller';

class ImportExportBuSettingsController extends ComponentController {
    constructor(name, dataService, importExportBuSettingsDomain, importExportBuSettingsService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, importExportBuSettingsDomain);
        this.domain = importExportBuSettingsDomain;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.importExportBuSettingsService = importExportBuSettingsService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

        this.isScreenReadOnly = this.userData.menuAccessMap.ACfrmImportExportBuSettings332.accessType == 'E' ? false : "T";
        this.loadData();

        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });
        this.addLogoutEventListener();
        this.exportImportLogScope = null;
    }

    loadData() {
        this.loadDefaultData();
        this.dataService.getVersionInfo().then(data => {
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipQaVersion = lodash.get(data, "data.buildNumber", null);
            }
        });
        this.loadAllTypes();
    }

    loadAllTypes() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getExportTypeLists(params).then(data => {
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.prepareModuleTypeSelector(lodash.get(data, "data", {}));
            }
        });
    }

    loadDefaultData() {
        this.currentBuSettings = {
            "exportAcParameters":  "T",
            "exportIpParameters":  "T",
            "exportRiParameters":  "T",
            "exportSnParameters":  "T",
            "exportSpcParameters": "T",
            "exportTmParameters":  "T",
            "exportTcmParameters": "T",
            "includeUiConfig":     "T",
            "exportDataSegments":  "T"
        };

        this.uiDataSource = {};
        this.defaultUiFields();
    }

    defaultUiFields() {
        // typeCheckBox: id + 'CheckBox'
        this.defaultView = [
            {
                "id":                "amType",
                "typeName":          "AM_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "amTypeList",
                "bindValue":         "selectedAmTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "amTypeCheckBox"
            },
            {
                "id":                "apqType",
                "typeName":          "APQ_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "apqTypeList",
                "bindValue":         "selectedApqTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "apqTypeCheckBox"
            },
            {
                "id":                "caType",
                "typeName":          "CA_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "caTypeList",
                "bindValue":         "selectedCaTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "caTypeCheckBox"
            },
            {
                "id":                "chType",
                "typeName":          "CH_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "chTypeList",
                "bindValue":         "selectedChTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "chTypeCheckBox"
            },
            {
                "id":                "dmType",
                "typeName":          "DM_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "dmTypeList",
                "bindValue":         "selectedDmTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "dmTypeCheckBox"
            },
            {
                "id":                "gtType",
                "typeName":          "GT_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "gtTypeList",
                "bindValue":         "selectedGtTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "gtTypeCheckBox"
            },
            {
                "id":                "ipType",
                "typeName":          "IP_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "ipTypeList",
                "bindValue":         "selectedIpTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "ipTypeCheckBox"
            },
            {
                "id":                "ncType",
                "typeName":          "NC_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "ncTypeList",
                "bindValue":         "selectedNcTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "ncTypeCheckBox"
            },
            {
                "id":                "fmeType",
                "typeName":          "FME_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "fmeTypeList",
                "bindValue":         "selectedFmeTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "fmeTypeCheckBox"
            },
            {
                "id":                "rskType",
                "typeName":          "RSK_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         false,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "rskTypeList",
                "bindValue":         "selectedRskTypes",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "rskTypeCheckBox"
            },
            {
                "id":                "srCategory",
                "typeName":          "SR_CATEGORIES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly,
                "dataSource":        this.uiDataSource,
                "dropdownSelection": "srCategoryList",
                "bindValue":         "selectedSrCategories",
                "allSelectEvent":    this.selectAllFromType,
                "clearEvent":        this.deselectAllFromType,
                "typeCheckBox":      "srCategoryCheckBox"
            }
        ];
    }

    prepareModuleTypeSelector(data) {
        this.prepareAmTypeSelector(data);
        this.prepareApqTypeSelector(data);
        this.prepareCaTypeSelector(data);
        this.prepareChTypeSelector(data);
        this.prepareDmTypeSelector(data);
        this.prepareGtTypeSelector(data);
        this.prepareIpTypeSelector(data);
        this.prepareNcTypeSelector(data);
        this.prepareFmeTypeSelector(data);
        this.prepareRskTypeSelector(data);
        this.prepareSrCategorySelector(data);
    }

    prepareAmTypeSelector(data) {
        this.uiDataSource.amTypeCheckBox = "F";
        this.uiDataSource.selectedAmTypes = [];
        this.uiDataSource.amTypeList = lodash.get(data, "amTypeList", []);
    }

    prepareApqTypeSelector(data) {
        this.uiDataSource.apqTypeCheckBox = "F";
        this.uiDataSource.selectedApqTypes = [];
        this.uiDataSource.apqTypeList = lodash.get(data, "apqTypeList", []);
    }

    prepareCaTypeSelector(data) {
        this.uiDataSource.caTypeCheckBox = "F";
        this.uiDataSource.selectedCaTypes = [];
        this.uiDataSource.caTypeList = lodash.get(data, "caTypeList", []);
    }

    prepareChTypeSelector(data) {
        this.uiDataSource.chTypeCheckBox = "F";
        this.uiDataSource.selectedChTypes = [];
        this.uiDataSource.chTypeList = lodash.get(data, "chTypeList", []);
    }

    prepareDmTypeSelector(data) {
        this.uiDataSource.dmTypeCheckBox = "F";
        this.uiDataSource.selectedDmTypes = [];
        this.uiDataSource.dmTypeList = lodash.get(data, "dmTypeList", []);
    }

    prepareGtTypeSelector(data) {
        this.uiDataSource.gtTypeCheckBox = "F";
        this.uiDataSource.selectedGtTypes = [];
        this.uiDataSource.gtTypeList = lodash.get(data, "gtTypeList", []);
    }

    prepareIpTypeSelector(data) {
        this.uiDataSource.ipTypeCheckBox = "F";
        this.uiDataSource.selectedIpTypes = [];
        this.uiDataSource.ipTypeList = lodash.get(data, "ipTypeList", []);
    }

    prepareNcTypeSelector(data) {
        this.uiDataSource.ncTypeCheckBox = "F";
        this.uiDataSource.selectedNcTypes = [];
        this.uiDataSource.ncTypeList = lodash.get(data, "ncTypeList", []);
    }

    prepareFmeTypeSelector(data) {
        this.uiDataSource.fmeTypeCheckBox = "F";
        this.uiDataSource.selectedFmeTypes = [];
        this.uiDataSource.fmeTypeList = lodash.get(data, "fmeTypeList", []);
    }

    prepareRskTypeSelector(data) {
        this.uiDataSource.rskTypeCheckBox = "F";
        this.uiDataSource.selectedRskTypes = [];
        this.uiDataSource.rskTypeList = lodash.get(data, "rskTypeList", []);
    }

    prepareSrCategorySelector(data) {
        this.uiDataSource.srCategoryCheckBox = "F";
        this.uiDataSource.selectedSrCategories = [];
        this.uiDataSource.srCategoryList = lodash.get(data, "srCategoryList", []);
    }

    onIncludeUiConfigValueChanged() {
        if (this.currentBuSettings.includeUiConfig == "T") {
            this.currentBuSettings.exportDataSegments = "T";
        }
    }

    onModuleSelectionChanged(self, type) {
        if (self.uiDataSource[type + 'CheckBox'] == 'F') {
            self.deselectAllFromType(self, type);
        }
    }

    selectAllFromType(self, type) {
        switch (type) {
            case "amType":
                self.uiDataSource.selectedAmTypes = self.uiDataSource.amTypeList.slice();
                break;
            case "apqType":
                self.uiDataSource.selectedApqTypes = self.uiDataSource.apqTypeList.slice();
                break;
            case "caType":
                self.uiDataSource.selectedCaTypes = self.uiDataSource.caTypeList.slice();
                break;
            case "chType":
                self.uiDataSource.selectedChTypes = self.uiDataSource.chTypeList.slice();
                break;
            case "dmType":
                self.uiDataSource.selectedDmTypes = self.uiDataSource.dmTypeList.slice();
                break;
            case "gtType":
                self.uiDataSource.selectedGtTypes = self.uiDataSource.gtTypeList.slice();
                break;
            case "ipType":
                self.uiDataSource.selectedIpTypes = self.uiDataSource.ipTypeList.slice();
                break;
            case "ncType":
                self.uiDataSource.selectedNcTypes = self.uiDataSource.ncTypeList.slice();
                break;
            case "fmeType":
                self.uiDataSource.selectedFmeTypes = self.uiDataSource.fmeTypeList.slice();
                break;
            case "rskType":
                self.uiDataSource.selectedRskTypes = self.uiDataSource.rskTypeList.slice();
                break;
            case "srCategory":
                self.uiDataSource.selectedSrCategories = self.uiDataSource.srCategoryList.slice();
                break;
            default:
                break;
        }
    }

    deselectAllFromType(self, type) {
        switch (type) {
            case "amType":
                self.uiDataSource.selectedAmTypes = [];
                break;
            case "apqType":
                self.uiDataSource.selectedApqTypes = [];
                break;
            case "caType":
                self.uiDataSource.selectedCaTypes = [];
                break;
            case "chType":
                self.uiDataSource.selectedChTypes = [];
                break;
            case "dmType":
                self.uiDataSource.selectedDmTypes = [];
                break;
            case "gtType":
                self.uiDataSource.selectedGtTypes = [];
                break;
            case "ipType":
                self.uiDataSource.selectedIpTypes = [];
                break;
            case "ncType":
                self.uiDataSource.selectedNcTypes = [];
                break;
            case "fmeType":
                self.uiDataSource.selectedFmeTypes = [];
                break;
            case "rskType":
                self.uiDataSource.selectedRskTypes = [];
                break;
            case "srCategory":
                self.uiDataSource.selectedSrCategories = [];
                break;
            default:
                break;
        }
    }

    // WIP, exporting BU settings
    exportBuSettings() {
        $log.info("Export BU Settings");
        let params = {
            ...this.currentBuSettings,
            "exportAmType":     this.uiDataSource.amTypeCheckBox,
            "exportApqType":    this.uiDataSource.apqTypeCheckBox,
            "exportCaType":     this.uiDataSource.caTypeCheckBox,
            "exportChType":     this.uiDataSource.chTypeCheckBox,
            "exportDmType":     this.uiDataSource.dmTypeCheckBox,
            "exportGtType":     this.uiDataSource.gtTypeCheckBox,
            "exportIpType":     this.uiDataSource.ipTypeCheckBox,
            "exportNcType":     this.uiDataSource.ncTypeCheckBox,
            "exportRskType":    this.uiDataSource.rskTypeCheckBox,
            "exportSrCategory": this.uiDataSource.srCategoryCheckBox,
            "amTypeList":       this.uiDataSource.selectedAmTypes,
            "apqTypeList":      this.uiDataSource.selectedApqTypes,
            "caTypeList":       this.uiDataSource.selectedCaTypes,
            "chTypeList":       this.uiDataSource.selectedChTypes,
            "dmTypeList":       this.uiDataSource.selectedDmTypes,
            "gtTypeList":       this.uiDataSource.selectedGtTypes,
            "ipTypeList":       this.uiDataSource.selectedIpTypes,
            "ncTypeList":       this.uiDataSource.selectedNcTypes,
            "fmeTypeList":      this.uiDataSource.selectedFmeTypes,
            "rskTypeList":      this.uiDataSource.selectedRskTypes,
            "srCategoryList":   this.uiDataSource.selectedSrCategories,
            "businessUnit":     this.userData.businessUnit
        };

        downloadFileFromServer('PUT', 'importexportbusettings/exportbusettings', params);

        // this.dataService.exportBuSettings(params).then(data => {
        //     if (data.data.message) {
        //         let warningMessage = this.getVariMessage(data.data.message);
        //         this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     } else {
        //         $log.info("Export BU Settings Response = " + data.data);
        //     }
        // });
    }

    // WIP, Importing Bu Settings
    importBuSettings() {
        $log.info("Import BU Settings");

        this.attachedDocuments = [];
        this.documentNames = [];
        let self = this;
        if ( this.inputElem == null ) {
            this.inputElem = document.createElement( "INPUT" );
            this.inputElem.setAttribute( "type", "file" );
            this.inputElem.setAttribute( "ng-model", "file" );
            this.inputElem.setAttribute( "multiple", "true" );
            this.inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                self.fileRef = selectedFiles;
                self.loadFileNames();
                evt.target.value = null;
            }, false );
        }
        this.inputElem.click();
    }

    loadFileNames() {
        this.documentNames = [];
        if (!this.fileRef) {
            return;
        }
        let self = this;
        this.attachedDocuments = [];
        Array.prototype.forEach.call( this.fileRef, fileObj => {
            self.documentNames.push(fileObj.name);
            self.attachedDocuments.push({
                "file":             fileObj,
                "filename":         fileObj.name,
                "documentStoredAs": "P",
                "businessUnit":     this.userData.businessUnit,
            });
        });

        this.messageDialogBoxService.show(this.getVariMessage("IF_THE_DESTINATION_BUSINESS_UNIT_HAS_THE_SAME_RECORD_WOULD_YOU_LIKE_TO_OVERWRITE_IT"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                // hitting escape will cancel
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES || res == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.dataService.importBuSettings(this.attachedDocuments[0].file,
                        res == this.enums.MESSAGE_DIALOG_BOX.YES,
                        this.userData.businessUnit)
                        .then(() => {
                            this.loadAllTypes();
                        });
                }
            });
    }

    openLogs() {
        openExportImportLogs(this.exportImportLogScope);
    }

    setExportImportLogScope(exportImportLogScope) {
        this.exportImportLogScope = exportImportLogScope;
    }
}

export default ImportExportBuSettingsController;
