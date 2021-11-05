// LINT_TAG B399D824F250384367D111A5E6508CE9449BAD4199CA85E3833A1E6EB7567DDA
'use strict';
//import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';

class acSecurityGroupSecurityViewController extends acSecurityGroupController {
    constructor(acSecurityGroupSecurityViewService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('acSecurityGroupSecurityView', dataService, acsecuritygroupdomain, acSecurityGroupSecurityViewService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupSecurityViewService = acSecurityGroupSecurityViewService;
        this.userData = this.dataService.getUser().getUserData();
        this.gSetup = this.dataService.getGSetup();

        if (this.domain.recordEdited) {
            this.createRecord();
        }

        super.activate();

        let self = this;

        // $scope.$on('RECORD_CHANGED', function( event ){
        //     self.record = angular.copy(self.domain.currentSelectedRecord);
        // });

        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.createRecord();
        });

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.domain.currentSelectedRecord.securityGroup && self.domain.currentSelectedRecord.securityGroup != "") {
                self.saveSecurityGroup(self.domain.currentSelectedRecord);
            } else {
                let warningMessage = self.vari[0].ENTER_SECURITY_GROUP;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    createRecord() {
        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedRecord = {
            "securityGroup":               "",
            "securityDesc":                "",
            "itarAllowFindPartForm":       "T",
            "itarAllowFindProcessForm":    "T",
            "allowDashboardConfig":        "F",
            "allowProprietaryAttachments": "F",
            "allowEnterpriseIdChange":     "F",
            "allowToReprintSerialnum":     "F",
            "enablePartControl":           "F",
            "allowPartHoldRelease":        "F",
            "allowCombAccessToTooltypes":  "F",
            "allowWoCloseVerification":    "T",
            "allowAmUseCriteriaStatus":    "F",
            "allowGtUseCriteriaStatus":    "F",
            "allowIpUseCriteriaStatus":    "F",
            "allowRiUseCriteriaStatus":    "F",
            "allowViewArchive":            "F",
            "allowQueryLbuCodeMaint":      "F",
            "allowModifyAltOperation":     "T",
            "limitUserToCurrOp":           "T",
            "allowDenyCaType":             "D",
            "allowDenyChType":             "D",
            "allowDenyDmType":             "D",
            "allowDenyNcType":             "D",
            "allowDenyAmType":             "D",
            "allowDenySprType":            "D",
            "RStatus":                     "A",
            "performSkillOverride":        "F",
            "allowAcAuditTrail":           "T",
            "allowAcLabelPrint":           "T",
            "viewOnlySecurityGroup":       "T",
            "businessUnit":                this.userData.businessUnit,
            "allowFreeformToUser":         "F",
            "allowDenyApqType":            "D",
            "allowDenyCmType":             "D",
            "denyAppAccess":               "F",
            "allowShowSqlForReport":       "F",
            "allowDenyRskType":            "D"
        };
    }
}

export default acSecurityGroupSecurityViewController;