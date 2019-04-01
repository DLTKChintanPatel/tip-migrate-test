// LINT_TAG 77D6BDAD29C70C8F1FDEF0BB3E255DB63C52BFB2BE6ADFDEAA39FEDA4D9069CB
'use strict';
import $log from 'hlog';
import gtTypeSetupController from '../gtType.controller';
//import gtTypeController from '../gtType.controller';GTTypeController
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class gtTypeSetupHistoryController extends gtTypeSetupController {
    constructor(gtTypeHistoryService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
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
        
        //this.gtTypeHistoryListGridConfig = this.getHistoryGridConfig();
        this.initAttachmentBars();
        this.loadGtTypeHistory();
        
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            //self.gtTypeHistoryListGridConfig = self.getHistoryGridConfig(self);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadGtTypeHistory();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.loadGtTypeHistory();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadGtTypeHistory();
        } );
        
    }

    loadGtTypeHistory(){
        this.gttypelistGridConfig = this.getHistoryGridConfig();
        let params = {
            businessUnit: this.domain.gtType.businessUnit,
            typeCode:     this.domain.gtType.gtype
        }
        this.gtTypeHistoryService.gtTypeHistoryList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#warningMess").modal("show");
            }
            else{
                this.gtTypeHistoryList = data.gtTypeHistList ? data.gtTypeHistList : []
            }
        })
    }

    initAttachmentBars () {
        this.commentAttachmentSetting ={
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        }

        this.setupAttachBars( this.commentAttachmentSetting );
    }

    getHistoryGridConfig(){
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
            if(this.gtTypeHistoryList.length > 0) {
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
        }
        gridConfig.stateStoring = initGridStateStoring(self, self.gtTypeListGridContainer, self.gtTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gtTypeListGridContainer, self.gtTypeListGenericName, self.gridConfigList, self.vari[0]);
        }
        return gridConfig;
    }

    loadHistoryData(currentSelectedRowKeys){
        if(currentSelectedRowKeys && currentSelectedRowKeys[0]){
            this.loadCommentData(currentSelectedRowKeys[0]);
            this.commentAttachmentSetting.attachmentGrp = currentSelectedRowKeys[0].attachmentGrp;
        }
    }

    loadCommentData (gtTypeHist) {
        $('#commentsText').attr('contenteditable',false);
        if(gtTypeHist && gtTypeHist.commentsMtsn > 0){
            let memoRequestDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         gtTypeHist.commentsMtsn,
                "businessUnit": gtTypeHist.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        $("#commentsText").html(data.data.memoHtml);
                    } );
            } else {
                $("#commentsText").html("");
            }
        }
        else{
            $("#commentsText").html("");
        }
    }

}

export default gtTypeSetupHistoryController;