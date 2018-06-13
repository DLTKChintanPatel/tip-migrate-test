'use strict';
import $log from 'hlog';
import DocumentViewerController from '../documentViewer.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

class DocumentViewerListController extends DocumentViewerController {
    constructor(documentViewerListService, dataService, $state, documentviewerdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('documentViewerList', dataService, documentviewerdomain,documentViewerListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = documentviewerdomain;
        // this.domain.clear();
        this.documentViewerListService = documentViewerListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gridContainer = this.enums.DV_LIST_GRID_CONTAINER;
        this.dmViewerListgridCanEdit = false;
        var self = this;

        if ( this.vari ) {
            this.dmViewerListGridConfig = this.getListGridConfig( this.vari[0] );
            self.domain.dmViewerListGridData = this.domain.dmViewerListGridData;
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.dmViewerListGridConfig = self.getListGridConfig( self.vari[0] );
                self.domain.dmViewerListGridData = this.domain.dmViewerListGridData;
            } );
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("documentViewerList tip:logout");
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

    }

    getListGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.documentViewerListService.getDmViewerListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }
    
  
}

export default DocumentViewerListController;
