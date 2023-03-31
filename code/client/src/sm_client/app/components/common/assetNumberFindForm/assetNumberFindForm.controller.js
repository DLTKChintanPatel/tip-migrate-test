
// LINT_TAG D575D705896CE799D61A29700A3705A09A2343A3F686289B6C67778715E276A0
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openAssetCategoryFindForm } from '../../common/assetCategoryFindForm/assetCategoryFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openAssetFamilyFindForm } from '../../common/assetFamilyFindForm/assetFamilyFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import TreeListController, { getTreeListInstance } from "../../treeList/treeList.controller";
import lodash from "lodash";

import Enums from '../../common/enums';

var parentScope = {};
var childScope = {};
var multiSelect = false;

class AssetNumberFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService, messageDialogBoxService) {
        this.name = 'assetNumberFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.assetNumberListGridContainer = 'assetNumberFindFormListGridContainer';
        this.statusCodeGridContainer = 'statusCodeAuxillaryGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.clearObject = {};
        this.findFormLoaded = {};
        this.fixedStatusList = [];
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        childScope = this;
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
        this.initialize();
    }

    getMRUItems() {
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.customerMRUValues = this.dataService.getMRUList("customerNumberMRU");
    }

    saveMRUItems() {
        if (this.findForm.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findForm.partNumber);
        }
        if (this.findForm.supplier) {
            this.dataService.addMRUEntry("supplierMRU", this.findForm.supplier);
        }
        if (this.findForm.owningOrganization) {
            this.dataService.addMRUEntry("customerNumberMRU", this.findForm.owningOrganization);
        }
    }

    initialize() {
        this.clearObject.stockRoomList = this.clearObject.stockRoomList || null;
        this.clearObject.gtype = this.clearObject.gtype || null ;
        this.clearObject.stockRoom = this.clearObject.stockRoom || null;
        $('#assetNumberQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetNumberQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetNumberQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetNumberQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.assetNumberListGridConfig = this.getAssetNumberListGridConfig();
        this.assetNumberListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
        this.toggleBtn = 1;
        this.selectedRows = [];
        this.statusCodeList = [];
        this.clearFields();
        this.getMRUItems();
        this.statusCodeGridConfig = this.getStatusCodeGridConfig();
        this.getAssetStatusList();
    }

    generateTree(assetNumberListGridData) {
        this.toolNumbersToIdMap = {};
        assetNumberListGridData.forEach((row, i) => {
            row.keyId = i + 1;
            this.toolNumbersToIdMap[row.toolNum] = row.keyId;
        });
        assetNumberListGridData.forEach(row => {
            row.parentIdExpr = lodash.get(this.toolNumbersToIdMap, row.testStationNum, 0);
        });
    }

    getAssetStatusList() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "toolRecording": this.isToolRecording
        };
        this.dataService.getAssetStatusList(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.statusCodeList = data.data.statusList ? data.data.statusList : [];
                if (this.fixedStatusList && this.fixedStatusList.length) {
                    this.statusCodeList = this.statusCodeList.filter(row => this.fixedStatusList.includes(row.gtStatusCode));
                    if (this.statusCodeList.length == 0) {
                        this.statusCodeList = this.fixedStatusList.map(row => {
                            return { "gtStatusCode": row };
                        });
                    }
                }
                let dataGrid = getGridInstance(this.statusCodeGridContainer);
                dataGrid.refresh();
                dataGrid.repaint();
                dataGrid.selectAll();
            }
        });
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findAssetNumberCodes() {
        if (this.clearObject.stockRoomList) {
            if (this.clearObject.stockRoomList.findIndex(item => item.gtype == this.findForm.gtype && item.stockRoom == this.findForm.stockRoom) == -1) {
                this.messageDialogBoxService.show(this.vari[0].CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.findForm.gtype = this.clearObject.gtype;
                    this.findForm.stockRoom = this.clearObject.stockRoom;
                    $('#findFormGtype').focus();
                });
                return;
            }
        }

        this.assetNumberListGridData = [];
        this.findForm.isForTransfer = this.isForTransfer;
        let params = {
            ...this.findForm
        };
        let dataGrid = getGridInstance(this.statusCodeGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        params.statusList = selectedRows.map(row => row.gtStatusCode);
        if (params.statusList.length == 0) {
            this.showWarningMessage('YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING');
            return;
        }
        params.calStandard = params.calStandard == true ? 'T' : ((params.calStandard == 'F' || params.calStandard == false) ? 'F' : null);
        this.saveMRUItems();
        params.businessUnit = this.userData.businessUnit;
        this.dataService.findAssetNumberList(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.generateTree(data.data.gtMasterList || []);
                if (!this.isForTransfer) {
                    this.assetNumberListGridData = data.data.gtMasterList || [];
                } else {
                    this.assetNumberListGridData = data.data.transactionList || [];
                    for (let i = 0; i < this.assetNumberListGridData.length; i++) {
                        let item = this.assetNumberListGridData[i];
                        item.gtype = item.inToolType;
                        item.stockRoom = item.inStockRoom;
                        item.keyId = i + 1;
                        item.parentIdExpr = 0;
                    }
                }
                getTreeListInstance(this.assetNumberListGridContainer).refresh();
                angular.element('#findAssetResult').trigger('click');
            }
        });
    }

    processSelection() {
        let parentList = [];
        let allTools = [];
        parentList = this.selectedRows.map(row => row.toolNum);
        allTools = this.selectedRows.map(row => row.toolNum);
        while (parentList.length) {
            let newList = this.assetNumberListGridData.filter(row => (!allTools.includes(row.toolNum)) && (parentList.includes(row.testStationNum)));
            parentList = [];
            newList.forEach(row=>{
                this.selectedRows.push(row);
                parentList.push(row.toolNum);
                allTools.push(row.toolNum);
            });
        }
    }

    getAssetNumberListGridConfig() {
        let treeListConfig = new TreeListController().getGridDefaultConfig();
        treeListConfig.keyExpr = 'keyId';
        treeListConfig.columns = this.getAssetNumberListGridColumns(this.vari[0]);
        treeListConfig.parentIdExpr = 'parentIdExpr';
        let onContentReadySuper = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            onContentReadySuper(e);
            let treeList = e.component;
            if (multiSelect) {
                treeList.option('selection.mode', 'multiple');
                treeList.option('selection.recursive', true);
            } else {
                treeList.option('selection.mode', 'single');
            }
            let keys = treeList.getSelectedRowKeys();
            if (keys.length == 0) {
                treeList.selectRowsByIndexes(0);
                this.selectedRows = treeList.getSelectedRowsData();
                if (multiSelect) {
                    this.processSelection();
                }
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            this.selectedRows = event.selectedRowsData;
            if (multiSelect) {
                this.processSelection();
            }
        };
        treeListConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickAssetNumberOkFunction();
                    }, 0);
                }
            }
        };
        return treeListConfig;
    }

    getStatusCodeGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getStatusCodeGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "allowSelectAll":     false,
            "selectAllMode":      'allPages',
            "showCheckBoxesMode": 'none'
        };
        return gridConfig;
    }

    getStatusCodeGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang.STATUS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'statusDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    getAssetNumberListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'toolNum',
                "minWidth":  '150',
                "caption":   lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "dataType":  'date',
                "caption":   lang.DATE_LAST_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE
            }, {
                "alignment": 'center',
                "dataField": 'totalNumUses',
                "caption":   lang.TOTAL_NUMBER_USES
            }, {
                "alignment": 'center',
                "dataField": 'calUses',
                "caption":   lang.CALIBRATION_USES
            }, {
                "alignment": 'center',
                "dataField": 'calIntOrExt',
                "caption":   lang.INTERNAL_OR_EXTERNAL
            }, {
                "alignment": 'center',
                "dataField": 'calStandard',
                "caption":   lang.STANDARD_TOOL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'manufacturerSn',
                "caption":   lang.MANUFACTURER_SERIAL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang.STATUS_CODE
            }, {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   lang.STATUS_REVISED_BY
            }, {
                "alignment": 'center',
                "dataField": 'lastCalBy',
                "caption":   lang.LAST_CALIBRATION_BY
            }, {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            }, {
                "alignment": 'center',
                "dataField": 'fixedAssetNumber',
                "caption":   lang.FIXED_ASSET_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.PO_LINE_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'calStatus',
                "caption":   lang.CALIBRATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'useAsTstStation',
                "caption":   lang.USE_AS_A_TEST_STATION
            },
            {
                "alignment": 'center',
                "dataField": 'vnumber',
                "caption":   lang.CALIBRATION_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'owningOrganization',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang.ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'owningDepartment',
                "caption":   lang.OWNING_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   lang.OWNING_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   lang.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locationCmnts',
                "caption":   lang.LOCATION_COMMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'modelNum',
                "caption":   lang.MODEL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'rangeNum',
                "caption":   lang.RANGE
            }
        ];
        return columns;
    }

    clickAssetNumberOkFunction() {
        parentScope.assetNumberFindFormGridClickOK(this.selectedRows, multiSelect);
    }

    assetNumberGridClickCancel() {
        angular.element('#assetNumberQuery').modal('hide');
        this.clearFields();
        if (parentScope.assetNumberGridClickCancel) {
            parentScope.assetNumberGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {
            ...this.clearObject
        };
        this.assetNumberRowData = {};
        this.toggleBtn = 0;
        this.selectAllOpenStatus();
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.vari[0][msg] ? this.vari[0][msg] : msg, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    hideSubModalEvent(div) {
        angular.element("#" + div).on('hide.bs.modal', () => {
            angular.element('#findAssetQuery').trigger('click');
            angular.element("#" + div).on('hide.bs.modal', () => {});
            setTimeout(() => {
                if ($('.modal').hasClass('in')) {
                    $('body').addClass('modal-open');
                }
            }, 100);
        });
    }

    openPartNumberFind() {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
            angular.element('#partNumberQuery').modal('show');
            this.hideSubModalEvent('partNumberQuery');
        }, 0);
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.findForm.partNumber = row[0].partNumber;
        }
    }

    openAssetCategoryFindForm() {
        this.findFormLoaded.assetCategoryFindForm = true;
        this.timeout(() => {
            openAssetCategoryFindForm(this);
            this.hideSubModalEvent('assetCategoryQuery');
        }, 0);
    }

    assetCategoryFindFormGridClickOK(data) {
        this.findForm.category = data.caCategory;
    }

    openSupplierFindForm () {
        this.findFormLoaded.supplierFindForm = true;
        this.timeout(() => {
            angular.element( '#supplierQuery' ).modal( 'show' );
            openSupplierFindForm(this);
            this.hideSubModalEvent('supplierQuery');
        }, 0);
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.findForm.supplier = selectedRow.supplierNumber;
    }

    openCustomerFindForm() {
        this.findFormLoaded.customerFindForm = true;
        this.timeout(() => {
            angular.element("#customerQuery").modal("show");
            openCustomerFindForm(this);
            this.hideSubModalEvent('customerQuery');
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element("#customerQuery").modal("hide");
        if (selectedRow && selectedRow[0].customer) {
            this.findForm.owningOrganization = selectedRow[0].customer;
        }
    }

    openAssetFamilyFindForm () {
        this.findFormLoaded.assetFamilyFindForm = true;
        this.timeout(() => {
            angular.element( '#assetFamilyQuery' ).modal( 'show' );
            openAssetFamilyFindForm(this);
            this.hideSubModalEvent('assetFamilyQuery');
        }, 0);
    }

    assetFamilyFindFormGridClickOK(selectedRow) {
        angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].toolFamily) {
            this.findForm.toolFamily = selectedRow[0].toolFamily;
        }
    }

    openLocationFindForm () {
        this.findFormLoaded.locationCodeFindForm = true;
        this.timeout(() => {
            angular.element('#locationQuery').modal( 'show' );
            let lookupParams = {
                "moduleType": "GT"
            };
            openLocationFindForm(this, lookupParams, false);
            this.hideSubModalEvent('locationQuery');
        }, 0);
    }

    locationFindFormGridClickOK(selectedRow) {
        angular.element( '#locationQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.length > 0) {
            this.findForm.locationCode = selectedRow[0].locateCode;
        }
    }

    openStockRoomLocFindForm () {
        this.findFormLoaded.stockRoomLocFindForm = true;
        this.timeout(() => {
            angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
            openStockRoomLocFindForm(this);
            this.hideSubModalEvent('stockRoomFamilyQuery');
        }, 0);
    }

    stockRoomLocFindFormGridClickOK(selectedRow) {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.length > 0) {
            this.findForm.location = selectedRow[0].location;
        }
    }

    selectAllOpenStatus() {
        let dataGrid = getGridInstance(this.statusCodeGridContainer);
        if (dataGrid) {
            if (this.toggleBtn) {
                this.toggleBtn = 0;
                dataGrid.selectAll();
            } else {
                this.toggleBtn = 1;
                dataGrid.deselectAll();
            }
        }
    }

    triggerQueryTab() {
        angular.element('#findAssetQuery').trigger('click');
        setTimeout(() => {
            if ($('.modal').hasClass('in')) {
                $('body').addClass('modal-open');
            }
        }, 100);
    }
}

export function openAssetNumberFindForm(pageScope, selectionModeMultiple, gtData, statusObj, toolRecording) {
    angular.element('#findAssetQuery').trigger('click');
    parentScope = pageScope;

    if (selectionModeMultiple) {
        if (selectionModeMultiple == true) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    let clearObject = {};
    childScope.gtDataReadOnly = false;
    if (gtData) {
        clearObject.gtype = gtData.gtype;
        clearObject.stockRoom = gtData.stockRoom;
        clearObject.stockRoomList = gtData.stockRoomList;
        if (gtData.screenName == "specificCalibrationDetail") {
            clearObject.calStandard = undefined;
        } else {
            clearObject.calStandard = gtData.calStandard ? true : false;
        }
        childScope.gtDataReadOnly = gtData.readOnly;
        childScope.isForTransfer = gtData.isForTransfer ? true : false;
    }
    let fixedStatusList = [];
    if (statusObj) {
        fixedStatusList = statusObj.statusList;
    }
    let isToolRecording = false;
    if (toolRecording) {
        isToolRecording = true;
    }
    childScope.clearObject = clearObject;
    childScope.fixedStatusList = fixedStatusList;
    childScope.isToolRecording = isToolRecording;
    childScope.initialize();
}

export default AssetNumberFindFormController;
