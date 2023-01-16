// LINT_TAG 27B6F6002327B288F185C298338AE7019CE38D4FCCE77E04029CC2DA5AE91F92
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { getDefaultHtmlEditorConfig } from '../../components.controller';

var parentScope = {};
var moduleType;
var self = {};
var memoFindFormAttachSettings = {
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

// [ APPLIES_TO_AM_CRITERIA , APPLIES_TO_AM_RESULT , APPLIES_TO_CH_CAUSE , APPLIES_TO_CH_CLOSE , APPLIES_TO_CH_COMPLAINT , APPLIES_TO_CH_EVAL ]
// [ APPLIES_TO_CH_PRODUCT , APPLIES_TO_GT_CRITERIA , APPLIES_TO_GT_RESULT , APPLIES_TO_IP_CRITERIA , APPLIES_TO_IP_FAI_SCOPE , APPLIES_TO_IP_RESULT ]
// [ APPLIES_TO_RI_CRITERIA , APPLIES_TO_RI_RESULT , APPLIES_TO_SN_TEST_INSP ]

class MemoTextFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'memoTextFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.memoTextListGridContainer = 'memoTextListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.memoFindFormAttachSettings = memoFindFormAttachSettings;
        this.initialize();
        this.textAction = 'P';
        this.addCheckBoxForTextAction = false;

        var self = this;

        this.memoElement = {
            "id":         "tamemo",
            "isReadOnly": false,
            "dataSource": self,
            "bindValue":  "memoTextTextArea"
        };
    }

    initialize() {
        let ids = [
            '#memoTextQuery',
            '#warningMessMemo'
        ];
        for (let id of ids) {
            $(id).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $(id).find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $(id).on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $(id).on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
        }
        this.memoTextListGridConfig = this.getMemoTextListGridConfig();
        this.memoTextListGridData = [];
        this.findForm = {};
        self = this;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findMemoText() {
        this.memoTextListGridData = [];
        let params = {
            "description":  this.findForm.description,
            "businessUnit": this.userData.businessUnit
        };
        //memo text related to module AM
        if (parentScope.name == 'auditIdentification') {
            this.dataService.findMemoTextListAM(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessMemo').modal('show');
                } else {
                    this.memoTextListGridData = data.data.objectiveComments;
                    angular.element('#mtffresult').trigger('click');
                }
            });
        } else if (moduleType) {
            params.moduleType = moduleType;
            this.dataService.findStandardText(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessMemo').modal('show');
                } else {
                    this.memoTextListGridData = data.data.objectiveComments;
                    angular.element('#mtffresult').trigger('click');
                }
            });
        }
    }

    getMemoTextListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getMemoTextListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 250;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.memoTextListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.memoTextRowData = e.component.getSelectedRowsData(0)[0];
                if (this.memoTextRowData) {
                    this.getMemoText();
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.memoTextRowData = e.data;
                this.getMemoText();
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.memoTextGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getMemoText() {
        let params = {
            "businessUnit": this.memoTextRowData.businessUnit,
            "rStatus":      "A",
        };
        //Memo Text related to module AM
        if (parentScope.name == 'auditIdentification') {
            params.moduleType = "AM";
            params.mtsn =   this.memoTextRowData.objCommentMtsn;
        } else if (moduleType) {
            params.moduleType = "G";
            params.mtsn = this.memoTextRowData.standardTextMtsn;
        }
        this.dataService.getMemoText(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessMemo').modal('show');
            } else {
                this.memoTextTextArea = data.data.text;
                this.memoFindFormAttachSettings.attachmentGrp = this.memoTextRowData.attachmentGrp;
            }
        });
    }

    getMemoTextListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    memoTextGridClickOK() {
        parentScope.memoTextFindFormGridClickOK(this.memoTextTextArea, this.memoFindFormAttachSettings.attachmentGrp, this.memoFindFormAttachSettings, this.textAction);
    }

    memoTextGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.memoTextRowData = {};
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.memoTextTextArea',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export function openMemoTextFindForm(pageScope, type, addCheckBoxForText) {
    if (addCheckBoxForText) {
        self.addCheckBoxForTextAction = addCheckBoxForText;
        self.textAction = 'P';
    }
    angular.element('#mtffquery').trigger('click');
    parentScope = pageScope;
    if (parentScope.name == 'auditIdentification') {
        angular.element('#memoTextQueryStandardHeader').hide();
    } else {
        angular.element('#memoTextQueryAuditHeader').hide();
    }
    moduleType = type;
    parentScope.setupAttachBars(memoFindFormAttachSettings);
}

export default MemoTextFindFormController;