// LINT_TAG 23051D90D91C5AA03A037854708A01B6948A1C35F20DB2ED24067995199EFD51
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { getDefaultHtmlEditorConfig } from '../../components.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class CaStdTextsFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'caStdTextsFindForm';
        this.dataService = dataService;
        this.caStdTextsListGridContainer = 'caStdTextsListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        controller = this;
        this.currentStdTextCode = null;
        this.initialize();
    }

    initialize() {
        $('#caStdTextsQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#caStdTextsQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#caStdTextsQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#caStdTextsQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.caStdTextAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.caStdTextAttachmentSettings );
        this.caStdTextsListGridConfig = this.getCaStdTextsListGridConfig();
        this.caStdTextsListGridData = [];
    }

    setupAttachBars(settings) {
        settings.maxAttachmentSize = this.userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (this.userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (this.userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = this.userData.businessUnit;
    }

    findCaStdTexts() {
        this.caStdTextsListGridData = [];
        let params = {
            "businessUnit": this.userData.businessUnit,
            "standardText": {
                "businessUnit": this.userData.businessUnit,
            }
        };

        this.dataService.getStandardTextListForCa(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessCaStdTextsFindForm').modal('show');
            } else {
                this.caStdTextsListGridData = data.data.standardTextList;
                this.convertStandardTextToStdLineObj(this.caStdTextsListGridData);
            }
        });
    }

    getCaStdTextsListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCaStdTextsListGridColumns(this.vari[0]);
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
                getGridInstance( this.caStdTextsListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.caStdTextsListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.caStdTextsListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length === 1) {
                let rowData = e.selectedRowsData[0];
                this.currentStdTextCode = rowData.messagenum;
                let memoRequestDto = {
                    "moduleType":   "G",
                    "rStatus":      "A",
                    "mtsn":         rowData.standMessMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                    this.dataService.getMemo(memoRequestDto)
                        .then(data => {
                            this.caStdTextCommentsModel = data.data.memoHtml;
                        });
                } else {
                    this.caStdTextCommentsModel = "";
                }
                this.caStdTextAttachmentSettings.attachmentGrp = rowData.attachmentGrp;
                this.setupAttachBars(this.caStdTextAttachmentSettings);
            } else {
                this.currentStdTextCode = null;
                this.caStdTextCommentsModel = "";
                this.caStdTextAttachmentSettings.attachmentGrp = 0;
                this.setupAttachBars(this.caStdTextAttachmentSettings);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.caStdTextsGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCaStdTextsListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "caption":   lang.STANDARD_TEXT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    convertStandardTextToStdLineObj(list) {
        if (list) {
            list.forEach(row => {
                row.messagenum = row.shortDesc;
                row.standMessMtsn = row.standardTextMtsn;
            });
        }
    }

    caStdTextsGridClickOK() {
        let rows = getGridInstance(this.caStdTextsListGridContainer).getSelectedRowsData();
        if (multiSelect) {
            parentScope.caStdTextsFindFormGridMutipleClickOK(rows);
        } else {
            parentScope.caStdTextsFindFormGridClickOK(rows[0]);
        }
    }

    caStdTextsGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.caStdTextsListGridData = [];
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.caStdTextCommentsModel',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export function openCaStdTextsFindForm(pageScope, selectMultiple) {
    multiSelect = selectMultiple;
    angular.element('#caStdTextsQuery').modal('show');
    parentScope = pageScope;
    controller.findCaStdTexts();
}

export default CaStdTextsFindFormController;
