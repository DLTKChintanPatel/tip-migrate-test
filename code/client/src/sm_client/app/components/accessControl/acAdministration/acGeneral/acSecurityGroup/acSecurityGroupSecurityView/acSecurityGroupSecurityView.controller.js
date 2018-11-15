// LINT_TAG 67D93D207A859B219273BB63E01009B50EDA5E3AC7BC7E3E881632837D2DAB63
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

        if(this.domain.recordEdited){
            this.createRecord();
        }
        
        let self = this;
        
        // $scope.$on('RECORD_CHANGED', function( event ){
        //     self.record = angular.copy(self.domain.currentSelectedRecord);
        // });

        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.createRecord();
        });

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.securityGroup && self.record.securityGroup != ""){
                self.saveSecurityGroup(self.record);
            }else{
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

    createRecord(){
        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedRecord = {
            securityGroup: "",
            securityDesc: "",
            itarAllowFindPartForm: "F",
            itarAllowFindProcessForm: "F",
            allowDashboardConfig: "F",
            allowProprietaryAttachments: "F",
            allowEnterpriseIdChange: "F",
            allowToReprintSerialnum: "F",
            enablePartControl: "F",
            allowPartHoldRelease: "F",
            allowCombAccessToTooltypes: "F",
            allowWoCloseVerification: "F",
            allowAmUseCriteriaStatus: "F",
            allowGtUseCriteriaStatus: "F",
            allowIpUseCriteriaStatus: "F",
            allowRiUseCriteriaStatus: "F",
            allowViewArchive: "F",
            allowQueryLbuCodeMaint: "F",
            allowModifyAltOperation: "F",
            limitUserToCurrOp: "F",
            allowDenyCaType: "F",
            allowDenyChType: "F",
            allowDenyDmType: "F",
            allowDenyNcType: "F",
            allowDenyAmType: "F",
            allowDenySprType: "F",
            RStatus: "A",
            businessUnit: this.userData.businessUnit
        }
    }
}

export default acSecurityGroupSecurityViewController;