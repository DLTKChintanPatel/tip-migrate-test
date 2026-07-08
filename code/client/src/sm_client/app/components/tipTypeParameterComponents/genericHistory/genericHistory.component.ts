'use strict';
import { Component, ViewChild, AfterViewInit, Input, Output, EventEmitter, SimpleChanges , input} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentSettings, TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GenericHistoryService } from './genericHistory.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'generic-history',
	templateUrl: './genericHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,        GridComponent,
        FormsModule,
        TipInfoDrilldownComponent
    ],
  })
export class GenericHistory implements AfterViewInit {
    commentAttachmentSetting: TipAttachmentSettings;
    commentString: string;
    gridHelper: GridHelper;
    @Input() results: any[];
    @Input() gridConfig: TipGridConfig<any>;
    @Input() gridContainer: string;
    @Input() stateGenericName: string;
    lang = input<any>();
    @Input() comment: string;
    @Input() moduleType: string;
    @Input() commentMtsnFieldName: string;
    @Input() gridColumns: TipGridColumn[];
    @Input() gridScrollingMode?: "infinite" | "standard" | "virtual" = "virtual";
    @Input() canEdit: boolean = false;
    @Output() saveAttachmentGrp = new EventEmitter<TipAttachmentBarSaveAttachmentGrpEvent>()
    @Output() onContentReady= new EventEmitter();
    @Output() recordUpdated = new EventEmitter();
    @Output() setupAttachBars= new EventEmitter<TipAttachmentSettings>();
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(TipAttachmentBarComponent) attachmentBar: TipAttachmentBarComponent;
    @ViewChild(DxHtmlEditorComponent) commentsEditor: DxHtmlEditorComponent;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(public genericHistoryService: GenericHistoryService, public tipSharedService: TipSharedService) {
    }

    ngAfterViewInit(): void {
        this.setEditorConfig();
        this.initAttachmentBars();
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, 
        this.stateGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.gridConfig ? this.gridConfig : this.getHistoryGridConfig();
        this.onContentReady.emit();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes.canEdit && !changes.canEdit.isFirstChange()) {
            this.commentAttachmentSetting.isViewOnly = !changes.canEdit.currentValue;
        }
    }

    // Use in case of language update
    reloadHistoryGridConfig() {
        this.gridConfig = this.gridConfig ? this.gridConfig : this.getHistoryGridConfig();
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          !this.canEdit,
            "moduleType":          this.moduleType,
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars.emit(this.commentAttachmentSetting);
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
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = e.component;
            if (this.results.length > 0) {
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
            this.tipSharedService.angularDataService.hideLoadPanel();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (!listNullOrEmpty(e.currentSelectedRowKeys)) {
                this.loadHistoryData(e.currentSelectedRowKeys[0]);
            }
        };
        
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadHistoryData(currentSelectedRow) {
        if (!isNullOrEmpty(currentSelectedRow)) {
            this.loadCommentData(currentSelectedRow);
            this.commentAttachmentSetting.attachmentGrp = currentSelectedRow.attachmentGrp;
        }
    }

    loadCommentData(histReocrd) {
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

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.recordUpdated.emit();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsEditor, editorConfig);
    }

	drillDownActionBy(index: number): void {
        let datagrid = this.dataGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.infoDrillDown.loadComponent()
                    .then(element => {
                        element.showInfoDrilldown(this.lang().TRANSACTED_BY, {
                            drilldownType: new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO,
                            drilldownValue: data.actionBy,
                            businessUnit: data.businessUnit
                        });
                    })
            });
		}
    }

    drillDownAfterResp(index: number): void {
        let datagrid = this.dataGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.infoDrillDown.loadComponent()
                    .then(element => {
                        element.showInfoDrilldown(this.lang().AFTER_RESPONSIBLE, {
                            drilldownType: new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO,
                            drilldownValue: data.afterResp,
                            businessUnit: data.businessUnit
                        });
                    })
            });
		}
    }

    drillDownAfterDept(index: number): void {
        let datagrid = this.dataGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.infoDrillDown.loadComponent()
                    .then(element => {
                        element.showInfoDrilldown(this.lang().DEPARTMENT_DETAILS, {
                            drilldownType: new Enums().INFO_DRILLDOWN_TYPE.DEPARTMENT,
                            drilldownValue: data.afterDept,
                            businessUnit: data.businessUnit
                        });
                    })
            });
		}
    }

    commentAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        if (this.saveAttachmentGrp) {
            this.saveAttachmentGrp.emit(attachmentGrp);
        }
    }

    getComments(): string {
        return this.commentString;
    }

    updateDmWhereUsedList(updatedAttachmentGrp: number): void {
        const currentSettings = this.attachmentBar.settings();
        this.commentAttachmentSetting = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: updatedAttachmentGrp
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentAttachmentSetting],
            this.attachmentBar.attachmentService,
            this.attachmentBar.lang()
        );
    }
}
