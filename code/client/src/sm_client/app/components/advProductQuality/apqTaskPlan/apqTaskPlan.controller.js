// LINT_TAG 24078F263032F19BB52E5DA5FBFC8EB8D3ECF84CB5586167E85446D8970029E3
'use strict';

import AdvProductQualityController from '../advProductQuality.controller';

import GridController from '../../grid/grid.controller';
import { getGridInstance, gridSelectRows, initGridStateStoring, getToolBarConfig, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ApqTaskPlanController extends AdvProductQualityController {
    constructor(dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, apqTaskPlanService) {
        super('apqTaskPlan', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, notificationService);

        let self = this;
        this.dataService = dataService;
        this.domain = advProductQualityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.apqTaskPlanService = apqTaskPlanService;

        this.apqTaskPlanGridContainer = 'apqTaskPlanGridContainer';
        this.apqTaskCodeGridContainer = 'apqTaskCodeGridContainer';
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';

        this.activate();

        $scope.$on('tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    activate() {
        this.apqTaskCodeList = [];
        this.taskPlanTemplateUpper = [];
        this.taskPlanTemplateLower = [];

        this.taskDescriptionComment = {
            "id":            "taTask",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this,
            "bindValue":     "taskDescText",
            "ngChangeEvent": this.updateTaskDescriptionText
        };

        this.taskResultsComment = {
            "id":            "taFollow",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this,
            "bindValue":     "taskResultsText",
            "ngChangeEvent": this.updateTaskResultsText
        };

        this.getApqTaskCodeList();
        this.initAttachmentBars();
    }

    // Task Description Memo Section
    getEditorConfigTaskDescription() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTaskDescriptionText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.taskDescText',
            "readOnly": 'vm.isScreenViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateTaskDescriptionText(scope) {
        if (!scope) {
            scope = this;
        }
        if (this.getRecordLockedInCurrentSession() != this.domain.apqData.apqRecord) {
            this.lockApq(this.domain.apqData.apqRecord);
        }
        let row = scope.getSelectedRow();
        if (row != null) {
            scope.isDataModified = true;
            row.isTaskDescTextRevised = 'T';
            row.taskDescText = scope.taskDescText;
        }
    }

    // Task Results Memo Section
    getEditorConfigForTaskResults() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTaskResultsText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.taskResultsText',
            "readOnly": 'vm.isScreenViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateTaskResultsText(scope) {
        if (!scope) {
            scope = this;
        }
        if (this.getRecordLockedInCurrentSession() != this.domain.apqData.apqRecord) {
            this.lockApq(this.domain.apqData.apqRecord);
        }
        let row = scope.getSelectedRow();
        if (row != null) {
            scope.isDataModified = true;
            row.isTaskResultsTextRevised = 'T';
            row.taskResultsText = scope.taskResultsText;
        }
    }

    // Attachment Bars Section
    initAttachmentBars() {
        this.taskDescriptionAttachSettings = {
            "isViewOnly":          (this.isScreenViewOnly) ? true : false,
            "moduleType":          "APQ",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.taskResultsAttachSettings = {
            "isViewOnly":          (this.isScreenViewOnly) ? true : false,
            "moduleType":          "APQ",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.taskDescriptionAttachSettings);
        this.setupAttachBars(this.taskResultsAttachSettings);
    }

    saveTaskDescriptionAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isDataModified = true;
            row.attachGrpTaskDesc = attachmentGrp;
        }
    }

    saveTaskResultsAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isDataModified = true;
            row.attachGrpTaskResults = attachmentGrp;
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    // Task Code Grid Section
    getApqTaskCodeList() {
        this.apqTaskCodeList = [];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.apqTaskPlanService.getApqTaskCodeList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // this.apqTaskCodeList = data.apqTaskCodeList ? data.apqTaskCodeList : []; TODO: This is actual code, following line is for testing
                this.apqTaskCodeList = data.dmTaskCodeList ? data.dmTaskCodeList : [];
            }
        });
    }

    openApqTaskCodeGrid() {
        this.apqTaskCodeGridData = angular.copy(this.apqTaskCodeList);
        this.apqTaskCodeGridConfig = this.getApqTaskCodeGridConfig();
        angular.element('#ApqTaskCodeModal').modal('show');
    }

    getApqTaskCodeGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqTaskPlanService.getApqTaskCodeGridColumns(this.vari[0]);
        gridConfig.selection = {
            "mode": "multiple"
        };
        return gridConfig;
    }

    insertTaskByApqTaskCode() {
        if (this.getRecordLockedInCurrentSession() != this.domain.apqData.apqRecord) {
            this.lockApq(this.domain.apqData.apqRecord);
        }
        let dataGrid = getGridInstance(this.apqTaskCodeGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        angular.element('#ApqTaskCodeModal').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for (let dataIndex = 0; dataIndex < this.apqTaskCodeGridData.length; dataIndex++) {
                if (this.apqTaskCodeGridData[dataIndex].taskSequence > lastSequence) {
                    this.apqTaskCodeGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        // this.insertTask(selectedRows, lastSequence);
    }

    findLastSequenceNumber() {
        let sequences = [];
        this.apqTaskCodeGridData.forEach(element => {
            sequences.push(parseInt(element.taskSequence));
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.apqTaskCodeGridContainer);
        return rows[0];
    }

    // Task Plan Template Grid Section
    openTaskPlanTemplateGrid() {
        this.taskPlanTemplateUpper = [];
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let params = {
            "RStatus":      "A",
            "appliesToAPQ": "T",
            "businessUnit": this.userData.businessUnit
        };
        this.apqTaskPlanService.getApqTaskPlanTemplateList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.taskPlanTemplateUpper = data.taskPlanTemplates ? data.taskPlanTemplates : [];
            }
        });
        angular.element('#ApqTaskPlanTemplateModal').modal('show');
    }

    getTaskPlanTemplateUpperGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            let rows = gridGetSelectedRowsDataAll(this.taskPlanTemplateUpperGridContainer);
            this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

    navBackToApqProcessing() {
        this.$state.go('app.advproductquality.apqprocessing');
    }
}

export default ApqTaskPlanController;