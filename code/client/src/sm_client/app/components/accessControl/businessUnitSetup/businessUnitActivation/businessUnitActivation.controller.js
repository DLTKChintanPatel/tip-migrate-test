// LINT_TAG 3113C4F4503B4A390BA5EDA3BC9F0EB6FBF3403A4EBAECF52EBF441F6D767E2C
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

// import TreeListController from '../../../treeList/treeList.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openNotificationTemplateFindForm } from '../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class BusinessUnitActivationController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitActivationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitActivation', dataService, businessUnitSetupDomain, businessUnitActivationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitActivationService = businessUnitActivationService;
        // this.loadData();
        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadData();
        } );

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            self.changeState(event);
        });

        this.loadData();
    }

    loadData() {
        this.loadInit();
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
            this.setScreenAcess();
            if (!this.isNullOrUndefined(this.domain.currentBuRecord.gBusinessUnitExt)
            && this.isNullOrEmpty(this.domain.currentBuRecord.gBusinessUnitExt.sfeActionItemEmailTemplate)) {
                this.domain.currentBuRecord.gBusinessUnitExt.sfeActionItemEmailTemplate = this.enums.SFE_ACTION_ITEM_EMAIL_TEMPLATE;
            }
        } else {
            this.screenIsViewOnly = true;
        }
        if (!this.domain.currentBuRecord.escLevelLimit || this.domain.currentBuRecord.escLevelLimit < 0) {
            this.domain.currentBuRecord.escLevelLimit = 0;
        }
    }

    setScreenAcess() {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
    }

    escLevelLimitBlurred () {
        if (!this.domain.currentBuRecord.escLevelLimit || this.domain.currentBuRecord.escLevelLimit < 0) {
            this.domain.currentBuRecord.escLevelLimit = 0;
        }
        this.dataModified();
    }

    loadInit() {
        // this.agencyCodeList = [ "D","LB","LD","LH","UN","0","1","2","3","4","5","6","7","8","9"];
        this.agencyCodeList = {
            '':   "",
            "D":  "D (Code Cage)",
            "LB": "LB (ANSI TI.220)",
            "LD": "LD (DoDAAC)",
            "LH": "LH (EHIBCC)",
            "UN": "UN (DUNS)",
            "0":  "0 (EAN.UCC)",
            "1":  "1 (EAN.UCC)",
            "2":  "2 (EAN.UCC)",
            "3":  "3 (EAN.UCC)",
            "4":  "4 (EAN.UCC)",
            "5":  "5 (EAN.UCC)",
            "6":  "6 (EAN.UCC)",
            "7":  "7 (EAN.UCC)",
            "8":  "8 (EAN.UCC)",
            "9":  "9 (EAN.UCC)"
        };

        if (this.domain.currentBuRecord) {
            if (this.domain.currentBuRecord.buIsMasterBu && this.domain.currentBuRecord.buIsMasterBu == "T") {
                this.currentBuType = "MASTER";
            } else if (this.domain.currentBuRecord.parentBu && this.domain.currentBuRecord.parentBu != null && this.domain.currentBuRecord.parentBu != "") {
                this.currentBuType = "CHILD";
            } else {
                this.currentBuType = "STANDALONE";
            }
        }
    }

    timeChargingModified() {
        if (this.domain.currentBuRecord.activateTimeCharging != 'T') {
            this.domain.currentBuRecord.allowMultiTime = 'F';
            this.domain.currentBuRecord.allowClockMultipleOp = 'F';
            this.domain.currentBuRecord.gBusinessUnitExt.sendLaborChargingDataExt = 'F';
        }
        this.dataModified();
    }

    showClockWarningMessage() {
        if (this.domain.currentBuRecord.allowClockMultipleOp == 'T') {
            this.messageDialogBoxService.show(this.vari[0].ACTIVATE_MULTI_CLOCK_WARNING, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.domain.currentBuRecord.allowClockMultipleOp = 'F';
                    } else if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.dataModified();
                    }
                });
        }
    }

    //Find Form Start
    openApprovalGroupFindForm(modalType) {
        this.modalType = modalType;
        if (modalType == 'APPROVAL_FIND_FORM') {
            openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true);
        } else if (modalType == 'ESC_LIMIT_EXC_CONTACT') {
            openPersonApprovalGroupModal(this, "ESC_LIMIT_EXC_CONTACT", false);
        }
    }

    approvalGroupClickOk(selectedRowData) {
        if (this.modalType == 'APPROVAL_FIND_FORM') {
            if (selectedRowData && selectedRowData.apprGrp) {
                this.domain.currentBuRecord.approvalGroup = selectedRowData.apprGrp;
                this.dataModified();
            }
        } else if (this.modalType == 'ESC_LIMIT_EXC_CONTACT') {
            this.domain.currentBuRecord.escLimitExcContact = selectedRowData;
            this.dataModified();
        }
    }

    controlInspectionsAtMbuModified() {
        this.domain.isControlInspectionsAtMbuModified = true;
        this.dataModified();
    }
    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'SFE', this.enums.SFE_ACTION_ITEM_EMAIL_TEMPLATE);
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentBuRecord.gBusinessUnitExt.sfeActionItemEmailTemplate = template.description;
            this.dataModified();
        }
    }
}

export default BusinessUnitActivationController;
