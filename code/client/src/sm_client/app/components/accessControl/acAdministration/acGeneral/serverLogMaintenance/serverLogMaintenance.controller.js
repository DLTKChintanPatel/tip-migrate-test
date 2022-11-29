// LINT_TAG ADDC2C97D6FFAD2BBAA1A75C53CF56D05CD27C19DCF3C7A47BE7F8CBAAE4262
'use strict';
import $log from 'hlog';

import ComponentController from '../../../../components.controller';
import GridController, { getGridInstance } from '../../../../grid/grid.controller';

class ServerLogMaintenanceController extends ComponentController {
    constructor(name, dataService, serverLogMaintenanceService, serverLogMaintenanceDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.scope = $scope;
        this.state = $state;
        this.timeout = $timeout;
        this.domain = serverLogMaintenanceDomain;
        this.dataService = dataService;
        this.serverLogMaintenanceService = serverLogMaintenanceService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.serverLogGridContainer = this.enums.SERVER_LOG_MAINTENANCE_GRID_CONTAINER;

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.validateUnAuthorizedAccess('ACfrmServerLogMaintenance326');

        this.prepareDataSource();
        this.getAttachmentSettings();
        this.serverLogGridConfig = this.getGridConfig();

        // this.setScreenReadOnly();

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    setScreenReadOnly() {
        if (this.userData.menuAccessMap.ACfrmServerLogMaintenance326 && this.userData.menuAccessMap.ACfrmServerLogMaintenance326.accessType == 'E' &&
            this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
            this.domain.isReadOnly = this.domain.showHistory;
        } else {
            this.domain.isReadOnly = true;
        }
    }

    prepareDataSource() {
        this.attachementList = new Set();
        this.currentSelectedTemplate = {
            "emailTo":      "",
            "emailCc":      "",
            "emailFrom":    "",
            "emailSubject": "",
            "emailBody":    ""
        };
        this.dataSource = this.serverLogMaintenanceService.getGridDataSource(this.vari[0]);
        this.dataSource = this.dataSource.map(item => {
            item.logLevel = this.getCachedModuleLogLevelValue(item.moduleKey);
            return item;
        });
    }

    getGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.serverLogMaintenanceService.getLogGridColumns(this.vari[0], this);

        gridConfig.bindingOptions = {};
        gridConfig.dataSource = this.dataSource;

        gridConfig.height = 500;
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if ( col.dataField === 'logLevel' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'DEBUG', "value": 'DEBUG' },
                            { "key": 'INFO', "value": 'INFO' },
                            { "key": 'ERROR', "value": 'ERROR' },
                            { "key": 'TRACE', "value": 'TRACE' },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                    col.cellTemplate = (container, options) => {
                        container.append(options.data.logLevel);
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "logLevel") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.setValue(args.value);
                    this.setCachedModuleLogLevelValue(e.row.data.moduleKey, args.value);
                };
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // self.currentRecordIndex = self.standardToolNumListGridData.indexOf(e.selectedRowsData[0]);
            // self.stnCurrentSelectedRecord = self.standardToolNumListGridData[self.standardToolNumListGridData.indexOf(e.selectedRowsData[0])];
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            // if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            //     if (self.relationDataEdited == false) {
            //         self.stnCurrentSelectedRecord = e.data;
            //         this.currentRecordIndex = this.standardToolNumListGridData.indexOf(e.data);
            //     }
            //     let dataGrid = getGridInstance(self.gridStandardListContainer);
            //     dataGrid.selectRows(self.stnCurrentSelectedRecord, false);
            //     if ((self.stnCurrentSelectedRecord.businessUnit != self.userData.businessUnit)) {
            //         self.disableDeleteButton = true;
            //     } else {
            //         self.disableDeleteButton = false;
            //     }
            // }
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);

            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' ) {
                let dataGrid = getGridInstance(this.serverLogGridContainer);
                if (e.column.dataField == 'logButton') {
                    dataGrid.selectRows(e.data);
                }
            }
        };
        return gridConfig;
    }

    getCachedModuleLogLevelValue(module) {
        let dataKey = 'logLevel_' + module + '_' + this.userData.loginId;
        if (localStorage.getItem(dataKey) === null) {
            localStorage[dataKey] = JSON.stringify(this.enums.LOGGING_LEVEL.ERROR);
        }

        return JSON.parse(localStorage[dataKey]);
    }

    setCachedModuleLogLevelValue(module, value) {
        let dataKey = 'logLevel_' + module + '_' + this.userData.loginId;
        localStorage[dataKey] = JSON.stringify(value);
    }

    refreshLogs() {
        this.getServerLogs(this.logResponse.module, this.logResponse.logLevel);
    }

    getServerLogs(moduleName, logLevel) {
        $log.info('getServerLogs ');
        let params = {
            "module":   moduleName,
            "logLevel": logLevel,
        };
        this.serverLogMaintenanceService.getServerLogs(params).then((data)=>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.logResponse = {
                    "logMsg":   data.logMsg,
                    "module":   moduleName,
                    "logLevel": logLevel
                };
                angular.element('#viewLogModal').modal('show');
            }
        });
    }

    viewLogModalHide() {
        angular.element('#viewLogModal').modal('hide');
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 500;
        editorConfig.toolbar = {};
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'vm.logResponse.messageText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    cleanup(eventType, event) {
        let doLogout = true;
        switch (eventType) {
            case "stateChange": {
                super.cleanup();
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (!super.getGoingToState().includes("app.cmtype")) {
                    this.domain.clear();
                }
                doLogout = false;
            }
                break;
        }
        return doLogout;
    }

    isModuleSelected() {
        let dataGrid = getGridInstance(this.serverLogGridContainer);
        return dataGrid.getSelectedRowsData().length > 0;
    }

    openEmailSendingModal() {
        let dataGrid = getGridInstance(this.serverLogGridContainer);
        $log.info('getServerLogs ', dataGrid);

        let selectedRows = dataGrid.getSelectedRowsData();
        let moduleLogLevelList = selectedRows.map(item => {
            return {
                "module":   item.moduleKey,
                "logLevel": item.logLevel
            };
        });

        this.currentSelectedTemplate.emailSubject = this.buildEmailSubject(moduleLogLevelList);

        let params = {
            "moduleLogLevelList": moduleLogLevelList,
            "businessUnit":       this.userData.businessUnit
        };

        this.serverLogMaintenanceService.getServerLogsForEmail(params).then((data)=>{
            if (data.message && !(data.messageType == "INFO" && data.message.includes("Success"))) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.emailAttachmentSettings.attachmentGrp = data.attachmentGrp;
                this.emailAttachmentSettings.businessUnit = data.businessUnit;
                this.emailAttachmentSettings.critAttachPk = data.critAttachPk;
                this.attachementList.add({
                    "moduleType":    "AC",
                    "businessUnit":  this.emailAttachmentSettings.businessUnit,
                    "attachmentGrp": this.emailAttachmentSettings.attachmentGrp
                });

                angular.element('#editTemplateModal').modal('show');
            }
        });
    }

    buildEmailSubject(moduleLogLevelList) {
        let subject = "TipWeb Server Logs: ";
        let modules = "";

        moduleLogLevelList.forEach(element => {
            if (modules.length > 0) {
                modules = modules + ", ";
            }
            modules = modules + element.module;
        });

        subject = subject + modules;
        return subject;
    }

    getEmailEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.toolbar.items = this.serverLogMaintenanceService.getToolBarItems();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    self.contentEdited = true;
                    self.valueChanged();
                }
            });
            angular.element(`#templateEditorContainer .dx-quill-container`).on('focusin', () => {
                self.currentFocusElement = ELEMENT_TYPE.EDITOR;
            });
        };
        editorConfig.width = '100%';
        editorConfig.bindingOptions = {
            "value":    'vm.currentSelectedTemplate.emailbody',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getAttachmentSettings() {
        this.emailAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    cancelEmailSending() {

    }

    sendEmail() {
        this.currentSelectedTemplate.businessUnit = this.userData.businessUnit;
        let attachmentInfoParams = {
            "moduleType":    "AC",
            "businessUnit":  this.emailAttachmentSettings.businessUnit,
            "attachmentGrp": this.emailAttachmentSettings.attachmentGrp
        };

        let params = {
            "emailInfo":      this.currentSelectedTemplate,
            "attachmentInfo": attachmentInfoParams
        };
        this.serverLogMaintenanceService.sendServerLogEmail(params).then(data => {
            if (data.message != "Success") {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }
}

export default ServerLogMaintenanceController;
