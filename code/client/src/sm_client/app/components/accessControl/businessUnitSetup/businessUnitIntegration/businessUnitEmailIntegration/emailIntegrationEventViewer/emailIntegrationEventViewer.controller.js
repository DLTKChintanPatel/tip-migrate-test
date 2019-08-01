// LINT_TAG 25B79DEC3D840C0822ECFE20F38DCC79A61ABB5390337EA1CEB5C6EC11083626
'use strict';
import $log from 'hlog';
import GridController from '../../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

class EmailIntegrationEventViewerController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, emailIntegrationEventViewerService, $state, $stateParams, $q, $scope, $timeout) {
        super('emailIntegrationEventViewer', dataService, businessUnitSetupDomain, emailIntegrationEventViewerService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.emailIntegrationEventViewerService = emailIntegrationEventViewerService;
        this.vari = this.dataService.returnLanguage();

        this.agentServer = null;
        this.agentServerList = [ "Oracle", "Deltek" ];

        this.eventViewerEmailRecordGridContainer = this.enums.EVENT_VIEWER_EMAIL_RECORD_GRID_CONTAINER;
        this.eventViewerEmailRecordGridConfig = this.getEventViewerEmailRecordGridConfig();
    }

    getEventViewerEmailRecordGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getEventViewerEmailRecordColumns(this.vari[0]);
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
                "alignment":    'center',
                "dataField":    'messageText',
                "caption":      lang.MESSAGE_TEXT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'createdDate',
                "caption":      lang.CREATED_DATE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'sentDate',
                "caption":      lang.SENT_DATE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'recordStatus',
                "caption":      lang.RECORD_STATUS,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'errorMessage',
                "caption":      lang.ERROR_MESSAGE,
                "allowEditing": false,
            }
        ];
        return columns;
    }

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.adminLoginId = rows[0].loginId;
    }
}

export default EmailIntegrationEventViewerController;
