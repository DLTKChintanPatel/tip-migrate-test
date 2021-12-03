// LINT_TAG 2929BBF73B0493E50399BC6EA1FD6A652CC66A0598259583420119A970DCAEEE
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkShiftFindForm } from '../../../common/workShiftFindForm/workShiftFindForm.controller';
import { openPersonnelTitleFindForm } from '../../../common/personnelTitleFindForm/personnelTitleFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';

class CurrentBusinessUnitController extends LoginIdController {
    constructor(currentBusinessUnitService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('currentBusinessUnit', dataService, loginIdDomain, currentBusinessUnitService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.currentBusinessUnitService = currentBusinessUnitService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        var self = this;

        this.setMenuItemAccess("ACtsAccessControlPrivileges319");
        if (this.userData.menuAccessMap.ACtsAccessControlPrivileges319.accessType == "E" && this.domain.acPwAdmin && this.domain.acPwAdmin.alwFullOrLimitedLoginEdit == 0) {
            this.isScreenReadOnly = false;
        } else {
            this.isScreenReadOnly = true;
        }
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");

        $scope.$on('CANCEL_EDIT_MODE', function(event, arg) {
            if (!self.domain.currentSelectedLoginIdDetail.loginid || self.domain.currentSelectedLoginIdRecord.loginid != self.domain.currentSelectedLoginIdDetail.loginid) {
                self.loadLoginIdDetails();
            }
        });

        $scope.$on('LOGIN_ID_RECORD_CHANGED', function(event, arg) {
            self.loadLoginIdDetails();
        });

        if (!this.domain.currentSelectedLoginIdDetail.loginid || this.domain.currentSelectedLoginIdRecord.loginid != this.domain.currentSelectedLoginIdDetail.loginid) {
            this.loadLoginIdDetails();
        }

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info("currentBusinessUnit tip:logout");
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

    currentBusinessUnitAuditTrail() {
        if (this.domain.currentSelectedLoginIdDetail.loginid) {
            let self = this;
            this.currentBusinessUnitAuditTrailListGridContainer = this.enums.CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GRID_CONTAINER;
            this.currentBusinessUnitAuditTrailListGenericName = this.enums.CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GENERIC_NAME;
            this.currentBusinessUnitAuditTrailGridCanEdit = false;
            this.currentBusinessUnitAuditTrailGridData = [];
            this.qyeryButton = false;
            let params = {
                "loginid": this.domain.currentSelectedLoginIdDetail.loginid
            };
            angular.element("#currentBusinessUnitAuditTrailModal").modal("show");
            this.currentBusinessUnitService.getCurrentBusinessUnitAuditTrail(params).then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    angular.element("#currentBusinessUnitAuditTrailModal").modal("hide");
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.currentBusinessUnitAuditTrailListGridConfig = self.getCurrentBusinessUnitAuditTrailGridConfig(self);
                    if (data.acIdsBumAuditList) {
                        self.currentBusinessUnitAuditTrailGridData = data.acIdsBumAuditList;
                    } else {
                        self.currentBusinessUnitAuditTrailGridData = [];
                    }
                }
            });
        }
    }

    getCurrentBusinessUnitAuditTrailGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.currentBusinessUnitService.getCurrentBusinessUnitAuditTrailGridColumns(self.vari[0]);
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
        gridConfig.stateStoring = initGridStateStoring( self, self.currentBusinessUnitAuditTrailListGridContainer, self.currentBusinessUnitAuditTrailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.currentBusinessUnitAuditTrailListGridContainer, self.currentBusinessUnitAuditTrailListGenericName, self.currentBusinessUnitAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( self.currentBusinessUnitAuditTrailGridData.length > 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };

        return gridConfig;
    }

    changeWorkShift() {

    }

    currentBusinessUnitDataChanged() {
        if (!this.domain.currentBusinessUnitDetail.businessUnit) {
            let newCurrentBusinessUnit = this.createNewBusinessUnit();
            for (var property in this.domain.currentBusinessUnitDetail) {
                if (this.domain.currentBusinessUnitDetail.hasOwnProperty(property)) {
                    newCurrentBusinessUnit[property] = this.domain.currentBusinessUnitDetail[property];
                }
            }
            this.domain.currentBusinessUnitDetail = newCurrentBusinessUnit;
        }
        this.domain.currentBusinessUnitDataModified = true;
        this.dataModified();
    }

    commentTextUpdated() {
        this.currentBusinessUnitDataChanged();
        this.domain.currentBusinessUnitDetail.commentTextUpdated = true;
    }

    allBusinessUnit() {
        let self = this;
        this.allBusinessUnitGridCanEdit = false;
        this.allBusinessUnitListGridContainer = this.enums.ALL_BUSINESS_UNIT_LIST_GRID_CONTAINER;
        this.allBusinessUnitListGridGenericName = this.enums.ALL_BUSINESS_UNIT_LIST_GRID_GENERIC_NAME;
        this.allBusinessUnitGridData = [];
        this.allBusinessUnitGridConfig = this.getAllBusinessUnitGridConfirg();

        let params = {
            "loginid": this.domain.currentSelectedLoginIdDetail.loginid
        };
        angular.element('#allBusinessUnitModal').modal('show');
        this.currentBusinessUnitService.getAllBusinessUnits(params).then(data => {
            if (data.message) {
                let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                angular.element('#allBusinessUnitModal').modal('hide');
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.allBusinessUnitGridData = data.businessUnitList ? data.businessUnitList : [];
            }
        });
    }

    getAllBusinessUnitGridConfirg() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.currentBusinessUnitService.getAllBusinessUnitGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        return gridConfig;
    }

    openDepartmentFindForm() {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].deptNumber) {
            this.domain.currentBusinessUnitDetail.deptNum = selectedRow[0].deptNumber;
            this.domain.currentBusinessUnitDetail.deptNumDescription = selectedRow[0].deptName;
            this.currentBusinessUnitDataChanged();
        }
    }

    openLoginIdForm() {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRoe) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRoe && selectedRoe[0].loginId) {
            this.domain.currentBusinessUnitDetail.supervisor = selectedRoe[0].loginId;
            this.domain.currentBusinessUnitDetail.supervisorFirstName = selectedRoe[0].firstName;
            this.domain.currentBusinessUnitDetail.supervisroLastName = selectedRoe[0].lastName;
            this.currentBusinessUnitDataChanged();
        }
    }

    openPersonnelTitleFindForm() {
        angular.element('#personnelTitleQuery').modal('show');
        openPersonnelTitleFindForm(this);
    }

    personnelTitleFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.currentBusinessUnitDetail.personnelTitle = selectedRows[0].personnelTitle;
            this.domain.currentBusinessUnitDetail.personnelTitleDescription = selectedRows[0].personnelTitleDesc;
            this.currentBusinessUnitDataChanged();
        }
        angular.element('#personnelTitleQuery').modal('hide');
    }

    openWorkShiftForm() {
        angular.element("#workShiftFind").modal("show");
        openWorkShiftFindForm(this);
    }

    workShiftFindFormGridClickOK(selectedRow) {
        angular.element('#workShiftFind').modal('hide');
        if (selectedRow && selectedRow[0].workShift) {
            this.domain.currentBusinessUnitDetail.workShift = selectedRow[0].workShift;
            this.domain.currentBusinessUnitDetail.workShiftDescription = selectedRow[0].workShiftDesc;
            this.currentBusinessUnitDataChanged();
        }
    }

    openCustomerFindForm() {
        angular.element("#customerQuery").modal("show");
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element("#customerQuery").modal("hide");
        if (selectedRow && selectedRow[0].customer) {
            this.domain.currentBusinessUnitDetail.restrictCustomer = selectedRow[0].customer;
            this.domain.currentBusinessUnitDetail.restrictCustomerName = selectedRow[0].customerName;
            this.currentBusinessUnitDataChanged();
        }
    }

    buAccessChange() {
        if (this.domain.currentSelectedLoginIdRecord.dfltBusinessUnit == this.domain.currentBusinessUnitDetail.businessUnit) {
            let warningMessage = this.vari[0].CHANGE_DEFAULT_BU_FIRST;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.domain.currentBusinessUnitDetail.allowBuAccessValue = true;
            $("#buAccessCheck").dxCheckBox({
                "value": true
            });
        } else {
            this.currentBusinessUnitDataChanged();
        }
    }
}

export default CurrentBusinessUnitController;
