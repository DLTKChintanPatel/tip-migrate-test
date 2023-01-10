// LINT_TAG 47D113B84FE69A0B7AD9FD068599A26428EAD338F3386BD5C1138BAC8AA05D71
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
import Enums from '../enums';

var parentScope = {};
var multiSelect = false;
var childScope = null;

class CriteriaClassCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'criteriaClassCodeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.enums = new Enums();
        this.findCriteriaClassListGridContainer = this.enums.FIND_CRITERIA_CLASS_LIST_GRID_CONTAINER;
        this.findCriteriaClassListGenericName = this.enums.FIND_CRITERIA_CLASS_LIST_GENERIC_NAME;
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        childScope = this;
        $('#criteriaClassQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#criteriaClassQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#criteriaClassQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#criteriaClassQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    initialize() {
        this.findCriteriaClassListGridConfig = this.getCriteriaClassListGridConfig();
        this.findCriteriaClassListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findCriteriaClassCodes() {
        angular.element('#fccResultTab').trigger('click');

        this.findCriteriaClassListGridData = [];
        let params = {
            "classification":       this.findForm.classification,
            "description":          this.findForm.description,
            "classCriticalityCode": this.findForm.classCriticalityCode,
            "rStatus":              "A",
            "businessUnit":         this.userData.businessUnit,
        };
        this.dataService.getClassCodeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = this.vari[data.data.message] ? this.vari[data.data.message] : null;
                angular.element('#criteriaClassQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                let modifiedData = data.data.classCodeList.map(row => {
                    row.dateRevised = this.dateToFrmtDateDetailed(row.dateRevised);
                    return row;
                });
                this.findCriteriaClassListGridData = modifiedData;
                if (!this.findCriteriaClassListGridData || !(this.findCriteriaClassListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    getCriteriaClassListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCriteriaClassListGridColumns(this.vari[0]);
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
                getGridInstance( this.findCriteriaClassListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.findCriteriaClassListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.findCriteriaClassListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.criteriaClassRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.criteriaClassRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickCriteriaClassOkFunction();
                    }, 0);
                }
            }
        };
        // gridConfig.stateStoring = initGridStateStoring(self, self.findCriteriaClassListGridContainer, self.findCriteriaClassListGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.findCriteriaClassListGridContainer, self.findCriteriaClassListGenericName, self.gridConfigList, self.vari[0]);
        // }
        return gridConfig;
    }

    getCriteriaClassListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'classCriticalityCode',
                "caption":   lang.CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickCriteriaClassOkFunction() {
        let dataGrid = getGridInstance(this.findCriteriaClassListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.criteriaClassCodeFindFormGridClickOK(selectedRows);
        angular.element('#criteriaClassQuery').modal('hide');
    }

    criteriaClassGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.criteriaClassRowData = {};
    }
}

export function openCriteriaClassCodeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#fccQueryTab').trigger('click');
    parentScope = pageScope;
    childScope.initialize();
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

export default CriteriaClassCodeFindFormController;
