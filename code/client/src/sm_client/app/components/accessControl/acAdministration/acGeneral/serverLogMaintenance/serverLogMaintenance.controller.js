// LINT_TAG F819C021DC48EDA3881841E7C1350B816110A6DB1D06D05BC98DA605E50B49B1
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

import ComponentController from '../../../../components.controller';
import GridController, { getGridInstance } from '../../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class ServerLogMaintenanceController extends ComponentController {
    constructor(name, dataService, serverLogMaintenanceService, serverLogMaintenanceDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, serverLogMaintenanceDomain);

        this.scope = $scope;
        this.domain = serverLogMaintenanceDomain;
        this.dataService = dataService;
        this.serverLogMaintenanceService = serverLogMaintenanceService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.serverLogGridContainer = this.enums.SERVER_LOG_MAINTENANCE_GRID_CONTAINER;

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        this.validateUnAuthorizedAccess('ACfrmServerLogMaintenance326');

        this.prepareDataSource();
        this.loadDefaultAttachmentSettings();
        this.serverLogGridConfig = this.getGridConfig();

        this.setScreenReadOnly();
        this.initiateModal();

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

    initiateModal() {
        this.makeModalsResizableAndDraggable('viewLogModal');
    }

    makeModalsResizableAndDraggable(modalName) {
        $('#' + modalName).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#' + modalName).find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#' + modalName).on('show.bs.modal', () => {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#' + modalName).on('shown.bs.modal', () => {
            $(document).off('focusin.modal');
        });
    }

    setScreenReadOnly() {
        this.isReadOnly = lodash.get(this.userData, "menuAccessMap.ACfrmServerLogMaintenance326.accessType", 'N') == 'V';
    }

    prepareDataSource() {
        this.defaultEmailDetails();
        this.dataSource = this.serverLogMaintenanceService.getGridDataSource(this.vari[0]);
        this.dataSource = this.dataSource.map(item => {
            item.logLevel = this.getCachedModuleLogLevelValue(item.moduleKey);
            return item;
        });
    }

    defaultEmailDetails() {
        this.currentSelectedTemplate = {
            "emailTo":      "",
            "emailCc":      "",
            "emailFrom":    "",
            "emailSubject": "",
            "emailBody":    ""
        };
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
            "allowUpdating": true, // Setting up update ability for future updates when log level can be changed
        };

        // Setting up update ability for future updates when log level can be changed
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
                            { "key": this.enums.LOGGING_LEVEL.DEBUG, "value": this.enums.LOGGING_LEVEL.DEBUG },
                            { "key": this.enums.LOGGING_LEVEL.INFO, "value": this.enums.LOGGING_LEVEL.INFO },
                            { "key": this.enums.LOGGING_LEVEL.ERROR, "value": this.enums.LOGGING_LEVEL.ERROR },
                            { "key": this.enums.LOGGING_LEVEL.TRACE, "value": this.enums.LOGGING_LEVEL.TRACE },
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
        this.defaultEmailDetails();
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
            if (data.message == "NO_LOGS_FOUND_FOR_VARIED_REASONS" && data.failedModuleList.length > 0) {
                let warnMessage = this.getVariMessage(data.message) + "\n"
                    + this.getVariMessage("LIST_OF_MODULES_WITH_NO_LOGS").replace("%1%", data.failedModuleList.join(", "));

                this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (moduleLogLevelList.length > data.failedModuleList.length) {
                        this.prepareDataAndShowEmailSendingModal(data);
                    }
                });
            } else if (data.message && !(data.messageType == "INFO" && data.message.includes("Success"))) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.prepareDataAndShowEmailSendingModal(data);
            }
        });
    }

    prepareDataAndShowEmailSendingModal(data) {
        this.emailAttachmentSettings.attachmentGrp = data.attachmentGrp;
        this.emailAttachmentSettings.businessUnit = data.businessUnit;

        angular.element('#emailSendingModal').modal('show');
    }

    buildEmailSubject(moduleLogLevelList) {
        let moduleList = moduleLogLevelList.map(item => item.module);
        let modules = moduleList.join(", ");
        return this.getVariMessage("TIPQA_SERVER_LOGS_OF_MODULES").replace("%1%", modules);
    }

    getEmailEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.width = '100%';
        editorConfig.bindingOptions = {
            "value":    'vm.currentSelectedTemplate.emailBody',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadDefaultAttachmentSettings() {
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

    cancelEmailSending(skipAttachmentCancel) {
        if (skipAttachmentCancel) {
            this.callCloseEmailSendingModal();
            return;
        }

        cancelAttachmentBars([ this.emailAttachmentSettings ]).then(() => {
            this.callCloseEmailSendingModal();
        });
    }

    callCloseEmailSendingModal() {
        this.closeEmailSendingModal();
        this.loadDefaultAttachmentSettings();
    }

    closeEmailSendingModal() {
        angular.element('#emailSendingModal').modal('hide');
        if (this.emailAttachmentSettings.attachmentGrp > 0 ) {
            let attachmentInfoParams = {
                "moduleType":    "AC",
                "businessUnit":  this.emailAttachmentSettings.businessUnit,
                "attachmentGrp": this.emailAttachmentSettings.attachmentGrp
            };
            this.serverLogMaintenanceService.deleteServerLogEmailAttachments(attachmentInfoParams, true);
        }
    }

    sendEmail() {
        saveAttachmentBars([ this.emailAttachmentSettings ]).then(() => {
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

                this.cancelEmailSending(true);
            });
        });
    }

    keydownFromModal(event) {
        if (event.keyCode == 27) {
            this.cancelEmailSending();
        }
    }

    saveAttachment(attachmentGrp) {
        this.emailAttachmentSettings.attachmentGrp = attachmentGrp;
    }

    dmDocumentFindClickCancel() {
        // Dummy function to prevent console error when cancelling DM Document modal from attachment bar
    }
}

export default ServerLogMaintenanceController;
