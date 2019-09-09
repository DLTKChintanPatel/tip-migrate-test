// LINT_TAG 698A68302E76A9865CD6A37655830A578A4FC4441F28C844A6EB864C6D81361E
'use strict';
import $log from 'hlog';
import SupplierStatusController from '../supplierStatus.controller';

class SupplierStatusFormViewController extends SupplierStatusController {
    constructor(supplierStatusFormViewService, dataService, $state, supplierstatusdomain, $stateParams, $q, $scope, $location, $timeout, supplierstatusservice) {
        super(supplierStatusFormViewService, dataService, $state, supplierstatusdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.supplierStatusFormViewService = supplierStatusFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.supplierStatusService = supplierstatusservice;
        this.domain = supplierstatusdomain;
        this.mrpList = [ "", "A", "D", "U" ];

        this.record = {};
        this.isScreenReadOnly = true;
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.convertDataForUI(this.record);
            if (this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I' || this.record.businessUnit != this.userData.businessUnit) {
                this.isScreenReadOnly = true;
            } else {
                this.isScreenReadOnly = false;
            }
        }

        if (this.domain.recordEdited) {
            this.isScreenReadOnly = false;
            this.record.businessUnit = this.userData.businessUnit;
            this.record.appliesToSupplier = false;
            this.record.appliesToPart = false;
            this.record.appliesToCommodity = false;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.convertDataForUI(self.record);
            if (self.domain.viewOnly || self.domain.currentSelectedRecord.RStatus == 'I' || self.record.businessUnit != self.userData.businessUnit) {
                self.isScreenReadOnly = true;
            } else {
                self.isScreenReadOnly = false;
            }
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.statusCode && self.record.statusCode != "") {
                if (self.record.supplierStatus && self.record.supplierStatus != "") {
                    self.convertDataForServer(self.record);
                    self.saveData(self.record);
                } else {
                    self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_SUPPLER_STATUS);
                    angular.element('#warningMess').modal('show');
                }
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_MRP_STATUS);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit":       self.userData.businessUnit,
                "appliesToSupplier":  false,
                "appliesToPart":      false,
                "appliesToCommodity": false,
            };
            if (self.domain.viewOnly || self.domain.currentSelectedRecord.RStatus == 'I' || self.record.businessUnit != self.userData.businessUnit) {
                self.isScreenReadOnly = true;
            } else {
                self.isScreenReadOnly = false;
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            if (self.domain.viewOnly || self.domain.currentSelectedRecord.RStatus == 'I' || self.record.businessUnit != self.userData.businessUnit) {
                self.isScreenReadOnly = true;
            } else {
                self.isScreenReadOnly = false;
            }
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    convertDataForUI(item) {
        item.dateModified = this.dateToFrmtDateDetailed(item.dateModified);
        item.appliesToSupplier = item.appliesToSupplier == 'T' ? true : false;
        item.appliesToPart = item.appliesToPart == 'T' ? true : false;
        item.appliesToCommodity = item.appliesToCommodity == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.appliesToSupplier = item.appliesToSupplier == true ? 'T' : 'F';
        item.appliesToPart = item.appliesToPart == true ? 'T' : 'F';
        item.appliesToCommodity = item.appliesToCommodity == true ? 'T' : 'F';
    }
}

export default SupplierStatusFormViewController;
