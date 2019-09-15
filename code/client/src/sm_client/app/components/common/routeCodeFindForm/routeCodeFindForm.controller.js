// LINT_TAG 253BFE9BBD81C77D3D0688025F85E8BCE9123D74A95933585566A7A086665B60
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var currentScope = {};

class RouteCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'routeCodeFindForm';
        this.dataService = dataService;
        this.routeCodeListGridContainer = 'routeCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$state = $state;
        currentScope = this;
        this.initialize();
    }

    initialize() {
        this.routeCodeListGridConfig = this.getRouteCodeListGridConfig();
        this.routeCodeListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findRouteCode() {
        angular.element('#routeCodeListTab').trigger('click');

        this.routeCodeListGridData = [];
        let params = {
            "routeCode":        this.findForm.routeCode,
            "routingNumber":    this.findForm.routingNumber,
            "description":      this.findForm.description,
            "mrpRevision":      this.findForm.mrpRevision,
            "alternate":        this.findForm.alternate,
            "hostOrganization": this.findForm.hostOrganization,
            "orgRouteCode":     this.findForm.originalRouteCode,
            "ncNumber":         this.findForm.ncNumber,
            "routingType":      this.findForm.routingType,
            "routingReleased":  this.findForm.routingReleased == true ? 'T' : (this.findForm.routingReleased == false ? 'F' : this.findForm.routingReleased),
            "businessUnit":     this.userData.businessUnit,
            "planNumber":       this.findForm.planNumber,
            "planRevision":     this.findForm.planRevision,
            "parentPlanNumber": this.parentPlanNumber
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
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.routeCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.routeCodeRowData = e.data;
        };
        return gridConfig;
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
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED,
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
            return true;
        } else {
            return false;
        }
    }
}

export function openRouteCodeFindForm(pageScope, multipleSelect, currentBusinessUnitOnly, parentPlanNumber) {
    angular.element('#routeCodeQueryTab').trigger('click');
    currentScope.multipleSelect = multipleSelect;
    currentScope.currentBusinessUnitOnly = currentBusinessUnitOnly;

    if (!parentPlanNumber) {
        parentPlanNumber = -1;
    }

    currentScope.parentPlanNumber = parentPlanNumber;
    parentScope = pageScope;
}

export default RouteCodeFindFormController;