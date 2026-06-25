import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';'use strict';
import { OnInit, OnDestroy, AfterViewInit, Component, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import dxDataGrid from 'devextreme/ui/data_grid';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ExtendedRskRecord, RiskManagementDomain } from '../riskManagement.domian';
import { RiskManagementService } from '../riskManagement.svc';
import { RiskManagementCommonController } from '../riskManagementCommon.controller';
import { RskActionHistoryService } from './rskActionHistory.svc';
import { RskAging } from 'src/sm_client/app/common/dataservice/domain/rskAging.model';
import { RskActionHistoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskActionHistoryListRequestDTO.model';
import { FindFormDepartmentListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormDepartmentListRequestDTO.model';
import { Properties } from 'devextreme/ui/html_editor';
import * as lodash from 'lodash';

@Component({
    selector: 'rsk-action-history',
    templateUrl: './rskActionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipInfoDrilldownComponent
    ],
})
export class RskActionHistoryComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    rskActionHistoryGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    rskActionHistoryGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    rskActionHistoryGridHelper: GridHelper;
    rskActionHistoryData: RskAging[] = [];
    rskActionHistoryGridConfig: TipGridConfig<RskAging>;
    rskRecord: ExtendedRskRecord;
    commentsAttachSettings: TipAttachmentSettings;
    currentActionHistoryComments: string;
    departmentMap: Map<string, string> = new Map();

    @ViewChild(GridComponent) rskActionHistoryGrid: GridComponent;
    @ViewChild(DxHtmlEditorComponent) commentHtmlEditor: DxHtmlEditorComponent;
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(public rskActionHistoryService: RskActionHistoryService, domain: RiskManagementDomain, riskManagementService: RiskManagementService, 
        tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super('rskActionHistory', domain, tipSharedService, notificationService, riskManagementService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.rskActionHistoryData = [];
        this.departmentMap = new Map();

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.activate();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.rskActionHistoryGridHelper = new GridHelper(this.angularDataService, this.rskActionHistoryGridContainer, this.rskActionHistoryGenericName, this.rskActionHistoryGrid.getGridInstance());
        this.rskActionHistoryGridConfig = this.getActionHistoryGridConfig();
        this.setEditorConfig();
        this.activate();
    }

    activate(): void {
        this.rskRecord = this.domain.getRskRecord();
        // RiskManagementCommonController.onInit() calls this.activate() before ngAfterViewInit
        // runs, so rskActionHistoryGridHelper is undefined on the first invocation. Skip the
        // config assignment in that case; ngAfterViewInit invokes activate() again with the
        // helper in place. Without this guard, getActionHistoryGridConfig() throws on
        // rskActionHistoryGridHelper.initGridStateStoring() — the throw aborts ngOnInit before
        // its body runs, leaving departmentMap and rskActionHistoryData uninitialized and
        // cascading into departmentMap.has(...) template throws every change-detection cycle.
        if (this.rskActionHistoryGridHelper) {
            this.rskActionHistoryGridConfig = this.getActionHistoryGridConfig();
        }
        if (this.rskRecord && this.rskRecord.rsksn) {
            let dataGrid: dxDataGrid = this.rskActionHistoryGrid.getGridInstance();
            if (dataGrid) {
                dataGrid.clearSelection();
            }
            let params: RskActionHistoryListRequestDTO = {
                "rsksn":        this.rskRecord.rsksn,
                "businessUnit": this.userData.businessUnit
            };
            this.rskActionHistoryService.getRskActionHistoryList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskActionHistoryData = data.rskAgingList ? data.rskAgingList : [];
                }
            });
            if (this.departmentMap.size < 1) {
                let params: FindFormDepartmentListRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.rskActionHistoryService.getDepartmentList(params).subscribe(data => {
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
            this.rskActionHistoryData = [];
            this.currentActionHistoryComments = "";
        }
    }

    getActionHistoryGridConfig(): TipGridConfig<RskAging> {
        let gridConfig: TipGridConfig<RskAging> = GridComponent.getGridDefaultConfig(this.rskActionHistoryGridContainer);
        gridConfig.columns = this.rskActionHistoryService.getActionHistoryGridColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.rskActionHistoryData && this.rskActionHistoryData.length > 0) {
                let dataGrid: dxDataGrid = e.component;
                if (dataGrid) {
                    let keys: RskAging[] = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes([0]);
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (lodash.size(e.selectedRowsData)) {
                this.setActionHistoryComments(e.selectedRowsData[0].agingMtsn);
                this.setActionHistoryAttachmentSetting(e.selectedRowsData[0].attachmentGrp);
            }
        };
        gridConfig.stateStoring = this.rskActionHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.rskActionHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    setActionHistoryComments(mtsn: number): void {
        this.currentActionHistoryComments = "";
        if (mtsn > 0) {
            let params: MemoRequestDTO = {
                "mtsn":         mtsn,
                "moduleType":   "RSK",
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.rskActionHistoryService.getMemo(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.currentActionHistoryComments = data.text;
                }
            });
        }
    }

    setActionHistoryAttachmentSetting(attachmentGrp: number): void {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RSK",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       attachmentGrp ? attachmentGrp : 0,
            "viewingDoc":          false
        };
    }

    setEditorConfig(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentHtmlEditor, editorConfig);
    }
}// Missing CommonModule export
