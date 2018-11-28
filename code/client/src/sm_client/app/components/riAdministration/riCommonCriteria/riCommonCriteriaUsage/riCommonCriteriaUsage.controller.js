// LINT_TAG C6AD48A036F2900827CE3BB9E46FA1637ABB83BAC4C0342643603AE6C73F418D
'use strict';
import $log from 'hlog';
import RiCommonCriteriaController from '../riCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiCommonCriteriaUsageController extends RiCommonCriteriaController {
    constructor(riCommonCriteriaUsageService, dataService, $state, ricommoncriteriadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riCommonCriteriaUsage', dataService, ricommoncriteriadomain,riCommonCriteriaUsageService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ricommoncriteriadomain;
        this.shopfloorexecutiondomain = shopfloorexecutiondomain;
        this.riCommonCriteriaUsageService = riCommonCriteriaUsageService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        this.riCommonCommodityRelListGridContainer = this.enums.RI_COMMON_COMMODITY_REL_LIST_GRID_CONTAINER
        this.riCommonCommodityRelListGenericName = this.enums.RI_COMMON_COMMODITY_REL_LIST_GENERIC_NAME
        this.riCommonCommodityRelList = []
        this.riCommonPartGroupRelListGridContainer = this.enum.RI_COMMON_PART_GROUP_REL_LIST_GRID_CONTAINER;
        this.riCommonPartGroupRelListGenericName = this.enum.RI_COMMON_PART_GROUP_REL_LIST_GENERIC_NAME;
        this.riCommonPartGroupRelList = []
        this.riCommonClauseRelListGridContainer = this.enum.RI_COMMON_CLAUSE_REL_LIST_GRID_CONTAINER;
        this.riCommonClauseRelListGenericName = this.enum.RI_COMMON_CLAUSE_REL_LIST_GENERIC_NAME;
        this.riCommonClauseRelList = []
        this.gridCanEdit = false;
        this.noListExpanded = true;

        this.commodityCodeListExpanded = true;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = false;
        
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riCommonCriteriaUsage tip:logout");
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
            this.riCommonCommodityUsageListGridConfig = this.listGetCommonToCommodityGridConfig( this );
            this.riCommonPartGroupUsageListGridConfig = this.listGetCommonToPartGroupGridConfig( this );
            this.riCommonClauseUsageListGridConfig = this.listGetCommonToClauseGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.riCommonCommodityUsageListGridConfig = self.listGetCommonToCommodityGridConfig( self );
                self.riCommonPartGroupUsageListGridConfig = self.listGetCommonToPartGroupGridConfig( self );
                self.riCommonClauseUsageListGridConfig = self.listGetCommonToClauseGridConfig( self );
            } );
        }

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.loadListData(); 
         });

        this.domain.createNewDisable = true;
        this.critRecord ={}
        //     // this.domain.deleteDisable = true;
        this.loadListData()
    }

    loadListData(){
        this.critRecord = this.domain.selectedListRow ? angular.copy( this.domain.selectedListRow ) : null;
        if(this.critRecord && this.critRecord.riCommCritPk > 0){
            let params={
                businessUnit: this.critRecord.businessUnit,
                critCode: this.critRecord.critCode
            }
            this.riCommonCriteriaUsageService.getRiCommonCriteriaUsageList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element("#rCommonCritUsageWarningModal").modal("show")
                }
                else{
                    let gridData = data.criteriaUsageList;
                    this.generateDifferentRelations(gridData);
                }
            })
        }
    }

    listGetCommonToCommodityGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaUsageService.getCommodityCritUsageListGridColumns( this.vari[0] );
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
        gridConfig.stateStoring = initGridStateStoring( self, self.riCommonCriteriaUsageGridContainer, self.riCommonCriteriaUsageGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riCommonCriteriaUsageGridContainer, self.riCommonCriteriaUsageGenericName, self.gridConfigList, self.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.riCommonCommodityRelList );
        };
        return gridConfig;
    }

    listGetCommonToCommodityGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaUsageService.getCritUsageListGridColumns( this.vari[0] );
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
        gridConfig.stateStoring = initGridStateStoring( self, self.riCommonCriteriaUsageGridContainer, self.riCommonPartGroupRelListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riCommonCriteriaUsageGridContainer, self.riCommonPartGroupRelListGenericName, self.gridConfigList, self.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.riCommonPartGroupRelList );
        };
        return gridConfig;
    }

    listGetCommonToCommodityGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaUsageService.getCritUsageListGridColumns( this.vari[0] );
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
        gridConfig.stateStoring = initGridStateStoring( self, self.riCommonClauseRelListGridContainer, self.riCommonClauseRelListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riCommonClauseRelListGridContainer, self.riCommonClauseRelListGenericName, self.gridConfigList, self.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.riCommonClauseRelList );
        };
        return gridConfig;
    }

    commodityRelExpandList() {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = true;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = false;
        getGridInstance(this.riCommonCommodityRelListGridContainer).option('height', 750);
    }

    partGroupRelExpandList() {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = false;
        this.partGroupListExpanded = true;
        this.clauseCodeListExpanded = false;
        getGridInstance(this.riCommonPartGroupRelListGridContainer).option('height', 750);
    }

    cluaseCodeRelExpandList() {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = false;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = true;
        getGridInstance(this.riCommonClauseRelListGridContainer).option('height', 750);
    }

    showAllLists() {
        this.noListExpanded = true;
        let commodityCodeListWasExpanded = this.commodityCodeListExpanded;
        let partGroupListWasExpanded = this.partGroupListExpanded;
        let caluseCodeListWasExpanded = this.clauseCodeListExpanded;
        this.commodityCodeListExpanded = false;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = false;
        if(commodityCodeListWasExpanded) {
            getGridInstance(this.riCommonCommodityRelListGridContainer).option('height', 250);
        }
        if(partGroupListWasExpanded) {
            getGridInstance(this.riCommonPartGroupRelListGridContainer).option('height', 250);
        }
        if(caluseCodeListWasExpanded) {
            getGridInstance(this.riCommonClauseRelListGridContainer).option('height', 250);
        }
    }

    generateDifferentRelations(gridData){
        this.riCommonCommodityRelList = [];
        this.riCommonPartGroupRelList = [];
        this.riCommonClauseRelList = [];
        if(gridData){
            for(let i=0;i<gridData.length;i++){
                gridData[i].critBusinessUnit = this.critRecord.businessUnit
                if(gridData[i].critType == "C"){
                    this.riCommonCommodityRelList.push(gridData[i]);
                }
                else if(gridData[i].critType == "P"){
                    this.riCommonPartGroupRelList.push(gridData[i]);
                }
                else if(gridData[i].critType == "Q"){
                    this.riCommonClauseRelList.push(gridData[i]);

                }
            }
        }
    }

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if ( this.checkGoingToStateToSaveModifiedData()  && (this.domain.modifiedCritRecord )) {
    //                 event.preventDefault();
    //                 this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
    //             }
    //             doLogout = false;
    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }

  
}

export default RiCommonCriteriaUsageController;
