// LINT_TAG 7B6588E4865C41E60041C7468FC88657845836AE45222B848A2A188F59E9105A
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../grid/grid.controller';

class ncTypeSetupHistoryController extends ncTypeSetupController {
    constructor(ncTypeSetupHistoryService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupHistory', dataService, nctypesetupdomain, ncTypeSetupHistoryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupHistoryService = ncTypeSetupHistoryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.ncTypeHistoryListGridContainer = this.enums.NC_TYPE_HISTORY_LIST_GRID_CONTAINER;
        this.ncTypeHistoryListGenericName = this.enums.NC_TYPE_HISTORY_LIST_GRID_GENERIC_NAME;

        let self = this;
        this.ncTypeHistoryList = [];
        this.ncTypeHistoryListGridConfig = this.getHistoryGridConfig(self);
        this.initAttachmentBars();
        this.loadNcTypeHistory();

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.ncTypeHistoryListGridConfig = self.getHistoryGridConfig(self);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadNcTypeHistory();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.loadNcTypeHistory();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadNcTypeHistory();
        } );
    }

    loadNcTypeHistory() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "typeCode":     this.domain.ncType.typeCode
        };
        this.ncTypeSetupHistoryService.ncTypeHistoryList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else {
                this.ncTypeHistoryList = data.ncTypeHistList ? data.ncTypeHistList : [];
            }
        });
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
        gridConfig.columns = this.ncTypeSetupHistoryService.getNcTypeHistoryListGridColumns( this.vari[0] );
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
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = e.component;
            if (this.ncTypeHistoryList.length > 0) {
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
        gridConfig.stateStoring = initGridStateStoring(self, self.ncTypeHistoryListGridContainer, self.ncTypeHistoryListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.ncTypeHistoryListGridContainer, self.ncTypeHistoryListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    loadHistoryData(currentSelectedRowKeys) {
        if (currentSelectedRowKeys && currentSelectedRowKeys[0]) {
            this.loadCommentData(currentSelectedRowKeys[0]);
            this.commentAttachmentSetting.attachmentGrp = currentSelectedRowKeys[0].attachmentGrp;
        }
    }

    loadCommentData (ncTypeHist) {
        if (ncTypeHist && ncTypeHist.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         ncTypeHist.commentsMtsn,
                "businessUnit": ncTypeHist.businessUnit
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