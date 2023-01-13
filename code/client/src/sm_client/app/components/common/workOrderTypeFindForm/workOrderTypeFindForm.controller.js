// LINT_TAG 2F53FAB8B7C34EB453DFC056DD23A94BD2EC5BC04292AEA6ECD70BA2259C6F2C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';

var parentScope = {};
var woff;
var  multiSelect;

class WorkOrderTypeFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, $compile, dataService, messageDialogBoxService ) {
        super( 'WorkOrderTypeFindFormController', dataService, $state, $q, $scope );
        this.name = 'workOrderTypeFindForm';
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.workOrderTypeListGridContainer = 'workOrderTypeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.setupDone = true;
        this.init();
        this.$scope = $scope;
        this.$compile = $compile;
        woff = this;
    }
    init() {
        $('#WorkOrderTypeFind').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#WorkOrderTypeFind').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#WorkOrderTypeFind').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#WorkOrderTypeFind').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.lang = this.vari[0];
        this.workOrderTypeListGridConfig = this.getWorkOrderTypeListGridConfig();
        this.workOrderTypeListGridData = [];
        this.findForm = {};
        this.isOKDisabled = true;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
    }

    setup ( forcedPartNumber, traceMethod ) {
        $log.info( "workOrderTypeFindForm setup" );
        $log.info( "vari: " + this.vari );
        $log.info( "lang: " + this.lang );

        this.clearFields();
        this.clickTimer = null;
        this.lastRowCLickedId = null;
    }

    isNullOrEmpty ( field ) {
        return ( field == '' || field == null || field == 0 );
    }

    findWorkOrderType () {
        $log.info( "findWorkOrder" );
        angular.element( '#fwoTypeResultTab' ).trigger( 'click' );
        this.workOrderTypeListGridData = [];

        let params = {
            "workOrderType":           this.findForm.workOrderType,
            "workOrderTypeDesc":       this.findForm.workOrderTypeDesc,
            "autoAssignSerialNumbers": this.findForm.autoAssignSerialNumbers == true ? "T" : this.findForm.autoAssignSerialNumbers == false ? "F" : null,
            "suppressAutoCreateTc":    this.findForm.suppressAutoCreateTc == true ? "T" : this.findForm.suppressAutoCreateTc == false ? "F" : null,
            "updateUidOnReassign":     this.findForm.updateUidOnReassign == true ? "T" : this.findForm.updateUidOnReassign == false ? "F" : null,
            "rStatus":                 "A",
            "businessUnit":            this.userData.businessUnit
        };
        this.dataService.getWorkOrderTypeList( params ).then( data => {
            if ( data.data.message ) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                if (data.data.messageType == "INFO") {
                    this.workOrderTypeListGridData = data.data.list;
                    if ( !this.workOrderTypeListGridData || !( this.workOrderTypeListGridData.length > 0 ) ) {
                        this.isOKDisabled = true;
                    }
                    let dataGrid = getGridInstance( this.workOrderTypeListGridContainer );
                    dataGrid.repaint();
                }
            } else {
                this.workOrderTypeListGridData = data.data.workRecordList;
                if ( !this.workOrderTypeListGridData || !( this.workOrderTypeListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
                let dataGrid = getGridInstance( this.workOrderTypeListGridContainer );
                dataGrid.repaint();
            }
        } );
    }

    getWorkOrderTypeListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getWorkOrderTypeListGridColumns( this.lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        let self = this;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( multiSelect ) {
                getGridInstance( this.workOrderTypeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.workOrderTypeListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance( this.workOrderTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.workOrderRowData = e.component.getSelectedRowsData( 0 )[0];
                this.isOKDisabled = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.workOrderRowData = e.data;
            this.isOKDisabled = false;
        };
        gridConfig.onRowClick = (e) => {
            this.isOKDisabled = false;
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
            if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                clearTimeout(this.clickTimer);
                this.clickTimer = null;
                this.lastRowCLickedId = e.rowIndex;
                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    self.workOrderRowData = e.data;
                    self.clickWorkOrderOkFunction();
                }
            } else {
                this.clickTimer = setTimeout(function () {
                    if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                        self.workOrderRowData = e.data;
                    }
                }, 350);
            }
            this.lastRowCLickedId = e.rowIndex;
        };
        return gridConfig;
    }

    getWorkOrderTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderTypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'autoAssignSerialNumbers',
                "caption":            lang.AUTO_ASSIGN_SERIAL_NUMBERS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoAssignSerialNumbers == 'T' || data.autoAssignSerialNumbers == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'suppressAutoCreateTc',
                "caption":            lang.SUPPRESS_AUTO_CREATION_OF_TRACEABLE_CONFIGURATIONS_FOR_THIS_WO_TYPE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.suppressAutoCreateTc == 'T' || data.suppressAutoCreateTc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'updateUidOnReassign',
                "caption":            lang.UPDATE_UID_ON_REASSIGN,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updateUidOnReassign == 'T' || data.updateUidOnReassign == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickWorkOrderOkFunction () {
        // woff.context = 'parent' || 'child'
        $log.info( "clickWorkOrderOkFunction" );
        let dataGrid = getGridInstance( this.workOrderTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        let workOrderTypeFindResult;
        if (multiSelect) {
            workOrderTypeFindResult = selectedRows;
        } else {
            workOrderTypeFindResult = selectedRows[0];
        }
        parentScope.selectWorkOrderTypeFind(workOrderTypeFindResult);
    }

    workOrderTypeGridClickCancel () {
        this.clearFields();
        if ( parentScope.workOrderTypeFindFormClickCancel ) {
            parentScope.workOrderTypeFindFormClickCancel();
        }
    }

    clearFields () {
        $log.info( "clearFields" );
        this.findForm = {
            ...this.OriginalFindForm
        };
        this.workOrderRowData = {};
    }

    drilldownWorkSupervisor(index) {
        let datagrid = getGridInstance(this.workOrderTypeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownFormWorkSupervisor() {
        this.viewInfoDrilldown(this.findForm.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.workOrderTypeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.planner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

    drilldownFormPlanner() {
        this.viewInfoDrilldown(this.findForm.planner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    openWorkOrderTypeFindForm ( pageScope ) {
        $log.info( "openWorkOrderTypeFindForm" );
        parentScope = pageScope;
        woff.lang = parentScope.vari[0];
        woff.setup();
        angular.element( '#WorkOrderTypeFind' ).modal('show');
        angular.element( '#fwoTypeQueryTab' ).trigger( 'click' );
    }
}

export function openWorkOrderTypeFindForm ( pageScope, multipleSelection) {
    $log.info( "openWorkOrderTypeFindForm" );
    parentScope = pageScope;
    woff.lang = parentScope.vari[0];
    woff.findForm = {
    };
    woff.OriginalFindForm = {
    };
    multiSelect = multipleSelection;
    woff.setup();
    angular.element( '#WorkOrderTypeFind' ).modal('show');
    angular.element( '#fwoTypeQueryTab' ).trigger( 'click' );
}

export default WorkOrderTypeFindFormController;
