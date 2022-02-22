// LINT_TAG 13E3D7AB9851D03FC8524875098FC0B865D8DC3C421B5E06C35B1CA0D9E37D19
'use strict';
import $log from 'hlog';
import CAHumanFactoryCategoryController from './../caHumanFactoryCategory.controller';

class CAHumanFactoryCategoryFormViewController extends CAHumanFactoryCategoryController {
    constructor(caHumanFactoryCategoryFormViewService, dataService, $state, cahumanfactorycategorydomain, $stateParams, $q, $scope, $location, $compile, $timeout, cahumanfactorycategoryservice) {
        super('caHumanFactoryCategoryFormView', dataService, cahumanfactorycategorydomain, caHumanFactoryCategoryFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.caHumanFactoryCategoryFormViewService = caHumanFactoryCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.caHumanFactoryCategoryService = cahumanfactorycategoryservice;
        this.domain = cahumanfactorycategorydomain;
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
            if (self.segmentRecord.humanFactorCategory === '' && self.segmentRecord.humanFactorCategory === null) {
                let warningMessage = self.vari[0].PLEASE_ENTER_CATEGORY;
                angular.element("#warningModal").modal("show");
            } else {
                self.saveFormData();
                console.log('save: ' + 'caHumanFactoryCategoryFormView');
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
            self.$state.go("app.cahumanfactorycategory.cahumanfactorycategorylist");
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
        if (this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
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
        }
    }

    saveRecord(record) {
        return this.$q((resolve, reject) => {
            let idx = this.domain.caHumanFactoryCategoryGridData.findIndex(function (elem) {
                return (elem.humanFactorCategory == record.humanFactorCategory && elem.businessUnit == record.businessUnit);
            });
            let done = false;
            let params = angular.copy(record);
            params.isDeleted = false;
            params.newRecord = this.isNew;
            params.reactivating = false;
            this.dataService.saveCaHumanFactoryCategoryData(params).then(data => {
                $log.info("saveCaHumanFactoryCategoryData:", data);
                if (data.data.message) {
                    let message = this.getVariMessage(data.data.message);
                    // DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = message.replace("%1%", this.vari[0].HUMAN_FACTORY_CATEGORY);
                    angular.element('#warningModal').modal('show');
                    reject([]);
                } else {
                    done = data.data.success;
                    if (done) {
                        let pkValue = data.data.pkValue;
                        record.caHumanFactorCategoryPk = pkValue;
                        if (idx < 0) {
                            let newrec = angular.copy(record);
                            this.domain.caHumanFactoryCategoryGridData.push(newrec);
                            this.domain.currentSelectedRecord = newrec;
                            this.domain.currentRecordIndex = this.domain.caHumanFactoryCategoryGridData.length - 1;
                        } else {
                            this.domain.currentSelectedRecord = this.domain.caHumanFactoryCategoryGridData[idx];
                            angular.copy(record, this.domain.currentSelectedRecord);
                            this.domain.currentRecordIndex = idx;
                        }
                        this.domain.currentSelectedRecord.dateRevised = data.data.dateRevised;
                        this.domain.currentSelectedRecord.revisedBy = data.data.revisedBy;
                        resolve([]);
                    } else {
                        reject([]);
                    }
                }
            });
        });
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
        this.isNew = true;
        this.segmentRecord = {};
        this.setUserAccess();
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.rstatus = "A";
        this.segmentRecord.revisedBy = this.userData.loginId;
        this.dataModified();
    }

    saveFormData() {
        if (this.segmentRecord.humanFactorCategory) {
            this.saveRecord(this.segmentRecord).then( () => {
                this.loadData();
                this.setUserAccess();
                this.isNew = false;
            }, () => {} );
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
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CAHumanFactoryCategoryFormViewController;
