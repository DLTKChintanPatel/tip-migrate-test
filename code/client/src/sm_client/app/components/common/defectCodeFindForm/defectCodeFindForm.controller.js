// LINT_TAG 830D64678738384E36A9248B909410FC2E0BA157581DF4A702F6F1A720EF8D9C
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";
var self = {};
var multiSelect = false;
var gridContainer = null;
class DefectCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'defectCodeFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.defectCodeListGridContainer = 'defectCodeListGridContainer';
        gridContainer = this.defectCodeListGridContainer;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#defectCodeFindForm').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#defectCodeFindForm').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#defectCodeFindForm').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#defectCodeFindForm').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.defectCodeListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
        self = this;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDefectCodes() {
        angular.element('#defectCodeResult').trigger('click');
        this.defectCodeListGridData = [];
        this.defectCodeListGridConfig = this.getDefectCodeListGridConfig();
        let params = {
            "defectCode":               this.findForm.defectCode ? this.findForm.defectCode.toUpperCase() : "",
            "defLongDesc":              this.findForm.defLongDesc,
            "appliesToNc":              this.findForm.appliesToNc == true ? 'T' : (this.findForm.appliesToNc == false ? 'F' : this.findForm.appliesToNc),
            "appliesToCh":              this.findForm.appliesToCh  == true ? 'T' : (this.findForm.appliesToCh == false ? 'F' : this.findForm.appliesToCh),
            "appliesToIp":              this.findForm.appliesToIp  == true ? 'T' : (this.findForm.appliesToIp == false ? 'F' : this.findForm.appliesToIp),
            "appliesToSpr":             this.findForm.appliesToSpr  == true ? 'T' : (this.findForm.appliesToSpr == false ? 'F' : this.findForm.appliesToSpr),
            "appliesToSn":              this.findForm.appliesToSn  == true ? 'T' : (this.findForm.appliesToSn == false ? 'F' : this.findForm.appliesToSn),
            "appliesToFracas":          this.findForm.appliesToFracas  == true ? 'T' : (this.findForm.appliesToFracas == false ? 'F' : this.findForm.appliesToFracas),
            "appliesToMtbfReporting":   this.findForm.appliesToMtbfReporting == true ? 'T' : (this.findForm.appliesToMtbfReporting == false ? 'F' : this.findForm.appliesToMtbfReporting),
            "excludeFromDpm":           this.findForm.excludeFromDpm  == true ? 'T' : (this.findForm.excludeFromDpm == false ? 'F' : this.findForm.excludeFromDpm),
            "forceFailChain":           this.findForm.forceFailChain  == true ? 'T' : (this.findForm.forceFailChain == false ? 'F' : this.findForm.forceFailChain),
            "forceNcCreation":          this.findForm.forceNcCreation  == true ? 'T' : (this.findForm.forceNcCreation == false ? 'F' : this.findForm.forceNcCreation),
            "useForExcessiveDelidding": this.findForm.useForExcessiveDelidding  == true ? 'T' : (this.findForm.useForExcessiveDelidding == false ? 'F' : this.findForm.useForExcessiveDelidding),
            "useForEscessiveRework":    this.findForm.useForEscessiveRework  == true ? 'T' : (this.findForm.useForEscessiveRework == false ? 'F' : this.findForm.useForEscessiveRework),
            "forceCompDetails":         this.findForm.forceCompDetails  == true ? 'T' : (this.findForm.forceCompDetails == false ? 'F' : this.findForm.forceCompDetails),
            "assembly":                 this.findForm.assembly  == true ? 'T' : (this.findForm.assembly == false ? 'F' : this.findForm.assembly),
            "componentDefect":          this.findForm.componentDefect  == true ? 'T' : (this.findForm.componentDefect == false ? 'F' : this.findForm.componentDefect),
            "operErrorDefect":          this.findForm.operErrorDefect  == true ? 'T' : (this.findForm.operErrorDefect == false ? 'F' : this.findForm.operErrorDefect),
            "businessUnit":             this.userData.businessUnit,
        };
        this.dataService.getDefectCodesList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#defectCodeFindForm').modal('hide');
                angular.element('#warningMessage').modal('show');
            } else {
                if (data.data.gDefectCodes) {
                    this.defectCodeListGridData = data.data.gDefectCodes;
                } else {
                    this.defectCodeListGridData = [];
                }
                if (!this.defectCodeListGridData || !(this.defectCodeListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getDefectCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.defectCodeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['selection'] = { "mode": "multiple" };
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if ( multiSelect ) {
                getGridInstance( this.defectCodeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.defectCodeListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.defectCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.defectCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.defectCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickDefectCodeOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    defectCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defLongDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            lang.APPLIES_TO_SN,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true) ? true : false;
                    return cellvalue;
                },
            },
            // {
            //     "alignment":          'center',
            //     "dataField":          'appliesToSpr',
            //     "caption":            lang.APPLIES_TO_SPR,
            //     "dataType":           'boolean',
            //     "calculateCellValue": function (data) {
            //         let cellvalue = (data.appliesToSpr == 'T' || data.appliesToSpr == true) ? true : false;
            //         return cellvalue;
            //     },
            // },
            {
                "alignment":          'center',
                "dataField":          'appliesToCh',
                "caption":            lang.APPLIES_TO_CH,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang.APPLIES_TO_CA,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToMtbfReporting',
                "caption":            lang.APPLIES_TO_MTBF_REPORTING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToMtbfReporting == 'T' || data.appliesToMtbfReporting == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'excludeFromDpm',
                "caption":            lang.EXCLUDE_THIS_DEFECT_FROM_CALCULATIONS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.excludeFromDpm == 'T' || data.excludeFromDpm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forceFailChain',
                "caption":            lang.FORCE_CREATION_OF_FAILURE_CHAIN_TRANSACTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forceNcCreation',
                "caption":            lang.FORCE_NC_CREATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceNcCreation == 'T' || data.forceNcCreation == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForExcessiveDelidding',
                "caption":            lang.DEFECT_TOWARDS_EXCESSIVE_DELIDDING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForExcessiveDelidding == 'T' || data.useForExcessiveDelidding == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForEscessiveRework',
                "caption":            lang.DEFECT_TOWARDS_EXCESSIVE_REWORK,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForEscessiveRework == 'T' || data.useForEscessiveRework == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forceCompDetails',
                "caption":            lang.FORCE_ENTRY_OF_COMPONENT_PARTS_FOR_DEFECTS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceCompDetails == 'T' || data.forceCompDetails == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'componentDefect',
                "caption":            lang.COMPONENT,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.componentDefect == 'T' || data.componentDefect == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'assembly',
                "caption":            lang.ASSEMBLY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.assembly == 'T' || data.assembly == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'operErrorDefect',
                "caption":            lang.OPERATOR,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.operErrorDefect == 'T' || data.operErrorDefect == true) ? true : false;
                    return cellvalue;
                },
            },

        ];
        if (!this.userData.licenseInfo.fleetManagement) {
            let index = columns.findIndex(column => column.dataField == 'appliesToMtbfReporting');
            columns.splice(index, 1);
        }
        return columns;
    }

    clickDefectCodeOkFunction() {
        let dataGrid = getGridInstance(this.defectCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.defectCodeFindFormGridClickOK(selectedRows);
        angular.element('#defectCodeFindForm').modal('hide');
    }

    defectCodeGridClickCancel() {
        this.clearFields();
        if (parentScope.defectCodeFindFormGridClickCancel) {
            parentScope.defectCodeFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.defectCodeRowData = {};
    }
}

export function openDefectCodeFindForm(pageScope, type,  selectionModeMultiple) {
    angular.element('#defectCodeFindForm').modal("show");
    parentScope = pageScope;
    moduleType = type;
    if (self && self.findForm && moduleType) {
        self.findForm = {};
        switch (moduleType.moduleType) {
            case "NC":
                self.findForm.appliesToNc = true;
                self.findForm.appliesToNcDisabled = true;
                break;
            case "CH":
                self.findForm.appliesToCh = true;
                self.findForm.appliesToChDisabled = true;
                break;
            case "IP":
                self.findForm.appliesToIp = true;
                self.findForm.appliesToIpDisabled = true;
                break;
            // case "SPR":
            //     self.findForm.appliesToSpr = true;
            //     self.findForm.appliesToSprDisabled = true;
            //     break;
            case "SN":
                self.findForm.appliesToSn = true;
                self.findForm.appliesToSnDisabled = true;
                break;
            default:
                break;
        }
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
    angular.element('#defectCodeQuery').trigger('click');
}

export default DefectCodeFindFormController;
