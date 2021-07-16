// LINT_TAG 1AA108BB47E09330726129BA00B36504795B011F5B8DD6A77A01D072A2851800
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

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
        ];
    }

    prepareModuleTypeSelector(data) {
        this.prepareDmTypeSelector(data);
        
    }

    prepareDmTypeSelector(data) {
        this.uiDataSource.dmTypeCheckBox = "F";
        this.uiDataSource.selectedDmTypes = [];
        this.uiDataSource.dmTypeList = lodash.get(data, "dmTypeList", []);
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
            case "dmType":
                self.uiDataSource.selectedDmTypes = self.uiDataSource.dmTypeList.slice();
                break;
            default:
                break;
        }
    }

    deselectAllFromType(self, type) {
        switch (type) {
            case "dmType":
                self.uiDataSource.selectedDmTypes = [];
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
            "exportDmType": this.uiDataSource.dmTypeCheckBox,
            "dmTypeList":   this.uiDataSource.selectedDmTypes,
            "businessUnit": this.userData.businessUnit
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


        this.messageDialogBoxService.show("If the destination Business Unit has the same record, would you like to override it?", this.enums.MESSAGE_DIALOG_BOX.YESNO)
        .then(data => {
            this.dataService.importBuSettings(this.attachedDocuments[0].file);
        })
    }

    promptOverrideModal() {

    }
}

export default ImportExportBuSettingsController;
