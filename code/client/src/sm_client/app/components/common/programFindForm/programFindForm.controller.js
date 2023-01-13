// LINT_TAG DA4ACEFDFEBBF10E6D8209C01B3DBDFE48EED0FC8496F64AFA5F02FC823E8C41
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var lookupParams = {};
var multiSelect = false;
var currentScope = null;

class ProgramFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'programFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.programListGridContainer = 'programListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#programQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#programQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#programQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#programQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.programListGridData = [];
        this.findForm = {};
        this.findForm.fracas = "F";
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findProgramCodes() {
        angular.element('#fprogResult').trigger('click');
        this.programListGridData = [];
        let params = {
            "programCode":          this.findForm.program ? this.findForm.program.toUpperCase() : "",
            "description":          this.findForm.description,
            "businessUnit":         this.userData.businessUnit,
            //            appliesToFracas: this.findForm.fracas,
            "useContractToProgram": (lookupParams.useContractToProgram && lookupParams.useContractToProgram == "T") ? "T" : "F",
            "contract":             (lookupParams.contract) ? lookupParams.contract : "",
            "useProjectToProgram":  (lookupParams.useProjectToProgram && lookupParams.useProjectToProgram == "T") ? "T" : "F",
            "project":              (lookupParams.project) ? lookupParams.project : "",
            "useChTypeToProgram":   (lookupParams.useChTypeToProgram && lookupParams.useChTypeToProgram == "T") ? "T" : "F",
            "chType":               (lookupParams.chType) ? lookupParams.chType : ""
        };

        if (this.findForm.appliesToFracas != undefined) {
            if (this.findForm.appliesToFracas == true) {
                params.appliesToFracas = "T";
            } else {
                params.appliesToFracas = "F";
            }
        }

        this.dataService.getProgramList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#programQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.programListGridConfig = this.getProgramListGridConfig();
                this.programListGridData = data.data.programCodes;
                if (!this.programListGridData || !(this.programListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                } else {
                    this.isOKDisabled = false;
                }
            }
        });
    }

    getProgramListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getProgramListGridColumns(this.vari[0]);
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
            if ( multiSelect ) {
                getGridInstance( this.programListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.programListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.programListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.programRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.programRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickProgramOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getProgramListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            'Applies To FRACAS',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'useAutogenTraceInRi',
                "caption":   lang.AUTO_GENERATED_TYRACE_CODES_IF_ACTIVATED_WILL_BE_APPLIED_TO_RECEIVERS_FOR_THIS_PROGRAM
            },
            {
                "alignment": 'center',
                "dataField": 'useProgramMrbAppr',
                "caption":   lang.USE_PROGRAM_TO_NCR_RELATION_FOR_APPROVING_THIS_PROGRAM
            },

        ];
        return columns;
    }

    clickProgramOkFunction() {
        let dataGrid = getGridInstance(this.programListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.programFindFormGridClickOK(selectedRows);
        angular.element("#programQuery").modal("hide");
    }

    programGridClickCancel() {
        this.clearFields();
        if (parentScope.programFindFormClickCancel) {
            parentScope.programFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.findForm.program = "";
        this.findForm.description = "";
        this.findForm.fracas = false;
        this.programRowData = {};
    }
}

export function openProgramFindForm(pageScope, params, selectionModeMultiple) {
    angular.element('#fprogQuery').trigger('click');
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
}

export default ProgramFindFormController;