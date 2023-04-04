// LINT_TAG 80C284312227837C7F5225F7588EA4A82EA16CACBE7656C14B0925BF7393C57F
'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TcManageIndentureTiController extends TcManageIndentureController {
    constructor (tcManageIndentureTiService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(tcManageIndentureTiService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.tcManageIndentureIpService = tcManageIndentureTiService;

        this.tcTiListGridContainer = "tcTiListGridContainer";
        this.tcTiListGridConfig = this.getTiListGridConfig(this.vari);
        if (this.traceableconfigurationdomain.manageIndenturedListsData) {
            this.traceableConfigTiList = this.traceableconfigurationdomain.manageIndenturedListsData.tiList;
        }

        $scope.$on( 'tcManageIndentureRowChange', () => {
            this.traceableConfigTiList = this.traceableconfigurationdomain.manageIndenturedListsData.tiList;
        });
    }

    getTiListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTcTiListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        gridConfig.onContentReady = ( e ) => {
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    getTcTiListGridColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'serialnum',
                "caption":   lang.SERIAL_NUMBER,
            }, {
                "alignment": "center",
                "dataField": 'snsn',
                "caption":   lang.SEQUENCE_NUMBER,
            }, {
                "alignment": "center",
                "dataField": 'dateCodeQuantity',
                "caption":   lang.INSPECTION_QUANTITY,
            }, {
                "alignment": "center",
                "dataField": 'defectQty',
                "caption":   lang.DEFECT_QUANTITY,
            }, {
                "alignment": "center",
                "dataField": 'defectnum',
                "caption":   lang.DEFECT_NUMBER,
            }, {
                "alignment": "center",
                "dataField": 'retestInsp',
                "caption":   lang.REINSPECTION,
                "dataType":  'boolean'
            }, {
                "alignment": "center",
                "dataField": 'operation',
                "caption":   lang.OPERATION_CODE,
            }, {
                "alignment": "center",
                "dataField": 'stepOrder',
                "caption":   lang.OPERATION,
            }, {
                "alignment": "center",
                "dataField": 'stepOrderSub',
                "caption":   lang.STEP_ORDER_SUB,
            }, {
                "alignment": "center",
                "dataField": 'opdatetime',
                "caption":   lang.DATE_COMPLETE,
                "dataType":  'string'
            }, {
                "alignment": "center",
                "dataField": 'operator',
                "caption":   lang.COMPLETE_BY,
            }
        ];
    }
}

export default TcManageIndentureTiController;
