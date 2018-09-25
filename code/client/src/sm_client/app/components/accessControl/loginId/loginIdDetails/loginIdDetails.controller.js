// LINT_TAG 16D95896E1DAC0983604EC1223A9DB3E7457F8E603C5A07B5B911100D156DB46
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openCountryCodeFindForm } from '../../../common/countryCodeFindForm/countryCodeFindForm.controller';

class LoginIdDetailsController extends LoginIdController {
    constructor(loginIdDetailsService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginIdDetails', dataService, loginIdDomain, loginIdDetailsService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.loginIdDetailsService = loginIdDetailsService;
        this.parentScope = $scope.$parent.$parent.vm;

        this.loginIdCountryCodeListGridContainer = this.enums.LOGIN_ID_COUNTRY_CODE_LIST_GRID_CONTAINER;
        this.loginIdCountryCodeListGenericName = this.enums.LOGIN_ID_COUNTRY_CODE_LIST_GENERIC_NAME;
        this.loginIdCountryCodeGridCanEdit = true;
        this.domain.currentSelectedLoginIdDetail = {};
        this.loginIdCountryCodeGridData = [];
        this.loadLoginIdDetails();
        var self = this;

        $scope.$on('CANCEL_EDIT_MODE', function(event,arg){
            self.domain.currentSelectedLoginIdDetail = angular.copy( self.domain.preserveCurrentSelectedLoginIdDetail );
        });
        $scope.$on('LOAD_DATA_AGAIN', function(event,arg){
            self.loadLoginIdDetails();
        });

        $scope.$on( 'tip:logout', () => {
            $log.info("loginIdDetails tip:logout");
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

    }

    loadLoginIdDetails() {
        if(this.domain.isCreatingNew == false && this.domain.currentSelectedLoginIdRecord && this.domain.currentSelectedLoginIdRecord.loginid) {
            this.domain.addedCountryCodeList = [];
            this.domain.deletedCountryCodeList = [];
            let params = {
                loginid: this.domain.currentSelectedLoginIdRecord.loginid
            }
    
            let self = this;
            this.loginIdDetailsService.getLoginIdData(params).then(data => {
                if(data.message) {
    
                } else {
                    self.domain.currentSelectedLoginIdDetail = data.acIds;
                    self.convertLoginIdDetailsData(self);
                    self.domain.preserveCurrentSelectedLoginIdDetail = angular.copy(self.domain.currentSelectedLoginIdDetail);
                    self.loadLoginIdCommentText(self);
                    self.loginIdCountryCodeGridData = data.countryCodeList;
                    self.loginIdCountryCodeGridConfig = self.getCountryCodeGridConfig(self);
                }
            });
        }
    }

    getCountryCodeGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdDetailsService.getCountryCodeColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 245
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( self.loginIdCountryCodeGridData.length > 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdCountryCodeListGridContainer, self.loginIdCountryCodeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdCountryCodeListGridContainer, self.loginIdCountryCodeListGenericName, self.loginIdCountryCodeGridConfig, self.vari[0], self.qyeryButton);
        }

        return gridConfig;
    }

    modifyPasswordOpen() {
        this.modifyPassword = {
            loginId: this.userData.loginId,
            password: "",
            newpassword: "",
            confirmpassword: "",
            chgPwNextLogin: false,
            loginIdToChangePassword: this.domain.currentSelectedLoginIdDetail.loginid
        }
        angular.element("#modifyPassword").modal("show");
    }

    changePassword() {
        let self = this;
        this.modifyPassword.chgPwNextLogin = this.modifyPassword.chgPwNextLogin == true ? 'T' : 'F';
        this.dataService.changeOtherPassword(this.modifyPassword).then(result => {
            let message = result.data.message;
            console.log(message);
            if (message == "SUCCESS") {
                angular.element('#modifyPassword').modal('hide');
                angular.element('#successUpdate').modal('show');
            } else {
                if (message) {
                    self.error = self.vari[0][message];
                }
                angular.element('#modifyPassword').modal('hide');
                angular.element('#pwChangeFailed').modal('show');
            }
        });
    }

    countryCodeAuditTrail() {
        if(this.domain.currentSelectedLoginIdDetail.loginid) {
            let self = this;
            this.loginIdCountryCodeAuditTrailListGridContainer = this.enums.LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GRID_CONTAINER;
            this.loginIdCountryCodeAuditTrailListGenericName = this.enums.LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GENERIC_NAME;
            this.loginIdCountryCodeAuditTrailGridCanEdit = false;
            this.loginIdCountryCodeAuditTrailGridData = [];
            this.qyeryButton = false;
            let params = {
                loginid: this.domain.currentSelectedLoginIdDetail.loginid
            }
            angular.element("#loginIdCountryCodeAuditTrailModal").modal("show");
            this.loginIdDetailsService.getLoginIdCountryCodeAuditTrail(params).then(data => {
                if(data.message) {
                    self.warningMessage = data.message;
                    angular.element("#loginIdCountryCodeAuditTrailModal").modal("hide");
                    angular.element("#loginIdDetailsWarningModal").modal("show");
                } else {
                    self.loginIdCountryCodeAuditTrailListGridConfig = self.getCountryCodeAuditTrailGridConfig(self);
                    if(data.acIdCountryCodeRelAuditList) {
                        self.loginIdCountryCodeAuditTrailGridData = data.acIdCountryCodeRelAuditList;
                    } else {
                        self.loginIdCountryCodeAuditTrailGridData = [];
                    }
                }
            })
        }
    }

    loginIdAuditTrail() {
        if(this.domain.currentSelectedLoginIdDetail.loginid) {
            let self = this;
            this.loginIdAuditTrailListGridContainer = this.enums.LOGIN_ID_AUDIT_TRAIL_LIST_GRID_CONTAINER;
            this.loginIdAuditTrailListGenericName = this.enums.LOGIN_ID_AUDIT_TRAIL_LIST_GENERIC_NAME;
            this.loginIdAuditTrailGridCanEdit = false;
            this.loginIdAuditTrailGridData = [];
            this.qyeryButton = false;
            let params = {
                loginid: this.domain.currentSelectedLoginIdDetail.loginid
            }
            angular.element("#loginIdAuditTrailModal").modal("show");
            this.loginIdDetailsService.getLoginIdAuditTrail(params).then(data => {
                if(data.message) {
                    self.warningMessage = data.message;
                    angular.element("#loginIdAuditTrailModal").modal("hide");
                    angular.element("#loginIdDetailsWarningModal").modal("show");
                } else {
                    self.loginIdAuditTrailListGridConfig = self.getLoginIdAuditTrailGridConfig(self);
                    if(data.acIdsAuditList) {
                        self.loginIdAuditTrailGridData = data.acIdsAuditList;
                    } else {
                        self.loginIdAuditTrailGridData = [];
                    }
                }
            })
        }
    }

    createNewCountryCode() {
        angular.element('#countryCodeQuery').modal('show');
        openCountryCodeFindForm(this);
    }

    countryCodeFindFormGridClickOK(selectedRow) {
        angular.element( '#countryCodeQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow[0].countryCode){
            let countryCodeItem = selectedRow[0];
            if(this.loginIdCountryCodeGridData.filter(data => data.countryCode === countryCodeItem.countryCode).length > 0) {
                this.warningMessage = this.vari[0].DUPLICATE_COUNTRY_CODE_EXISTS;
                angular.element("#loginIdDetailsWarningModal").modal("show");
            } else {
                let index = this.domain.deletedCountryCodeList.findIndex(item => item.countryCode === countryCodeItem.countryCode);
                if(index > -1) {
                    this.domain.deletedCountryCodeList.splice(index, 1);
                } else {
                    this.domain.addedCountryCodeList.push(countryCodeItem);
                }
                this.loginIdCountryCodeGridData.push(countryCodeItem);
                this.dataModified();
            }
        }
    }

    deleteCountryCode() {
        let dataGrid = getGridInstance(this.loginIdCountryCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        let index = this.domain.addedCountryCodeList.findIndex(item => item.countryCode === selectedRows[0].countryCode);
        if(index > -1)  {
            this.domain.addedCountryCodeList.splice(index, 1);
        } else {
            this.domain.deletedCountryCodeList.push(selectedRows[0]);
        }
        index = this.loginIdCountryCodeGridData.findIndex(item => item.countryCode === selectedRows[0].countryCode);
        this.loginIdCountryCodeGridData.splice(index, 1);
        this.dataModified();
    }

    saveCountryCodeData() {

    }

    cancelCountryCodeData() {

    }

    commentTextUpdated() {
        this.domain.currentSelectedLoginIdDetail.acIdsCommentTextUpdated = true;
        this.dataModified();
    }

    showClearFailedLoginConfirmation() {
        angular.element("#clearFailedLoginWarning").modal("show");
    }

    clearFailedLoginCount() {
        let params = {
            loginid: this.domain.currentSelectedLoginIdDetail.loginid
        }
        let self = this;
        this.loginIdDetailsService.clearFailedLoginCount(params).then(data => {
            if(data.success) {
                self.domain.currentSelectedLoginIdDetail.failedLogins = 0;
            } else {
                self.warningMessage = data.message;
                angular.element("#loginIdDetailsWarningModal").modal("show");
            }
        })
    }

    getCountryCodeAuditTrailGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.loginIdDetailsService.getCountryCodeAuditTrailGridColumns( self.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = initGridStateStoring( self, self.loginIdCountryCodeAuditTrailListGridContainer, self.loginIdCountryCodeAuditTrailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.loginIdCountryCodeAuditTrailListGridContainer, self.loginIdCountryCodeAuditTrailListGenericName, self.loginIdCountryCodeAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( self.loginIdCountryCodeAuditTrailGridData.length > 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };

        return gridConfig;
    }

    getLoginIdAuditTrailGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.loginIdDetailsService.getLoginIdAuditTrailGridColumns( self.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = initGridStateStoring( self, self.loginIdAuditTrailListGridContainer, self.loginIdAuditTrailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.loginIdAuditTrailListGridContainer, self.loginIdAuditTrailListGenericName, self.loginIdAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( self.loginIdAuditTrailGridData.length > 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };

        return gridConfig;
    }
}

export default LoginIdDetailsController;
