// LINT_TAG 37C300377B9A0D2A1273AB53E763258EA98FA20F732A8E332AF03A53CB626256
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
var parentScope = {};
var singleSelect = false;
var pnff;
import { registerEventToFocusBackModalOnceFrontModalHide } from "../../components.controller";

class PartNumberFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        this.name = 'partNumberFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.partNumberListGridContainer = 'partNumberListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberListGridConfig = [];
        pnff = this;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.initialize();
        let self = this;
        if ( this.vari ) {
            this.partNumberListGridConfig = this.getPartNumberListGridConfig();
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.partNumberListGridConfig = self.getPartNumberListGridConfig();
            } );
        }

        $scope.checkBoxToggled = function (e) {
            $log.info(e);
            if (e.value == undefined) {
                /**
                 * Return - in this case, else we get into a loop
                 *  and go out of stack.
                 */
                return;
            }
            if (e.previousValue) {
                /** Handles the case when the previous value is true */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };
    }

    initialize(params) {
        let ids = [
            '#partNumberQuery',
            '#partNumberQueryPrevent',
        ];
        for (let id of ids) {
            $(id).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $(id).find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $(id).on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $(id).on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
        }
        this.partNumberQueryListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
        if (params && params.forceTraceBySerialNumber != null && params.forceTraceBySerialNumber != undefined) {
            this.findForm.traceBySerialNumber = params.forceTraceBySerialNumber == 'T';
            this.disableTraceBySerialNumber = true;
        } else {
            this.findForm.traceBySerialNumber = undefined;
            this.disableTraceBySerialNumber = false;
        }
        if (params && params.forceIntervalControlledItem != null && params.forceIntervalControlledItem != undefined) {
            this.findForm.intervalControlledItem = params.forceIntervalControlledItem == 'T';
            this.disableIntervalControlledItem = true;
        } else {
            this.findForm.intervalControlledItem = undefined;
            this.disableIntervalControlledItem = false;
        }
        if (params && params.forceAvailableForMtbf != null && params.forceAvailableForMtbf != undefined) {
            this.findForm.availableForMtbf = params.forceAvailableForMtbf == 'T';
            this.disableAvailableForMtbf = true;
        } else {
            this.findForm.availableForMtbf = undefined;
            this.disableAvailableForMtbf = false;
        }
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findPartNumbers () {
        angular.element( '#fpnumResult' ).trigger( 'click' );
        this.partNumberQueryListGridData = [];
        if ( this.findForm.partNumber ) {
            this.dataService.addMRUEntry( "partNumberMRU", this.findForm.partNumber );
        }
        if ( this.findForm.commodityCode ) {
            this.dataService.addMRUEntry( "commodityCodeMRU", this.findForm.commodityCode );
        }
        let params = {
            "partNumber":             this.findForm.partNumber ? ( this.findForm.partNumber ).toUpperCase() : this.findForm.partNumber,
            "partGroup":              this.findForm.partGroup ? ( this.findForm.partGroup ).toUpperCase() : this.findForm.partGroup,
            "partDesc":               this.findForm.partDesc,
            "commodityCode":          this.findForm.commodityCode ? ( this.findForm.commodityCode ).toUpperCase() : this.findForm.commodityCode,
            "routeCode":              this.findForm.routeCode ? ( this.findForm.routeCode ).toUpperCase() : this.findForm.routeCode,
            "altMfgPart":             null,
            "isTypeAhead":            false,
            "itemMake":               this.findForm.itemMake == true ? 'T' : ( this.findForm.itemMake == false ? 'F' : this.findForm.itemMake ),
            "inspRequired":           this.findForm.inspRequired == true ? 'T' : ( this.findForm.inspRequired == false ? 'F' : this.findForm.inspRequired ),
            "itemBuy":                this.findForm.itemBuy == true ? 'T' : ( this.findForm.itemBuy == false ? 'F' : this.findForm.itemBuy ),
            "riPlanningRequired":     this.findForm.riPlanningRequired == true ? 'T' : ( this.findForm.riPlanningRequired == false ? 'F' : this.findForm.riPlanningRequired ),
            "traceBySerialNumber":    this.findForm.traceBySerialNumber == true ? 'T' : (this.findForm.traceBySerialNumber == false ? 'F' : this.findForm.traceBySerialNumber),
            "intervalControlledItem": this.findForm.intervalControlledItem == true ? 'T' : (this.findForm.intervalControlledItem == false ? 'F' : this.findForm.intervalControlledItem),
            "availableForMtbf":       this.findForm.availableForMtbf == true ? 'T' : (this.findForm.availableForMtbf == false ? 'F' : this.findForm.availableForMtbf),
            "itemType":               this.findForm.itemType,
            "businessUnit":           this.userData.businessUnit,
            "supplierSiteCodeMap":    this.userData.supplierSiteCodeMap
        };
        this.dataService.getPartNumberList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#partNumberQuery' ).modal( 'hide' );
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.partNumberQueryListGridData = data.data.gItemMasterList;
            }
        } );
    }

    getPartNumberListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getPartNumberListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        //  gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( singleSelect ) {
                getGridInstance( this.partNumberListGridContainer ).option( 'selection.mode', 'single' );
            } else {
                getGridInstance( this.partNumberListGridContainer ).option( 'selection.mode', 'multiple' );
            }

            var dataGrid = getGridInstance( this.partNumberListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickPartNumberOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    onResize(event) {
        event.target.innerWidth;
    }

    getPartNumberListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.PART_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'classCode',
                "caption":   lang.ITEM_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'invCode',
                "caption":   lang.INVENTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang.PART_BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'rStatus',
                "caption":   lang.RECORD_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'routCodeSn',
                "caption":   lang.SN_ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   lang.SHELF_LIFE_DAYS
            },
            {
                "alignment": 'center',
                "dataField": 'snPatternNumber',
                "caption":   lang.PATTERN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'tarrifCode',
                "caption":   lang.TARRIF_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'itemMake',
                "caption":   lang.ITEM_MAKE,
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'itemBuy',
                "caption":   lang.ITEM_BUY,
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'inspRequired',
                "caption":   lang.INSP_REQUIRED,
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'riPlanningRequired',
                "caption":   lang.RI_PLANNING_REQUIRED,
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang.ITEM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'customerReportable',
                "caption":   lang.CUSTOMER_REPORTABLE,
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickPartNumberOkFunction () {
        this.clearFields();
        let dataGrid = getGridInstance( this.partNumberListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.partNumberFindFormGridClickOK( selectedRows );
        angular.element('#partNumberQuery').modal('hide');
    }

    partNumberGridClickCancel () {
        this.clearFields();
        if ( parentScope.partNumberFindFormClickCancel ) {
            parentScope.partNumberFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
    }
}

export function openPartNumberFindForm ( pageScope, selectionModeSingle, params) {
    if (pageScope.userData.consolidatedSecurityGroup.itarAllowFindPartForm == 'T') {
        angular.element( '#partNumberQuery' ).modal( 'show' );

        angular.element( '#fpnumQuery' ).trigger( 'click' );
        parentScope = pageScope;
        if ( selectionModeSingle ) {
            if ( selectionModeSingle == true ) {
                singleSelect = true;
            } else {
                singleSelect = false;
            }
        } else {
            singleSelect = false;
        }
        $log.info("singleSelect: ", singleSelect);
        if (parentScope.pnQueryRouteCode) {
            $log.info("openPartNumberFindForm-parentScope.pnQueryRouteCode: ", parentScope.pnQueryRouteCode);
            angular.element( '#fpnumResult' ).trigger( 'click' );
            pnff.partNumberQueryListGridData = [];
            pnff.partNumberQueryListGridData = parentScope.pnData;
            // pnff.findPartNumbers();
        } else {
            pnff.initialize(params);
        }

        // console.log(parentScope.getMultiPartObjectFromThis(fieldName));
    } else {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        angular.element("#partNumberQueryPrevent").modal('show');
    }
}

export function focusBackModalWhenPartNumberFindFormHide() {
    registerEventToFocusBackModalOnceFrontModalHide("#partNumberQuery");
}

// export default PartNumberFindFormController;
export default PartNumberFindFormController;
