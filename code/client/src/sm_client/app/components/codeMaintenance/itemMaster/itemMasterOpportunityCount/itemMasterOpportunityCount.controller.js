// LINT_TAG 740535140D045FC84CC54812C98E2E4729F0CE4FF1429C100AF43032642DD5AE
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterOpportunityCount extends ItemMasterController {
    constructor ( itemMasterOpportunityCountService, dataService, $state, itemmasterdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'itemMasterOpportunityCount', dataService, itemmasterdomain, itemMasterOpportunityCountService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterOpportunityCountService = itemMasterOpportunityCountService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state

        var self = this;



        $scope.$on( 'tip:logout', () => {
            $log.info( "itemMasterOpportunityCount tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            // self.updateDomainCritObjectOnTabChange();
        } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        this.opportunityCountListGridContainer = this.enums.OPPORTUNITY_COUNT_LIST_GRID_CONTAINER
        this.opportunityCountListGenericName = this.enums.OPPORTUNITY_COUNT_LIST_GENERIC_NAME
        this.opportunityCountList = []

        if ( this.vari ) {
            this.opportunityCountListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.opportunityCountListGridConfig = self.listGetGridConfig( self );
            } );
        }

        this.gridCanEdit = true;
        // this.itemmasterdomain.createNewDisable = false
        // this.itemmasterdomain.deleteDisable = false

        // this.isDataModified = false
        this.loadDataOnScreen();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy( this.itemmasterdomain.modifiedItemMasterRecord ) : angular.copy( this.itemmasterdomain.selectedListRow );
        this.loadOpportunityCountData();
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    loadOpportunityCountData(){
        let params ={
            businessUnit: this.userData.businessUnit,
            partNumber: this.itemMasterRecord.partNumber
        }
        this.itemMasterOpportunityCountService.getOpportunityCountDataForItemMaster(params).then( data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#opportunityCountListWarningModal").modal("show")
            }
            else{
                this.opportunityCountList = data.pnToOperationList? data.pnToOperationList : [];
            }
        });
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getOpportunityCountListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            this.firstLoad = false;
            var dataGrid = getGridInstance( self.opportunityCountListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            } 
        
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.opportunityCountListGridContainer, self.opportunityCountListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.opportunityCountListGridContainer, self.opportunityCountListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.opportunityCountList );
        };
        return gridConfig;
    }

    getOpportunityCountListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'opportunityCount',
                caption: lang.OPPORTUNITY_COUNT
            },
            {
                alignment: 'center',
                dataField: 'applyForDpm',
                caption: lang.USE_FOR_DPM_OPERATION_CALCULATION
            },
            {
                alignment: 'center',
                dataField: 'processDefault',
                caption: lang.AUTOFILL_PROCESS_CODE_FOR_NEW_IN_PROCESS_INSPECTION
            },
            {
                alignment: 'center',
                dataField: 'groupSize',
                caption: lang.CALCULATION_GROUP_SIZE
            },
            {            
                alignment: 'center',
                dataField: 'calcFrequency',
                caption: lang.CALCULATION_FREQUENCY,
            },
            {
                alignment: 'center',
                dataField: 'cpv',
                caption: lang.CONTROL_POINT_VALUE
            },
            {
                alignment: 'center',
                dataField: 'emailTo',
                caption: lang.NOTIFICATION
            },
            {
                alignment: 'center',
                dataField: 'lastCalcDate',
                caption: lang.LAST_CALCULATION
            },
            {
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType: "date"
            },
        ];
        return columns;
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.gridCanEdit = true;
        this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord ? false : true;
        if ( this.itemmasterdomain.accessType != "E" || ( this.itemMasterRecord && this.itemMasterRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true
            if(this.itemmasterdomain.accessType != "E"){
                this.itemmasterdomain.createNewDisable = true
                this.itemmasterdomain.deleteDisable = true
            }
            this.gridCanEdit = false;
        }
        else if(this.itemmasterdomain.modifiedItemMasterRecord){
            this.itemmasterdomain.createNewDisable = true
            this.itemmasterdomain.deleteDisable = true
        }
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // if ( this.checkGoingToStateToSaveModifiedData()  && (this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord )) {
                //     event.preventDefault();
                //     this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                //     angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
                // } else {
                //     this.updateDomainCritObjectOnTabChange();
                // }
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

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
            default:
                break;
        }
        this.okExecute = null;
    }

}

export default ItemMasterOpportunityCount;
