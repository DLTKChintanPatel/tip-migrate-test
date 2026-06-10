import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { FmeActionHistoryService } from './fmeActionHistory.service';
import { FailureModeEffectsService } from './../failureModeEffects.service';
import { FailureModeEffectsDomain, ExtendedFmeRecord } from './../failureModeEffects.domain';
import { FailureModeEffectsCommonController } from './../failureModeEffectsCommon.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { FmeAging } from "src/sm_client/app/common/dataservice/domain/fmeAging.model";
import { FmeActionHistoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeActionHistoryListRequestDTO.model";
import { FindFormDepartmentListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormDepartmentListRequestDTO.model";
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

@Component({
    selector: 'fme-action-history',
    templateUrl: './fmeActionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GridComponent,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent
    ]
})

export class FmeActionHistoryComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeActionHistoryGridContainer: string;
    fmeActionHistoryGenericName: string;
    fmeActionHistoryData: FmeAging[];
    fmeActionHistoryGridHelper: GridHelper;
    @ViewChild(GridComponent) fmeActionHistoryGrid: GridComponent;
    @ViewChild(DxHtmlEditorComponent) commentHtmlEditor: DxHtmlEditorComponent;
    fmeActionHistoryGridConfig: TipGridConfig<FmeAging>;
    fmeRecord: ExtendedFmeRecord;
    departmentMap: Map<string, string>;
    currentActionHistoryComments: string;
    commentsAttachSettings: TipAttachmentSettings;
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    constructor(public domain: FailureModeEffectsDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public failureModeEffectsService: FailureModeEffectsService,
        private fmeActionHistoryService: FmeActionHistoryService, router: Router) {
        super('fmeActionHistory', failureModeEffectsService, domain, tipSharedService, notificationService, router);
        this.fmeActionHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_ACTION_HISTORY_GRID_CONTAINER;
        this.fmeActionHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_ACTION_HISTORY_GENERIC_NAME;
        this.fmeActionHistoryData = [];
        this.departmentMap = new Map();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.currentTab = this.name;

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.activate();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeActionHistoryGridHelper = new GridHelper(this.angularDataService, this.fmeActionHistoryGridContainer, this.fmeActionHistoryGenericName, this.fmeActionHistoryGrid.getGridInstance());
        this.fmeActionHistoryGridConfig = this.getActionHistoryGridConfig();
        this.setEditorConfig();

        this.activate();
    }

    activate(): void {
        this.fmeRecord = this.domain.getFmeRecord();
        this.setActionHistoryAttachmentSetting();
        if (this.fmeRecord && this.fmeRecord.fmesn) {
            let dataGrid = this.fmeActionHistoryGrid?.getGridInstance();
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
            const params: FmeActionHistoryListRequestDTO = {
                "fmesn":        this.fmeRecord.fmesn,
                "businessUnit": this.userData.businessUnit
            };
            this.fmeActionHistoryService.getFmeActionHistoryList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.fmeActionHistoryData = data.fmeAgingList ? data.fmeAgingList : [];
                }
            });
            if (this.departmentMap.size < 1) {
                const departmentParams: FindFormDepartmentListRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.fmeActionHistoryService.getDepartmentList(departmentParams).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        data.departmentList.forEach(item => {
                            this.departmentMap.set(item.deptNumber, item.deptName);
                        });
                    }
                });
            }
        } else {
            this.fmeActionHistoryData = [];
            this.currentActionHistoryComments = "";
        }
    }

    getActionHistoryGridConfig(): TipGridConfig<FmeAging> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeActionHistoryGridContainer);
        gridConfig.columns = this.fmeActionHistoryService.getActionHistoryGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.fmeActionHistoryData && this.fmeActionHistoryData.length > 0) {
                let dataGrid = e.component;
                if (dataGrid) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes([0]);
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.setActionHistoryComments(e.selectedRowsData[0].agingMtsn);
                this.setActionHistoryAttachmentSetting(e.selectedRowsData[0].attachmentGrp);
            }
        };
        gridConfig.stateStoring = this.fmeActionHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.fmeActionHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    setActionHistoryComments(mtsn: number): void {
        this.currentActionHistoryComments = "";
        if (mtsn > 0) {
            let params: MemoRequestDTO = {
                "mtsn":         mtsn,
                "moduleType":   "FME",
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.fmeActionHistoryService.getMemo(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.currentActionHistoryComments = data.text;
                }
            });
        }
    }

    setActionHistoryAttachmentSetting(attachmentGrp?: number): void {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "FME",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       attachmentGrp ? attachmentGrp : 0,
            "viewingDoc":          false
        };
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType): void {
        this.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentHtmlEditor, editorConfig);
    }
}// Missing CommonModule export
