// LINT_TAG A0F8DF2C11DB7C66984DE4F9FDB3149F8D12FC612DE4FF8106E978DD4C06BD6D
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
        this.moduleTypeValidationMapList = [];
        this.isModuleEnabled = {};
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
        let moduleList = this.userData.clientModuleList;
        moduleList.forEach(module => {
            this.isModuleEnabled[module.name] = module.enabled;
        });

        this.currentBuSettings = {
            "exportAcParameters":  "T",
            "exportIpParameters":  this.isModuleEnabled.IP ? "T" : "F",
            "exportRiParameters":  this.isModuleEnabled.RI ? "T" : "F",
            "exportSnParameters":  this.isModuleEnabled.SN ? "T" : "F",
            "exportSpcParameters": this.isModuleEnabled.SPC ? "T" : "F",
            "exportTmParameters":  this.isModuleEnabled.TM ? "T" : "F",
            "exportTcmParameters": this.isModuleEnabled.TCM ? "T" : "F",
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.AM,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.APQ,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.CA,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.CH,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.DM,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.GT,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.IP,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.NC,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.FME,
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
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.RSK,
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
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.SM,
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

    addToModuleTypeValidationMapList(moduleCheckboxName, typeSelectionListName, errorMsgEntry) {
        this.moduleTypeValidationMapList.push({
            "moduleCheckboxName":    moduleCheckboxName,
            "typeSelectionListName": typeSelectionListName,
            "errorMsgEntry":         errorMsgEntry
        });
    }

    prepareAmTypeSelector(data) {
        this.uiDataSource.amTypeCheckBox = "F";
        this.uiDataSource.selectedAmTypes = [];
        this.uiDataSource.amTypeList = this.isModuleEnabled.AM ? lodash.get(data, "amTypeList", []) : [];
        this.addToModuleTypeValidationMapList("amTypeCheckBox", "selectedAmTypes", "AM Types");
    }

    prepareApqTypeSelector(data) {
        this.uiDataSource.apqTypeCheckBox = "F";
        this.uiDataSource.selectedApqTypes = [];
        this.uiDataSource.apqTypeList = this.isModuleEnabled.APQ ? lodash.get(data, "apqTypeList", []) : [];
        this.addToModuleTypeValidationMapList("apqTypeCheckBox", "selectedApqTypes", "APQ Types");
    }

    prepareCaTypeSelector(data) {
        this.uiDataSource.caTypeCheckBox = "F";
        this.uiDataSource.selectedCaTypes = [];
        this.uiDataSource.caTypeList = this.isModuleEnabled.CA ? lodash.get(data, "caTypeList", []) : [];
        this.addToModuleTypeValidationMapList("caTypeCheckBox", "selectedCaTypes", "CA Types");
    }

    prepareChTypeSelector(data) {
        this.uiDataSource.chTypeCheckBox = "F";
        this.uiDataSource.selectedChTypes = [];
        this.uiDataSource.chTypeList = this.isModuleEnabled.CH ? lodash.get(data, "chTypeList", []) : [];
        this.addToModuleTypeValidationMapList("chTypeCheckBox", "selectedChTypes", "CH Types");
    }

    prepareDmTypeSelector(data) {
        this.uiDataSource.dmTypeCheckBox = "F";
        this.uiDataSource.selectedDmTypes = [];
        this.uiDataSource.dmTypeList = this.isModuleEnabled.DM ? lodash.get(data, "dmTypeList", []) : [];
        this.addToModuleTypeValidationMapList("dmTypeCheckBox", "selectedDmTypes", "DM Types");
    }

    prepareGtTypeSelector(data) {
        this.uiDataSource.gtTypeCheckBox = "F";
        this.uiDataSource.selectedGtTypes = [];
        this.uiDataSource.gtTypeList = this.isModuleEnabled.GT ? lodash.get(data, "gtTypeList", []) : [];
        this.addToModuleTypeValidationMapList("gtTypeCheckBox", "selectedGtTypes", "GT Types");
    }

    prepareIpTypeSelector(data) {
        this.uiDataSource.ipTypeCheckBox = "F";
        this.uiDataSource.selectedIpTypes = [];
        this.uiDataSource.ipTypeList = this.isModuleEnabled.IP ? lodash.get(data, "ipTypeList", []) : [];
        this.addToModuleTypeValidationMapList("ipTypeCheckBox", "selectedIpTypes", "IP Types");
    }

    prepareNcTypeSelector(data) {
        this.uiDataSource.ncTypeCheckBox = "F";
        this.uiDataSource.selectedNcTypes = [];
        this.uiDataSource.ncTypeList = this.isModuleEnabled.NC ? lodash.get(data, "ncTypeList", []) : [];
        this.addToModuleTypeValidationMapList("ncTypeCheckBox", "selectedNcTypes", "NC Types");
    }

    prepareFmeTypeSelector(data) {
        this.uiDataSource.fmeTypeCheckBox = "F";
        this.uiDataSource.selectedFmeTypes = [];
        this.uiDataSource.fmeTypeList = this.isModuleEnabled.FME ? lodash.get(data, "fmeTypeList", []) : [];
        this.addToModuleTypeValidationMapList("fmeTypeCheckBox", "selectedFmeTypes", "FME Types");
    }

    prepareRskTypeSelector(data) {
        this.uiDataSource.rskTypeCheckBox = "F";
        this.uiDataSource.selectedRskTypes = [];
        this.uiDataSource.rskTypeList = this.isModuleEnabled.RSK ? lodash.get(data, "rskTypeList", []) : [];
        this.addToModuleTypeValidationMapList("rskTypeCheckBox", "selectedRskTypes", "RSK Types");
    }

    prepareSrCategorySelector(data) {
        this.uiDataSource.srCategoryCheckBox = "F";
        this.uiDataSource.selectedSrCategories = [];
        this.uiDataSource.srCategoryList = this.isModuleEnabled.SM ? lodash.get(data, "srCategoryList", []) : [];
        this.addToModuleTypeValidationMapList("srCategoryCheckBox", "selectedSrCategories", "SR Categories");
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

    isExportingAllowed() {
        let allowed = false;
        let returnFalse = false;
        let modulesWithNoSelection = "";

        if (this.currentBuSettings.exportAcParameters == "T" || this.currentBuSettings.exportIpParameters == "T" ||
        this.currentBuSettings.exportRiParameters == "T" || this.currentBuSettings.exportSnParameters == "T" ||
        this.currentBuSettings.exportSpcParameters == "T" || this.currentBuSettings.exportTcmParameters == "T" ||
        this.currentBuSettings.exportTmParameters == "T") {
            allowed = true;
        }

        this.moduleTypeValidationMapList.forEach(item => {
            if (this.uiDataSource[item.moduleCheckboxName] == "T") {
                if (this.uiDataSource[item.typeSelectionListName].length > 0) {
                    allowed = true;
                } else {
                    returnFalse = true;
                    modulesWithNoSelection = modulesWithNoSelection.concat(item.errorMsgEntry + ", ");
                }
            }
        });

        if (returnFalse) allowed = false;

        if (!allowed) {
            let warnMsg = "";
            if (modulesWithNoSelection.length > 0) {
                warnMsg = this.getVariMessage("EXPORT_SETTINGS_NO_RECORDS_SELECTED");
                warnMsg = warnMsg.replace("%1%", modulesWithNoSelection.slice(0, modulesWithNoSelection.length - 2));
            } else {
                warnMsg = this.getVariMessage("EXPORT_SETTINGS_NO_PARAMETERS_OR_TYPES_SELECTED");
            }
            this.messageDialogBoxService.show(warnMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return allowed;
    }

    // WIP, exporting BU settings
    exportBuSettings() {
        if (!this.isExportingAllowed()) {
            return;
        }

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
