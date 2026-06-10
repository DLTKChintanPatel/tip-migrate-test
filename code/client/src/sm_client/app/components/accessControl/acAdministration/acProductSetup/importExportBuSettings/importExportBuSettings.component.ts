'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import * as lodash from 'lodash';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { ExportBuSettingsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportBuSettingsRequestDTO.model';
import { ExportTypeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/exportTypeListResponseDTO.model';
import { GSetupModule } from 'src/sm_client/app/common/dataservice/dto/gSetupModule.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { DownloadAttachmentHttpParams, TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExportImportLogComponent } from './exportImportLog/exportImportLog.component';
import { BuSettingsTipQaUiElement, ExportBuSettingsRequestDTOExt, ImportExportBuSettingsDomain, isModuleEnabledType, ModuleTypeValidationMap } from './importExportBuSettings.domain';
import { ImportExportBuSettingsService } from './importExportBuSettings.service';
import { ImportExportbuSettingsCommonController } from './importExportBuSettingsCommon.controller';
import { RefactorBuSettingsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/refactorBuSettingsRequestDTO.model';
import { Router } from '@angular/router';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'import-export-bu-settings',
    templateUrl: './importExportBuSettings.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent,
        ExportImportLogComponent,
        TipTrueFalseValueDirective
    ],    
})
export class ImportExportBuSettingsComponent extends ImportExportbuSettingsCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    isScreenReadOnly: boolean;
    moduleTypeValidationMapList: ModuleTypeValidationMap[];
    isModuleEnabled: isModuleEnabledType;
    @ViewChild(ExportImportLogComponent) exportImportLogComponent: ExportImportLogComponent;
    tipQaVersion: string;
    currentBuSettings: ExportBuSettingsRequestDTO;
    uiDataSource: ExportBuSettingsRequestDTOExt;
    defaultView: BuSettingsTipQaUiElement[];
    @ViewChild(TipDownloadFileComponent) tipDownloadFindComponent: TipDownloadFileComponent;
    attachedDocuments: any[];
    documentNames: string[];
    inputElement: HTMLElement;
    fileRef: FileList;

    constructor(public importExportBuSettingsService: ImportExportBuSettingsService,
        public domain: ImportExportBuSettingsDomain, public tipSharedServie: TipSharedService, router: Router) {
        super('importExportBuSettings', importExportBuSettingsService, domain, tipSharedServie, router);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        if (!this.vari) {
            this.initLanguage();
        }
        this.isScreenReadOnly = this.userData.menuAccessMap.ACfrmImportExportBuSettings332.accessType == 'E' ? false : true;
        this.moduleTypeValidationMapList = [];
        this.isModuleEnabled = {};
        this.loadData();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        super.activate();
        this.addLogoutEventListener();
    }

    loadData(): void {
        this.loadDefaultData();
        this.importExportBuSettingsService.getVersionInfo().subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipQaVersion = lodash.get(data, "buildNumber", null);
            }
        });
        this.loadAllTypes();
    }

    loadAllTypes(): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.importExportBuSettingsService.getExportTypeLists(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.prepareModuleTypeSelector((lodash.isEmpty(data)? {} : data));
            }
        });
    }

    loadDefaultData(): void {
        let moduleList: GSetupModule[] = this.userData.clientModuleList;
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
        this.defaultView.forEach(element => {
            element.dataSource[element.bindValue] = [];
        })
    }

    defaultUiFields(): void {
        this.defaultView = [
            {
                "id":                "amType",
                "typeName":          "AM_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.AM,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "amTypeList",
                "bindValue":         "selectedAmTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "amType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "amType"),
                "typeCheckBox":      "amTypeCheckBox"
            },
            {
                "id":                "apqType",
                "typeName":          "APQ_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.APQ,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "apqTypeList",
                "bindValue":         "selectedApqTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "apqType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "apqType"),
                "typeCheckBox":      "apqTypeCheckBox"
            },
            {
                "id":                "caType",
                "typeName":          "CA_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.CA,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "caTypeList",
                "bindValue":         "selectedCaTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "caType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "caType"),
                "typeCheckBox":      "caTypeCheckBox"
            },
            {
                "id":                "chType",
                "typeName":          "CH_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.CH,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "chTypeList",
                "bindValue":         "selectedChTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "chType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "chType"),
                "typeCheckBox":      "chTypeCheckBox"
            },
            {
                "id":                "dmType",
                "typeName":          "DM_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.DM,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "dmTypeList",
                "bindValue":         "selectedDmTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "dmType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "dmType"),
                "typeCheckBox":      "dmTypeCheckBox"
            },
            {
                "id":                "gtType",
                "typeName":          "GT_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.GT,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "gtTypeList",
                "bindValue":         "selectedGtTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "gtType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "gtType"),
                "typeCheckBox":      "gtTypeCheckBox"
            },
            {
                "id":                "ipType",
                "typeName":          "IP_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.IP,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "ipTypeList",
                "bindValue":         "selectedIpTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "ipType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "ipType"),
                "typeCheckBox":      "ipTypeCheckBox"
            },
            {
                "id":                "ncType",
                "typeName":          "NC_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.NC,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "ncTypeList",
                "bindValue":         "selectedNcTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "ncType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "ncType"),
                "typeCheckBox":      "ncTypeCheckBox"
            },
            {
                "id":                "fmeType",
                "typeName":          "FME_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.FME,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "fmeTypeList",
                "bindValue":         "selectedFmeTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "fmeType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "fmeType"),
                "typeCheckBox":      "fmeTypeCheckBox"
            },
            {
                "id":                "rskType",
                "typeName":          "RSK_TYPES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.RSK,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "rskTypeList",
                "bindValue":         "selectedRskTypes",
                "allSelectEvent":    this.selectAllFromType.bind(this, "rskType"),
                "clearEvent":        this.deselectAllFromType.bind(this, "rskType"),
                "typeCheckBox":      "rskTypeCheckBox"
            },
            {
                "id":                "srCategory",
                "typeName":          "SR_CATEGORIES",
                "elementType":       "dropdownMultiButtons",
                "isVisible":         true,
                "isReadOnly":        this.isScreenReadOnly || !this.isModuleEnabled.SM,
                "dataSource":        this.uiDataSource,
                "dropdownselection": "srCategoryList",
                "bindValue":         "selectedSrCategories",
                "allSelectEvent":    this.selectAllFromType.bind(this,  "srCategory"),
                "clearEvent":        this.deselectAllFromType.bind(this, "srCategory"),
                "typeCheckBox":      "srCategoryCheckBox"
            }
        ];
    }

    prepareModuleTypeSelector(data: ExportTypeListResponseDTO): void {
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

    addToModuleTypeValidationMapList(moduleCheckboxName: string, typeSelectionListName: string, errorMsgEntry: string): void {
        this.moduleTypeValidationMapList.push({
            "moduleCheckboxName":    moduleCheckboxName,
            "typeSelectionListName": typeSelectionListName,
            "errorMsgEntry":         errorMsgEntry
        });
    }

    prepareAmTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.amTypeCheckBox = "F";
        this.uiDataSource.selectedAmTypes = [];
        this.uiDataSource.amTypeList = this.isModuleEnabled.AM ? lodash.get(data, "amTypeList", []) : [];
        this.addToModuleTypeValidationMapList("amTypeCheckBox", "selectedAmTypes", "AM Types");
    }

    prepareApqTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.apqTypeCheckBox = "F";
        this.uiDataSource.selectedApqTypes = [];
        this.uiDataSource.apqTypeList = this.isModuleEnabled.APQ ? lodash.get(data, "apqTypeList", []) : [];
        this.addToModuleTypeValidationMapList("apqTypeCheckBox", "selectedApqTypes", "APQ Types");
    }

    prepareCaTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.caTypeCheckBox = "F";
        this.uiDataSource.selectedCaTypes = [];
        this.uiDataSource.caTypeList = this.isModuleEnabled.CA ? lodash.get(data, "caTypeList", []) : [];
        this.addToModuleTypeValidationMapList("caTypeCheckBox", "selectedCaTypes", "CA Types");
    }

    prepareChTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.chTypeCheckBox = "F";
        this.uiDataSource.selectedChTypes = [];
        this.uiDataSource.chTypeList = this.isModuleEnabled.CH ? lodash.get(data, "chTypeList", []) : [];
        this.addToModuleTypeValidationMapList("chTypeCheckBox", "selectedChTypes", "CH Types");
    }

    prepareDmTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.dmTypeCheckBox = "F";
        this.uiDataSource.selectedDmTypes = [];
        this.uiDataSource.dmTypeList = this.isModuleEnabled.DM ? lodash.get(data, "dmTypeList", []) : [];
        this.addToModuleTypeValidationMapList("dmTypeCheckBox", "selectedDmTypes", "DM Types");
    }

    prepareGtTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.gtTypeCheckBox = "F";
        this.uiDataSource.selectedGtTypes = [];
        this.uiDataSource.gtTypeList = this.isModuleEnabled.GT ? lodash.get(data, "gtTypeList", []) : [];
        this.addToModuleTypeValidationMapList("gtTypeCheckBox", "selectedGtTypes", "GT Types");
    }

    prepareIpTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.ipTypeCheckBox = "F";
        this.uiDataSource.selectedIpTypes = [];
        this.uiDataSource.ipTypeList = this.isModuleEnabled.IP ? lodash.get(data, "ipTypeList", []) : [];
        this.addToModuleTypeValidationMapList("ipTypeCheckBox", "selectedIpTypes", "IP Types");
    }

    prepareNcTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.ncTypeCheckBox = "F";
        this.uiDataSource.selectedNcTypes = [];
        this.uiDataSource.ncTypeList = this.isModuleEnabled.NC ? lodash.get(data, "ncTypeList", []) : [];
        this.addToModuleTypeValidationMapList("ncTypeCheckBox", "selectedNcTypes", "NC Types");
    }

    prepareFmeTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.fmeTypeCheckBox = "F";
        this.uiDataSource.selectedFmeTypes = [];
        this.uiDataSource.fmeTypeList = this.isModuleEnabled.FME ? lodash.get(data, "fmeTypeList", []) : [];
        this.addToModuleTypeValidationMapList("fmeTypeCheckBox", "selectedFmeTypes", "FME Types");
    }

    prepareRskTypeSelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.rskTypeCheckBox = "F";
        this.uiDataSource.selectedRskTypes = [];
        this.uiDataSource.rskTypeList = this.isModuleEnabled.RSK ? lodash.get(data, "rskTypeList", []) : [];
        this.addToModuleTypeValidationMapList("rskTypeCheckBox", "selectedRskTypes", "RSK Types");
    }

    prepareSrCategorySelector(data: ExportTypeListResponseDTO): void {
        this.uiDataSource.srCategoryCheckBox = "F";
        this.uiDataSource.selectedSrCategories = [];
        this.uiDataSource.srCategoryList = this.isModuleEnabled.SM ? lodash.get(data, "srCategoryList", []) : [];
        this.addToModuleTypeValidationMapList("srCategoryCheckBox", "selectedSrCategories", "SR Categories");
    }

    onIncludeUiConfigValueChanged(): void {
        if (this.currentBuSettings.includeUiConfig == "T") {
            this.currentBuSettings.exportDataSegments = "T";
        }
    }

    onModuleSelectionChanged(type): void {
        if (this.uiDataSource[type + 'CheckBox'] == 'F') {
            this.deselectAllFromType(type);
        }
    }

    selectAllFromType(type: string): void {
        switch (type) {
            case "amType":
                this.uiDataSource.selectedAmTypes = this.uiDataSource.amTypeList.slice();
                break;
            case "apqType":
                this.uiDataSource.selectedApqTypes = this.uiDataSource.apqTypeList.slice();
                break;
            case "caType":
                this.uiDataSource.selectedCaTypes = this.uiDataSource.caTypeList.slice();
                break;
            case "chType":
                this.uiDataSource.selectedChTypes = this.uiDataSource.chTypeList.slice();
                break;
            case "dmType":
                this.uiDataSource.selectedDmTypes = this.uiDataSource.dmTypeList.slice();
                break;
            case "gtType":
                this.uiDataSource.selectedGtTypes = this.uiDataSource.gtTypeList.slice();
                break;
            case "ipType":
                this.uiDataSource.selectedIpTypes = this.uiDataSource.ipTypeList.slice();
                break;
            case "ncType":
                this.uiDataSource.selectedNcTypes = this.uiDataSource.ncTypeList.slice();
                break;
            case "fmeType":
                this.uiDataSource.selectedFmeTypes = this.uiDataSource.fmeTypeList.slice();
                break;
            case "rskType":
                this.uiDataSource.selectedRskTypes = this.uiDataSource.rskTypeList.slice();
                break;
            case "srCategory":
                this.uiDataSource.selectedSrCategories = this.uiDataSource.srCategoryList.slice();
                break;
            default:
                break;
        }
    }

    deselectAllFromType(type: string): void {
        switch (type) {
            case "amType":
                this.uiDataSource.selectedAmTypes = [];
                break;
            case "apqType":
                this.uiDataSource.selectedApqTypes = [];
                break;
            case "caType":
                this.uiDataSource.selectedCaTypes = [];
                break;
            case "chType":
                this.uiDataSource.selectedChTypes = [];
                break;
            case "dmType":
                this.uiDataSource.selectedDmTypes = [];
                break;
            case "gtType":
                this.uiDataSource.selectedGtTypes = [];
                break;
            case "ipType":
                this.uiDataSource.selectedIpTypes = [];
                break;
            case "ncType":
                this.uiDataSource.selectedNcTypes = [];
                break;
            case "fmeType":
                this.uiDataSource.selectedFmeTypes = [];
                break;
            case "rskType":
                this.uiDataSource.selectedRskTypes = [];
                break;
            case "srCategory":
                this.uiDataSource.selectedSrCategories = [];
                break;
            default:
                break;
        }
    }

    isExportingAllowed(): boolean {
        let allowed: boolean = false;
        let returnFalse: boolean = false;
        let modulesWithNoSelection: string = "";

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

        if (returnFalse) {
            allowed = false;
        }

        if (!allowed) {
            let warnMsg = "";
            if (modulesWithNoSelection.length > 0) {
                warnMsg = this.getVariMessage("EXPORT_SETTINGS_NO_RECORDS_SELECTED");
                warnMsg = warnMsg.replace("%1%", modulesWithNoSelection.slice(0, modulesWithNoSelection.length - 2));
            } else {
                warnMsg = this.getVariMessage("EXPORT_SETTINGS_NO_PARAMETERS_OR_TYPES_SELECTED");
            }
            this.messageDialogBoxService.show(warnMsg, MESSAGE_DIALOG_BOX.OK);
        }
        return allowed;
    }

    // WIP, exporting BU settings
    exportBuSettings(): void {
        if (!this.isExportingAllowed()) {
            return;
        }

        // TODO: Fix hlog usage - $log.info("Export BU Settings");
        let fields: ExportBuSettingsRequestDTO = {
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
        let refactorBuSettings: RefactorBuSettingsRequestDTO = {
            "exportReqDTO": fields,
            "businessUnit": this.userData.businessUnit
        }
        let params: DownloadAttachmentHttpParams = {
            name: 'importexportbusettings/exportbusettings',
            method: 'PUT',
            fields: refactorBuSettings
        }

        this.tipDownloadFindComponent.downloadFileFromServer(params);
    }

    // WIP, Importing Bu Settings
    importBuSettings(): void {
        // TODO: Fix hlog usage - $log.info("Import BU Settings");

        this.attachedDocuments = [];
        this.documentNames = [];
        let self = this;
        if ( this.inputElement == null ) {
            this.inputElement = document.createElement( "INPUT" );
            this.inputElement.setAttribute( "type", "file" );
            this.inputElement.setAttribute( "ngModel", "file" );
            this.inputElement.setAttribute( "multiple", "true" );
            this.inputElement.setAttribute("accept", ".tip");
            this.inputElement.addEventListener( 'change', (evt: Event) => {
                let selectedFiles = (evt.target as HTMLInputElement).files;
                self.fileRef = selectedFiles;
                self.loadFileNames();
                (evt.target as HTMLInputElement).value = null;
            }, false );
        }
        this.inputElement.click();
    }

    loadFileNames(): void {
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

        this.messageDialogBoxService.show(this.getVariMessage("IF_THE_DESTINATION_BUSINESS_UNIT_HAS_THE_SAME_RECORD_WOULD_YOU_LIKE_TO_OVERWRITE_IT"), MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                // hitting escape will cancel
                if (res == MESSAGE_DIALOG_BOX.YES || res == MESSAGE_DIALOG_BOX.NO) {
                    this.importExportBuSettingsService.importBuSettings(this.attachedDocuments[0].file,
                        res == MESSAGE_DIALOG_BOX.YES,
                        this.userData.businessUnit)
                        .subscribe((data) => {
                            if (data.message) {
                                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                            }
                            this.loadAllTypes();
                        });
                }
            });
    }

    openLogs(): void {
        this.exportImportLogComponent.initialize();
    }
}
