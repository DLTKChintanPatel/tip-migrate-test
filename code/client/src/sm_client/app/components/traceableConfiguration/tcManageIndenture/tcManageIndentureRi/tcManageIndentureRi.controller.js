// LINT_TAG C358F57816F5B0AB1FF83A7BBA48A1A4ACA96830FE220763B2D7E2D96B12CB58
'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class TcManageIndentureRiController extends TcManageIndentureController {
    constructor (tcManageIndentureRiService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(tcManageIndentureRiService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.tcManageIndentureRiService = tcManageIndentureRiService;

        this.tcRiListGridContainer = "tcRiListGridContainer";
        this.tcRiListGridConfig = this.getRiListGridConfig(this.vari);
        if (this.traceableconfigurationdomain.manageIndenturedListsData) {
            this.traceableConfigRiList = this.traceableconfigurationdomain.manageIndenturedListsData.riList;
        }

        $scope.$on( 'tcManageIndentureRowChange', () => {
            this.traceableConfigRiList = this.traceableconfigurationdomain.manageIndenturedListsData.riList;
        });
    }

    getRiListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTcRiListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e, true);
            $log.info('onContentReady', e);
            e.component.endUpdate();
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                self.rowClicked(e.data);
            }
        };
        return gridConfig;
    }

    rowClicked(data) {
        if (data.receiverNum) {
            this.moveToRelatedScreenOnGridClick(data.receiverNum, "RI");
        }
    }

    getTcRiListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inspStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'risn',
                "caption":   lang.RISN
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'partOnHold',
                "caption":   lang.PART_ON_HOLD
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.PO_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'startedBy',
                "caption":   lang.STARTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'inspByName',
                "caption":   lang.INSPECTED_BY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreated',
                "dataType":  "date",
                "caption":   lang.DATE_SOURCE_INSERTED
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  "date",
                "caption":   lang.DATE_INSP_STARTED
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  "date",
                "caption":   lang.DATE_MRP_NEEDED
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOpen',
                "caption":   lang.QUANTITY_OPEN
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.QUANTITY_ACCEPTED
            },
            {
                "alignment": 'center',
                "dataField": 'qtyRejected',
                "caption":   lang.QUANTITY_RTV
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption":   lang.QUANTITY_NCR
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDestroyed',
                "caption":   lang.QUANTITY_DESTROYED_IN_TEST
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.QUANTITY_SCRAPPED
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'isSerialized',
                "caption":   lang.SERIALIZED_RECEIPT
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'reinspect',
                "caption":   lang.REINSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'mfgCageCode',
                "caption":   lang.MANUFACTURER_CAGE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'wdsProject',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'country',
                "caption":   lang.COUNTRY_OF_ORIGIN
            },
        ];
        return columns;
    }
}

export default TcManageIndentureRiController;
