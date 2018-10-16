// LINT_TAG 80A6551FD08F4886252E0DBF682D51F11BDCEA59D0185A70EFDA086C6B8AE8C4
'use strict';
//import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';

class acSecurityGroupSecurityViewController extends acSecurityGroupController {
    constructor(acSecurityGroupSecurityViewService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout) {
        super('acSecurityGroupSecurityView', dataService, acsecuritygroupdomain, acSecurityGroupSecurityViewService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupSecurityViewService = acSecurityGroupSecurityViewService;
        this.userData = this.dataService.getUser().getUserData();

        if( this.domain.currentSelectedRecord ){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }else{
           this.record = {}; 
        }

        if(this.domain.recordEdited){
            this.createRecord();
        }
        
        let self = this;
        
        $scope.$on('RECORD_CHANGED', function( event ){
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });

        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.createRecord();
        });

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.securityGroup && self.record.securityGroup != ""){
                self.saveSecurityGroup(self.record);
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_SECURITY_GROUP);
                angular.element('#warningMess').modal('show');
            }
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    createRecord(){
        this.record = {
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