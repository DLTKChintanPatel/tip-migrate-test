// Removed invalid import - TipAttachmentBarComponent path does not exist
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { CmAging } from "src/sm_client/app/common/dataservice/domain/cmAging.model";
import { CmActionHistoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmActionHistoryListRequestDTO.model";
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
import { ChangeManagementDomain, ExtendedCmRecord } from "../changeManagement.domain";
import { ChangeManagementService } from "../changeManagement.svc";
import { ChangemanagementCommonController } from "../changeManagementCommon.controller";
import { CmActionHistoryService } from "./cmActionHistory.svc";
import { Router } from '@angular/router';

@Component({
    selector: 'cm-action-history',
    templateUrl: './cmActionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GridComponent,
        TipInfoDrilldownComponent,
        TipAttachmentBarComponent
    ]
})

export class CmActionHistoryComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmActionHistoryGridContainer: string;
    cmActionHistoryGenericName: string;
    cmActionHistoryData: CmAging[];
    cmActionHistoryGridHelper: GridHelper;
    @ViewChild(GridComponent) cmActionHistoryGrid: GridComponent;
    @ViewChild(DxHtmlEditorComponent) commentHtmlEditor: DxHtmlEditorComponent;
    cmActionHistoryGridConfig: TipGridConfig<CmAging>;
    cmRecord: ExtendedCmRecord;
    departmentMap: Map<string, string>;
    currentActionHistoryComments: string;
    commentsAttachSettings: TipAttachmentSettings;
    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    constructor(public domain: ChangeManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: ChangeManagementService,
        private cmActionHistoryService: CmActionHistoryService,
        router: Router) {
        super( 'cmActionHistory', domain, tipSharedService, notificationService, advProductQualityService, router);
        this.cmActionHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_ACTION_HISTORY_GRID_CONTAINER;
        this.cmActionHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_ACTION_HISTORY_GENERIC_NAME;
        this.cmActionHistoryData = [];
        this.departmentMap = new Map();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "CM_RECORD_CHANGED", () => {
            this.activate();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.cmActionHistoryGridHelper = new GridHelper(this.angularDataService, this.cmActionHistoryGridContainer, this.cmActionHistoryGenericName, this.cmActionHistoryGrid.getGridInstance());
        this.cmActionHistoryGridConfig = this.getActionHistoryGridConfig();
        this.setEditorConfig();

        this.activate();
    }

    activate(): void {
        this.cmRecord = this.domain.getCmRecord();
        this.setActionHistoryAttachmentSetting();
        if (this.cmRecord && this.cmRecord.cmsn) {
            let dataGrid = this.cmActionHistoryGrid?.getGridInstance();
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
            const params: CmActionHistoryListRequestDTO = {
                "cmsn":        this.cmRecord.cmsn,
                "businessUnit": this.userData.businessUnit
            };
            this.cmActionHistoryService.getCmActionHistoryList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.cmActionHistoryData = data.cmAgingList ? data.cmAgingList : [];
                }
            });
            if (this.departmentMap.size < 1) {
                const departmentParams: FindFormDepartmentListRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.cmActionHistoryService.getDepartmentList(departmentParams).subscribe(data => {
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
            this.cmActionHistoryData = [];
            this.currentActionHistoryComments = "";
        }
    }

    getActionHistoryGridConfig(): TipGridConfig<CmAging> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.cmActionHistoryGridContainer);
        gridConfig.columns = this.cmActionHistoryService.getActionHistoryGridColumns(this.vari[0]);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.cmActionHistoryData && this.cmActionHistoryData.length > 0) {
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
        gridConfig.stateStoring = this.cmActionHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.cmActionHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    setActionHistoryComments(mtsn: number): void {
        this.currentActionHistoryComments = "";
        if (mtsn > 0) {
            let params: MemoRequestDTO = {
                "mtsn":         mtsn,
                "moduleType":   "CM",
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.cmActionHistoryService.getMemo(params).subscribe(data => {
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
            "moduleType":          "CM",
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
