// LINT_TAG AD1B45A4665B7DF03DF6A204486D24708AE339E73FFE823334D04EC36750A13F
'use strict';
import $log from 'hlog';
import GridController from '../../../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

class EmailIntegrationEventViewerController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, emailIntegrationEventViewerService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('emailIntegrationEventViewer', dataService, businessUnitSetupDomain, emailIntegrationEventViewerService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.emailIntegrationEventViewerService = emailIntegrationEventViewerService;

        this.agentServer = null;
        this.eventViewerEmailRecords = [];
        this.agentServerList = [];
        this.agentInfoListEmail = {};
        this.TEmailOptions = {};
        this.scope = $scope;

        self = this;

        this.eventViewerEmailRecordGridContainer = this.enums.EVENT_VIEWER_EMAIL_RECORD_GRID_CONTAINER;
        this.eventViewerEmailRecordGenericName = this.enums.EVENT_VIEWER_EMAIL_RECORD_GENERIC_NAME;
        this.eventViewerEmailRecordGridConfig = this.getEventViewerEmailRecordGridConfig(this);
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.domain.accessType != "E") {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            this.getAgentDetailForEmail();
            this.getEmailMsg();
        });

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if (self.recordEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        } );

        this.getAgentDetailForEmail();
        this.getAgentServerList();
        this.getEmailMsg();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        agentOptionsJson["TEmailOptions.Data"] = angular.copy(this.TEmailOptions);
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.domain.currentBuRecord.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.recordEdited = false;
                    this.queryData = angular.copy(data.agentInfo);
                    this.agentInfoListEmail = angular.copy(data.agentInfo);
                    this.TEmailOptions = angular.copy(data.agentInfo.agentOptions['TEmailOptions.Data']);
                    this.OriginalTEmailOptions = angular.copy(data.agentInfo.agentOptions['TEmailOptions.Data']);
                }
            });
    }

    cancelSaving() {
        this.recordEdited = false;
        this.TEmailOptions = angular.copy(this.OriginalTEmailOptions);
        this.agentInfoListEmail = angular.copy(this.queryData);
    }

    getAgentServerList() {
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.agentServerList = data.data.agentServers;
            } else {
                this.agentServerList = [];
            }
        });
    }

    getEmailMsg() {
        let params = {
            "businessUnit": this.domain.currentBuRecord.businessUnit,
        };

        this.dataService.getEmailMsg(params).then(data => {
            this.eventViewerEmailRecords = data.data.gEmailMsg;
        });
    }

    getAgentDetailForEmail() {
        let params = {
            "businessUnit":  this.domain.currentBuRecord.businessUnit,
            "agentType":     "EMAIL",
            "interfaceType": "CRONS"
        };

        this.dataService.getAgentDetail(params).then(data => {
            if (data.data.agentInfoList && data.data.agentInfoList.length > 0) {
                this.queryData = angular.copy(data.data.agentInfoList[0]);
                this.agentInfoListEmail = angular.copy(data.data.agentInfoList[0]);
                this.TEmailOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TEmailOptions.Data']);
                this.OriginalTEmailOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TEmailOptions.Data']);
            } else {
                this.agentInfoListEmail = {};
                this.TEmailOptions = {};
            }
        });
    }

    getEventViewerEmailRecordGridConfig(self) {
        if (!self) {
            self = this;
        }
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getEventViewerEmailRecordColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedMsg = e.data;
                this.currentSelectedMsg.createdDate = this.dateToFrmtDateDetailed(e.data.enteredDate);
                this.currentSelectedMsg.sentMsgDate = this.dateToFrmtDateDetailed(e.data.sentDate);
                this.emailModalShow();
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.eventViewerEmailRecordGridContainer, self.eventViewerEmailRecordGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.eventViewerEmailRecordGridContainer, self.eventViewerEmailRecordGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    getEventViewerEmailRecordColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'msgId',
                "caption":      lang.MSG_ID,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'messageType',
                "caption":      lang.MESSAGE_TYPE,
                "allowEditing": false,
            },
            {
                "alignment":          'center',
                "dataField":          'content',
                "caption":            lang.MESSAGE_TEXT,
                "calculateCellValue": (rowData) => {
                    if (rowData && (rowData.content != null && rowData.content != undefined && rowData.content != "")) {
                        return $('<i>').html(rowData.content ? rowData.content : '').text();
                    }
                    return "";
                },
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'recipntEmailAddr',
                "caption":      lang.EMAIL_RECEIPIENT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
               //"dataField":    'ccEmailAddr',
               "calculateCellValue": (rowData) => {
                let ccText = "";
                if (rowData) {
                    ccText = rowData.ccEmailAddr ? rowData.ccEmailAddr : ""+ rowData.ccEmailAddr2 ? rowData.ccEmailAddr2 : "";
                }
                return ccText;
                },   
                "caption":      lang.CC_EMAIL_ADDR,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'enteredDate',
                "dataType":     'datetime',
                "caption":      lang.CREATED_DATE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'sentDate',
                "dataType":     'datetime',
                "caption":      lang.SENT_DATE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'rStatus',
                "caption":      lang.RECORD_STATUS,
                "allowEditing": false,
            },
            {
                "alignment":          'center',
                "calculateCellValue": (rowData) => {
                    if (rowData) {
                        return $('<i>').html(rowData.messageText ? rowData.messageText : '').text() + $('<i>').html(rowData.messageText2 ? rowData.messageText2 : '').text();
                    }
                    return "";
                },
                "caption":      lang.ERROR_MESSAGE,
                "allowEditing": false,
            }
        ];
        return columns;
    }

    emailModalShow() {
        this.modalMessageText = (this.currentSelectedMsg.content ? this.currentSelectedMsg.content : '');
        angular.element('#emailViewerModal').modal('show');
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    resendEmailMsg() {
        let params = {
            "businessUnit": this.queryData ? this.queryData.businessUnit : this.userData.businessUnit,
            "msgId":        this.currentSelectedMsg.msgId
        };
        this.dataService.resendErroredEmail(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.gEmailMsg && data.gEmailMsg[0]) {
                    let gEmailMsg = data.gEmailMsg[0];
                    angular.merge(this.currentSelectedMsg, gEmailMsg);
                }
                this.emailModalHide();
            });
    }

    emailModalHide() {
        angular.element('#emailViewerModal').modal('hide');
    }

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.TEmailOptions.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }
}

export default EmailIntegrationEventViewerController;
