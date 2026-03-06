import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild, effect } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqAging } from "src/sm_client/app/common/dataservice/domain/apqAging.model";
import { ApqActionHistoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqActionHistoryListRequestDTO.model";
import { FindFormDepartmentListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormDepartmentListRequestDTO.model";
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { AdvProductQualityDomain, ExtendedApqRecord } from "../advProductQuality.domain";
import { AdvProductQualityService } from "../advProductQuality.svc";
import { AdvProductQualityCommonController } from "../advProductQualityCommon.controller";
import { ApqActionHistoryService } from "./apqActionHistory.svc";

@Component({
    selector: 'apq-action-history',
    templateUrl: './apqActionHistory.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent
    ]
})

export class ApqActionHistoryComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    apqActionHistoryGridContainer: string;
    apqActionHistoryGenericName: string;

    // ✨ SIGNALS: Main data
    apqActionHistoryData = signal<ApqAging[]>([]);
    apqRecord = signal<ExtendedApqRecord>({} as ExtendedApqRecord);
    apqActionHistoryGridConfig = signal<TipGridConfig<ApqAging>>(null);
    currentActionHistoryComments = signal<string>('');

    // Regular properties
    apqActionHistoryGridHelper: GridHelper;
    departmentMap: Map<string, string>;
    commentsAttachSettings: TipAttachmentSettings;

    // ✨ NEW: viewChild() signals
    apqActionHistoryGrid = viewChild.required<GridComponent>(GridComponent);
    commentHtmlEditor = viewChild<DxHtmlEditorComponent>(DxHtmlEditorComponent);

    // ✨ NEW: Lazy loaded child helper
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownView = viewChild(TipInfoDrilldownComponent);
    constructor(public angularDataService: AngularDataService, public navigationService: NavigationService,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService,
        private apqActionHistoryService: ApqActionHistoryService, public router: Router) {
        super( 'apqActionHistory', angularDataService, navigationService, domain, tipSharedService, notificationService, advProductQualityService, router);
        this.apqActionHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_ACTION_HISTORY_GRID_CONTAINER;
        this.apqActionHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_ACTION_HISTORY_GENERIC_NAME;
        this.apqActionHistoryData.set([]);
        this.departmentMap = new Map();
        this.setupLazyLoadedComponentEffects();
    }

    /**
     * Setup effects to sync lazy-loaded child components when they become available
     */
    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.infoDrillDownView();
            if (component) {
                this.infoDrillDown.componentSetter(component);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "APQ_RECORD_CHANGED", () => {
            this.activate();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.apqActionHistoryGridHelper = new GridHelper(this.angularDataService, this.apqActionHistoryGridContainer, this.apqActionHistoryGenericName, this.apqActionHistoryGrid().getGridInstance());
        this.apqActionHistoryGridConfig.set(this.getActionHistoryGridConfig());
        this.setEditorConfig();

        this.activate();
    }

    activate() {
        this.apqRecord.set(this.domain.getApqRecord());
        if (this.apqRecord() && this.apqRecord().apqsn) {
            let dataGrid = this.apqActionHistoryGrid()?.getGridInstance();
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
            const params: ApqActionHistoryListRequestDTO = {
                "apqsn":        this.apqRecord().apqsn,
                "businessUnit": this.userData.businessUnit
            };
            this.apqActionHistoryService.getApqActionHistoryList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqActionHistoryData.set(data.apqAgingList ? data.apqAgingList : []);
                }
            });
            if (this.departmentMap.size < 1) {
                const departmentParams: FindFormDepartmentListRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.apqActionHistoryService.getDepartmentList(departmentParams).subscribe(data => {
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
            this.apqActionHistoryData.set([]);
            this.currentActionHistoryComments.set("");
        }
    }

    getActionHistoryGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqActionHistoryGridContainer);
        gridConfig.columns = this.apqActionHistoryService.getActionHistoryGridColumns(this.lang(), this.departmentMap);
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.apqActionHistoryData() && this.apqActionHistoryData().length > 0) {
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
        gridConfig.stateStoring = this.apqActionHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.apqActionHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    setActionHistoryComments(mtsn) {
        this.currentActionHistoryComments.set("");
        if (mtsn > 0) {
            let params: MemoRequestDTO = {
                "mtsn":         mtsn,
                "moduleType":   "APQ",
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.apqActionHistoryService.getMemo(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.currentActionHistoryComments.set(data.text);
                }
            });
        }
    }

    setActionHistoryAttachmentSetting(attachmentGrp) {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "APQ",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       attachmentGrp ? attachmentGrp : 0,
            "viewingDoc":          false
        };
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentHtmlEditor(), editorConfig);
    }
}
