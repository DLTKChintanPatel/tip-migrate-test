// LINT_TAG 9D6BE06646A8BADE36BB4B69330844D49BC6058141BB76D152C7160B79698B14
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
//possible module types (RI, IP, GT, AM, SN, TM, NC, CA)
var multipleSelect = false;

class TrainingTypeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'trainingTypeFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.trainingTypeListGridContainer = 'trainingTypeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#trainingTypeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#trainingTypeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#trainingTypeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#trainingTypeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.trainingTypeListGridConfig = this.getTrainingTypeListGridConfig();
        this.trainingTypeListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findTrainingType() {
        angular.element('#trainingTypeListTab').trigger('click');

        this.trainingTypeListGridData = [];
        let params = {
            "trainingType":     this.findForm.trainingType,
            "trainingTypeDesc": this.findForm.trainingTypeDesc,
            "businessUnit":     this.userData.businessUnit
        };

        this.dataService.getTmTrainingTypeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.trainingTypeListGridData = data.data.trainingTypeList;
            }
        });
    }

    getTrainingTypeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getTrainingTypeListGridColumns(this.vari[0]);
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
            if (multipleSelect) {
                getGridInstance(this.trainingTypeListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.trainingTypeListGridContainer).option('selection.mode', 'single');
            }

            var dataGrid = getGridInstance(this.trainingTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                if (!multipleSelect) {
                    this.trainingTypeRowData = e.component.getSelectedRowsData(0)[0];
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!multipleSelect) {
                    this.trainingTypeRowData = e.data;
                }
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.trainingTypeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getTrainingTypeListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'trainingType',
                "caption":   lang.TRAINING_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'trainingTypeDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    trainingTypeGridClickOK() {
        if (!multipleSelect) {
            parentScope.trainingTypeFindFormGridClickOK(this.trainingTypeRowData);
        } else {
            let dataGrid = getGridInstance( this.trainingTypeListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.trainingTypeFindFormGridMutipleClickOK(selectedRows);
        }

        angular.element("#trainingTypeQuery").modal("hide");
    }

    trainingTypeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.trainingTypeRowData = {};
    }
}

export function openTrainingTypeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#trainingTypeQueryTab').trigger('click');
    parentScope = pageScope;

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multipleSelect = true;
        } else {
            multipleSelect = false;
        }
    } else {
        multipleSelect = false;
    }
}

export default TrainingTypeFindFormController;