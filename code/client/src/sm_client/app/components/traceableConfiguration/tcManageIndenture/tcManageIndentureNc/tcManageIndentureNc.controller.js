// LINT_TAG 536FFC90F8DB555323576E8FEB189A65459ED620BACC5174F61E9F7CB6951F7
'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class TcManageIndentureNcController extends TcManageIndentureController {
    constructor (tcManageIndentureNcService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(tcManageIndentureNcService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.tcManageIndentureNcService = tcManageIndentureNcService;
        this.traceableconfigurationdomain = traceableconfigurationdomain;
        this.tcNcListGridContainer = "tcNcListGridContainer";
        this.$state = $state;
        this.tcNcListGridConfig = this.getNcListGridConfig(this.vari);
        if (this.traceableconfigurationdomain.manageIndenturedListsData) {
            this.traceableConfigNcList = this.traceableconfigurationdomain.manageIndenturedListsData.ncList;
        }

        $scope.$on( 'tcManageIndentureRowChange', () => {
            this.traceableConfigNcList = this.traceableconfigurationdomain.manageIndenturedListsData.ncList;
        });
    }

    getNcListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTcNcListGridColumns( vari[0] );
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
        if (data.ncnumber) {
            this.moveToRelatedScreenOnGridClick(data.ncnumber, "NC");
        }
    }

    getTcNcListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncType',
                "caption":   lang.TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'ncPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreated',
                "dataType":  "date",
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateClosed',
                "dataType":  "date",
                "caption":   lang.NC_DATE_CLOSED
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "caption":   lang.NC_SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "caption":   lang.NC_PO
            },
            {
                "alignment": 'center',
                "dataField": 'ncLn',
                "caption":   lang.NC_PO_LN
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUM
            },

            {
                "alignment": 'center',
                "dataField": 'dateCheckedOut',
                "dataType":  'date',
                "caption":   lang.DATE_CHECKED_OUT,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'checkedOutBy',
                "caption":   lang.CHECKED_OUT_BY,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'dateCheckedIn',
                "dataType":  'date',
                "caption":   lang.DATE_CHECKED_IN,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'checkedInBy',
                "caption":   lang.CHECKED_IN_BY,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'dateReleased',
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'releasedBy',
                "caption":   lang.RELEASED_BY,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'checkedStatus',
                "caption":   lang.PHYSICAL_ACCOUNTABILITY_STATUS,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'physicalAccountability',
                "caption":   lang.PHYSICAL_ACCOUNTABILITY,
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'ncLotQty',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "caption":   lang.QUANTITY_NC
            },
            {
                "alignment": 'center',
                "dataField": 'ncWhoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "caption":   lang.ASSIGNED_TO_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncInspector',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "caption":   lang.AUTHOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncPnRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'ncBuyer',
                "caption":   lang.Buyer
            },
            {
                "alignment": 'center',
                "dataField": 'ncRecNum',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'ncCommodity',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncFactoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncContract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'ncPriority',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "caption":   lang.LAST_ESC_ID
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  "date",
                "caption":   lang.DATE_NEXT_ESC_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCca',
                "dataType":  "date",
                "caption":   lang.DATE_NC_CCA
            },
            {
                "alignment": 'center',
                "dataField": 'ncDatePre',
                "dataType":  "date",
                "caption":   lang.DATE_NC_PRE
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateAppr',
                "dataType":  "date",
                "caption":   lang.DATE_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  "date",
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  "date",
                "caption":   lang.DUE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'ncDocumentPriority',
                "caption":   lang.NC_DOCUMENT_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'customerNcnumber',
                "caption":   lang.CUSTOMER_NC_NUMBER
            },
        ];
        return columns;
    }
}

export default TcManageIndentureNcController;
