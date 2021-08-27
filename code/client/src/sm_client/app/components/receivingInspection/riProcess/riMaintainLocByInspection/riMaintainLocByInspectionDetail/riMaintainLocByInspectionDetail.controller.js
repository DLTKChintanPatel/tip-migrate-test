// LINT_TAG 62BD0D2E3B8D8685E767BC14EB2DB001062D3A837AE5CD22E95A54CC5ED3DE18
'use strict';
import $log from 'hlog';
import RiMaintainLocByInspectionController from './../riMaintainLocByInspection.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openWarehouseFindForm } from '../../../../common/warehouseFindForm/warehouseFindForm.controller';

class RiMaintainLocByInspectionDetailController extends RiMaintainLocByInspectionController {
    constructor(riMaintainLocByInspectionDetailService, dataService, $state, rimaintainlocbyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, rimaintainlocbyinspectionservice, messageDialogBoxService) {
        super('riMaintainLocByInspectionDetail', dataService, rimaintainlocbyinspectiondomain, riMaintainLocByInspectionDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.riMaintainLocByInspectionDetailService = riMaintainLocByInspectionDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riMaintainLocByInspectionService = rimaintainlocbyinspectionservice;
        this.domain = rimaintainlocbyinspectiondomain;
        this.locationMRUValues = this.dataService.getMRUList('locationMRU');
        this.warehouseMRUValues = this.dataService.getMRUList('warehouseMRU');
        super.activate();
        this.inspPriorities = [ '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
        $scope.$on( 'LANGUAGE_READY', ( event, arg ) => {
            this.vari = this.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', ( event, arg ) => {
            this.loadData();
        } );
        $scope.$on( 'SAVE_DATA', ( event, arg ) => {
            this.saveChanges();
        } );
        $scope.$on( 'CANCEL_DATA', ( event, arg ) => {
            this.cancelChanges();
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
        this.updateMRUs();
        let params = {
            "risn":         this.domain.currentSelectedRecord.risn,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "location":     this.domain.currentSelectedRecord.location,
            "warehouse":    this.domain.currentSelectedRecord.warehouse
        };
        this.riMaintainLocByInspectionDetailService.updateRiRecordLocation(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningModal').modal('show');
            } else if (data.riMaintainLocByInsp) {
                let newRecord = angular.copy(data.riMaintainLocByInsp);
                for (let i = 0; i < this.domain.riMaintainLocByInspectionGridData.length; i++) {
                    if (this.domain.riMaintainLocByInspectionGridData[i].risn == this.domain.currentSelectedRecord.risn) {
                        this.domain.riMaintainLocByInspectionGridData.splice(i, 1, newRecord);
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

    updateMRUs () {
        if (this.domain.query.location) {
            this.dataService.addMRUEntry('locationMRU', this.domain.query.location);
        }
        if (this.domain.query.warehouse) {
            this.dataService.addMRUEntry('warehouseMRU', this.domain.query.warehouse);
        }
    }

    cancelChanges () {
        this.domain.currentSelectedRecord = angular.copy(this.domain.originalSelectedRecord);
        this.domain.saveDataDisable = true;
    }

    openLocationFindForm() {
        this.findFormLoaded.location = true;
        setTimeout(() => {
            angular.element('#locationQuery').modal('show');
            let findFormParams = {};
            findFormParams.moduleType = "RI";
            openLocationFindForm(this, findFormParams, false);
        }, 0);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (data && data[0] && data[0].locateCode) {
            this.domain.currentSelectedRecord.location = data[0].locateCode;
            this.dataChanged();
        }
    }

    openWarehouseFindForm() {
        this.findFormLoaded.warehouse = true;
        setTimeout(() => {
            angular.element('#warehouseQuery').modal('show');
            openWarehouseFindForm(this);
        }, 0);
    }

    warehouseFindFormGridClickOK(rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if (rowData && rowData.warehouse) {
            this.domain.currentSelectedRecord.warehouse = rowData.warehouse;
            this.dataChanged();
        }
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

export default RiMaintainLocByInspectionDetailController;
