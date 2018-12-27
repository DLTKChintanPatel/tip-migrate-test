// LINT_TAG 9C83801C2D853223FE9D97B6B77E748604F58E095DDE7C59A46FD17745598A66
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../dmType.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class ncTypeSetupHistoryController extends ncTypeSetupController {
    constructor(dmTypeApprovalGroupService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupHistory', dataService, dmtypedomain, dmTypeApprovalGroupService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeApprovalGroupService = dmTypeApprovalGroupService;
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
            businessUnit: this.domain.dmType.businessUnit,
            dmType: this.domain.dmType.dmTypeCode,
            getDmTypeFromHist:true
        }
        this.dataService.getDmTypeHistoryList(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message
                angular.element("#warningMess").modal("show");
            } else {
                this.dmTypeHistoryList = data.dmTypeHistList ? data.dmTypeHistList : []
            }
        })
    }

    initAttachmentBars() {
        this.commentAttachmentSetting = {
            "isViewOnly": true,
            "moduleType": "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        }

        this.setupAttachBars(this.commentAttachmentSetting);
    }

    getHistoryGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmTypeApprovalGroupService.getDMTypeHistoryListGridColumns(this.vari[0]);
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
        }
        gridConfig.stateStoring = initGridStateStoring(self, self.dmTypeListGridContainer, self.dmTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dmTypeListGridContainer, self.dmTypeListGenericName, self.gridConfigList, self.vari[0]);
        }
        return gridConfig;
    }

    loadHistoryData(currentSelectedRowKeys) {
        if (currentSelectedRowKeys && currentSelectedRowKeys[0]) {
            this.loadCommentData(currentSelectedRowKeys[0]);
            this.commentAttachmentSetting.attachmentGrp = currentSelectedRowKeys[0].attachmentGrp;
        }
    }

    loadCommentData(ncTypeHist) {
        $('#commentsText').attr('contenteditable', false);
        if (ncTypeHist && ncTypeHist.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType": "NC",
                "rStatus": "A",
                "mtsn": ncTypeHist.commentsMtsn,
                "businessUnit": ncTypeHist.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        $("#commentsText").html(data.data.memoHtml);
                    });
            } else {
                $("#commentsText").html("");
            }
        }
        else {
            $("#commentsText").html("");
        }
    }

}

export default ncTypeSetupHistoryController;