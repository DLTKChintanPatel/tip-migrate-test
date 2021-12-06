// LINT_TAG 38D28280486028296D0B842C264C944A4FFE9D719442FD1D92977F295F3FA90B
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
    constructor ( personnelMasterService, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'personnelMaster', dataService, tmpersonnelmasterdomain, personnelMasterService, $state, $stateParams, $q, $scope, $compile, $timeout, $location, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.personnelMasterService = personnelMasterService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmpersonnelmasterdomain;
        this.warningMessOkClickAction = null;
        //this.domain.currentRecord = {};
        this.findFormLoaded = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.domain.currentRecord = angular.copy(this.domain.currentSelectedRecord);
            this.personnelMasterListData = angular.copy(this.domain.currentSelectedRecord.tmpersonnelJobDTO);
            this.convertDate(this.domain.currentRecord);
            // $("#commentsText").attr("contenteditable", !this.isScreenReadOnly());
        }

        // if (this.domain.recordEdited) {
        //     this.domain.currentRecord = {
        //     };
        // }

        if (this.domain.newRecord && !this.domain.recordEdited) {
            this.domain.currentRecord = {
                "businessUnit":   this.userData.businessUnit,
                "RStatus":        "A",
                "validDl":        "F",
                "devPlanCreated": "F",
            };
            // this.domain.currentSelectedRecord = this.domain.currentRecord;
        }

        let self = this;
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.domain.currentRecord = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.domain.currentRecord);
            // $("#commentsText").attr("contenteditable", !self.isScreenReadOnly());
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if ( self.domain.currentRecord.personnelId && self.domain.currentRecord.personnelId.length > 0) {
                if (self.domain.currentRecord.workCenter) {
                    self.dataService.addMRUEntry('workCenterMRU', self.domain.currentRecord.workCenter);
                }
                self.saveData(self.domain.currentRecord);
                self.domain.recordEdited = false;
            } else {
                self.warningMessage = self.vari[0]['PLEASE_ENTER_A_VALID_PERSONNEL_ID'];
                angular.element('#warningMessTmClass').modal('show');
            }
        } );
        $scope.$on( 'ERROR_ON_SAVE', function ( event, arg ) {
            self.warningMessage = self.vari[0][arg];
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.currentRecord = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.domain.currentRecord);
            this.scope.$apply();
            self.domain.recordEdited = false;
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.domain.currentRecord = [];
            self.domain.currentRecord = {
                "businessUnit":   self.userData.businessUnit,
                "RStatus":        "A",
                "validDl":        "F",
                "devPlanCreated": "F",
            };
            // self.domain.currentSelectedRecord = self.domain.currentRecord;
            self.domain.recordEdited = true;
            // $("#commentsText").attr("contenteditable", !self.isScreenReadOnly());
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.domain.currentRecord = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.domain.currentRecord);
            this.scope.$apply();
        } );
        $scope.$on( '$stateChangeStart', function ( event, toState ) {
            if ( self.domain.recordEdited && !toState.name.includes("app.trainingmanagement.tmpersonnelmaster.tmbusinessunit")) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessTmClass').modal('show');
            }
        } );
    }

    convertDate(record) {
        this.domain.currentRecord.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
        this.domain.currentRecord.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
        this.domain.currentRecord.dateAssessed = this.frmtDateToDate(record.dateAssessed);
        this.domain.currentRecord.dateHired = this.frmtDateToDate(record.dateHired);
        this.domain.currentRecord.nextAssessmentDate = this.frmtDateToDate(record.nextAssessmentDate);
        this.domain.currentRecord.dateAssigned = this.frmtDateToDate(record.dateAssigned);
        this.domain.currentRecord.dateModified = this.dateToFrmtDateDetailedCorrectHours( record.dateModified );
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
        this.domain.currentRecord.loginid = rowData[0].loginId;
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
            this.domain.currentRecord.workCenter = workCenterRec.workCenter;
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
            this.domain.currentRecord.personnelType = selectedRows[0].personnelType;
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
            this.domain.currentRecord.personnelClass = selectedRows[0].personnelClass;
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
            "value":    'vm.domain.currentRecord.commentsText',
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
