// LINT_TAG 13A3D32D961F92AA988B9C5DFA22EF2A08BB7C50FC44657206EFBD53C2073B9B
'use strict';
import $log from 'hlog';
import GridController from '../../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

import BusinessUnitEmailIntegrationController from '../businessUnitEmailIntegration.controller';

class EmailIntegrationEventViewerController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, emailIntegrationEventViewerService, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, businessUnitSetupDomain, emailIntegrationEventViewerService, $state, $stateParams, $q, $scope, $timeout);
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
        gridConfig.columns = this.getEventViewerEmailRecordColumns(this.vari);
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
