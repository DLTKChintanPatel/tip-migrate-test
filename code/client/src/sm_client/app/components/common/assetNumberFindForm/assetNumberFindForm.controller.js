
// LINT_TAG A097992AF2B899187F688B97A671789566E8E6D4FCC6EF737BEEA8D5A04A5603
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openAssetCategoryFindForm } from '../../common/assetCategoryFindForm/assetCategoryFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
// import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openAssetFamilyFindForm } from '../../common/assetFamilyFindForm/assetFamilyFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';

import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class AssetNumberFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService) {
        this.name = 'assetNumberFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.assetNumberListGridContainer = 'assetNumberListGridContainer'
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.assetNumberListGridConfig = this.getAssetNumberListGridConfig();
        this.assetNumberListGridData = [];
        this.findForm = {}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true
        }
        return false
    }

    findAssetNumberCodes() {
        angular.element('#findlogResult').trigger('click');
        this.assetNumberListGridData = [];
        let params = {
            assetNumber: this.findForm.assetNumber,
            departmentNumber: this.findForm.departmentNumber,
        }
        this.dataService.getAssetNumberList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#assetNumberQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else {
                this.assetNumberListGridData = data.data.gtToolFamilyResponseList;
                if (!this.assetNumberListGridData || !(this.assetNumberListGridData.length > 0)) {
                    this.isOKDisabled = true
                }
            }
        });
    }

    getAssetNumberListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getAssetNumberListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.assetNumberListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.assetNumberListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.assetNumberListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.assetNumberRowData = e.component.getSelectedRowsData(0)[0];
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.assetNumberRowData = e.data;
        }
        return gridConfig;
    }

    getAssetNumberListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'assetNumber',
                caption: 'Login Id',
                cellTemplate: (container, options) => {
                    if (options.data.assetNumber) {
                        container.append(`${options.data.assetNumber} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAssetNumber(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: 'toolNum',
                caption: 'Tool Number'
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: 'Description'
            },
            {
                alignment: 'center',
                dataField: 'stockRoom',
                caption: 'Stock Room'
            },
            {
                alignment: 'center',
                dataField: 'gtype',
                caption: 'Tool Type'
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: 'Category Code'
            },
            {
                alignment: 'center',
                dataField: 'stockRoom',
                caption: 'Stock Room Location'
            },
            {
                alignment: 'center',
                dataField: 'lastCalDate',
                caption: 'Date Last Calibration'
            },
            {
                alignment: 'center',
                dataField: 'calDueDate',
                caption: 'Date Next calibration Due'
            }, {
                alignment: 'center',
                dataField: 'totalNumUses',
                caption: 'Total Number Uses'
            }, {
                alignment: 'center',
                dataField: 'calUses',
                caption: 'Calibration Uses'
            }, {
                alignment: 'center',
                dataField: 'calIntOrExt',
                caption: 'Internal or External'
            }, {
                alignment: 'center',
                dataField: 'calStandard',
                caption: 'Standard Tool Number'
            }, {
                alignment: 'center',
                dataField: 'manufacturerSn',
                caption: 'Manufacturer Serial Number'
            }, {
                alignment: 'center',
                dataField: 'gtStatusCode',
                caption: 'Status Code'
            }, {
                alignment: 'center',
                dataField: 'statusCodeLogin',
                caption: 'Status Revised by'
            }, {
                alignment: 'center',
                dataField: 'lastCalBy',
                caption: 'Last Calibration By'
            }, {
                alignment: 'center',
                dataField: 'partNumber',
                caption: 'Part Number'
            }, {
                alignment: 'center',
                dataField: 'partRevision',
                caption: 'Part Revision'
            }, {
                alignment: 'center',
                dataField: 'fixedAssetNumber',
                caption: 'Fixed Asset Number'
            }, {
                alignment: 'center',
                dataField: 'poNumber',
                caption: 'PO Number'
            }, {
                alignment: 'center',
                dataField: 'lineNumber',
                caption: 'PO Line Number'
            }, {
                alignment: 'center',
                dataField: 'calStatus',
                caption: 'Calibration Status'
            },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: 'Customer'
            // },
            {
                alignment: 'center',
                dataField: 'toolFamily',
                caption: 'Tool Family'
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: 'Skill Level'
            },
            {
                alignment: 'center',
                dataField: 'owningDepartment',
                caption: 'Owning Department'
            },
            {
                alignment: 'center',
                dataField: 'owningContract',
                caption: 'Owning Contact'
            },
            {
                alignment: 'center',
                dataField: 'custodian',
                caption: 'Custodian'
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: 'Location Code'
            },
            {
                alignment: 'center',
                dataField: 'locationCmnts',
                caption: 'Location Comments'
            },
            {
                alignment: 'center',
                dataField: 'modelNum',
                caption: 'Model Number'
            },
            {
                alignment: 'center',
                dataField: 'rangeNum',
                caption: 'Range'
            }
        ];
        return columns;
    }

    clickAssetNumberOkFunction() {
        let dataGrid = getGridInstance(this.assetNumberListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.assetNumberFindFormGridClickOK(selectedRows);

    }

    assetNumberGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {}
        this.assetNumberRowData = {}
    }

    drilldownAssetNumber(index) {
        let datagrid = getGridInstance(this.assetNumberListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.assetNumber, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.assetNumberListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.assetNumberListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.findForm.supervisor, this.vari[0].SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(value, caption, type) {
        //caption is the title for said drilldown
        if (!this.isNullOrEmpty(value) && type != null) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit": userData.businessUnit,
                "drilldownType": type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    openPartNumberFind() {
        openPartNumberFindForm(this, true);
        angular.element('#partNumberQuery').modal('show')
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(row && row[0].partNumber){
            this.amspecificcriteriadomain.query.partNumber = row[0].partNumber;
        }
    }

    openAssetCategoryFindForm() {
        angular.element('#assetCategoryQuery').modal('show');
        openAssetCategoryFindForm(this, this.selectMultipleRelation);
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.record.supplier = selectedRow.supplierNumber;
    }
    openCustomerFindForm() {
        angular.element("#customerQuery").modal("show")
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element("#customerQuery").modal("hide");
        if(selectedRow && selectedRow[0].customer) {
            this.domain.currentBusinessUnitDetail.restrictCustomer = selectedRow[0].customer;
            this.domain.currentBusinessUnitDetail.restrictCustomerName = selectedRow[0].customerName;
            this.currentBusinessUnitDataChanged();
        }
    }
    openAssetFamilyFindForm () {
        angular.element( '#assetFamilyQuery' ).modal( 'show' );
        openAssetFamilyFindForm( this );
    }

    AssetFindFormGridClickOK ( selectedRow ) {
        angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        this.record.supplier = selectedRow.supplierNumber;
    }

    openStockRoomLocFindForm () {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
        openStockRoomLocFindForm( this );
    }

    StockRoomLocFindFormGridClickOK ( selectedRow ) {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
        this.record.supplier = selectedRow.supplierNumber;
    }
    
}
export function openAssetNumberFindForm(pageScope){
    angular.element('#assetNumberQuery').trigger('click');
    parentScope = pageScope;
    openTab(event, 'findAssetNumberQuery');
}

export default AssetNumberFindFormController;

// export function openAssetNumberFindForm(pageScope, selectionModeMultiple) {
//     angular.element('#assetNumberQuery').trigger('click');
//     parentScope = pageScope;

//     if (selectionModeMultiple) {
//         if (selectionModeMultiple == true) {
//             multiSelect = true;
//         } else {
//             multiSelect = false;
//         }
//     } else {
//         multiSelect = false;
//     }

// }

// export default AssetNumberFindFormController;