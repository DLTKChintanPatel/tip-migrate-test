// LINT_TAG 53AF7982C4121AAB3DE02A96B8EFC0A8306CA711C3D16C5DF5E920D28A9B6BAF
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

class securityGroupListController extends LoginIdController {
    constructor(loginIdSecurityGroupListService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginidsecuritygrouplist', dataService, loginIdDomain, loginIdSecurityGroupListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.securityGroupListService = loginIdSecurityGroupListService;
        this.domain = loginIdDomain;
        this.auditTrailGridContainer = this.enums.SECURITY_GROUP_AUDIT_TRAIL_GRID_CONTAINER;
        this.auditTrailGenericName = this.enums.SECURITY_GROUP_AUDIT_TRAIL_GENERIC_NAME;
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("securityGroupList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });


        $scope.$on('LOGIN_ID_RECORD_CHANGED', function(event,arg){
         });
    }
    
    openAllBusinessUnits(){
        this.allBusinessUnitsGridConfig = this.getGridConfigForAllBusinessUnits();
        let params = {
             loginid: this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.allBusinessUnitsData = [];
        this.securityGroupListService.getAllBusinessUnitsData(params).then(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningModal').modal('show');
            } else {
                if (data.allBusinessUnitsData) {
                    this.allBusinessUnitsData = data.allBusinessUnitsData.map(row => {
                        row.securityDesc = this.vari[0][row.securityDesc];
                        return row;
                    });
                } else {
                    this.allBusinessUnitsData = [];
                }
            }
        });
        angular.element("#customElementAllBusinessUnits").modal('show');
    }

    getGridConfigForAllBusinessUnits(){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.securityGroupListService.getAllBusinessUnitsGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false,
        };
        return gridConfig;
    }

    openAuditTrails() {
        this.auditTrailGridConfig = this.getGridConfigForAuditTrail();
        let params = {
            loginId: this.domain.currentSelectedLoginIdRecord.loginid,
            businessUnit: this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.auditTrailData = [];
        this.securityGroupListService.getAuditTrailData(params).then(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningModal').modal('show');
            } else {
                if (data.auditTrail) {
                    data.auditTrail= data.auditTrail.map(row => {
                        row.securityDesc = this.vari[0][row.securityDesc];
                        row.managePublicGridSettings = (row.managePublicGridSettings == 'T') ? true : false;
                        row.dateRevised = (new Date(row.dateRevised)).toLocaleDateString().replace(',','');
                        return row;
                    });
                    this.auditTrailData = data.auditTrail;
                } else {
                    this.auditTrailData = [];
                }
                angular.element("#customElementAuditTrail").modal('show');
            }
        });
    }

    getGridConfigForAuditTrail() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.securityGroupListService.getAuditTrailGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.auditTrailGridContainer, self.auditTrailGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.auditTrailGridContainer, self.auditTrailGenericName, self.gridConfigList, self.vari[0]);
        }
        return gridConfig;
    }
}

export default securityGroupListController;
