// LINT_TAG 28F91040A26FB74079997414D57E607FAB8412FCFA8685B24DB9719691EA0535
'use strict';
import $log from 'hlog';
import gtTypeSetupController from '../gtType.controller';
//import gtTypeController from '../gtType.controller';GTTypeController
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class gtTypeSetupHistoryController extends gtTypeSetupController {
    constructor(gtTypeHistoryService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('gtTypeSetupHistory', dataService, gttypedomain, gtTypeHistoryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeHistoryService = gtTypeHistoryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.gtTypeHistoryListGridContainer = this.enums.GT_TYPE_HISTORY_LIST_GRID_CONTAINER;
        this.gtTypeHistoryListGenericName = this.enums.GT_TYPE_HISTORY_LIST_GRID_GENERIC_NAME;

        let self = this;
        this.gtTypeHistoryList = [];

        this.gtTypeHistoryListGridConfig = this.getHistoryGridConfig();
        this.initAttachmentBars();
        this.loadGtTypeHistory();

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            //self.gtTypeHistoryListGridConfig = self.getHistoryGridConfig(self);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadGtTypeHistory();
        } );

        $scope.$on( 'SAVE_DATA_GT_TYPE', function ( event, arg ) {
            self.loadGtTypeHistory();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadGtTypeHistory();
        } );
    }

    loadGtTypeHistory() {
        this.gttypelistGridConfig = this.getHistoryGridConfig();
        if (this.domain.gtType && this.domain.gtType.businessUnit && this.domain.gtType.gtype) {
            let params = {
                "businessUnit": this.domain.gtType.businessUnit,
                "gtype":        this.domain.gtType.gtype
            };
            this.gtTypeHistoryService.gtTypeHistoryList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#warningMess").modal("show");
                } else {
                    this.gtTypeHistoryList = data.gtTypeHistList ? data.gtTypeHistList : [];
                }
            });
        }
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.commentAttachmentSetting );
    }

    getHistoryGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        // gridConfig.columns = this.gtTypeHistoryService.getGtTypeHistoryListGridColumns(this.vari[0]);
        gridConfig.columns = this.gtTypeHistoryService.getGTTypeHistoryListGridColumns(this.vari[0]);
        //gridConfig.columns = this.gtTypeListService.getGTTypeListGridColumns(this.vari[0]);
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
        //let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            //superOnContentReady(e);
            let dataGrid = e.component;
            if (this.gtTypeHistoryList.length > 0) {
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes(0);
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
            this.loadHistoryData(e.currentSelectedRowKeys);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gtTypeListGridContainer, self.gtTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gtTypeListGridContainer, self.gtTypeListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    loadHistoryData(currentSelectedRowKeys) {
        if (currentSelectedRowKeys && currentSelectedRowKeys[0]) {
            this.loadCommentData(currentSelectedRowKeys[0]);
            this.commentAttachmentSetting.attachmentGrp = currentSelectedRowKeys[0].attachmentGrp;
        }
    }

    loadCommentData (gtTypeHist) {
        if (gtTypeHist && gtTypeHist.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         gtTypeHist.commentsMtsn,
                "businessUnit": gtTypeHist.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        this.commentsForType = data.data.memoHtml;
                    } );
            } else {
                this.commentsForType = "";
            }
        } else {
            this.commentsForType = "";
        }
    }

    getEditorConfigComm() {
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

    getEditorConfigReport() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.certificationreportForType',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default gtTypeSetupHistoryController;