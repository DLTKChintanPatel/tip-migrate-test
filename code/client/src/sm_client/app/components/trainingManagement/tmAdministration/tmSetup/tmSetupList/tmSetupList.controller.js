// LINT_TAG C7CCEA2BDF351034C6DEABA6C252266DA240EFD89B2265BB7E7A672B4694124B
'use strict';
import $log from 'hlog';
import TmSetupController from '../tmSetup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class TmSetupListController extends TmSetupController {
    constructor(tmSetupListService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmsetupservice) {
        super(tmSetupListService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSetupListService = tmSetupListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSetupService = tmsetupservice;
        this.domain = tmsetupdomain;

        this.gridListContainer = 'gridListContainer';
        this.listGridData = [];

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        if ($stateParams && $stateParams.module) {
            this.domain.module = $stateParams.module;
        }

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData && this.domain.originalGridData.length > 0 && this.$state.previousState.name.includes("tmsetup")) {
            this.listGridData = this.domain.originalGridData;
            this.gridListConfig = this.getListGridConfigs(this);
        } else {
            this.getSetupList();
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSetupListController tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ( !this.vari ) {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.gridListConfig = self.getListGridConfigs(self);
            } );
        }

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
    }

    getSetupList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getTmParametersList( params )
            .then( data => {
                $log.info( 'getTmParametersList: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.listGridData = data.data.setupList;
                    this.domain.originalGridData = data.data.setupList;
                    this.gridListConfig = this.getListGridConfigs(this);
                }
            } );
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.headerFilter = { "visible": false };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
                if (self.domain.currentRecordIndex > -1) {
                    self.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                } else {
                    self.domain.originalRecord = null;
                }
                this.detailedRevisionDate();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToValidationTab();
                this.detailedRevisionDate();
            } else {
                self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.data);
                self.domain.currentSelectedRecord = e.data;
                if (self.domain.currentRecordIndex > -1) {
                    self.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                } else {
                    self.domain.originalRecord = null;
                }
                this.detailedRevisionDate();
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'tmsetupSn',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.currentSelectedRecord) {
                    if (this.domain.dataChanged && !super.getGoingToState().includes("tmsetup")) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#tmParamsListWarningModal' ).modal( 'show' );
                    }
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default TmSetupListController;
