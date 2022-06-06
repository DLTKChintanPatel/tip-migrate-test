// LINT_TAG E1CF37AFC50376386E9CD4B6B335DA259ABC4970257A85B01D6CCD074F0A9D93
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;
//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class StandardDispositionFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'standardDispositionFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.dispositionDataListGridContainer = 'dispositionDataListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();

        this.dispositionDataAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.dispositionDataAttachSettings);
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
        let userData = this.userData;
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
    }

    initialize() {
        $('#dispositionDataQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#dispositionDataQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#dispositionDataQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#dispositionDataQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.dispositionDataListGridConfig = this.getDispositionDataListGridConfig();
        this.dispositionDataListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDispositionData() {
        angular.element('#fndDispositionResult').trigger('click');
        this.dispositionDataListGridData = [];
        let params = {
            "shortDesc":    this.findForm.shortDesc ? this.findForm.shortDesc : "",
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getStandardDispositionList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#dispositionDataQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.dispositionDataListGridData = data.data.dispositionRecordList;
                this.isOKDisabled = (!this.dispositionDataListGridData || (this.dispositionDataListGridData.length == 0));
            }
        });
    }

    updateMemoText(rowData) {
        let commentTextReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         rowData.standDispMtsn,
            "businessUnit": rowData.businessUnit
        };
        if (commentTextReqDto.mtsn != null && commentTextReqDto.mtsn != 0) {
            this.dataService.getMemo(commentTextReqDto).then(result => result.data)
                .then(result => {
                    this.dispositionDataNotes = result.text;
                });
        } else {
            this.dispositionDataNotes = '';
        }
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.dispositionDataListGridContainer);
        return rows[0];
    }

    getDispositionDataListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDispositionDataListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.dispositionDataListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.dispositionDataListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.dispositionDataListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.getDispositionDataNotesData();
                this.dispositionDataRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getDispositionDataNotesData();
                this.dispositionDataRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickStandardDispositionOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getDispositionDataListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'ndate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickStandardDispositionOkFunction() {
        let dataGrid = getGridInstance(this.dispositionDataListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.memoText = this.dispositionDataNotes;
        parentScope.standardDispositionFindFormGridClickOK(selectedRows);
    }

    getDispositionDataNotesData() {
        let row = this.getSelectedRow();
        if (row) {
            this.updateMemoText(row);
            this.dispositionDataAttachSettings.attachmentGrp = row.attachmentGrp;
        }
    }

    saveAttachments(grp) {
        this.selectedDispositionData.attachmentGrp = grp;
    }

    dispositionDataGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.dispositionDataRowData = {};
    }
}

export function openStandardDispositionFindForm(pageScope, selectionModeMultiple) {
    angular.element('#dispositionDataQuery').modal('show');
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

    angular.element('#fndDispositionDataQuery').trigger('click');
}

export default StandardDispositionFindFormController;
