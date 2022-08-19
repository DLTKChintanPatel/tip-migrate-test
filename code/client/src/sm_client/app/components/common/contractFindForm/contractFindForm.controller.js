// LINT_TAG F6DF931303EEE65A7813FDDDFBEA6F06E1DF1999F78E4B28634DE47FB2F72CD1
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;
//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class ContractFindFormController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService, $timeout) {
        super( 'ContractFindFormController', dataService, $state, $q, $scope );
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.name = 'contractFindForm';
        this.contractListGridContainer = 'contractListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.setup();
    }

    setup() {
        $('#contractQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#contractQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#contractQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#contractQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.contractListGridConfig = this.getContractListGridConfig();
        this.contractListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findContractCodes() {
        angular.element('#fndContResult').trigger('click');
        this.contractListGridData = [];
        let params = {
            "project":         this.findForm.project,
            "description":     this.findForm.description,
            "businessUnit":    this.userData.businessUnit,
            "appliesToFracas": this.findForm.fracas == true ? 'T' : (this.findForm.fracas == false ? 'F' : this.findForm.fracas),
            "contract":        this.findForm.contract,
            "priorityRating":  this.findForm.priorityRating,
            "contractType":    this.findForm.contractType,
        };
        this.dataService.getProjectList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#contractQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.contractListGridData = data.data.projectList;
                this.isOKDisabled = (!this.contractListGridData || (this.contractListGridData.length == 0));
            }
        });
    }

    getContractListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getContractListGridColumns(this.vari[0]);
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
                e.component.option( 'selection.mode', 'multiple' );
            } else {
                e.component.option( 'selection.mode', 'single' );
            }
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.contractRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.contractRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickContractOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getContractListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractType',
                "caption":   lang.CONTRACT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   lang.PROJECT_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   lang.APPLIES_TO_FRACAS
            },
        ];
        return columns;
    }

    clickContractOkFunction() {
        let dataGrid = getGridInstance(this.contractListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.contractFindFormGridClickOK(selectedRows);
        angular.element('#contractQuery').modal('hide');
    }

    contractGridClickCancel() {
        this.clearFields();
        if (parentScope.contractFindFormGridClickCancel) {
            parentScope.contractFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.contractRowData = {};
    }
}

export function openContractFindForm(pageScope, selectionModeMultiple) {
    angular.element('#fndContQuery').trigger('click');

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }

    parentScope = pageScope;
    // openTab(event, 'findContractQuery');
}

export default ContractFindFormController;