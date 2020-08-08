// LINT_TAG 20106158306AE8E1E98BF847BF7EFB637BBFC3F8A0DBC2A0B34BE01E7E8CA573
'use strict';
import TmPersonnelMasterController from '../tmPersonnelMaster.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from './../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openPersonnelTypeFindForm } from '../../../../common/personnelTypeFindForm/personnelTypeFindForm.controller';
import { openPersonnelClassFindForm } from '../../../../common/personnelClassFindForm/personnelClassFindForm.controller';
import { showInfoDrilldown } from '../../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class PersonnelMasterController extends TmPersonnelMasterController {
    constructor ( personnelMasterService, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'personnelMaster', dataService, tmpersonnelmasterdomain, personnelMasterService, $state, $stateParams, $q, $scope, $compile, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.personnelMasterService = personnelMasterService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmpersonnelmasterdomain;
        this.warningMessOkClickAction = null;
        this.record = {};
        this.findFormLoaded = {};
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
            self.convertDate(self.record);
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
            this.scope.$apply();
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
            this.scope.$apply();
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
        this.record.dateAssessed = this.frmtDateToDate(record.dateAssessed);
        this.record.dateHired = this.frmtDateToDate(record.dateHired);
        this.record.nextAssessmentDate = this.frmtDateToDate(record.nextAssessmentDate);
        this.record.dateAssigned = this.frmtDateToDate(record.dateAssigned);
        this.record.dateModified = this.dateToFrmtDateDetailedCorrectHours( record.dateModified );
    }

    valChanged () {
        this.domain.setCurrentModified();
    }

    loginIdValModified() {
        this.domain.loginIdModified = true;
        this.domain.recordIsEdited();
    }

    openLoginIdFindFormModal() {
        this.findFormLoaded.tiploginidfindform = true;
        this.timeout(() => {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }
    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        this.record.loginid = rowData[0].loginId;
        // this.loginIdModified();
        this.domain.loginIdModified = true;
        this.domain.recordIsEdited();
    }

    openWorkCenterFindFormModal() {
        this.findFormLoaded.tipworkcenterfind = true;
        this.timeout(() => {
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(workCenterRec) {
        if (workCenterRec) {
            this.record.workCenter = workCenterRec.workCenter;
            this.domain.recordIsEdited();
        }
    }

    openPersonnelTypeFindFormModal() {
        this.findFormLoaded.tippersonneltypefindform = true;
        this.timeout(() => {
            angular.element('#personnelTypeQueryModal').modal('show');
            openPersonnelTypeFindForm(this);
        }, 0);
    }

    personnelTypeFindFormGridClickOK(selectedRows) {
        angular.element('#personnelTypeQueryModal').modal('hide');
        if (selectedRows && selectedRows[0]) {
            this.record.personnelType = selectedRows[0].personnelType;
            this.domain.recordIsEdited();
        }
    }

    openPersonnelClassFindFormModal() {
        this.findFormLoaded.tippersonnelclassfindform = true;
        this.timeout(() => {
            angular.element('#personnelClassQueryModal').modal('show');
            openPersonnelClassFindForm(this);
        }, 0);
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

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }
}

export default PersonnelMasterController;
