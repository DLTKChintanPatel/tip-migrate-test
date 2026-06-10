'use strict';

import { Router, RouterModule } from '@angular/router';
import * as lodash from 'lodash';
import { ChangeDetectionStrategy, Component, OnInit, OnDestroy, AfterViewInit, viewChild, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TcManageIndentureService } from './tcManageIndenture.service';
import { TcManageIndentureCommmonController } from './tcManageIndentureCommmon.controller';
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipTreeListColumn, TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipConditionFormatComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { ExtendedTcIndentureGrid, TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ConditionFormatColumn, ConditionFormatEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.types';
import dxTreeList, { Column, ContentReadyEvent, RowPreparedEvent, SelectionChangedEvent, ToolbarItemLocation } from 'devextreme/ui/tree_list';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { TraceableIndenturedListsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedListsRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { IconClickEvent, NodeClickEvent, TipChartNode, TipNodeViewComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.component';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { ToolbarItemComponent } from 'devextreme/common';
import { TraceableIndenturedViewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedViewRequestDTO.model';
import { TraceableIndenturedTreeView } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedTreeView.model';
import { TraceableIndenturedChartView } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedChartView.model';
import { GUiElementsDTO } from 'src/sm_client/app/common/dataservice/dto/gUiElementsDTO.model';
import { ItemMasterRelSegmentDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRelSegmentDTO.model';
import { SnCustomData } from 'src/sm_client/app/common/dataservice/domain/snCustomData.model';
import { IpRecMinimalInfoObj } from 'src/sm_client/app/common/dataservice/dto/ipRecMinimalInfoObj.model';
import { RiRecMinimalInfoObj } from 'src/sm_client/app/common/dataservice/dto/riRecMinimalInfoObj.model';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { TraceableConfigurationReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableConfigurationReportRequestDTO.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';

export interface TcIndentureGridDTO extends TraceableIndenturedTreeView {
    segmentName?: string;
    segmentType?: string;
}

@Component({
    selector: 'tc-manage-indenture',
    templateUrl: './tcManageIndenture.html',
    standalone: true,
    imports: [
        TipTreeListComponent,
        FormsModule,
        CommonModule,
        RouterModule,
        RouterOutlet,
        DxCheckBoxModule,
        TipNodeViewComponent,
        TipConditionFormatComponent,
        TipDownloadFileComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TcManageIndentureComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tcManageIndentureGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    treeListOptions: TipTreeListConfig<TcIndentureGridDTO>;
    tcManageIndentureGridHelper: TipTreeListHelper;
    tcIndenturedGridList: TcIndentureGridDTO[];
    tcIndenturedNodeList: TraceableIndenturedChartView;
    printEvaluateFields: { ca: boolean; ch: boolean; ip: boolean; nc: boolean; ri: boolean; };
    showNc = signal<string>('show');
    chartWidth: string;
    pageWidth = signal<string>('hide');
    showChartView = signal<string>('true');
    nodeMap: Map<string, TraceableIndenturedChartView>;
    includeBatchData = signal<boolean>(true);
    includeInstructions = signal<boolean>(true);
    includeTimeCharges = signal<boolean>(true);
    printRelatedAttachments = signal<boolean>(false);
    printRelatedAttachmentsAndLinkedDm = signal<boolean>(false);
    snSetup: SnSetupDTO;
    traceableItemsOnly = signal<boolean>(false);
    tcManageIndentureTabUrlMap: Map<string, string>;
    isFromShopFloor: boolean;

    tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);
    conditionFormatComponent = viewChild.required<TipConditionFormatComponent>(TipConditionFormatComponent);
    treeListComponent = viewChild.required<TipTreeListComponent>(TipTreeListComponent);
    tipNodeViewComponent = viewChild<TipNodeViewComponent>(TipNodeViewComponent);

    constructor(public tcManageIndentureService: TcManageIndentureService, public domain: TraceableConfigurationDomain,
        tipSharedService: TipSharedService, public sfeDomain: ShopFloorExecutionDomain, protected router: Router) {
        super('tcManageIndenture', domain, tipSharedService, router);
        this.tcManageIndentureTabUrlMap =  new Map();
        this.updateTcManageIndentureTabUrls();
    }

    ngOnInit(): void {
        super.onInit();
        this.tcManageIndentureContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MANAGE_INDENTURE_CONTAINER;
        this.tcManageIndentureGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MANAGE_INDENTURE_GENERIC_NAME;
        this.chartWidth = "col-md-12";
        this.pageWidth.set("hide");
        if (this.router.url.includes('/tcmanageindenture/')) {
            this.openPage();
        }
        this.showChartView.set("true");
        this.showNc.set("show");
        this.printEvaluateFields = {
            'ca': true,
            'ch': true,
            'ip': true,
            'nc': true,
            'ri': true,
        };
        this.isFromShopFloor = ( this.tipSharedService.stateInfoService.getCurrentState().includes( 'shopfloorexecution' ) );
        this.updateTcManageIndentureTabUrls(this.isFromShopFloor);

        this.nodeMap = new Map();
        this.domain.manageIndenturedSelectedRow = {};
        this.includeBatchData.set(window.localStorage.getItem('includeBatchData') == "false" ? false : true);
        this.includeInstructions.set(window.localStorage.getItem('includeInstructions') == "false" ? false : true);
        this.includeTimeCharges.set(window.localStorage.getItem('includeTimeCharges') == "false" ? false : true);
        this.tcIndenturedGridList = this.domain.manageIndenturedList.traceableIndenturedTreeView;
        this.tcIndenturedNodeList = this.domain.manageIndenturedList.traceableIndenturedChartView;
        this.generateMap(this.tcIndenturedNodeList);
        this.getSnSetup();

        this.subscribeToEventQueueService(this.sfeDomain, 'OPERATION_CHANGED', () => {
            if (this.domain.isShopFloorTc()) {
                this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetclist']);
            }
        });

        this.subscribeToEventQueueService(this.domain, 'REQUEST_RELOAD_EVENT_HISTORY', () => {
            this.getIndenturedList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        const treeList = this.treeListComponent();
        const conditionFormat = this.conditionFormatComponent();
        this.tcManageIndentureGridHelper = new TipTreeListHelper(this.angularDataService, this.tcManageIndentureContainer, this.tcManageIndentureGenericName, treeList.getTreeListInstance());
        this.treeListOptions = this.getTreeListGridConfig();
        conditionFormat.setupConditionFormat();
        this.showEventIntervalSegmentsChanged();
        if (this.tcIndenturedNodeList) {
            this.ncNodeView(this.showNc());
        }
    }


    getSnSetup(): void {
        this.tcManageIndentureService.getSnSetup().subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.snSetup = data.snSetup;
            }
        });
    }

    hasNonconformanceRows(): boolean {
        return this.tcIndenturedGridList && this.tcIndenturedGridList.some(row => !isNullOrEmpty(row.ncnumber));
    }

    getIndenturedList(): void {
        let params: TraceableIndenturedViewRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "ulsn":         this.domain.tcSelectedRow.ulsn,
        };
        this.tcManageIndentureService.getTcManageIndentureList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.manageIndenturedList = data;
                this.tcIndenturedGridList = this.domain.manageIndenturedList.traceableIndenturedTreeView;
                this.tcIndenturedNodeList = this.domain.manageIndenturedList.traceableIndenturedChartView;
                this.generateMap(this.tcIndenturedNodeList);
                this.populateGridWithCustomDataSegments();
            }
        });
    }

    showEventIntervalSegmentsChanged(): void {
        setTimeout(() => {
            this.populateGridWithCustomDataSegments();
        }, 0);
    }

    clickOk(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.showEventIntervalSegments.set(false);
            this.navigate(['/app/traceableconfiguration/tcdetail']);
        });
    }

    generateMap(nodeData: TraceableIndenturedChartView): void {
        if (nodeData) {
            if (nodeData.description) {
                let desc: string = nodeData.description;
                desc = desc.replace(/<\/?[^>]+(>|$)/g, "");
                this.nodeMap.set(desc, nodeData);
            }
            if (nodeData.children && nodeData.children.length > 0) {
                for (let child of  nodeData.children) {
                    this.generateMap(child);
                }
            }
        }
    }

    ncNodeView(value: string): void {
        if (value == "show" && !this.traceableItemsOnly()) {
            this.tipNodeViewComponent()?.updateChart(this.tcIndenturedNodeList as TipChartNode);
        } else if (this.tcIndenturedNodeList) {
            this.filterChartViewList(this.tcIndenturedNodeList);
        }
        if (value == "show") {
            $(".isNcButOpen").css("background-color", "#ff3333");
            $(".isNcButClosed").css("background-color", "#33ff33");
            $(".isNc").addClass("ncOrgchart");
        }
    }

    filterChartViewList(listData: TraceableIndenturedChartView): void {
        let temp: TraceableIndenturedChartView = lodash.cloneDeep(listData);
        this.removeFilteredNodes(temp);
        this.tipNodeViewComponent()?.updateChart(temp as TipChartNode);
    }

    removeFilteredNodes(nodes: TraceableIndenturedChartView): void {
        if (nodes.children) {
            let filtered: TraceableIndenturedChartView[] = nodes.children.filter(record => {
                if (this.traceableItemsOnly()) {
                    return record.isTraceableItem || (this.showNc() == "show" && record.ncnumber);
                } else {
                    return this.showNc() == "show" || !record.ncnumber;
                }
            });
            nodes.children = filtered;
            if (nodes.children) {
                for (let child of  nodes.children) {
                    this.removeFilteredNodes(child);
                }
            }
        }
    }

    getTreeListGridConfig(): TipTreeListConfig<TcIndentureGridDTO> {
        let gridConfig: TipTreeListConfig<TcIndentureGridDTO> = TipTreeListComponent.getTreeListDefaultConfig();
        gridConfig.columns = this.tcManageIndentureService.getIndentureGridColumns(this.lang(), this.domain.showEventIntervalSegments(), this.hasNonconformanceRows());
        gridConfig.height = 550;
        gridConfig.columnChooser = {
            "enabled":        true,
            "height":         550,
            "width":          400,
            "mode":           'select',
            "emptyPanelText": 'A place to hide the columns'
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.keyExpr = "keyId";
        gridConfig.parentIdExpr = "parentId";
        gridConfig.showRowLines = true;
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<TcIndentureGridDTO, TcIndentureGridDTO>) => {
            if (e.selectedRowsData[0] && !e.selectedRowsData[0].ncnumber) {
                this.traceableIndenturedListsData(e.selectedRowsData[0]);
                this.domain.manageIndenturedSelectedRow = e.selectedRowsData[0];
            } else if (e.selectedRowsData[0] && e.selectedRowsData[0].ncsn) {
                if (TipTreeListComponent.treeListDoubleClick(e)) {
                    let params: any = {
                        "ncsn":          e.selectedRowsData[0].ncsn,
                        "stateToReturn": this.navigationService.getCurrentState().name
                    };
                   this.navigate(['/app/nonconformance/ncidentification'], params);
                }
            }
        };
        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<TcIndentureGridDTO, TcIndentureGridDTO>) => {
            superOnContentReady(e);
            if (e.component.getSelectedRowKeys().length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onRowPrepared = (e: RowPreparedEvent<ExtendedTcIndentureGrid, ExtendedTcIndentureGrid>) => {
            if (e.rowType == 'data') {
                if (e.data.ncnumber) {
                    if (e.data.ncStatus && e.data.ncStatus == 'CLS') {
                        $(e.rowElement).css('background', '#33ff33');
                        $(e.rowElement).removeClass("dx-row-alt");
                        e.data.backgroundColor = '33ff33';
                    } else if (e.data.ncStatus && e.data.ncStatus != 'CLS') {
                        $(e.rowElement).css('background', '#ff3333');
                        $(e.rowElement).removeClass("dx-row-alt");
                        e.data.backgroundColor = 'ff3333';
                    }
                } else if (e.data.ulsn || e.data.llsn || e.data.segmentName) {
                    this.formatRows(e);
                }
                if (((e.data.hoursLifeLimited == 'T' || e.data.hoursLifeLimited == true) && e.data.hoursLifeLimitWarnAt && e.data.currentIntervalHours >= e.data.hoursLifeLimitWarnAt) ||
                    ((e.data.useLifeLimited == 'T' || e.data.useLifeLimited == true) && e.data.useLifeLimitWarnAt && e.data.currentIntervalUse >= e.data.useLifeLimitWarnAt)) {
                    if (isNullOrUndefined(e.data.cellToColorMap)) {
                        e.data.cellToColorMap = new Map();
                    }
                    e.data.cellToColorMap.set("warningLimit", "FF7F00");
                } else if (e.data.currentIntervalHours > e.data.hoursWarnAt || e.data.currentIntervalUse > e.data.useWarnAt) {
                    if (isNullOrUndefined(e.data.cellToColorMap)) {
                        e.data.cellToColorMap = new Map();
                    }
                    e.data.cellToColorMap.set("warningLimit", "FFFF00");
                }
            }
        };

        gridConfig.stateStoring = this.tcManageIndentureGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tcManageIndentureGridHelper.getToolBarConfig(gridConfig.columns);
        let exportButtonSettings: any = {
            "widget":   "dxButton" as ToolbarItemComponent,
            "options":  {
                "icon":     'xlsxfile',
                "onClick":  () => {
                    this.treeListExportExcel();
                },
            }
        };
        let exportButtonIndex = gridConfig.toolbar.items.findIndex(item => item === "exportButton");
        gridConfig.toolbar.items[exportButtonIndex] = exportButtonSettings;
        let settings: any = {
            "location": "after" as ToolbarItemLocation,
            "widget":   "dxButton" as ToolbarItemComponent,
            "options":  {
                "hint":     this.lang().CONDITIONAL_FORMATTING,
                "disabled": false,
                "icon":     "fa fa-dashboard",
                "onClick":  () => {
                    this.openConditionalFormattingModal();
                },
                "onInitialized": (e: SelectionChangedEvent<TcIndentureGridDTO, TcIndentureGridDTO>) => {
                }
            }
        };
        gridConfig.toolbar.items.unshift(settings);
        return gridConfig;
    }

    treeListExportExcel() {
        this.treeListComponent().exportToExcel();
    }

    openConditionalFormattingModal(): void {
        this.conditionFormatComponent().openConditionFormat();
    }

    formatRows(e: any): void {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.FLEET_MANAGEMENT);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("segmentName").columnValue, (data) => data.segmentName);
        getterMap.set(conditionalFormatMap.get("segmentType").columnValue, (data) => data.segmentType);
        getterMap.set(conditionalFormatMap.get("intervalHours").columnValue, (data) => data.hoursInterval);
        getterMap.set(conditionalFormatMap.get("intervalHoursWarn").columnValue, (data) => data.hoursWarnAt);
        getterMap.set(conditionalFormatMap.get("intervalHoursLifeLimit").columnValue, (data) => data.hoursLifeLimit);
        getterMap.set(conditionalFormatMap.get("intervalHoursLifeLimitWarn").columnValue, (data) => data.hourslifeLimitWarnAt);
        getterMap.set(conditionalFormatMap.get("intervalUse").columnValue, (data) => data.useInterval);
        getterMap.set(conditionalFormatMap.get("intervalUseWarn").columnValue, (data) => data.useWarnAt);
        getterMap.set(conditionalFormatMap.get("intervalUseLifeLimit").columnValue, (data) => data.useLifeLimit);
        getterMap.set(conditionalFormatMap.get("intervalUseLifeLimitWarn").columnValue, (data) => data.uselifeLimitWarnAt);

        let styleApplied =  this.conditionFormatComponent().formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.FLEET_MANAGEMENT);
        e.data.backgroundColor = styleApplied.background;
        e.data.textColor = styleApplied.textColor;
    }

    formatConditionsUpdated (e: ConditionFormatEvent): void {
        let treeList: dxTreeList = this.treeListComponent().getTreeListInstance();
        treeList.refresh();
    }

    traceableIndenturedListsData(data: TcIndentureGridDTO): void {
        let params: TraceableIndenturedListsRequestDTO;
        if (data.ulsn) {
            params = {
                "ulsn":         data.ulsn,
                "businessUnit": this.userData.businessUnit
            };
        } else {
            params = {
                "llPartNumber":   data.llPartNumber,
                "llSerialNumber": data.llSerialNumber,
                "lotCode":        data.lotCode,
                "heatCode":       data.heatCode,
                "dateCode":       data.dateCode,
                "businessUnit":   data.businessUnit,
                "workOrder":      data.workOrder,
                "receiverNumber": data.receiverNumber
            };
        }

        this.tcManageIndentureService.getTraceableIndenturedLists(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.manageIndenturedListsData = data;

                if (data.serialRelation) {
                    this.getMemoData();
                } else {
                    this.domain.manageIndenturedMemoText = {};
                    this.domain.dispatchEvent('tcManageIndentureRowChange');
                }
            }
        });
    }

    getMemoData(): void {
        let params: MemoRequestDTO = {
            "moduleType":   "SN",
            "rStatus":      "A",
            "mtsn":         this.domain.manageIndenturedListsData.serialRelation.custSnMtsn,
            "businessUnit": this.domain.manageIndenturedListsData.serialRelation.businessUnit
        };
        this.tcManageIndentureService.getMemoText(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.manageIndenturedMemoText = data;
                this.domain.dispatchEvent('tcManageIndentureRowChange');
            }
        });
    }

    populateGridWithCustomDataSegments(): void {
        let treeList: dxTreeList = this.treeListComponent().getTreeListInstance();
        treeList.beginUpdate();
        let filteredList: TcIndentureGridDTO[] = this.tcIndenturedGridList.filter(item => !item.segmentName);
        this.tcIndenturedGridList.splice(0, this.tcIndenturedGridList.length, ...filteredList);
        if (this.domain.showEventIntervalSegments()) {
            let gUiElementsMap: Map<string, GUiElementsDTO> = new Map();
            let gUiElementsList: GUiElementsDTO[] = [];
            this.tcIndenturedGridList.forEach(row => {
                if (row.gUiElementsList) {
                    row.gUiElementsList.forEach(gUiElement => {
                        gUiElementsMap.set(`${gUiElement.elementId}`, gUiElement);
                    });
                }
            });
            for (let gUiElement of gUiElementsMap.values()) {
                gUiElementsList.push(gUiElement);
            }
            gUiElementsList.sort((a, b) => a.elementId - b.elementId);
            let newTcIndenturedGridList: TcIndentureGridDTO[] = this.tcIndenturedGridList.slice();
            this.tcIndenturedGridList.forEach(row => {
                if (row.customDataSegments) {
                    let index: number = newTcIndenturedGridList.findIndex(row1 => row1 == row);
                    row.customDataSegments.forEach(customDataSegment => {
                        let gUiElement: GUiElementsDTO = gUiElementsMap.get(`${customDataSegment.elementId}`);
                        this.createCustomDataSegmentEntry(customDataSegment, gUiElement).then(data => {
                            row[`${customDataSegment.elementId}`] = data;
                        });
                        let relSegment: ItemMasterRelSegmentDTO = row.relSegmentList.find(relSegment => relSegment.elementId == customDataSegment.elementId);
                        newTcIndenturedGridList.splice(index + 1, 0, this.createSegmentRow(row, relSegment, customDataSegment, gUiElement));
                        index++;
                    });
                }
            });
            let columns: TipTreeListColumn[] = this.tcManageIndentureService.getIndentureGridColumns(this.lang(), true, this.hasNonconformanceRows());
            this.tcIndenturedGridList.splice(0, this.tcIndenturedGridList.length, ...newTcIndenturedGridList);
            gUiElementsList.forEach(gUiElement => columns.push(this.createCustomDataSegmentColumn(gUiElement)));
            columns = columns.filter(column => column);
            treeList.option('columns', columns as Column[]);
        } else {
            treeList.option('columns', this.tcManageIndentureService.getIndentureGridColumns(this.lang(), false, this.hasNonconformanceRows()) as Column[]);
        }
        treeList.refresh();
        treeList.endUpdate();
    }

    createSegmentRow(row: TcIndentureGridDTO, relSegment: ItemMasterRelSegmentDTO, customDataSegment: SnCustomData, gUiElement: GUiElementsDTO): TcIndentureGridDTO {
        let newRow: TcIndentureGridDTO = {
            "keyId":       `customDataSegment:${customDataSegment.snCustomDataPk}` as unknown as number,
            "parentId":    row.keyId,
            "segmentName": gUiElement.label,
            "segmentType": gUiElement.elementType
        };
        if (gUiElement.elementType == 'number') {
            if (relSegment.segmentStyleHours == 'T') {
                newRow.currentIntervalHours = customDataSegment.numberValue;
                newRow.totalIntervalHours = customDataSegment.numberValue;
                newRow.hoursInterval = relSegment.intervalHours;
                newRow.hoursWarnAt = relSegment.intervalHoursWarn;
                newRow.hoursLifeLimited = relSegment.lifeLimitHours ? 'T' : 'F';
                newRow.hoursLifeLimit = relSegment.lifeLimitHours;
                newRow.hoursLifeLimitWarnAt = relSegment.lifeHoursWarn;
            }
            if (relSegment.segmentStyleUse == 'T') {
                newRow.currentIntervalUse = customDataSegment.numberValue;
                newRow.useInterval = relSegment.intervalUse;
                newRow.useWarnAt = relSegment.intervalUseWarn;
                newRow.useLifeLimited = relSegment.lifeLimitUse ? 'T' : 'F';
                newRow.useLifeLimit = relSegment.lifeLimitUse;
                newRow.useLifeLimitWarnAt = relSegment.lifeUseWarn;
            }
        }
        this.createCustomDataSegmentEntry(customDataSegment, gUiElement).then(data => {
            newRow[`${customDataSegment.elementId}`] = data;
        });
        return newRow;
    }

    createCustomDataSegmentEntry(customDataSegment: SnCustomData, gUiElement: GUiElementsDTO): Promise<any> {
        switch (gUiElement.elementType) {
            case 'date':
            case 'datetime':
            case 'datetimewithtimestamp': {
                return Promise.resolve(customDataSegment.dateValue);
            }
            case 'input':
            case 'dropdown':
            case 'checkbox':
            case 'radiogroup': {
                return Promise.resolve(customDataSegment.textValue);
            }
            case 'number': {
                return Promise.resolve(customDataSegment.numberValue);
            }
            case 'textarea':
            case 'attachmentbarWithTextarea': {
                return this.getMemoTextByMtsn(customDataSegment.textMtsn).then(data => data.text);
            }
            default: {
                return Promise.resolve(null);
            }
        }
    }

    createCustomDataSegmentColumn(gUiElement: GUiElementsDTO): TipTreeListColumn {
        let field = null;
        // The below is structured as it is because in the future, 'dropdown', 'checkbox', and 'radiogroup' will need
        // to set more fields than just 'dataType'. This is the way it is just for the time being.
        switch (gUiElement.elementType) {
            case 'date': {
                field = {
                    "dataType": 'date'
                };
                break;
            }
            case 'datetime':
            case 'datetimewithtimestamp': {
                field = {
                    "dataType": 'datetime'
                };
                break;
            }
            case 'input':
            case 'dropdown': // Fix later
            case 'checkbox': // Fix later
            case 'radiogroup': { // Fix later
                field = {
                    "dataType": 'string'
                };
                break;
            }
            case 'number': {
                field = {
                    "dataType": 'number'
                };
                break;
            }
            case 'textarea':
            case 'attachmentbarWithTextarea': {
                field = {
                    "dataType": 'string'
                };
                break;
            }
        }
        if (field) {
            field.alignment = 'center';
            field.dataField = `${gUiElement.elementId}`;
            if (gUiElement.segmentStyle == 'F' && gUiElement.segmentStyleFormData == 'L' && gUiElement.elementType == 'number') {
                field.caption = `${gUiElement.label} ${this.lang().MINIMUM}`;
            } else if (gUiElement.segmentStyle == 'F' && gUiElement.segmentStyleFormData == 'H' && gUiElement.elementType == 'number') {
                field.caption = `${gUiElement.label} ${this.lang().MAXIMUM}`;
            } else {
                field.caption = gUiElement.label;
            }
        }
        return field;
    }

    getMemoTextByMtsn(mtsn: number): Promise<MemoResponseDTO>{
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'SN',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.tcManageIndentureService.getMemoText(params));
    }

    // toggle widths
    toggleCharts(): void {
        if (this.pageWidth() == "hide") {
            this.pageWidth.set("col-md-8");
            this.chartWidth = "col-md-4";
        } else {
            this.pageWidth.set("hide");
            this.chartWidth = "col-md-12";
        }
    }

    // sets tab width when tab is selected
    openPage(): void {
        this.pageWidth.set("col-md-8");
        this.chartWidth = "col-md-4";
    }

    printTraceableConfigReport(optionSelected?: boolean): void {
        if (!optionSelected && this.doesUserHaveSfeLicense()) {
            showModal('#travelerReportOptionModal');
            return;
        }
        if (this.disablePrintButton()) {
            return;
        }
        let params: TraceableConfigurationReportRequestDTO = {
            "traceableIndenturedTreeView":        this.tcIndenturedGridList,
            "upperLevelRecord":                   this.domain.tcSelectedRow,
            "selectedIndenturedRecord":           this.domain.manageIndenturedSelectedRow,
            "generateCH":                         this.printEvaluateFields.ch,
            "generateCA":                         this.printEvaluateFields.ca,
            "generateIP":                         this.printEvaluateFields.ip,
            "generateNC":                         this.printEvaluateFields.nc,
            "generateRI":                         this.printEvaluateFields.ri,
            "businessUnit":                       this.userData.businessUnit,
            "includeBatchData":                   this.includeBatchData(),
            "includeInstructions":                this.includeInstructions(),
            "includeTimeCharges":                 this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges() : false,
            "lowerLevelCustomElementIds":         this.domain.lowerLevelCustomElementIds,
            "upperLevelCustomElementIds":         this.domain.upperLevelCustomElementIds,
            "includeWoTravelerReport":            this.doesUserHaveSfeLicense(),
            "printRelatedAttachments":            this.printRelatedAttachments(),
            "printRelatedAttachmentsAndLinkedDm": this.printRelatedAttachmentsAndLinkedDm()
        };
        this.tipDownloadFileComponent()?.downloadFileFromServer({method: "PUT", name: 'tc/traceableConfigurationPrintFunction', fields: params}, null, true);
    }

    updateLocalStorage(): void {
        window.localStorage.setItem('includeBatchData', this.includeBatchData() == false ? "false" : "true");
        window.localStorage.setItem('includeInstructions', this.includeInstructions() == false ? "false" : "true");
        window.localStorage.setItem('includeTimeCharges', this.includeTimeCharges() == false ? "false" : "true");
    }

    disablePrintButton(): boolean {
        return isNullOrEmpty(this.domain.manageIndenturedSelectedRow);
    }

    setCurrentSelectedFromChartView(e: NodeClickEvent): void {
        let partNumber: string = null;
        let texts: string[] = e.split("</br>");
        texts.forEach(text => {
            if (text.startsWith('P/N')) {
                partNumber = text.slice(5);
            }
        });
        this.domain.manageIndenturedSelectedRow = this.tcIndenturedGridList.find(row => row.partNumber === partNumber);
        if (this.domain.manageIndenturedSelectedRow) {
            this.traceableIndenturedListsData(this.domain.manageIndenturedSelectedRow);
        }
    }

    moveToRelatedScreen(e: IconClickEvent): void {
        let nodeText: string = e.nodeText;
        let moduleName: string = e.iconType;
        if (this.nodeMap.get(nodeText) && !this.domain.isShopFloorTc()) {
            let recordSnList: Nonconform[] | RiRecMinimalInfoObj[] | IpRecMinimalInfoObj[] = [];
            switch (moduleName) {
                case "NC":
                    recordSnList = this.nodeMap.get(nodeText).ncList;
                    if (recordSnList.length > 0) {
                        this.generateNcQueryDataAndMove(recordSnList);
                    }
                    break;
                case "RI":
                    recordSnList = this.nodeMap.get(nodeText).riRecList;
                    if (recordSnList.length > 0) {
                        this.generateRiQueryDataAndMove(recordSnList);
                    }
                    break;
                case "IP":
                    recordSnList = this.nodeMap.get(nodeText).ipRecList;
                    if (recordSnList.length > 0) {
                        this.generateIpQueryDataAndMove(recordSnList);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    traceableItemsOnlyChanged(): void {
        if (this.showChartView() == "true") {
            this.filterTreeViewForTracebaleItems();
        } else {
            this.ncNodeView(this.showNc());
        }
    }

    filterTreeViewForTracebaleItems(): void {
        let self = this;
        let treeList: dxTreeList = this.treeListComponent().getTreeListInstance();
        treeList.clearFilter();
        treeList.filter((item: TcIndentureGridDTO) => {
            if (self.traceableItemsOnly()) {
                return (self.showNc() == "show" && !isNullOrUndefined(item.ncnumber));
            } else {
                return (self.showNc() == "show" || !item.ncnumber);
            }
        });
    }

    doesUserHaveSfeLicense(): boolean {
        return lodash.get(this, "userData.licenseInfo.sfe", false);
    }

    updateTcManageIndentureTabUrls(fromSfe: boolean = false): void {
        this.tcManageIndentureTabUrlMap.set("tcManageIndConfig", fromSfe ? "/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureconfig" : "/app/traceableconfiguration/tcmanageindenture/tcmanageindentureconfig");
        this.tcManageIndentureTabUrlMap.set("tcManageIndRouting", fromSfe ? "/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindenturerouting" : "/app/traceableconfiguration/tcmanageindenture/tcmanageindenturerouting");
        this.tcManageIndentureTabUrlMap.set("tcManageIndIp", fromSfe ? "/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureip" : "/app/traceableconfiguration/tcmanageindenture/tcmanageindentureip");
        this.tcManageIndentureTabUrlMap.set("tcManageIndNc", fromSfe ? "/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindenturenc" : "/app/traceableconfiguration/tcmanageindenture/tcmanageindenturenc");
        this.tcManageIndentureTabUrlMap.set("tcManageIndRi", fromSfe ? "/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureri" : "/app/traceableconfiguration/tcmanageindenture/tcmanageindentureri");
        this.tcManageIndentureTabUrlMap.set("tcManageIndTi", fromSfe ? "/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureti" : "/app/traceableconfiguration/tcmanageindenture/tcmanageindentureti");
    }

    navigateToTab(tabKey: string): void {
        const stateUrl = this.tcManageIndentureTabUrlMap.get(tabKey);
        if (stateUrl) {
            this.navigate([stateUrl]);
        }
    }

    navigateToEventHistory(): void {
        this.navigate(['/app/traceableconfiguration/tcmanageindenture/tcmanageindentureeventhistory']);
    }
}
