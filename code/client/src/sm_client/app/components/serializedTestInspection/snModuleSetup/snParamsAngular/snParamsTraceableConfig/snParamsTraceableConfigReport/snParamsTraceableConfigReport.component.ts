import { AfterViewInit, Component, ViewChild } from '@angular/core';
import $log from 'hlog';
import { OnInit, OnDestroy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsHistoryService } from './snParamsHistory.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { SnParamsHist } from 'src/sm_client/app/common/dataservice/domain/snParamsHist.model';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { SnParamsService } from '../snParams.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';


@Component({
	selector: 'sn-params-history',
    templateUrl: './snParamsHistory.html'
  })
export class SnParamsHistory extends SnParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
	snParamsHistoryListGridContainer: string;
	snParamsHistoryListGenericName: string;
	snParamsHistoryList: SnParamsHist[];
	snParamsHistoryListGridConfig: TipGridConfig<SnParamsHist>;
	commentAttachmentSetting: TipAttachmentSettings;
	commentsForType: string;
    certificationReportForType: string;
	gridHelper: GridHelper;
	@ViewChild("snParamsHistoryGrid") dataGrid: GridComponent;
	@ViewChild("snParamsHistoryAttachment") snParamsHistoryAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsTextContainer") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("certificationReportTextContainer") ertificationReportHtmlEditorComponent: DxHtmlEditorComponent;


    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsHistoryService: SnParamsHistoryService, snParamsService: SnParamsService) {
		super("snParamsHistory", domain, tipSharedService, snParamsService);
        this.certificationReportForType = "";
    }
	ngOnInit(): void {
		super.onInit();
		this.snParamsHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_HISTORY_LIST_GRID_CONTAINER;
        this.snParamsHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_HISTORY_LIST_GRID_GENERIC_NAME;

        this.snParamsHistoryList = [];
		this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.dataService.returnLanguage();
			this.snParamsHistoryListGridConfig = this.getHistoryGridConfig();
        });
		this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
			this.loadSnParamsHistory();
        });
		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.loadSnParamsHistory();
        });
		this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.loadSnParamsHistory();
        });
        this.loadSnParamsHistory();
	}
    
	ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.dataService, this.snParamsHistoryListGridContainer, this.snParamsHistoryListGenericName, this.dataGrid.getGridInstance());
        this.snParamsHistoryListGridConfig = this.getHistoryGridConfig();
		this.setEditorConfig();
		this.initAttachmentBars();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    loadSnParamsHistory(): void {
        if (this.domain.snParams && this.domain.snParams.businessUnit && this.domain.snParams.gtype) {
            let params = {
                "businessUnit": this.domain.snParams.businessUnit,
                "gtype":        this.domain.snParams.gtype,
            };
            this.snParamsHistoryService.snParamsHistoryList(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.snParamsHistoryList = data.snParamsHistList ? data.snParamsHistList : [];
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

    getHistoryGridConfig(): TipGridConfig<SnParamsHist> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.snParamsHistoryListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.snParamsHistoryService.getSnParamsHistoryListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.paging = {
			pageSize: 10,
		};
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (this.snParamsHistoryList.length > 0) {
                this.loadHistoryData(this.snParamsHistoryList[0]);
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadHistoryData(e.data);
            }
        };

		gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadHistoryData(data: SnParamsHist): void {
        if (data) {
            this.loadCommentData(data);
            this.loadCertReportCommentData(data);
            this.commentAttachmentSetting.attachmentGrp = data.attachmentGrp;
        }
    }

    loadCommentData(gridData: SnParamsHist): void {
        if (gridData && gridData.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         gridData.commentsMtsn,
                "businessUnit": gridData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.snParamsHistoryService.getMemo(memoRequestDto)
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

    loadCertReportCommentData(gridData: SnParamsHist): void {
        if (gridData && gridData.certReportMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         gridData.certReportMtsn,
                "businessUnit": gridData.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.snParamsHistoryService.getMemo( memoRequestDto )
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
		setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
		setHtmlConfigToComponent(this.ertificationReportHtmlEditorComponent, editorConfig);
    }
}