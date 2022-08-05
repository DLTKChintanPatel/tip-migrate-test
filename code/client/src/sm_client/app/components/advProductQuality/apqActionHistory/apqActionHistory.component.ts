import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { DxHtmlEditorComponent } from "devextreme-angular";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { ApqAging } from "src/sm_client/app/common/dataservice/domain/apqAging.model";
import { ApqActionHistoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqActionHistoryListRequestDTO.model";
import { FindFormDepartmentListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormDepartmentListRequestDTO.model";
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { AdvProductQualityDomain, ExtendedApqRecord } from "../advProductQuality.domain";
import { AdvProductQualityService } from "../advProductQuality.svc";
import { AdvProductQualityCommonController } from "../advProductQualityCommon.controller";
import { ApqActionHistoryService } from "./apqActionHistory.svc";

@Component({
    templateUrl: './apqActionHistory.html',
    selector: 'apq-action-history'
})

export class ApqActionHistoryComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    apqActionHistoryGridContainer: string;
    apqActionHistoryGenericName: string;
    apqActionHistoryData: ApqAging[];
    apqActionHistoryGridHelper: GridHelper;
    @ViewChild(GridComponent) apqActionHistoryGrid: GridComponent;
    @ViewChild(DxHtmlEditorComponent) commentHtmlEditor: DxHtmlEditorComponent;
    apqActionHistoryGridConfig: TipGridConfig<ApqAging>;
    apqRecord: ExtendedApqRecord;
    departmentMap: Map<string, string>;
    currentActionHistoryComments: string;
    commentsAttachSettings: TipAttachmentSettings;
    findFormLoaded: {
        infoDrillDown?: boolean
    } = {};
    infoDrillDown: TipInfoDrilldownComponent;
    infoDrillDownAfterInit: Function;
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        if(element && element != this.infoDrillDown) {
            this.infoDrillDown = element;
            if (this.infoDrillDownAfterInit) {
                this.infoDrillDownAfterInit();
                this.infoDrillDownAfterInit = null;
            }
        }
    }
    constructor(public dataService: DataService, public uiRouter: UIRouter,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService,
        private apqActionHistoryService: ApqActionHistoryService) {
        super( 'apqActionHistory', dataService, uiRouter, domain, tipSharedService, notificationService, advProductQualityService);
        this.apqActionHistoryGridContainer = this.enums.APQ_ACTION_HISTORY_GRID_CONTAINER;
        this.apqActionHistoryGenericName = this.enums.APQ_ACTION_HISTORY_GENERIC_NAME;
        this.apqActionHistoryData = [];
        this.departmentMap = new Map();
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
        this.apqActionHistoryGridHelper = new GridHelper(this.dataService, this.apqActionHistoryGridContainer, this.apqActionHistoryGenericName, this.apqActionHistoryGrid.getGridInstance());
        this.apqActionHistoryGridConfig = this.getActionHistoryGridConfig();
        this.setEditorConfig();

        this.activate();
    }

    activate() {
        this.apqRecord = this.domain.getApqRecord();
        if (this.apqRecord && this.apqRecord.apqsn) {
            let dataGrid = this.apqActionHistoryGrid?.getGridInstance();
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
            const params: ApqActionHistoryListRequestDTO = {
                "apqsn":        this.apqRecord.apqsn,
                "businessUnit": this.userData.businessUnit
            };
            this.apqActionHistoryService.getApqActionHistoryList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqActionHistoryData = data.apqAgingList ? data.apqAgingList : [];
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
            this.apqActionHistoryData = [];
            this.currentActionHistoryComments = "";
        }
    }

    getActionHistoryGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqActionHistoryGridContainer);
        gridConfig.columns = this.apqActionHistoryService.getActionHistoryGridColumns(this.vari[0], this.departmentMap);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.apqActionHistoryData && this.apqActionHistoryData.length > 0) {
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
        this.currentActionHistoryComments = "";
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
                    this.currentActionHistoryComments = data.text;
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
        if (this.findFormLoaded.infoDrillDown) {
            this.infoDrillDown.showInfoDrilldown(caption, {
                drilldownType,
                drilldownValue: drilldownValue,
                businessUnit: this.userData.businessUnit
            });
        } else {
            this.findFormLoaded.infoDrillDown = true;
            this.infoDrillDownAfterInit = () => this.viewInfoDrillDown(drilldownValue, caption, drilldownType);
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        setHtmlConfigToComponent(this.commentHtmlEditor, editorConfig);
    }
}