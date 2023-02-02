// LINT_TAG B133DCD81BF7F634AC19B01C9A354103EABBAB773D2BD347479327A4C33F82AA
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openDataSegmentFindForm } from '../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';

class DmEvaluationController extends dmProcessController {
    constructor(dmEvaluationService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService, dmtypedomain) {
        super('dmEvaluation', dmEvaluationService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService, dmtypedomain);

        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmEvaluationService = dmEvaluationService;
        this.disObsoleteBtn(false);
        this.vari = this.dataService.returnLanguage();
        this.domain.sName = $state.current.name;
        //this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.timeout = $timeout;
        //this.name = name;
        this.fromState = $stateParams.fromState;
        //this.dmListService = dmListService;
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = (this.userData.restrictSupplier == null ? true : false);
        this.parentScope = $scope.$parent.$parent.vm;
        this.pivotGridConfig = null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.selectedCheckedStatus = null;
        this.repaintGrid = false;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        this.notificationService = notificationService;
        this.$compile = $compile;
        this.win = $window;
        this.additionalColumns = [];
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(this.domain.dmData);
        }

        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.setScreenViewOnly(true);
                    if (data.lockedBy != this.userData.loginId) {
                        let warningMessage = this.generateRecordLockInfoMessage(data);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.notificationService) {
                        this.notificationService.subscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                    }
                }
            }
        });
    }
}

export default DmEvaluationController;
