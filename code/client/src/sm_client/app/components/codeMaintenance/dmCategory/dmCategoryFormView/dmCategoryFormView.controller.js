// LINT_TAG C1EFD1BDB4D9C8759E78157FE5F720B6FEEA875C0EA150C77B31E5F73698517
'use strict';
import $log from 'hlog';
import DMCategoryController from './../dmCategory.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class DMCategoryFormViewController extends DMCategoryController {
    constructor(dmCategoryFormViewService, dataService, $state, dmcategorydomain, $stateParams, $q, $scope, $location, $timeout, dmcategoryservice) {
        super('dmCategoryFormView', dataService, dmcategorydomain, dmCategoryFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.dmCategoryFormViewService = dmCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmCategoryService = dmcategoryservice;
        this.domain = dmcategorydomain;
        super.activate();
        
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
            self.setUserAccess();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.saveFormData();
            console.log('save: ' + 'dmCategoryFormView');
        } );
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
        if(this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.screenIsViewOnly? true : false;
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
        // let idx = this.domain.saveDmCategoryDataGridData.findIndex( function(elem) {
        //     return (elem.saveDmCategoryData == record.saveDmCategoryData && elem.businessUnit == record.businessUnit);
        // });
        let done = false;
        let params = angular.copy(record);
        return this.dataService.saveDmCategoryData(params).then( data => {
            $log.info("saveDmCategoryData:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (done) {
                    if (idx < 0) {
                        let newrec = angular.copy(record);
                        this.domain.saveDmCategoryDataGridData.push(newrec);
                        this.domain.currentSelectedRecord = newrec;
                        this.domain.currentRecordIndex = this.domain.saveDmCategoryDataGridData.length - 1;
                    } else {
                        this.domain.currentSelectedRecord = this.domain.saveDmCategoryDataGridData[idx];
                        angular.copy(record, this.domain.currentSelectedRecord);
                        this.domain.currentRecordIndex = idx;
                    }
                } else {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
            }
        });
    }

    updateRecord(record, newStatus) {
        let idx = this.domain.saveDmCategoryDataGridData.findIndex( function(elem) {
            return (elem.saveDmCategoryData == record.saveDmCategoryData && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params = angular.copy(record);
        params.rstatus = newStatus;
        this.dataService.updateSaveDmCategoryData(params).then( data => {
            $log.info("updateSaveDmCategoryData:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (!done) {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
                if ( done && idx >= 0 ) {
                    this.domain.saveDmCategoryDataGridData.splice(idx, 1);
                    if (this.domain.saveDmCategoryDataGridData.length > 0) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.saveDmCategoryDataGridData[0];
                    } else {
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }
                }
            }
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
        this.segmentRecord = {};
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.forceLoginidUse = "F";
        this.segmentRecord.sendReminderEmail = "F";
        this.segmentRecord.rstatus = "A";

        this.isNew = true;
        this.setUserAccess();
    }

    saveFormData() {
        if (!this.segmentRecord.dmCategory) {
        } else {
            this.saveRecord(this.segmentRecord).then( () => {
                this.loadData();
                this.setUserAccess();
            });
            
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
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

    addRow() {
        this.domain.queryDataRow.push({});
    }
    
  
}

export default DMCategoryFormViewController;
