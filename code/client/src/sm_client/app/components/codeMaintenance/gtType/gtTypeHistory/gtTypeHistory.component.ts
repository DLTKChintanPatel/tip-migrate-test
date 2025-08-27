import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { OnInit, OnDestroy } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeDomain } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { GtTypeHistoryService } from './gtTypeHistory.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtTypeHist } from 'src/sm_client/app/common/dataservice/domain/gtTypeHist.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GtTypeService } from '../gtType.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
	selector: 'gt-type-history',
    templateUrl: './gtTypeHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent
    ],  })
export class GtTypeHistory extends GtTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	gtTypeHistoryListGridContainer: string;
	gtTypeHistoryListGenericName: string;
	gtTypeHistoryList: GtTypeHist[];
	gtTypeHistoryListGridConfig: TipGridConfig<GtTypeHist>;
	commentAttachmentSetting: TipAttachmentSettings;
	commentsForType: string;
    certificationReportForType: string;
	gridHelper: GridHelper;
    firstload: boolean;
	@ViewChild("gtTypeHistoryGrid") dataGrid: GridComponent;
	@ViewChild("gtTypeHistoryAttachment") gtTypeHistoryAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsTextContainer") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("certificationReportTextContainer") ertificationReportHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
        private gtTypeHistoryService: GtTypeHistoryService, gtTypeService: GtTypeService) {
		super("gtTypeHistory", domain, tipSharedService, gtTypeService);
        this.certificationReportForType = "";
    }
	ngOnInit(): void {
		super.onInit();
		this.gtTypeHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_TYPE_HISTORY_LIST_GRID_CONTAINER;
        this.gtTypeHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_TYPE_HISTORY_LIST_GRID_GENERIC_NAME;

        this.gtTypeHistoryList = [];
        this.firstload = true;
		this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
			this.gtTypeHistoryListGridConfig = this.getHistoryGridConfig();
        });
		this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.firstload = false;
			this.loadGtTypeHistory();
        });
		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.loadGtTypeHistory();
        });
		this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.loadGtTypeHistory();
        });
        this.loadGtTypeHistory();
	}
    
	ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gtTypeHistoryListGridContainer, this.gtTypeHistoryListGenericName, this.dataGrid.getGridInstance());
        this.gtTypeHistoryListGridConfig = this.getHistoryGridConfig();
		this.setEditorConfig();
		this.initAttachmentBars();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    loadGtTypeHistory(): void {
        if (this.domain.gtType && this.domain.gtType.businessUnit && this.domain.gtType.gtype) {
            let params = {
                "businessUnit": this.domain.gtType.businessUnit,
                "gtype":        this.domain.gtType.gtype,
            };
            this.gtTypeHistoryService.gtTypeHistoryList(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gtTypeHistoryList = data.gtTypeHistList ? data.gtTypeHistList : [];
                }
            });
        }
    }

    initAttachmentBars(): void {
        this.commentAttachmentSetting = {
            "isViewOnly":          true,
            "moduleType":          "GT",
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

    getHistoryGridConfig(): TipGridConfig<GtTypeHist> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gtTypeHistoryListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.gtTypeHistoryService.getGTTypeHistoryListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.paging = {
			pageSize: 10,
		};
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            if (this.gtTypeHistoryList.length > 0 && this.firstload) {
                this.loadHistoryData(this.gtTypeHistoryList[0]);
                this.firstload = false;
                let keys = e.component.getSelectedRowKeys();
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

    loadHistoryData(data: GtTypeHist): void {
        if (data) {
            this.loadCommentData(data);
            this.loadCertReportCommentData(data);
            this.commentAttachmentSetting.attachmentGrp = data.attachmentGrp;
        }
    }

    loadCommentData(gridData: GtTypeHist): void {
        if (gridData && gridData.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      gridData.typeRev == this.gtTypeHistoryList.length ? "A" : "",
                "mtsn":         gridData.commentsMtsn,
                "businessUnit": gridData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.gtTypeHistoryService.getMemo(memoRequestDto)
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

    loadCertReportCommentData(gridData: GtTypeHist): void {
        if (gridData && gridData.certReportMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      gridData.typeRev == this.gtTypeHistoryList.length ? "A" : "",
                "mtsn":         gridData.certReportMtsn,
                "businessUnit": gridData.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.gtTypeHistoryService.getMemo( memoRequestDto )
                    .subscribe( data => {
                        this.certificationReportForType = data.memoHtml;
                    } );
            } else {
                this.certificationReportForType = "";
            }
        } else {
            this.certificationReportForType = "";
        }
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
		setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
		setHtmlConfigToComponent(this.ertificationReportHtmlEditorComponent, editorConfig);
    }
}// Missing CommonModule export
