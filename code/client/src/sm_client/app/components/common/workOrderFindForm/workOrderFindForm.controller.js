// LINT_TAG 94456A278FD2011DB607A5C170926F0F66A6C1FF08CF3EB5AB325DDA1F6D5916
'use strict';
import $log from 'hlog';
import ComponentController, { registerEventToFocusBackModalOnceFrontModalHide } from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import { openProjectFindForm } from '../projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';

var parentScope = {};
var woff;
var  multiSelect;

class WorkOrderFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, $compile, $timeout, dataService, messageDialogBoxService ) {
        super( 'WorkOrderFindFormController', dataService, $state, $q, $scope );
        this.name = 'workOrderFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;

        this.workOrderListGridContainer = 'workOrderListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.routeTypes = [];
        this.setupDone = true;
        this.forcedPartNumber = "";
        this.init();
        this.$scope = $scope;
        this.$compile = $compile;
        woff = this;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        this.typeList = [];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        this.findForm.workOrderStatus = [ "REL", "WIP" ];
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.getWorkOrderTypeList();
    }
    init() {
        $('#WorkOrderFind').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#WorkOrderFind').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#WorkOrderFind').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        this.lang = this.vari[0];
        this.workOrderListGridConfig = this.getWorkOrderListGridConfig();
        this.workOrderListGridData = [];
        this.findForm = {};
        this.isOKDisabled = true;
        this.woMRU = this.dataService.getMRUList( "workOrderMRU" );
        this.pnMRU = this.dataService.getMRUList( "partNumberMRU" );

        let item = {
            "id":   "P",
            "name": this.lang.PRIMARY
        };
        this.routeTypes.push( item );
        item = {
            "id":   "S",
            "name": this.lang.STANDARD
        };
        this.routeTypes.push( item );
        item = {
            "id":   "R",
            "name": this.lang.REWORK
        };
        this.routeTypes.push( item );
        item = {
            "id":   "O",
            "name": this.lang.OTHER
        };
        this.routeTypes.push( item );
    }

    setup ( forcedPartNumber, traceMethod ) {
        $log.info( "workOrderFindForm setup" );
        $log.info( "vari: " + this.vari );
        $log.info( "lang: " + this.lang );

        this.forcedPartNumber = forcedPartNumber ? forcedPartNumber : "";
        this.traceMethod = traceMethod ? traceMethod : "";
        this.clickTimer = null;
        this.lastRowCLickedId = null;

        this.clearFields();
    }

    isNullOrEmpty ( field ) {
        return ( field == '' || field == null || field == 0 );
    }

    findWorkOrder () {
        $log.info( "findWorkOrder" );
        angular.element( '#fwoResultTab' ).trigger( 'click' );
        this.workOrderListGridData = [];

        if ( this.findForm.workOrder ) {
            this.dataService.addMRUEntry( "workOrderMRU", this.findForm.workOrder );
        }
        if ( this.findForm.partNumber ) {
            this.dataService.addMRUEntry( "partNumberMRU", this.findForm.partNumber );
        }
        let params = {
            "workOrder":                 this.findForm.workOrder,
            "partNumber":                this.findForm.partNumber,
            "serialnum":                 this.findForm.serialnum,
            "partRevision":              this.findForm.partRevision,
            "adddate":                   [ this.dateToFrmtDate( this.findForm.adddate ), this.dateToFrmtDate( this.findForm.adddate2 ) ],
            "jobdate":                   [ this.dateToFrmtDate( this.findForm.jobdate ), this.dateToFrmtDate( this.findForm.jobdate2 ) ],
            "project":                   this.findForm.project,
            "contract":                  this.findForm.contract,
            "priority":                  this.findForm.priority,
            "schCompleteDate":           [ this.dateToFrmtDate( this.findForm.schCompleteDate ), this.dateToFrmtDate( this.findForm.schCompleteDate2 ) ],
            "workOrderType":             this.findForm.workOrderType,
            "acctClassCode":             this.findForm.acctClassCode,
            "orderQty":                  this.findForm.orderQty,
            "routeReleased":             this.findForm.routeReleased == true ? 'T' : (this.findForm.routeReleased == false ? 'F' : this.findForm.routeReleased),
            "workOrderStatus":           this.findForm.workOrderStatus ? this.findForm.workOrderStatus : [],
            "planner":                   this.findForm.planner,
            "subjobNum":                 this.findForm.subjobNum,
            "customerId":                this.findForm.customerId,
            "woPriority":                this.findForm.woPriority,
            "woOffset":                  this.findForm.woOffset,
            "workSupervisor":            this.findForm.workSupervisor,
            "templateRouteCodeUsed":     this.findForm.templateRouteCodeUsed,
            "templateRouteRevUsed":      this.findForm.templateRouteRevUsed,
            "routeType":                 this.findForm.routeType,
            "traceMethod":               this.traceMethod,
            "planNumber":                this.findForm.planNumber,
            "planRevision":              this.findForm.planRevision,
            "alternate":                 this.findForm.alternate,
            "excludeWorkOrderOpSteps":   this.excludeWorkOrderOpSteps,
            "lotCode":                   this.findForm.lotCode,
            "excludingWorkOrders":       this.findForm.excludingWorkOrders,
            "checkAlternate":            this.findForm.checkAlternate,
            "projectId":                 this.findForm.projectId,
            "taskId":                    this.findForm.taskId,
            "planningGroup":             this.findForm.planningGroup,
            "warehouse":                 this.findForm.warehouse,
            "hostOrganization":          this.findForm.hostOrganization,
            "parametersNeedToBeChecked": this.findForm.parametersNeedToBeChecked ? this.findForm.parametersNeedToBeChecked : [],
            "fromScreen":                this.fromScreen,
            "supplierSiteCodeMap":       this.userData.supplierSiteCodeMap
        };
        this.dataService.findWorkOrderList( params ).then( data => {
            if ( data.data.message ) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                if (data.data.messageType == "INFO") {
                    this.workOrderListGridData = data.data.list;
                    if ( !this.workOrderListGridData || !( this.workOrderListGridData.length > 0 ) ) {
                        this.isOKDisabled = true;
                    } else {
                        this.isOKDisabled = false;
                    }
                    let dataGrid = getGridInstance( this.workOrderListGridContainer );
                    dataGrid.repaint();
                }
            } else {
                this.workOrderListGridData = data.data.list;
                if ( !this.workOrderListGridData || !( this.workOrderListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                } else {
                    this.isOKDisabled = false;
                }
                let dataGrid = getGridInstance( this.workOrderListGridContainer );
                dataGrid.repaint();
            }
        } );
    }

    getWorkOrderListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getWorkOrderListGridColumns( this.lang );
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
                getGridInstance( this.workOrderListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.workOrderListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance( this.workOrderListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.workOrderRowData = e.component.getSelectedRowsData( 0 )[0];
                if (this.workOrderRowData) {
                    this.isOKDisabled = false;
                } else {
                    this.isOKDisabled = true;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.isOKDisabled = false;
                self.workOrderRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        self.clickWorkOrderOkFunction();
                    }, 0);
                }
                // // standard gridDoubleClick doesn't work, as we need both single & double click.
                // // the only difference is whether or not we navigate to the new page
                // if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                //     clearTimeout(this.clickTimer);
                //     this.clickTimer = null;
                //     this.lastRowCLickedId = e.rowIndex;
                //     if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                //         self.workOrderRowData = e.data;
                //         self.clickWorkOrderOkFunction();
                //     }
                // } else {
                //     this.clickTimer = setTimeout(function () {
                //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                //             self.workOrderRowData = e.data;
                //         }
                //     }, 350);
                // }
                // this.lastRowCLickedId = e.rowIndex;
            }
        };
        return gridConfig;
    }

    getWorkOrderListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'adddate',
                "dataType":  'date',
                "caption":   lang.DATE_ADDED_TO_SYSTEM
            },
            {
                "alignment": 'center',
                "dataField": 'subjobNum',
                "caption":   lang.SUBJOB_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'planner',
                "caption":      lang.PLANNER,
                "cellTemplate": (container, options) => {
                    if (options.data.workSupervisor) {
                        container.append(`${options.data.workSupervisor} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownPlanner(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "caption":   lang.DATE_COMPLETE_SCHED
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteCodeUsed',
                "caption":   lang.ROUTE_TEMPLATE
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang.ROUTE_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'woPriority',
                "caption":   lang.WORKORDER_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'woOffset',
                "caption":   lang.WORKORDER_OFFSET
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'workSupervisor',
                "caption":      lang.WORK_SUPERVISOR,
                "cellTemplate": (container, options) => {
                    if (options.data.workSupervisor) {
                        container.append(`${options.data.workSupervisor} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownWorkSupervisor(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTE_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'acctClassCode',
                "caption":   lang.ACCT_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'templateRoutingSeqIdUsed',
                "caption":   lang.ROUTE_SEQ_ID
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            }

        ];
        return columns;
    }

    clickWorkOrderOkFunction () {
        // woff.context = 'parent' || 'child'
        $log.info( "clickWorkOrderOkFunction" );
        let dataGrid = getGridInstance( this.workOrderListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        let workOrderFindResult;
        if (multiSelect) {
            workOrderFindResult = selectedRows;
        } else {
            workOrderFindResult = selectedRows[0];
        }
        angular.element('#WorkOrderFind').modal('hide');
        if (woff.context === 'parent') {
            parentScope.selectParentWorkOrderFind( workOrderFindResult );
        } else if (woff.context === 'child') {
            parentScope.selectChildWorkOrderFind( workOrderFindResult );
        } else {
            parentScope.selectWorkOrderFind(workOrderFindResult, woff.context);
        }
    }

    workOrderGridClickCancel () {
        this.clearFields();
        if ( parentScope.workOrderFindFormClickCancel ) {
            parentScope.workOrderFindFormClickCancel();
        }
    }

    clearFields () {
        $log.info( "clearFields" );
        this.findForm = {
            ...this.OriginalFindForm
        };
        this.workOrderRowData = {};
        if ( this.forcedPartNumber != "" ) {
            this.findForm.partNumber = this.forcedPartNumber;
        }
        this.findForm.workOrderStatus = [ "REL", "WIP" ];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
    }

    drilldownWorkSupervisor(index) {
        let datagrid = getGridInstance(this.workOrderListGridContainer);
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
        let datagrid = getGridInstance(this.workOrderListGridContainer);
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

    openWorkOrderFindForm ( pageScope, traceMethod, forcedPartNumber ) {
        $log.info( "openWorkOrderFindForm" );
        parentScope = pageScope;
        woff.lang = parentScope.vari[0];
        woff.setup( forcedPartNumber, traceMethod );
        angular.element( '#WorkOrderFind' ).modal('show');
        angular.element( '#fwoQueryTab' ).trigger( 'click' );
    }

    handleOkCancel(id) {
        angular.element(`#${id}`).modal('hide');
        setTimeout(() => {
            angular.element('#WorkOrderFind').modal('show');
            angular.element('#fwoQueryTab').trigger('click');
        }, 1);
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(rowData) {
        this.findForm.project = rowData[0].project;
        this.findForm.contract = rowData[0].contract;
        this.findForm.priority = rowData[0].priorityRating;
        this.handleOkCancel('projectQuery');
    }

    projectFindFormClickCancel() {
        this.handleOkCancel('projectQuery');
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(selectedRow) {
        this.findForm.contract = selectedRow[0].contract;
        this.handleOkCancel('contractQuery');
    }

    contractFindFormGridClickCancel() {
        this.handleOkCancel('contractQuery');
    }

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.findForm.workOrderStatus = [ "REL", "WIP" ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.findForm.workOrderStatus = [];
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

    getWorkOrderTypeList() {
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getWorkOrderTypeList(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let tempList = [ { "id": null, "name": "" } ];
                data.data.workRecordList.forEach(function(item) {
                    let obj = {};
                    obj.id = item.workOrderType;
                    obj.name = item.workOrderType + (item.workOrderTypeDesc ? " - " + item.workOrderTypeDesc : "");
                    tempList.push(obj);
                });
                this.typeList = tempList;
            }
        });
    }
}

export function openWorkOrderFindForm ( pageScope, context, traceMethod, forcedPartNumber, multipleSelection, findFormState, excludeWorkOrderOpSteps, fromScreen) {
    $log.info( "openWorkOrderFindForm" );
    parentScope = pageScope;
    woff.lang = parentScope.vari[0];
    woff.findForm = {
        ...findFormState
    };
    woff.OriginalFindForm = {
        ...findFormState
    };
    woff.excludeWorkOrderOpSteps = excludeWorkOrderOpSteps;
    multiSelect = multipleSelection;
    woff.setup( forcedPartNumber, traceMethod );
    woff.context = context;
    woff.fromScreen = fromScreen;
    angular.element( '#WorkOrderFind' ).modal('show');
    angular.element( '#fwoQueryTab' ).trigger( 'click' );
}

export function focusBackModalWhenWorkOrderFindFormHide() {
    registerEventToFocusBackModalOnceFrontModalHide("#WorkOrderFind");
}

export default WorkOrderFindFormController;
