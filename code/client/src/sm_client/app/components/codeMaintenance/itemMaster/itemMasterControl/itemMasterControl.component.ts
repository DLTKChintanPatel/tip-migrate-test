import {Component, ElementRef, OnDestroy, OnInit, viewChild, signal, effect, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import * as lodash from 'lodash';
import {ItemMasterControlService} from "./itemMasterControl.service";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {CustomerFindFormComponent,} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {ItemMasterHoldRequestDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterHoldRequestDTO.model";
import {TipGridColumn, TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GItemMasterHold} from "src/sm_client/app/common/dataservice/domain/gItemMasterHold.model";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {dateToFrmtDateDetailed} from "../../../../utils/dateUtils";
import {GItemMasterHoldAudit} from "src/sm_client/app/common/dataservice/domain/gItemMasterHoldAudit.model";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent} from "../../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {showModal} from "../../../../utils/htmlComponentUtils";
import {
    GetItemMasterQueryResponseObject
} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {TipInfoDrilldownComponent} from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import {isNullOrEmpty, isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'item-master-control',
    templateUrl: './itemMasterControl.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule,
        TipInfoDrilldownComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemMasterControl extends ItemMasterCommonController implements OnInit, OnDestroy {
    domain: ItemMasterDomain;
    itemMasterControlService: ItemMasterControlService

    itemMasterControlListGridContainer: string;
    itemMasterControlListGenericName: string;
    itemMasterControlAuditListGridContainer: string;
    itemMasterControlAuditListGenericName: string;
    gridHelper: GridHelper;
    auditTrailGridHelper: GridHelper;
    itemMasterControlListGridConfig: TipGridConfig<GItemMasterHold>;
    itemMasterControlAuditListGridConfig: TipGridConfig<GItemMasterHoldAudit>;

    currentRecord: GItemMasterHold;
    isDataModified: boolean;
    dataLoading: boolean;
    isScreenReadOnly: boolean;
    itemMasterRecord: GetItemMasterQueryResponseObject;

    itemHoldAuditAttachSettings: TipAttachmentSettings;
    itemHoldAttachSettings: TipAttachmentSettings;

    currentAuditRecord: GItemMasterHoldAudit;
    reasonForHoldAudit: string;

    dateReleased: string;
    dateHeld: string;
    dateModified: string;
    reasonForHold: string;

    itemMasterControlList: GItemMasterHold[];
    itemMasterControlAuditList: GItemMasterHoldAudit[];
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    auditTrailGridSetting: any;
    itemMasterControlGridSetting: any;

    itemMasterControlAuditModal = viewChild.required<ElementRef>('itemMasterControlAuditModal');
    itemHoldAttachment = viewChild.required<TipAttachmentBarComponent>('itemHoldAttachment');
    itemHoldAuditAttachment = viewChild.required<TipAttachmentBarComponent>('itemHoldAuditAttachment');

    itemMasterControlHtmlEditorComponent = viewChild.required<DxHtmlEditorComponent>('itemMasterControlEditor');
    itemMasterControlAuditHtmlEditorComponent = viewChild.required<DxHtmlEditorComponent>('reasonForHoldAuditEditor');

    itemMasterControlDataGrid = viewChild.required<GridComponent>('itemMasterControlGrid');
    auditTrailDataGrid = viewChild.required<GridComponent>('auditTrailGrid');
    auditTrailInfoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    auditTrailInfoDrillDownRef = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    constructor(itemMasterControlService: ItemMasterControlService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("itemMasterControl", itemMasterDomain, tipSharedService, router);
        this.domain = itemMasterDomain;
        this.itemMasterControlService = itemMasterControlService;

        // Reactively initialize lazy loaded component when it appears in DOM
        effect(() => {
            const infoDrillDown = this.auditTrailInfoDrillDownRef();
            if (infoDrillDown) {
                this.auditTrailInfoDrillDown.componentSetter(infoDrillDown);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();

        this.itemMasterControlListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_CONTROL_LIST_GRID_CONTAINER;
        this.itemMasterControlListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_CONTROL_LIST_GENERIC_NAME;
        this.itemMasterControlList = [];
        this.currentAuditRecord = {};

        this.itemMasterControlAuditListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_CONTROL_AUDIT_LIST_GRID_CONTAINER;
        this.itemMasterControlAuditListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_CONTROL_AUDIT_LIST_GENERIC_NAME;
        this.itemMasterControlAuditList = [];

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.currentRecord = {};
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "LOAD_ITEM_MASTER_HOLD_DATA", () => {
            this.currentRecord = {};
            this.loadDataOnScreen();
        });

        this.setMemoAndAttachment();
        this.loadDataOnScreen();
        this.currentRecord = {};
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
        this.setEditorConfigForReasonAudit();
        this.setEditorConfigForReason();
    }

    setupGrid(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.itemMasterControlListGridContainer, this.itemMasterControlListGenericName, this.itemMasterControlDataGrid().getGridInstance());
        this.auditTrailGridHelper = new GridHelper(this.angularDataService, this.itemMasterControlAuditListGridContainer, this.itemMasterControlAuditListGenericName, this.auditTrailDataGrid().getGridInstance());
        this.loadGridConfigs();
    }

    setMemoAndAttachment() {
        this.getAttachmentSettings();
    }

    loadGridConfigs(): void {
        this.itemMasterControlListGridConfig = this.listGetGridConfig();
        this.itemMasterControlAuditListGridConfig = this.listGetAuditGridConfig();
    }

    loadDataOnScreen(): void {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep(this.domain.modifiedItemMasterRecord) : lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        if (!isObjectNullOrEmpty(this.itemMasterRecord)) {
            this.itemMasterHoldListData();
        }
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    itemMasterHoldListData(): void {
        let params: ItemMasterHoldRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "partNumber": this.itemMasterRecord.partNumber
        };
        this.itemMasterControlService.getItemMasterHoldList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.itemMasterControlList = data.gItemMasterHoldList ? data.gItemMasterHoldList : [];
            }
        });
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !this.domain.modifiedItemMasterRecord;
        if (this.domain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
        } else if (this.domain.modifiedItemMasterRecord) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    getAttachmentSettings(): void {
        this.itemHoldAuditAttachSettings = {
            "isViewOnly": true,
            "moduleType": "G",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.itemHoldAttachSettings = {
            "isViewOnly": true,
            "moduleType": "G",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(this.itemHoldAuditAttachSettings);
        this.setupAttachBars(this.itemHoldAttachSettings);
    }

    listGetGridConfig(): TipGridConfig<GItemMasterHold> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.itemMasterControlListGridContainer);
        gridConfig.columns = this.getItemMasterControlListGridColumns(this.lang(), false);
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
            "mode": "virtual"
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.itemMasterControlDataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            } else {
                if (this.itemMasterControlAuditList.length && this.itemMasterControlAuditList.length && this.itemMasterControlAuditList) {
                    let index = this.itemMasterControlAuditList.indexOf(this.currentRecord);
                    if (index == -1) {
                        e.component.selectRowsByIndexes([0]);
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.loadMemoText(e.currentSelectedRowKeys);
            if (e.currentSelectedRowKeys && e.currentSelectedRowKeys[0]) {
                this.currentRecord = e.currentSelectedRowKeys[0];
                this.itemHoldAttachSettings.attachmentGrp = this.currentRecord.attachGrpReason;
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e) && this.userData.businessUnit == this.itemMasterRecord.businessUnit) {
                this.openCurrentRecordModal(e.data, this.isScreenReadOnly);
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.getItemMasterControlGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getItemMasterControlGridSetting() {
        return this.itemMasterControlGridSetting;
    }

    loadMemoText(currentSelectedRowKeys): void {
        if (currentSelectedRowKeys && currentSelectedRowKeys[0]) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType": "G",
                "rStatus": "A",
                "mtsn": currentSelectedRowKeys[0].reasonForHoldMtsn,
                "businessUnit": currentSelectedRowKeys[0].businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.itemMasterControlService.getMemoText(memoRequestDto)
                    .subscribe(data => {
                        this.reasonForHold = data.memoHtml;
                    });
            } else {
                this.reasonForHold = "";
            }
        } else {
            this.reasonForHold = "";
        }
    }

    listGetAuditGridConfig(): TipGridConfig<GItemMasterHoldAudit> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.itemMasterControlAuditListGridContainer);
        gridConfig.columns = this.getItemMasterControlListGridColumns(this.lang(), true);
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
            "mode": "virtual"
        };
        gridConfig.height = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.auditTrailDataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.loadAuditMemoText(e.currentSelectedRowKeys);
            this.currentAuditRecord = {};
            if (e.currentSelectedRowKeys && e.currentSelectedRowKeys[0]) {
                this.currentAuditRecord = e.currentSelectedRowKeys[0];
                this.itemHoldAuditAttachSettings.attachmentGrp = this.currentAuditRecord.attachGrpReason;
            }
            this.formatDates(this.currentAuditRecord);
        };
        gridConfig.stateStoring = this.auditTrailGridHelper.initGridStateStoring(this.getAuditTrailGridSetting());
        gridConfig.toolbar = this.auditTrailGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getAuditTrailGridSetting() {
        return this.auditTrailGridSetting;
    }

    loadAuditMemoText(currentSelectedRowKeys) : void {
        if (currentSelectedRowKeys && currentSelectedRowKeys[0]) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType": "G",
                "mtsn": currentSelectedRowKeys[0].reasonForHoldMtsn,
                "businessUnit": currentSelectedRowKeys[0].businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.itemMasterControlService.getMemoText(memoRequestDto)
                    .subscribe(data => {
                        this.reasonForHoldAudit = data.memoHtml;
                    });
            } else {
                this.reasonForHoldAudit = "";
            }
        } else {
            this.reasonForHoldAudit = "";
        }
    }

    openAuditTrail(): void {
        this.itemMasterControlAuditList = [];

        if (this.currentRecord && this.currentRecord.holdsn > 0) {
            this.currentAuditRecord = {};
            let params: ItemMasterHoldRequestDTO = {
                "holdsn": this.currentRecord.holdsn,
                "businessUnit": this.currentRecord.businessUnit,
            };
            this.itemMasterControlService.getItemMasterAuditTrail(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.itemMasterControlAuditList = data.gItemMasterHoldAuditList ? data.gItemMasterHoldAuditList : [];
                    showModal(this.itemMasterControlAuditModal().nativeElement);
                    this.itemMasterControlAuditListGridConfig = this.listGetAuditGridConfig();
                }
            });
        }
    }

    formatDates(record): void {
        this.dateModified = (record && record.dateModified) ? dateToFrmtDateDetailed(record.dateModified) : null;
        this.dateHeld = (record && record.dateHeld) ? dateToFrmtDateDetailed(record.dateHeld) : null;
        this.dateReleased = (record && record.dateReleased) ? dateToFrmtDateDetailed(record.dateReleased) : null;
    }

    setEditorConfigForReason(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        setHtmlConfigToComponent(this.itemMasterControlHtmlEditorComponent(), editorConfig);
    }

    setEditorConfigForReasonAudit(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        setHtmlConfigToComponent(this.itemMasterControlAuditHtmlEditorComponent(), editorConfig);
    }

    getItemMasterControlListGridColumns(lang: Map<string, string>, isFromAudit: boolean) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'holdsn',
                "caption": lang['SEQUENCE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption": lang['REVISION'],
            },
            {
                "alignment": 'center',
                "dataField": 'partIsOnHold',
                "caption": lang['PART_IS_ON_HOLD'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    return (data.partIsOnHold == 'T' || data.partIsOnHold == true);
                },
                "visible": !isFromAudit
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang['DATE_REVISED'],
                "dataType": "date"
            },
            {
                "alignment": 'center',
                "dataField": 'whoHeld',
                "caption": lang['HELD_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateHeld',
                "caption": lang['DATE_HELD'],
                "dataType": "date"
            },
            {
                "alignment": 'center',
                "dataField": 'whoReleased',
                "caption": lang['RELEASED_BY'],
            },
            {
                "alignment": 'center',
                "dataField": 'dateReleased',
                "caption": lang['DATE_RELEASED'],
                "dataType": "date"
            }
    ];
        return columns;
    }

    drilldownRevisedBy() : void {
        this.showInfoDrilldownFrom(this.currentAuditRecord.whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownHeldBy() : void {
        this.showInfoDrilldownFrom(this.currentAuditRecord.whoHeld, this.lang().HELD_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownReleasedBy() : void {
        this.showInfoDrilldownFrom(this.currentAuditRecord.whoReleased, this.lang().RELEASED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData, caption, type): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.itemMasterRecord.businessUnit,
                "drilldownType": type
            };
            this.auditTrailInfoDrillDown.loadComponent().then(component => {
                component.showInfoDrilldown(caption, params);
            });
        }
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);

                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
