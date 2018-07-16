'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';

class IpCommonCriteriaListController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaListService, ipCommonCriteriaService, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( ipCommonCriteriaService, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout );

        this.domain = ipcommoncriteriadomain;
        this.ipdomain = ipinspectdomain;
        this.sfedomain = shopfloorexecutiondomain;
        this.dataService = dataService;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.ipCommonCriteriaListService = ipCommonCriteriaListService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.commmonCriteriaGridContainer = 'commmonCriteriaGridContainer';

        if ( this.vari ) {
            this.commonCriteriaGridConfig = this.getListGridConfig( this.vari[0] );
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.commonCriteriaGridConfig = this.getListGridConfig( this.vari[0] );
            } );
        }

        $scope.$on('SELECTED_COMMON_CRITERION', () => {
            selectCommonCriterion(this.domain.commonCriteriaIndex);
        });

        $scope.$on('CREATED_COMMON_CRITERION', () => {
            selectCommonCriterion(this.domain.commonCriteriaIndex);
        });

        $scope.$on('DELETED_COMMON_CRITERION', () => {
            selectCommonCriterion(this.domain.commonCriteriaIndex);
        });

        $scope.$on('DELETED_COMMON_CRITERION', () => {
            selectCommonCriterion(this.domain.commonCriteriaIndex);
        });

        $scope.$on('SAVED_COMMON_CRITERIA_CHANGES',  () => {
        });

        $scope.$on('CANCELED_COMMON_CRITERIA_CHANGES',  () => {
            selectCommonCriterion(this.domain.commonCriteriaIndex);
        });
    }

    activate () {
        super.activate();
    }

    getListGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipCommonCriteriaListService.getListGridColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            let dataGrid = getGridInstance( this.commmonCriteriaGridContainer );

            selectCommonCriterion(this.domain.commonCriteriaIndex);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if(e.selectedRowsData.length > 0) {
                e.commonCriteriaIndex = e.selectedRowsData[0].rowIndex;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    selectCommonCriterion(index) {
        let dataGrid = getGridInstance( this.commmonCriteriaGridContainer );
        let rows = dataGrid.getVisibleRows();
        for(let row of rows) {
            if(row.rowType == 'data') {
                if(row.data.rowIndex == index) {
                    dataGrid.selectRows([row.key], false);
                }
            }
        }
    }
}

export default IpCommonCriteriaListController;
