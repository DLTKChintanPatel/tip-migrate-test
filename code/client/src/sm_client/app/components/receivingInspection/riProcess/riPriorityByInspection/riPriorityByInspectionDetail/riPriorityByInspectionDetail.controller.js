// LINT_TAG 7F061A27C1A3FB360C9955806B7A29EE17BF728E14F6FB35CCB68B0838CF2F75
'use strict';
import $log from 'hlog';
import RiPriorityByInspectionController from './../riPriorityByInspection.controller';

class RiPriorityByInspectionDetailController extends RiPriorityByInspectionController {
    constructor(riPriorityByInspectionDetailService, dataService, $state, riprioritybyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, riprioritybyinspectionservice) {
        super('riPriorityByInspectionDetail', dataService, riprioritybyinspectiondomain, riPriorityByInspectionDetailService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.riPriorityByInspectionDetailService = riPriorityByInspectionDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riPriorityByInspectionService = riprioritybyinspectionservice;
        this.domain = riprioritybyinspectiondomain;
        super.activate();
        this.inspPriorities = [ '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.saveChanges();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.cancelChanges();
        } );
        this.loadData();
    }

    loadData () {
        this.domain.dataLoading = true;
        this.updateReadOnly();
        setTimeout(() => {
            this.domain.dataLoading = false;
        }, 100);
    }

    saveChanges () {
        let params = {
            "risn":         this.domain.currentSelectedRecord.risn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "inspPriority": this.domain.currentSelectedRecord.inspPriority
        };
        this.riPriorityByInspectionDetailService.updateRiRecordPriority(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningModal').modal('show');
            } else if (data.riPriorityByInsp) {
                let newRecord = angular.copy(data.riPriorityByInsp);
                for (let i = 0; i < this.domain.riPriorityByInspectionGridData.length; i++) {
                    if (this.domain.riPriorityByInspectionGridData[i].risn == this.domain.currentSelectedRecord.risn) {
                        this.domain.riPriorityByInspectionGridData.splice(i, 1, newRecord);
                    }
                }
                for (let i = 0; i < this.domain.originalGridData.length; i++) {
                    if (this.domain.originalGridData[i].risn == this.domain.originalGridData.risn) {
                        this.domain.originalGridData.splice(i, 1, newRecord);
                    }
                }
                this.domain.originalSelectedRecord = newRecord;
                this.domain.saveDataDisable = true;
            }
        });
    }

    cancelChanges () {
        this.domain.currentSelectedRecord = angular.copy(this.domain.originalSelectedRecord);
        this.domain.saveDataDisable = true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( !this.domain.saveDataDisable ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                this.addCustomElement();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default RiPriorityByInspectionDetailController;
