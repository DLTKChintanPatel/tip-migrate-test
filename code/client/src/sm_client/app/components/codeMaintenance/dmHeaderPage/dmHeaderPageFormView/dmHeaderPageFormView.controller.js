// LINT_TAG 93FFFF97FEB224310BBE15402BFF2F6E4231AE4321CD00B5373EFCB33F3A4480
'use strict';
import $log from 'hlog';
import DmHeaderPageController from '../dmHeaderPage.controller'

class DmHeaderPageFormViewController extends DmHeaderPageController {
    constructor(dmHeaderPageFormViewService, dataService, $state, dmheaderpagedomain, $stateParams, $q, $scope, $location, $timeout, dmheaderpageservice) {
        super(dmHeaderPageFormViewService, dataService, $state, dmheaderpagedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmHeaderPageFormViewService = dmHeaderPageFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmHeaderPageService = dmheaderpageservice;
        this.domain = dmheaderpagedomain;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                mrpDisCode: "",
                showTitle: "F",
                showType: "F",
                showRevision: "F",
                showCategory: "F",
                showDepartment: "F",
                showChkoutinDetails: "F",
                showAuthor: "F",
                showOwner: "F",
                showProject: "F",
                showDateReleased: "F",
                showDmRevision: "F",
                showApprovals: "F",
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.disCode && self.record.disCode != ""){
                if(self.record.mrpDisCode && self.record.mrpDisCode != ""){
                    self.saveData(self.record);
                }else{
                    self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_MRP_AM_HEADER_PAGE);
                    angular.element('#warningMess').modal('show');
                }  
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_AM_HEADER_PAGE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                mrpDisCode: "",
                forceFailChain: "F",
                forcePopupComplete: "F",
                promptForConfigUpdate: "F",
                deviceHistoryCheck: "F",
                useForRework: "F",
                markNoNaAppr: "F",
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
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
}

export default DmHeaderPageFormViewController;
