// LINT_TAG EA0761A3C2CB51EA5D6C7D99E549889CC0BE5F6FE6B4A7353BAC0B2842FD0289
'use strict';
import $log from 'hlog';
import traceableElementTransactionsController from '../traceableElementTransactions.controller';

class traceableElementTransactionsFormViewController extends traceableElementTransactionsController {
    constructor(traceableElementTransactionsFormViewService, dataService, $state, traceableelementtransactionsdomain, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super('traceableElementTransactionsFormView', dataService, traceableelementtransactionsdomain, traceableElementTransactionsFormViewService, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = traceableelementtransactionsdomain;
        this.traceableElementTransactionsFormViewService = traceableElementTransactionsFormViewService;
        this.userData = this.dataService.getUser().getUserData();

        this.historyListGridContainer = this.enums.TRACE_ELEMENT_TRANS_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.TRACE_ELEMENT_TRANS_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'RECORD_CHANGED', function (event, arg) {
            self.loadData();
        } );

        this.commentsAttachSettings = {
            "isViewOnly": true,
            "moduleType": "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(self.commentsAttachSettings);

        $scope.$on('tip:logout', () => {
            $log.info("traceableElementTransactionsFormView tip:logout");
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

        this.loadData();

    }

    loadData(){
        this.isSfeReadOnly = false;
        if(this.domain.selectedGridRow){
            this.record = angular.copy(this.domain.selectedGridRow);
            this.commentsAttachSettings.attachmentGrp = this.record.attachmentGrp
            this.convertDate(this.record);
        }else{
            this.record = {};
        }
        if(this.domain.isShopFloorTransaction){
            this.isSfeReadOnly = true;
        }
        this.commentsAttachSettings.isViewOnly = this.isSfeReadOnly || this.isTraceElemTransactionsViewOnly();
        this.loadCommentsData()
    }

    convertDate(record){
        this.record.dateUidConfirmed = this.frmtDateToDate( record.dateUidConfirmed );
        this.record.dateModified = this.frmtDateToDate( record.dateModified );
        this.record.opdatetime = this.frmtDateToDate( record.opdatetime );
    }

    loadCommentsData(){
        if(this.record){
            $('#snComments').attr('contenteditable',!this.isSfeReadOnly && !this.isTraceElemTransactionsViewOnly());
            let memoTextReqDto = {
                "moduleType": "SN",
                "rStatus": "A",
                "mtsn": this.record.transHistMtsn,
                "businessUnit": this.record.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            $("#snComments").html(this.snComments);
                            this.record.commentsText = this.snComments
                        }
                        else{
                            $("#snComments").html("");
                        }
                    });
            }
            else{
                $("#snComments").html("");
            }
        }
        else{
            $("#snComments").html("");
            $('#snComments').attr('contenteditable',false);
        }
    }

    snCommentAttachmentSaveEvent(attachmentGrp){
        this.record.attachmentGrp = attachmentGrp;
        this.dataModified()
    }

    commentChanged(){
        this.record.commentsText = $("#snComments").html();
        this.record.isTextRevised = "T";
        this.dataModified()
    }

    openAuditTrail(){
        if(this.domain.selectedGridRow){
            let params ={
                snsn: this.domain.selectedGridRow.snsn,
                businessUnit: this.domain.selectedGridRow.businessUnit
            }
            this.traceableElementTransactionsFormViewService.getTraceElementTransactionsAuditTrail(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element("#traceElementTransFormViewWarningModal").modal("show");
                }
                else{
                    angular.element("#traceElementTransAuditModal").modal("show");
                    this.traceElementTransHistoryListGridConfig = this.getHistoryListGridConfig();
                    this.historyList = data.snTransHistAuditList || [];
                    getGridInstance(this.historyListGridContainer).refresh();
                }
            });
        }
    }

    getHistoryListGridConfig (  ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getListGridColumns( this.vari[0] );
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
        gridConfig.height = 300;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.historyListGridContainer, this.historyListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.historyListGridContainer, this.historyListGenericName, this.gridConfigList, this.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.historyList );
        };
        return gridConfig;
    }




}

export default traceableElementTransactionsFormViewController;
