// LINT_TAG 7627997A84074D2E0A18961F85760D7177802082676F737E31DE8DB6EE11C04F
'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TcManageIndentureDmController extends TcManageIndentureController {
    constructor (tcManageIndentureDmService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(tcManageIndentureDmService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.tcManageIndentureDmService = tcManageIndentureDmService;

        this.tcDmListGridContainer = "tcDmListGridContainer";
        this.tcDmListGridConfig = this.getDmListGridConfig(this.vari);
        this.traceableConfigDmList = [];
    }

    getDmListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTcDmListGridColumns( vari[0] );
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
        };
        return gridConfig;
    }

    getTcDmListGridColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'dmsn',
                "caption":   lang.DM_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'dmStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": "center",
                "dataField": 'docTitle',
                "caption":   lang.TITLE
            },
            {
                "alignment": "center",
                "dataField": 'documentIdentifier',
                "caption":   lang.IDENTIFIER
            },
            {
                "alignment": "center",
                "dataField": 'filename',
                "caption":   lang.DOCUMENT
            },
            {
                "alignment": "center",
                "dataField": 'docRev',
                "caption":   lang.DOCUMENT_REVISION,
            },
            {
                "alignment": "center",
                "dataField": 'dmReferenceDoc',
                "caption":   lang.REFERENCE_DOCUMENT
            },
            {
                "alignment": "center",
                "dataField": 'revision',
                "caption":   lang.DM_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE_CODE
            },
            {
                "alignment": "center",
                "dataField": 'dmCategory',
                "caption":   lang.DM_CATEGORY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'whoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": "center",
                "dataField": 'docAuthor',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": "center",
                "dataField": 'owner',
                "caption":   lang.OWNER
            },
            {
                "alignment": "center",
                "dataField": 'dateReleased',
                "caption":   lang.DOCUMENT_RELEASED
            },
            {
                "alignment": "center",
                "dataField": '', // NEED TO FIND
                "caption":   lang.OWNED_BY_PARENT
            },
            {
                "alignment": "center",
                "dataField": 'parentDocument',
                "caption":   lang.PARENT_DOC
            },
            {
                "alignment": "center",
                "dataField": '', // NEED TO FIND
                "caption":   lang.PARENT_DM_NUMBER
            },
            {
                "alignment": "center",
                "dataField": '', // NEED TO FIND
                "caption":   lang.PARENT_DM_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'deptNumber',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment":          "center",
                "dataField":          'docSuperseded',
                "caption":            lang.DOC_SUPERESED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": "center",
                "dataField": 'dateCreate',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": "center",
                "dataField": 'dateReleased',
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": "center",
                "dataField": 'docReviewDate',
                "dataType":  'date',
                "caption":   lang.DOC_REVIEW_DATE
            },
            {
                "alignment": "center",
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": "center",
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": "center",
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": "center",
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'location',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": "center",
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": "center",
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'poLine',
                "caption":   lang.PO_LINE
            },
            {
                "alignment": "center",
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'productSubgroup',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": "center",
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": "center",
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": "center",
                "dataField": '', // NEED TO FIND
                "caption":   lang.RELEASE_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER
            }
        ];
    }
}

export default TcManageIndentureDmController;
