// LINT_TAG 364347EB507C0606DDE4D734CBCB0BE599C2E8D6A45D949A526B83BC93CC03AE
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessToolCriteriaController extends GtProcessController {
    constructor ( gtProcessToolCriteriaService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessToolCriteria", dataService, gtprocessdomain, gtProcessToolCriteriaService, $state, $stateParams, $q, $scope, $timeout);

        this.gtProcessToolCriteriaService = gtProcessToolCriteriaService;

        this.gtToolCriteriaGridContainer = this.enums.GT_TOOL_CRITERIA_GRID_CONTAINER;
        this.gtToolCriteriaGridData = [];


        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processToolCriteria tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.activateCal();
    }

    activateCal(){
        this.attachmentBarSetup();
        this.gtToolCriteriaGridConfig = this.getGridConfig(this.vari[0]);
    }

    getGridConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtToolCriteriaColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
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
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
        };
        return gridConfig;
    }

    expandGtInspectGrid() {
        this.showInspectionText = false;
        getGridInstance(this.gtToolCriteriaGridContainer).option('height', 750);
    }

    shrinkGtInspectGrid() {
        this.showInspectionText = true;
        getGridInstance(this.gtToolCriteriaGridContainer).option('height', 500);
    }

    attachmentBarSetup () {
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.resultRemarksAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.resultRemarksAttachSettings );
    }

}

export default GtProcessToolCriteriaController;

