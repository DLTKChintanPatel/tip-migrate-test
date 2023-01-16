// LINT_TAG 9EC8F52884C6CBFA22CC75472B145BC6485A3825228EA4FE2FE369E67E9D3B25
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";
var multiSelect = false;
//possible moudleTypes (CA, IP, NC, RI, SFE)

class DefectLocationFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'defectLocationFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.defectLocationListGridContainer = 'defectLocationListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#defectLocationQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#defectLocationQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#defectLocationQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#defectLocationQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.defectLocationListGridConfig = this.getDefectLocationListGridConfig();
        this.defectLocationListGridData = [];
        this.findForm = {};
        this.defectLocationMRUValues = this.dataService.getMRUList("defectLocationMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDefectLocation() {
        angular.element('#defectLocationListTab').trigger('click');

        if (this.findForm.defectLocation) {
            this.dataService.addMRUEntry("defectLocationMRU", this.findForm.defectLocation);
        }

        this.defectLocationListGridData = [];
        let params = {
            "moduleType":     moduleType,
            "defectLocation": this.findForm.defectLocation,
            "defectLocDesc":  this.findForm.description,
            "businessUnit":   this.userData.businessUnit
        };

        this.dataService.findDefectLocationList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.defectLocationListGridData = data.data.defectLocationList;
            }
        });
    }

    getDefectLocationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getDefectLocationListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if ( multiSelect ) {
                getGridInstance( this.defectLocationListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.defectLocationListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.defectLocationListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.defectLocationRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.defectLocationRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.defectLocationGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getDefectLocationListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION,
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocDesc',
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

    defectLocationGridClickOK() {
        if (!multiSelect) {
            parentScope.defectLocationFindFormGridClickOK(this.defectLocationRowData);
        } else {
            let getSelectedRowsData = gridGetSelectedRowKeys(this.defectLocationListGridContainer);
            parentScope.defectLocationFindFormGridMutipleClickOK(getSelectedRowsData);
        }
        angular.element('#defectLocationQuery').modal('hide');
    }

    defectLocationGridClickCancel() {
        this.clearFields();
        if (parentScope.defectLocationFindFormGridClickCancel) {
            parentScope.defectLocationFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.defectLocationRowData = {};
    }
}

export function openDefectLocationFindForm(pageScope, type, selectionModeMultiple) {
    angular.element( '#defectLocationQuery' ).modal( 'show' );
    parentScope = pageScope;
    moduleType = type;
    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    angular.element('#defectLocationQueryTab').trigger('click');
}

export default DefectLocationFindFormController;