// LINT_TAG 7B6588E4865C41E60041C7468FC88657845836AE45222B848A2A188F59E9105A
'use strict';

import $log from 'hlog';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupHistoryService } from './ncTypeSetupHistory.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { NcTypeHist } from 'src/sm_client/app/common/dataservice/domain/ncTypeHist.model';

import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';


@Component({
	selector: 'nc-type-setup-history',
	templateUrl: './ncTypeSetupHistory.html'
  })
export class NcTypeSetupHistory extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: NcTypeSetupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    
    ncTypeHistoryList: NcTypeHist[];
    commentAttachmentSetting: TipAttachmentSettings;
    commentsForType: string;

    ncTypeHistoryListGridContainer: string;
    ncTypeHistoryListGenericName: string;
    ncTypeHistoryListGridConfig: any;
    gridHelper: GridHelper;


    @ViewChild("ncTypeHistoryCommentsEditor") ncTypeHistoryCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild("ncTypeHistoryAttachments") ncTypeHistoryAttachmentsComponent: TipAttachmentBarComponent;
    @ViewChild("ncTypeHistoryListGrid") ncTypeHistoryListGridComponent: GridComponent;

    constructor(public ncTypeSetupHistoryService: NcTypeSetupHistoryService, 
        ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, public uiRouter : UIRouter, 
        public tipSharedService: TipSharedService) {
        super("ncTypeSetupHistory", ncTypeSetupService, ncTypeSetupDomain, uiRouter, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.ncTypeHistoryListGridContainer = this.enums.NC_TYPE_HISTORY_LIST_GRID_CONTAINER;
        this.ncTypeHistoryListGenericName = this.enums.NC_TYPE_HISTORY_LIST_GRID_GENERIC_NAME;

        this.ncTypeHistoryList = [];

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.dataService.returnLanguage();
            this.ncTypeHistoryListGridConfig = this.getHistoryGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
           this.loadNcTypeHistory();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.loadNcTypeHistory();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.loadNcTypeHistory();
        });
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initAttachmentBars();
        this.gridHelper = new GridHelper(this.dataService, this.ncTypeHistoryListGridContainer, 
            this.ncTypeHistoryListGenericName, this.ncTypeHistoryListGridComponent.getGridInstance());
        this.ncTypeHistoryListGridConfig = this.getHistoryGridConfig();
        this.loadNcTypeHistory();
            // setTimeout(()=>{}, 200);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadNcTypeHistory() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "typeCode":     this.domain.ncType.typeCode
        };
        this.ncTypeSetupHistoryService.ncTypeHistoryList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncTypeHistoryList = data.ncTypeHistList;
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
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncTypeHistoryListGridContainer);; //Load default config from Grid Component
        gridConfig.columns = this.ncTypeSetupHistoryService.getNcTypeHistoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = e.component;
            if (this.ncTypeHistoryList.length > 0) {
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // this.domain.clear();
            this.loadHistoryData(e.currentSelectedRowKeys);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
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
            let memoRequestDto: MemoRequestDTO = {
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

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        setHtmlConfigToComponent(this.ncTypeHistoryCommentsEditorComponent, editorConfig);
    }
}
