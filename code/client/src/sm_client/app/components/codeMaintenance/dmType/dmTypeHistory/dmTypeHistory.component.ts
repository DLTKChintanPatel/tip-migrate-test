import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { OnInit, OnDestroy } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain } from '../dmType.domain';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { DmTypeHistoryService } from './dmTypeHistory.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmTypeHist } from 'src/sm_client/app/common/dataservice/domain/dmTypeHist.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DmTypeService } from '../dmType.service';

@Component({
	selector: 'dm-type-history',
    templateUrl: './dmTypeHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent
    ]
})
export class DmTypeHistory extends DmTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	dmTypeHistoryListGridContainer: string;
	dmTypeHistoryListGenericName: string;
	dmTypeHistoryList: DmTypeHist[];
	dmTypeHistoryListGridConfig: TipGridConfig<DmTypeHist>;
	commentAttachmentSetting: TipAttachmentSettings;
	commentsForType: string;
	gridHelper: GridHelper;
	@ViewChild("dmTypeHistoryGrid") dataGrid: GridComponent;
	@ViewChild("dmTypeHistoryAttachment") dmTypeHistoryAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsTextContainer") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, 
        private dmTypeHistoryService: DmTypeHistoryService, dmTypeService: DmTypeService) {
		super("dmTypeHistory", domain, tipSharedService, dmTypeService);
    }
	ngOnInit(): void {
		super.onInit();
		this.dmTypeHistoryListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_HISTORY_LIST_GRID_CONTAINER;
        this.dmTypeHistoryListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_HISTORY_LIST_GRID_GENERIC_NAME;

        this.dmTypeHistoryList = [];
		this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
			this.dmTypeHistoryListGridConfig = this.getHistoryGridConfig();
        });
		this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
			this.loadDmTypeHistory();
        });
		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.loadDmTypeHistory();
        });
		this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.loadDmTypeHistory();
        });
        this.loadDmTypeHistory();
	}
    
	ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.dmTypeHistoryListGridContainer, this.dmTypeHistoryListGenericName, this.dataGrid.getGridInstance());
        this.dmTypeHistoryListGridConfig = this.getHistoryGridConfig();
		this.setEditorConfig();
		this.initAttachmentBars();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    loadDmTypeHistory(): void {
        let params = {
            "businessUnit":      this.domain.dmType.businessUnit,
            "dmType":            this.domain.dmType.dmTypeCode,
            "getDmTypeFromHist": true
        };
        this.dmTypeHistoryService.getDmTypeHistoryList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.dmTypeHistoryList = data.dmTypeHistList ? data.dmTypeHistList : [];
            }
        });
    }

    initAttachmentBars(): void {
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

    getHistoryGridConfig(): TipGridConfig<DmTypeHist> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmTypeHistoryListGridContainer); //Load default config from Grid Component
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
        gridConfig.paging = {
			pageSize: 10,
		};

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = e.component;
            if (this.dmTypeHistoryList.length > 0) {
                this.loadHistoryData(this.dmTypeHistoryList[0]);
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadHistoryData(e.data);
            }
        };

		gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadHistoryData(data: DmTypeHist): void {
        if (data) {
            this.loadCommentData(data);
            this.commentAttachmentSetting.attachmentGrp = data.attachmentGrp;
        }
    }

    loadCommentData(data: DmTypeHist): void {
        if (data && data.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "DM",
                "rStatus":      "A",
                "mtsn":         data.commentsMtsn,
                "businessUnit": data.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dmTypeHistoryService.getMemo(memoRequestDto)
                    .subscribe(data => {
                        $("#commentsText").html(data.memoHtml);
                        this.commentsForType = data.memoHtml;
                    });
            } else {
                this.commentsForType = "";
            }
        } else {
            this.commentsForType = "";
        }
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
		setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }
}// Missing CommonModule export
