// LINT_TAG 7B6588E4865C41E60041C7468FC88657845836AE45222B848A2A188F59E9105A
'use strict';
import $log from 'hlog';
import { Component, ViewChild, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GenericHistoryService } from './genericHistory.service';

@Component({
	selector: 'generic-history',
	templateUrl: './genericHistory.html'
  })
export class GenericHistory implements AfterViewInit {
    commentAttachmentSetting: TipAttachmentSettings;
    commentString: string;
    gridHelper: GridHelper;
    @Input() results: any[];
    @Input() gridConfig: TipGridConfig<any>;
    @Input() gridContainer: string;
    @Input() stateGenericName: string;
    @Input() vari: any;
    @Input() comment: string;
    @Input() moduleType: string;
    @Input() commentMtsnFieldName: string;
    @Input() gridColumns: TipGridColumn[];
    @Input() gridScrollingMode?: string = "virtual";
    @Output() loadGridData= new EventEmitter<null>();
    @Output() setupAttachBars= new EventEmitter<TipAttachmentSettings>();
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(TipAttachmentBarComponent) attachmentBar: TipAttachmentBarComponent;
    @ViewChild(DxHtmlEditorComponent) commentsEditor: DxHtmlEditorComponent;

    constructor(public genericHistoryService: GenericHistoryService, 
        public tipSharedService: TipSharedService) {
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initAttachmentBars();
        this.gridHelper = new GridHelper(this.tipSharedService.dataService, this.gridContainer, 
        this.stateGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getHistoryGridConfig();
        this.loadGridData.emit();
    }

    // Use in case of language update
    reloadHistoryGridConfig() {
        this.gridConfig = this.getHistoryGridConfig();
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          true,
            "moduleType":          this.moduleType,
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars.emit( this.commentAttachmentSetting );
    }

    getHistoryGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer); //Load default config from Grid Component
        gridConfig.columns = this.gridColumns;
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
            "mode": this.gridScrollingMode
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = e.component;
            if (this.results.length > 0) {
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
            this.tipSharedService.dataService.hideLoadPanel();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.loadHistoryData(e.currentSelectedRowKeys);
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

    loadCommentData (histReocrd) {
        if (histReocrd && histReocrd[this.commentMtsnFieldName] > 0) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType":   this.moduleType,
                "rStatus":      "A",
                "mtsn":         histReocrd[this.commentMtsnFieldName],
                "businessUnit": histReocrd.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.genericHistoryService.getMemo( memoRequestDto )
                    .subscribe( data => {
                        this.commentString = data.memoHtml;
                    } );
            } else {
                this.commentString = "";
            }
        } else {
            this.commentString = "";
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        setHtmlConfigToComponent(this.commentsEditor, editorConfig);
    }
}
