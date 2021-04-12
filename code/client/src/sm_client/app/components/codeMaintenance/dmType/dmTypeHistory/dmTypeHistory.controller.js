// LINT_TAG 9F2C3D7382B0D2B1D8E3F4352415CDEA70E465176199E59DDC67F42059EE226F
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../dmType.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class ncTypeSetupHistoryController extends ncTypeSetupController {
    constructor(dmTypeHistoryService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ncTypeSetupHistory', dataService, dmtypedomain, dmTypeHistoryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeHistoryService = dmTypeHistoryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.dmTypeHistoryListGridContainer = this.enums.DM_TYPE_HISTORY_LIST_GRID_CONTAINER;
        this.dmTypeHistoryListGenericName = this.enums.DM_TYPE_HISTORY_LIST_GRID_GENERIC_NAME;

        let self = this;
        this.dmTypeHistoryList = [];
        this.dmTypeHistoryListGridConfig = this.getHistoryGridConfig(self);
        this.initAttachmentBars();
        this.loadDmTypeHistory();

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.dmTypeHistoryListGridConfig = self.getHistoryGridConfig(self);
        });

        $scope.$on('CANCEL_DATA', function (event, arg) {
            self.loadDmTypeHistory();
        });

        $scope.$on('SAVE_DATA', function (event, arg) {
            self.loadDmTypeHistory();
        });

        $scope.$on('RECORD_CHANGED', function (event, arg) {
            self.loadDmTypeHistory();
        });
    }

    loadDmTypeHistory() {
        let params = {
            "businessUnit":      this.domain.dmType.businessUnit,
            "dmType":            this.domain.dmType.dmTypeCode,
            "getDmTypeFromHist": true
        };
        this.dataService.getDmTypeHistoryList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#warningMess").modal("show");
            } else {
                this.dmTypeHistoryList = data.data.dmTypeHistList ? data.data.dmTypeHistList : [];
            }
        });
    }

    initAttachmentBars() {
        this.commentAttachmentSetting = {
            "isViewOnly":          true,
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars(this.commentAttachmentSetting);
    }

    getHistoryGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmTypeHistoryService.getDMTypeHistoryListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = e.component;
            if (this.dmTypeHistoryList.length > 0) {
                this.loadHistoryData(this.dmTypeHistoryList[0]);
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // self.domain.clear();
            //this.loadHistoryData(e.currentSelectedRowKeys);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadHistoryData(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.dmTypeHistoryListGridContainer, self.dmTypeHistoryListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dmTypeHistoryListGridContainer, self.dmTypeHistoryListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    loadHistoryData(data) {
        if (data) {
            this.loadCommentData(data);
            this.commentAttachmentSetting.attachmentGrp = data.attachmentGrp;
        }
    }

    loadCommentData(data) {
        if (data && data.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "DM",
                "rStatus":      "A",
                "mtsn":         data.commentsMtsn,
                "businessUnit": data.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        $("#commentsText").html(data.data.memoHtml);
                        this.commentsForType = data.data.memoHtml;
                    });
            } else {
                this.commentsForType = "";
            }
        } else {
            this.commentsForType = "";
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsForType',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default ncTypeSetupHistoryController;