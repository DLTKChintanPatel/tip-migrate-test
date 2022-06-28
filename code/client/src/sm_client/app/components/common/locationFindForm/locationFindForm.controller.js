// LINT_TAG 94F6E9F933ED8024425BA975B6DBF399AE154FDAE10DE1B2064CC472DE994B51
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../loginIdFindForm/loginIdFindForm.controller';
var parentScope = {};
var lookupParams = {};
var multiSelect = false;
var gridContainer = null;

//Possible module types [AM,CA,CH,DM,GT,IP,NC,RI,SN,TM]

class LocationFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'locationFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.locationListGridContainer = 'locationListGridContainer';
        gridContainer = this.locationListGridContainer ;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.loginIdType = null;
        this.initialize();
    }

    initialize() {
        $('#locationQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#locationQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#locationQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#locationQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.locationListGridConfig = this.getLocationListGridConfig();
        this.locationListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findLocationCodes() {
        angular.element('#findlocResult').trigger('click');
        this.locationListGridData = [];
        let params = {
            "locationCode":          this.findForm.locationCode,
            "description":           this.findForm.description,
            "moduleType":            lookupParams.moduleType,
            "businessUnit":          this.userData.businessUnit,
            "primaryContact":        this.findForm.primaryContact,
            "alternateContact":      this.findForm.alternateContact,
            "secondaryContact":      this.findForm.secondaryContact,
            "useContractToLocation": (lookupParams.useContractToLocation && lookupParams.useContractToLocation == "T") ? "T" : "F",
            "contract":              (lookupParams.contract) ? lookupParams.contract : "",
        };

        this.dataService.getLocationList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#locationQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.locationListGridData = data.data.locationCodesList;
                if (!this.locationListGridData || !(this.locationListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                } else {
                    this.isOKDisabled = false;
                }
            }
        });
    }

    getLocationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getLocationListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            if ( multiSelect ) {
                getGridInstance( this.locationListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.locationListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.locationListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.locationRowData = e.component.getSelectedRowsData(0)[0];
            }
            e.component.endUpdate();
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.locationRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickLocationOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getLocationListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   'Location Code'
            },
            {
                "alignment": 'center',
                "dataField": 'locateCodeDesc',
                "caption":   'Description'
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAm',
                "caption":            'Applies to AM',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToAm == 'T' || data.appliesToAm == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            'Applies to CA',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCh',
                "caption":            'Applies to CH',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToDm',
                "caption":            'Applies to DM',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToDm == 'T' || data.appliesToDm == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToGt',
                "caption":            'Applies to GT',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToGt == 'T' || data.appliesToGt == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            'Applies to IP',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            'Applies to NC',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRi',
                "caption":            'Applies to RI',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            'Applies to SN',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToTm',
                "caption":            'Applies to TM',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToTm == 'T' || data.appliesToTm == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'primaryLocationContact',
                "caption":   'Primary Contact'
            },
            {
                "alignment": 'center',
                "dataField": 'secondaryLocationContact',
                "caption":   'Secondary Contact'
            },
            {
                "alignment": 'center',
                "dataField": 'alternateLocationContact',
                "caption":   'Alternate Contact'
            },
            {
                "alignment":          'center',
                "dataField":          'useLocToBinLocRel',
                "caption":            'Use Location to Bin Location Relation',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useLocToBinLocRel == 'T' || data.useLocToBinLocRel == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            },

        ];
        return columns;
    }

    clickLocationOkFunction() {
        let dataGrid = getGridInstance(this.locationListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.locationFindFormGridClickOK(selectedRows);
    }

    locationGridClickCancel() {
        this.clearFields();
        if (parentScope.locationFindFormClickCancel) {
            parentScope.locationFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.locationRowData = {};
    }

    primaryContact() {
        angular.element('#loginIdQuery').modal('show');
        this.loginIdType = 'primary';
        openLoginIdFindForm(this);
    }

    secondaryContact() {
        angular.element('#loginIdQuery').modal('show');
        this.loginIdType = 'secondary';
        openLoginIdFindForm(this);
    }

    alternateContact() {
        angular.element('#loginIdQuery').modal('show');
        this.loginIdType = 'alternate';
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        openTab(event, 'findLocationQuery');
        if (this.loginIdType) {
            if (this.loginIdType == 'primary') {
                this.findForm.primaryContact = rowData[0].loginId;
            } else if (this.loginIdType == 'secondary') {
                this.findForm.secondaryContact = rowData[0].loginId;
            } else if (this.loginIdType == 'alternate') {
                this.findForm.alternateContact = rowData[0].loginId;
            }
            this.loginIdType = null;
        }
    }
}

export function openLocationFindForm(pageScope, params, selectionModeMultiple) {
    angular.element('#findlocQuery').trigger('click');
    parentScope = pageScope;
    if (params) {
        lookupParams = params;
    } else {
        lookupParams = {};
    }

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    if (gridContainer) {
        var gridInst = getGridInstance( gridContainer );
        if (gridInst) {
            if ( multiSelect ) {
                gridInst.option( 'selection.mode', 'multiple' );
            } else {
                gridInst.option( 'selection.mode', 'single' );
            }
        }
    }
}

export default LocationFindFormController;