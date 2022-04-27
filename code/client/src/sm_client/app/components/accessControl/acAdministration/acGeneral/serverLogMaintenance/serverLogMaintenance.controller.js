// LINT_TAG F446840349EB601A22EF19189D6E2CA23B8BAAA1F3AD8E0A555FA2806AFDB273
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
        this.serverLogGridConfig = this.getGridConfig(this);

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
        this.dataSource = [ {
            "module":    this.vari[0].ACCESS_CONTROL,
            "moduleKey": this.vari[0].AC_MODULE,
            "logButton": ""
        },
        {
            "module":    this.vari[0].NONCONFORMANCE,
            "moduleKey": this.vari[0].NC_ABBR,
            "logButton": ""
        } ];

        this.attachementList = new Set();
        this.dataSource = this.serverLogMaintenanceService.getGridDataSource(this.vari[0]);
        this.dataSource = this.dataSource.map(item => {
            item.loglevel = this.getCachedModuleLogLevelValue(item.moduleKey);
            return item;
        });
    }

    getGridConfig(self) {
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
                if ( col.dataField === 'loglevel' ) {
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
                        container.append(options.data.loglevel);
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "loglevel") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.setValue(args.value);
                    self.setCachedModuleLogLevelValue(e.row.data.moduleKey, args.value);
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
        this.getServerLogs(this.logResponse.module, this.logResponse.loglevel);
    }

    getServerLogs(moduleName, loglevel) {
        $log.info('getServerLogs ');
        let params = {
            "module":   moduleName,
            "loglevel": loglevel,
        };
        this.serverLogMaintenanceService.getServerLogs(params).then((data)=>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.logResponse = {
                    "logMsg":   data.logMsg,
                    "module":   moduleName,
                    "loglevel": loglevel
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

    openEmailSendingModal() {
        let dataGrid = getGridInstance(this.serverLogGridContainer);
        $log.info('getServerLogs ', dataGrid);

        let selectedRows = dataGrid.getSelectedRowsData();
        let moduleLogLevelList = selectedRows.map(item => {
            return {
                "module":   item.module,
                "loglevel": item.loglevel
            };
        });

        let params = {
            "moduleLogLevelList": moduleLogLevelList
        };

        this.serverLogMaintenanceService.getServerLogsForEmail(params).then((data)=>{
            if (data.message) {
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

    getEmailEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.toolbar.items = this.serverLogMaintenanceService.getToolBarItems();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.contentEdited = true;
                    self.valueChanged();
                }
            });
            angular.element(`#templateEditorContainer .dx-quill-container`).on('focusin', function () {
                self.currentFocusElement = ELEMENT_TYPE.EDITOR;
            });
        };
        editorConfig.width = '100%';
        editorConfig.bindingOptions = {
            "value":    'vm.currentSelectedTemplate.content',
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
}

export default ServerLogMaintenanceController;
