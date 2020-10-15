// LINT_TAG 23605E6EF1D4E08CBD444BFAB22213BCD21C3FBC802E2602488E64ACA08F844F
'use strict';
import $log from 'hlog';
import RiSpecificCriteriaController from '../riSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiSpecificCriteriaUsageController extends RiSpecificCriteriaController {
    constructor(riSpecificCriteriaUsageService, dataService, $state, rispecificcriteriadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riSpecificCriteriaUsage', dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.specificcriteriadomain = rispecificcriteriadomain;
        this.specificCriteriaUsageService = riSpecificCriteriaUsageService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.specificCriteriaUsageGridContainer = this.enums.RI_SPECIFIC_CRITERIA_USAGE_LIST_GRID_CONTAINER;
        this.specificCriteriaUsageGenericName = this.enums.RI_SPECIFIC_CRITERIA_USAGE_LIST_GENERIC_NAME;
        this.specificCriteriaUsage = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("specificCriteriaUsage tip:logout");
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

        if ( this.vari ) {
            this.specificCriteriaUsageListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.specificCriteriaUsageListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.loadListData();
        });

        $scope.$on('WORK_INSTRUCTIONS_CLEARED', function(event, arg) {
            self.specificcriteriadomain.criteriaGridData = [];
            self.specificcriteriadomain.selectedListRow = {};
            self.specificcriteriadomain.modifiedCritRecord = null;
            self.specificcriteriadomain.deleteDisable = true;
            self.specificcriteriadomain.createNewDisable = true;
            self.specificcriteriadomain.saveDataDisable = true;
            self.specificcriteriadomain.headerData = {};
            self.loadListData();
        });

        $scope.$on('WORK_INSTRUCTIONS_REFRESHED', function(event, arg) {
            self.specificcriteriadomain.selectedListRow = {};
            self.specificcriteriadomain.modifiedCritRecord = null;
            self.updateHeaderInfo();
        });

        this.domain.createNewDisable = true;
        this.critRecord = {};
        //     // this.domain.deleteDisable = true;
        this.loadListData();
        if (this.$state.current.name.includes("workinstruction")) {
            $("#workInstructionIpSpecificCriteria").addClass("active");
        }
    }

    loadListData() {
        this.critRecord = this.specificcriteriadomain.modifiedCritRecord ? angular.copy( this.specificcriteriadomain.modifiedCritRecord ) : angular.copy( this.specificcriteriadomain.selectedListRow );
        if (this.critRecord && this.critRecord.critSn > 0) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "critSn":       this.critRecord.critSn,
                "critCode":     this.critRecord.critCode
            };
            this.specificCriteriaUsageService.getRiCriteriaUsageList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#specCriteriaUsageWarningModal").modal("show");
                } else {
                    this.specificCriteriaUsage = data.criteriaUsageList;
                }
            });
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.specificCriteriaUsageService.getCritUsageListGridColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.specificCriteriaUsageGridContainer, self.specificCriteriaUsageGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.specificCriteriaUsageGridContainer, self.specificCriteriaUsageGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.specificCriteriaUsage );
        };
        return gridConfig;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.checkGoingToStateToSaveModifiedData()  && (this.specificcriteriadomain.modifiedCritRecord )) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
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
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default RiSpecificCriteriaUsageController;
