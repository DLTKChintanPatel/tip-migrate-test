// LINT_TAG A7E8DA80C7F42EED1072C726812DFF5AE18A44D1E156732FAF436D64C353FE98
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';

import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class BusinessUnitIntegrationController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitIntegration', dataService, businessUnitSetupDomain, businessUnitIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitIntegrationService = businessUnitIntegrationService;
        // this.initAttachmentBars();
        this.loadData();

        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            // self.initAttachmentBars();
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            // self.initAttachmentBars();
            self.loadData();
        } );

        this.contractTypeArray = [ "O", "L", "V" ];
        this.limitArray = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
    }

    // initAttachmentBars () {
    //     this.homeScreenCommentsAttachSettings = {
    //         "isViewOnly":          true,
    //         "moduleType":          "AC",
    //         "canInsertAttachment": true,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false
    //     };

    //     this.setupAttachBars( this.homeScreenCommentsAttachSettings );
    //     this.homeScreenCommentsAttachSettings.businessUnit = this.domain.currentBuRecord.businessUnit;
    //     this.homeScreenCommentsAttachSettings.canInsertAttachment = this.domain.currentBuRecord.attachmentInsert == "T";
    //     this.homeScreenCommentsAttachSettings.canShowProprietary = this.domain.currentBuRecord.proprietaryAttachments == "T";
    // }

    loadData() {
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
            // this.homeScreenCommentsAttachSettings.attachmentGrp = this.domain.currentBuRecord.attachGrpComments
            // this.getCommentText();
            this.setScreenAcess();
        } else {
            this.screenIsViewOnly = true;
        }
    }

    setScreenAcess() {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
    }

    showWarningMessage() {
        if (this.domain.currentBuRecord.activateSnSpecialChars == 'T') {
            this.warningMessage = this.vari[0].SPECIAL_CHARACTER_CHANGE_WARNING;
            angular.element("#businessIntegrationWarningModal").modal("show");
        }
    }

    //Find Form Start
    openLoginIdFind() {
        if (!this.screenIsViewOnly) {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
        }
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows && rows.length > 0) {
            this.domain.currentBuRecord.adminEmailLoginid = rows[0].loginId;
            this.dataModified();
        }
    }

    openSkillLevelFindFormModal() {
        angular.element("#skillLevelQuery").modal("show");
        openSkillLevelFindForm(this);
    }

    skillLevelFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            this.domain.currentBuRecord.skillLevelWoClose = selectedRowData.skillLevel;
            this.dataModified();
        }
    }
}

export default BusinessUnitIntegrationController;
