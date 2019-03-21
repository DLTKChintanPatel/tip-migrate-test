// LINT_TAG EA0761A3C2CB51EA5D6C7D99E549889CC0BE5F6FE6B4A7353BAC0B2842FD0289
'use strict';
import $log from 'hlog';
import traceableElementTransactionsController from '../traceableElementTransactions.controller';
import GridController from '../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, activatePivotGrid } from '../../../../grid/grid.controller';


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

        this.commentsHistAttachSettings = {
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

        this.snSpecInstAttachSettings = {
            "isViewOnly": true,
            "moduleType": "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "attachmentGrpList": null,
            "viewingDoc": false
        };

        this.visibleAttachmentSettings = {
            "isViewOnly":             true,
            "moduleType":             "SN",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "attachmentGrp": 0,
            "attachmentGrpList" : null
        };

        this.setupAttachBars(self.commentsAttachSettings);
        this.setupAttachBars(self.snSpecInstAttachSettings);
        this.setupAttachBars(self.visibleAttachmentSettings);
        this.setupAttachBars(self.commentsHistAttachSettings);

        $scope.checkBoxToggled = function (e) {
            $log.info(e);
            if (e.value == undefined) {
                /**
                 * Return - in this case, else we get into a loop
                 *  and go out of stack.
                 */
                return;
            }
            if (e.previousValue) {
                /** Handles the case when the previous value is true */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };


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
            this.record = this.domain.selectedGridRow;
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
        this.loadSpecInsData()
    }

    convertDate(record){
        this.dateUidConfirmed = this.dateToFrmtDateDetailed( record.dateUidConfirmed );
        this.dateModifiedString = this.dateToFrmtDateDetailed(record.dateModified) ;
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
                            this.record.commentText = this.snComments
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
        this.record.commentText = $("#snComments").html();
        this.record.isCommentRevised = "T";
        this.dataModified()
    }

    loadSpecInsData(){
        if(this.record && this.record.snsn && this.record.businessUnit){
            let params ={
                revision: this.record.revision,
                businessUnit: this.record.businessUnit,
                snsn: this.record.snsn
            }
            this.traceableElementTransactionsFormViewService.getSnSpecInstructionsForSnTransHist(params).then(data =>{
                if(data.message){
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element( "#traceElementTransFormViewWarningModal" ).modal( "show" );
                }
                else{
                    let specInsData = data ? data: null
                    this.loadSnSpecInstructionsData(specInsData);
                }
            })
        }
    }

    loadSnSpecInstructionsData(specInsData){
        this.snSpecInstAttachSettings.attachmentGrpList = 0;
        this.visibleAttachmentSettings.attachmentGrpList = 0;
        if(specInsData){
            this.snSpecInstAttachSettings.attachmentGrpList = specInsData.attachmentGrpList;
            this.visibleAttachmentSettings.attachmentGrpList = specInsData.attachmentGrpViewableList;
            $('#snSpecInst').attr('contenteditable',false);
            this.snSpecInstText = specInsData.snSpecTextHtml;
            $("#snSpecInst").html(this.snSpecInstText);
        }
                       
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
        gridConfig.onRowClick = ( e ) => {
            this.selectedHistRec = e.data ? e.data : null;
            this.loadHistCommentsData();
        }
        gridConfig.stateStoring = initGridStateStoring( this, this.historyListGridContainer, this.historyListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.historyListGridContainer, this.historyListGenericName, this.gridConfigList, this.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.historyList );
        };
        return gridConfig;
    }

    loadHistCommentsData(){
        if(this.selectedHistRec){
            this.commentsHistAttachSettings.attachmentGrp = this.selectedHistRec.attachmentGrp
            $('#snCommentsHist').attr('contenteditable',false);
            let memoTextReqDto = {
                "moduleType": "SN",
                "rStatus": "A",
                "mtsn": this.selectedHistRec.transHistMtsn,
                "businessUnit": this.selectedHistRec.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snCommentsHist = data.memoHtml;
                            $("#snCommentsHist").html(this.snCommentsHist);
                        }
                        else{
                            $("#snCommentsHist").html("");
                        }
                    });
            }
            else{
                $("#snCommentsHist").html("");
            }
        }
        else{
            $("#snCommentsHist").html("");
            $('#snCommentsHist').attr('contenteditable',false);
        }
    }




}

export default traceableElementTransactionsFormViewController;
