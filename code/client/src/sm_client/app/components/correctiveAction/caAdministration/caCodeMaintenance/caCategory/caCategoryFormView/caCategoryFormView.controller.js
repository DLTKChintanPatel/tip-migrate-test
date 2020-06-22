// LINT_TAG 7BFFFA55E0F3BB786DB825EAA04C7D52773684D5680173141AA7823D4C0EDF97
'use strict';
import $log from 'hlog';
import CACategoryController from './../caCategory.controller';

class CACategoryFormViewController extends CACategoryController {
    constructor(caCategoryFormViewService, dataService, $state, cacategorydomain, $stateParams, $q, $scope, $location, $compile, $timeout, cacategoryservice) {
        super('caCategoryFormView', dataService, cacategorydomain, caCategoryFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.caCategoryFormViewService = caCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.caCategoryService = cacategoryservice;
        this.domain = cacategorydomain;
        super.activate();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.$compile = $compile;
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
            self.setUserAccess();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (!self.segmentRecord.caCategory || self.segmentRecord.caCategory === '') {
                self.warningMessage = self.vari[0].PLEASE_ENTER_CATEGORY;
                angular.element("#warningModal").modal("show");
            } else {
                self.saveFormData();
                console.log('save: ' + 'caCategoryFormView');
            }
        });
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.cancelChanges();
        } );
        $scope.$on( 'CREATE_RECORD', function ( event, arg ) {
            self.initNew();
        } );
        $scope.$on( 'DELETE_RECORD', function ( event, arg ) {
            // self.deleteCustomElement();
        } );

        if (this.redirectToState == 'new') {
            this.initNew();
        } else {
            this.loadData();
            this.setUserAccess();
        }
    }

    setUserAccess() {
        this.screenIsViewOnly = false;
        if (this.segmentRecord && !this.isAnEmptyRecord(this.segmentRecord)) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.screenIsViewOnly ? true : false;
        } else {
            // empty record
            this.domain.deleteDisable = true;
            if (this.isNew) {
                this.screenIsViewOnly = false;
                this.domain.createNewDisable = true;
            } else {
                this.screenIsViewOnly = true;
                this.domain.createNewDisable = false;
            }
        }

        if (this.domain.viewOnly) {
            this.screenIsViewOnly = true;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = this.screenIsViewOnly;
        }
    }

    saveRecord(record) {
        let idx = -1;
        if (this.domain.caCategoryGridData) {
            idx = this.domain.caCategoryGridData.findIndex(function (elem) {
                return (elem.caCategory == record.caCategory && elem.businessUnit == record.businessUnit);
            });
        }

        var deferred = this.$q.defer();
        let done = false;
        let params = angular.copy(record);
        params.isDeleted = false;
        this.dataService.saveCaCategoryData(params).then(data => {
            $log.info("saveCaCategoryData:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningModal").modal("show");
                deferred.reject();
            } else {
                done = data.data.success;
                if (done) {
                    if (idx < 0) {
                        let newrec = angular.copy(record);
                        if (this.domain.caCategoryGridData) {
                            this.domain.caCategoryGridData.push(newrec);
                            this.domain.currentRecordIndex = this.domain.caCategoryGridData.length - 1;
                        }
                        this.domain.currentSelectedRecord = newrec;
                    } else {
                        this.domain.currentSelectedRecord = this.domain.caCategoryGridData[idx];
                        angular.copy(record, this.domain.currentSelectedRecord);
                        this.domain.currentRecordIndex = idx;
                    }
                    this.domain.currentSelectedRecord.caCategoryPk = data.data.pkValue;
                    this.domain.currentSelectedRecord.dateRevised = data.data.dateRevised;
                    this.domain.currentSelectedRecord.revisedBy = data.data.revisedBy;
                    deferred.resolve();
                } else {
                    deferred.reject();
                }
            }
        });
        return deferred.promise;
    }

    loadData () {
        $log.info("loadData");
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = {};
        }
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
    }

    initNew () {
        $log.info("initNew");
        this.segmentRecord = {};
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.rstatus = "A";
        this.segmentRecord.revisedBy = this.userData.loginId;
        this.isNew = true;
        this.domain.saveDataDisable = false;
        this.setUserAccess();
    }

    saveFormData() {
        if (this.segmentRecord.caCategory) {
            this.segmentRecord.dateRevised = this.dateToFrmtDateDetailedWithoutAmPm(this.segmentRecord.dateRevised);
            this.saveRecord(this.segmentRecord).then(() => {
                this.loadData();
                this.setUserAccess();
            });
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    cancelChanges () {
        if (this.isNew) {
            this.isNew = false;
        }
        this.loadData();
        this.setUserAccess();
        this.dataChanged = false;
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
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    isAnEmptyRecord(record) {
        return ( !record.caCategory || !record.caCategoryDesc );
    }
}

export default CACategoryFormViewController;
