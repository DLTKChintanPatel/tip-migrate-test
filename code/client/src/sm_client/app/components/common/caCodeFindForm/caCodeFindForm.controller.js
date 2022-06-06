// LINT_TAG AA7B10E6671BBB9C398B3945AD4443D2716071478A8E40416D009B4D07E37F5C
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class CaCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.$state = $state;
        this.$timeout = $timeout;
        this.name = 'caCodeFindForm';
        this.dataService = dataService;
        this.caCodeListGridContainer = 'caCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        controller = this;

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

    initialize() {
        $('#caCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#caCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#caCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#caCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.caCodeListGridConfig = this.getCaCodeListGridConfig();
        this.caCodeListGridData = [];
        this.findForm = {};
        this.correctCodeMRUValues = this.dataService.getMRUList("correctCodeMRU");
    }

    findCaCode() {
        if (this.findForm.correctCode) {
            this.dataService.addMRUEntry("correctCodeMRU", this.findForm.correctCode);
        }

        this.caCodeListGridData = [];
        let params = {
            "correctCode":     this.findForm.correctCode || null,
            "correctLongDesc": this.findForm.correctLongDesc || null,
            "ncTrace":         this.findForm.ncTrace === true ? 'T' : this.findForm.ncTrace === false ? 'F' : null,
            "caTrace":         this.findForm.caTrace === true ? 'T' : this.findForm.caTrace === false ? 'F' : null,
            "chTrace":         this.findForm.chTrace === true ? 'T' : this.findForm.chTrace === false ? 'F' : null,
            "appliesToFracas": this.findForm.appliesToFracas === true ? 'T' : this.findForm.appliesToFracas === false ? 'F' : null,
            "appliestoSpr":    this.findForm.appliestoSpr === true ? 'T' : this.findForm.appliestoSpr === false ? 'F' : null,
            "businessUnit":    this.userData.businessUnit,
            "RStatus":         'A'
        };

        this.dataService.getCaCodeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessCaCodeFindForm').modal('show');
            } else {
                this.caCodeListGridData = data.data.caCodeList;
                document.getElementById('findCaCodeQueryResultTab').click();
            }
        });
    }

    getCaCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCaCodeListGridColumns(this.vari[0]);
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
                getGridInstance( this.caCodeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.caCodeListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.caCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.caCodeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCaCodeListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang.CORRECTIVE_ACTION_CODE_DESC
            },
            {
                "alignment":           'center',
                "dataField":           'ncTrace',
                "dataType":            'boolean',
                "caption":             lang.APPLIES_TO_NC,
                "calculateCellVallue": (data) => data.ncTrace === 'T'
            },
            {
                "alignment":           'center',
                "dataField":           'caTrace',
                "dataType":            'boolean',
                "caption":             lang.APPLIES_TO_CA,
                "calculateCellVallue": (data) => data.caTrace === 'T'
            },
            {
                "alignment":           'center',
                "dataField":           'chTrace',
                "dataType":            'boolean',
                "caption":             lang.APPLIES_TO_CH,
                "calculateCellVallue": (data) => data.chTrace === 'T'
            },
            {
                "alignment":           'center',
                "dataField":           'appliesToFracas',
                "dataType":            'boolean',
                "caption":             lang.APPLIES_TO_FRACAS,
                "calculateCellVallue": (data) => data.appliesToFracas === 'T'
            },
            {
                "alignment":           'center',
                "dataField":           'appliesToSpr',
                "dataType":            'boolean',
                "caption":             lang.APPLIES_TO_SPR,
                "calculateCellVallue": (data) => data.appliesToSpr === 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    caCodeGridClickOK() {
        let rows = getGridInstance(this.caCodeListGridContainer).getSelectedRowsData();
        if (multiSelect) {
            parentScope.caCodeFindFormGridMutipleClickOK(rows);
        } else {
            parentScope.caCodeFindFormGridClickOK(rows[0]);
        }
        angular.element('#caCodeQuery').modal('hide');
    }

    caCodeGridClickCancel() {
        this.clearFields();
        if (parentScope.caCodeFindFormGridClickCancel) {
            parentScope.caCodeFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.caCodeListGridData = [];
    }
}

export function openCaCodeFindForm(pageScope, selectMultiple) {
    multiSelect = selectMultiple;
    angular.element('#caCodeQuery').modal('show');
    angular.element('#caCodeQueryTab').trigger('click');
    parentScope = pageScope;
}

export default CaCodeFindFormController;
