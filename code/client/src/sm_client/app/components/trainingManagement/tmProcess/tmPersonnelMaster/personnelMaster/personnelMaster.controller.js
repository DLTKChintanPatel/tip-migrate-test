// LINT_TAG B978E4DA7555AFADC30A18E67C6F1D19897C2B8CB64A6A9E757171B53ADE2B44
'use strict';
import TmPersonnelMasterController from '../tmPersonnelMaster.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from './../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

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
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.personnelMasterListData = angular.copy(this.domain.currentSelectedRecord.tmpersonnelJobDTO);
            this.convertDate(this.record);
            $("#commentsText").attr("contenteditable", !this.isScreenReadOnly());
        }

        if(this.domain.recordEdited){
            this.record = {
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            $("#commentsText").attr("contenteditable", !self.isScreenReadOnly());
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.record);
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
                businessUnit: self.userData.businessUnit
            }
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

    convertDate(record){
        this.record.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
        this.record.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
        this.record.dateModified = this.frmtDateToDate( record.dateModified );
    }

    valChanged () {
        this.domain.setCurrentModified();
    }

    loginIdValModified(){
        this.domain.loginIdModified = true
    }

    openLoginIdFindFormModal() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(rowData){
        angular.element('#loginIdQuery').modal('hide');
        this.record.loginid = rowData[0].loginId;
        // this.loginIdModified();
        this.domain.loginIdModified = true
    }

}

export default PersonnelMasterController;
