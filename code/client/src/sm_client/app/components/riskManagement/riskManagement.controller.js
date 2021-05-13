// LINT_TAG 1B461C898E4593E08D9881EB6DF7585EF787939DCBCC9FDA9838F935CDC9E45A

import $log from 'hlog';
import ComponentController from '../components.controller';
import lodash from 'lodash';
import { openDataSegmentFindForm } from '../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openPersonApprovalGroupModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
//import { openrskSubscriptionPrompt } from './rskSubscription/rskSubscription.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

class RiskManagementController extends ComponentController {
    constructor ( name, dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService) {
        super( name, dataService, $state, $q, $scope, riskManagementDomain);
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.domain = riskManagementDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.riskManagementService = riskManagementService;
        this.userData = this.dataService.getUser().getUserData();
        this.timeout = $timeout;
        this.BROADCAST_MESSAGES = {
            "CREATE_RSK":            'RSK_RECORD_CREATE',
            "SAVE_RSK":              'RSK_RECORD_SAVE',
            "RSK_RECORD_CHANGED":    'RSK_RECORD_CHANGED',
            "MAKE_SCREEN_VIEW_ONLY": "MAKE_SCREEN_VIEW_ONLY"
        };
        let menuAccess = this.getMenuAccess('RSKfrmRskProcess');


        if (menuAccess != 'N') {
            this.domain.userHasEditAccess = menuAccess.accessType == 'E';
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.userHasEditAccess = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.$state.go('error', { "data": this.warningMessage });
        }
        this.findFormLoaded = {};
       // this.getRskAuxiliaryData();
        this.subscribeForRecordLockNotification();
        this.nextTaskAfterApprovalGroupFindFormClickOk = ""; // this property defines the next task to be done after createRskApprovalGroup method called in this class
    }
}
export default RiskManagementController;
