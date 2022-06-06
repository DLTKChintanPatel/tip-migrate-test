// LINT_TAG 3A7D9C2F8C3B00E2E45809D5307B93BB188AC5230801B2D295DF79E0CA8117B6
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var currentScope = {};

class RouteCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'routeCodeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.routeCodeListGridContainer = 'routeCodeListGridContainer';
        this.routeCodeStepListGridContainer = 'routeCodeStepListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$state = $state;
        currentScope = this;
        this.isBUOracleERPIntegrated = this.getBUIntegratedInterfaceInfo("ORACLE");
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
        this.initialize();
    }

    initialize() {
        $('#routeCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#routeCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#routeCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#routeCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.routeCodeListGridConfig = this.getRouteCodeListGridConfig();
        this.routeCodeListGridData = [];
        this.routeCodeStepListGridConfig = this.getRouteCodeStepListGridConfig();
        this.routeCodeStepListGridData = [];
        this.findForm = {};
        this.routeCodeRowData = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findRouteCode() {
        angular.element('#routeCodeListTab').trigger('click');

        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findForm.partNumber);
        }
        if (this.findForm.ncNumber) {
            this.dataService.addMRUEntry("ncNumberMRU", this.findForm.ncNumber);
        }

        this.routeCodeListGridData = [];
        let params = {
            "routeCode":          this.findForm.routeCode,
            "routingNumber":      this.findForm.routingNumber,
            "description":        this.findForm.description,
            "mrpRevision":        this.findForm.mrpRevision,
            "alternate":          this.findForm.alternate,
            "hostOrganization":   this.findForm.hostOrganization,
            "orgRouteCode":       this.findForm.originalRouteCode,
            "ncNumber":           this.findForm.ncNumber,
            "routingType":        this.findForm.routingType,
            "routingReleased":    this.findForm.routingReleased == true ? 'T' : (this.findForm.routingReleased == false ? 'F' : this.findForm.routingReleased),
            "businessUnit":       this.userData.businessUnit,
            "planNumber":         this.findForm.planNumber,
            "planRevision":       this.findForm.planRevision,
            "partNumber":         this.findForm.partNumber,
            "partRevision":       this.findForm.partRevision,
            "parentPlanNumber":   this.parentPlanNumber,
            "planApprovalStatus": this.planApprovalStatus
        };

        if (this.currentBusinessUnitOnly) {
            params.currentBusinessUnitOnly = true;
        }

        this.dataService.findRouteCodeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.routeCodeListGridData = data.data.routeCodeList;
            }
        });
    }

    prevRecord() {
        this.navigateNcRecord(-1);
    }

    nextRecord() {
        this.navigateNcRecord(1);
    }

    firstRecord() {
        this.navigateNcRecord(0);
    }

    lastRecord() {
        this.navigateNcRecord(this.routeCodeListGridData.length);
    }

    navigateNcRecord(indexMove) {
        if (this.routeCodeListGridData) {
            if (indexMove == 0) {
                this.selectNcGridRow(0);
            } else if (indexMove >= this.routeCodeListGridData.length - 1) {
                this.selectNcGridRow(this.routeCodeListGridData.length - 1);
            } else {
                this.selectNcGridRow(this.routeCodeListGridData.indexOf(this.routeCodeRowData) + indexMove);
            }
        }
    }

    selectNcGridRow(index) {
        if (index > -1) {
            this.routeCodeRowData = this.routeCodeListGridData[index];
            this.changeSelectedRow();
            this.loadRouteCodeStepOperations();
        }
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    getRouteCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getRouteCodeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (this.multipleSelect) {
                getGridInstance(this.routeCodeListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.routeCodeListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.routeCodeListGridContainer);
            // var keys = dataGrid.getSelectedRowKeys();
            // if (keys.length == 0) {
            //     e.component.selectRowsByIndexes(0);
            //     this.routeCodeRowData = e.component.getSelectedRowsData(0)[0];
            // }

            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && this.objectIsEmpty(this.routeCodeRowData)) {
                e.component.selectRowsByIndexes(0);
                this.routeCodeRowData = e.component.getSelectedRowsData(0)[0];
                this.loadRouteCodeStepOperations();
            } else if (this.routeCodeRowData) {
                this.changeSelectedRow();
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.routeCodeRowData = e.data;
                this.loadRouteCodeStepOperations();
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.routeCodeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.routeCodeListGridContainer);
        if ( dataGrid ) {
            dataGrid.selectRows(this.routeCodeRowData, false);
            // this.scrollToSelectedListRow(dataGrid, this.routeCodeListGridData.indexOf(this.routeCodeRowData));  //38107
        }
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    getRouteCodeListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTING_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang.ROUTE_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTING_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION,
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang.ORIGINAL_ROUTE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION,
            }

        ];
        if (!this.isBUOracleERPIntegrated) {
            this.columns.push({
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            });
        }

        return this.columns;
    }

    loadRouteCodeStepOperations() {
        if (this.routeCodeRowData && this.routeCodeRowData.routeCode) {
            let params = {
                "routeCode":              this.routeCodeRowData.routeCode,
                "routeRev":               this.routeCodeRowData.routeRev,
                "routeNumber":            this.routeCodeRowData.routeNumber,
                "routingSequenceId":      this.routeCodeRowData.routingSequenceId,
                "planNumber":             this.routeCodeRowData.planNumber,
                "planRevision":           this.routeCodeRowData.planRevision,
                "businessUnit":           this.routeCodeRowData.businessUnit ? this.routeCodeRowData.businessUnit : this.userData.businessUnit,
                "mrpRouteRev":            this.routeCodeRowData.mrpRouteRev,
                "launchExternalTypeList": parentScope.launchExternalTypeList
            };
            this.dataService.getRouteOpStepRelForWorkInstrcutionMassUpdate(params).then(result => result.data)
                .then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] || data.message;
                        angular.element('#warningMess').modal('show');
                    } else if (data.routeOperationStepList) {
                        this.routeCodeStepListGridData = data.routeOperationStepList || [];
                    }
                });
        }
    }

    routeCodeStepTabClick() {
        getGridInstance(this.routeCodeStepListGridContainer).refresh();
    }

    getRouteCodeStepListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getRouteCodeStepListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.routeCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        return gridConfig;
    }

    getRouteCodeStepListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.ROUTING_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTING_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION,
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
                "alignment":          'center',
                "dataField":          'fromHost',
                "caption":            lang.FROM_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTING_SEQUENCE_ID,
            },

        ];

        return this.columns;
    }

    routeCodeGridClickOK() {
        if (!this.multipleSelect) {
            parentScope.routeCodeFindFormGridClickOK(this.routeCodeRowData);
        } else {
            let dataGrid = getGridInstance(this.routeCodeListGridContainer);
            parentScope.routeCodeFindFormGridMultipleClickOK(dataGrid.getSelectedRowsData());
        }
        angular.element('#routeCodeQuery').modal('hide');
    }

    routeCodeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.routeCodeRowData = {};
    }

    isPlanNumberDisabled() {
        if (this.$state.current.name.includes('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting')) {
            // return true;
            return false;
        } else {
            return false;
        }
    }
    getBUIntegratedInterfaceInfo(mrpType) {
        let self = this;
        if (!self.userData.interfaceProfileListForCurrentBU) {
            let response = self.getBUIntegratedInterfaceInfoFromDBPromise();
            return response.then(result => {
                if (result.data) {
                    this.userData.interfaceProfileListForCurrentBU = angular.copy(result.data.interfaceProfileToBuDTO);
                    return self.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false;
                }
            });
        } else {
            return self.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false;
        }
    }
}

export function openRouteCodeFindForm(pageScope, multipleSelect, currentBusinessUnitOnly, parentPlanNumber, planApprovalStatus) {
    angular.element('#routeCodeQueryTab').trigger('click');
    currentScope.multipleSelect = multipleSelect;
    currentScope.currentBusinessUnitOnly = currentBusinessUnitOnly;

    if (parentPlanNumber == null) {
        parentPlanNumber = -1;
    } else {
        currentScope.findForm.planNumber = parentPlanNumber;
    }

    currentScope.parentPlanNumber = parentPlanNumber;
    currentScope.planApprovalStatus = planApprovalStatus;

    parentScope = pageScope;
}

export default RouteCodeFindFormController;
