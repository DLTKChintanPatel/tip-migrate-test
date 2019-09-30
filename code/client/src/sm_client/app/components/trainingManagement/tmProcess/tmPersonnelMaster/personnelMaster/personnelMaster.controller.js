// LINT_TAG FF01CF7EC93ADA3841E522DFC540964F613BA4268BA29F83AEE9F48C1E32C8A9
'use strict';
import TmPersonnelMasterController from '../tmPersonnelMaster.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from './../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openPersonnelTypeFindForm } from '../../../../common/personnelTypeFindForm/personnelTypeFindForm.controller';
import { openPersonnelClassFindForm } from '../../../../common/personnelClassFindForm/personnelClassFindForm.controller';

class PersonnelMasterController extends TmPersonnelMasterController {
    constructor ( personnelMasterService, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'personnelMaster', dataService, tmpersonnelmasterdomain, personnelMasterService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.personnelMasterService = personnelMasterService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmpersonnelmasterdomain;
        this.warningMessOkClickAction = null;
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.personnelMasterListData = angular.copy(this.domain.currentSelectedRecord.tmpersonnelJobDTO);
            this.convertDate(this.record);
            // $("#commentsText").attr("contenteditable", !this.isScreenReadOnly());
        }

        if (this.domain.recordEdited) {
            this.record = {
            };
        }

        if (this.domain.newRecord) {
            this.record = {
                "businessUnit":   this.userData.businessUnit,
                "RStatus":        "A",
                "validDl":        "F",
                "devPlanCreated": "F",
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            // $("#commentsText").attr("contenteditable", !self.isScreenReadOnly());
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if ( self.record.personnelId && self.record.personnelId.length > 0) {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0]['PLEASE_ENTER_A_VALID_PERSONNEL_ID'];
                angular.element('#warningMessTmClass').modal('show');
            }
        } );
        $scope.$on( 'ERROR_ON_SAVE', function ( event, arg ) {
            self.warningMessage = self.vari[0][arg];
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.record);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit":   self.userData.businessUnit,
                "RStatus":        "A",
                "validDl":        "F",
                "devPlanCreated": "F",
            };
            // $("#commentsText").attr("contenteditable", !self.isScreenReadOnly());
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.record);
        } );
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessTmClass').modal('show');
            }
        } );
    }

    convertDate(record) {
        this.record.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
        this.record.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
    }

    valChanged () {
        this.domain.setCurrentModified();
    }

    loginIdValModified() {
        this.domain.loginIdModified = true;
        this.domain.recordIsEdited();
    }

    openLoginIdFindFormModal() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        this.record.loginid = rowData[0].loginId;
        // this.loginIdModified();
        this.domain.loginIdModified = true;
        this.domain.recordIsEdited();
    }

    openWorkCenterFindFormModal() {
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(workCenterRec) {
        if (workCenterRec) {
            this.record.workCenter = workCenterRec.workCenter;
            this.domain.recordIsEdited();
        }
    }

    openPersonnelTypeFindFormModal() {
        angular.element('#personnelTypeQueryModal').modal('show');
        openPersonnelTypeFindForm(this);
    }

    personnelTypeFindFormGridClickOK(selectedRows) {
        angular.element('#personnelTypeQueryModal').modal('hide');
        if (selectedRows && selectedRows[0]) {
            this.record.personnelType = selectedRows[0].personnelType;
            this.domain.recordIsEdited();
        }
    }

    openPersonnelClassFindFormModal() {
        angular.element('#personnelClassQueryModal').modal('show');
        openPersonnelClassFindForm(this);
    }

    personnelClassFindFormGridClickOK(selectedRows) {
        angular.element('#personnelClassQueryModal').modal('hide');
        if (selectedRows && selectedRows[0]) {
            this.record.personnelClass = selectedRows[0].personnelClass;
            this.domain.recordIsEdited();
        }
    }

    auditTrailBtnClicked() {
        this.scope.$emit("OPEN_AUDIT_TRAIL");
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.recordIsEdited();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.record.commentsText',
            "readOnly": 'vm.isScreenReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default PersonnelMasterController;
