
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TcManageIndentureService } from './tcManageIndenture.service';
import { TcManageIndentureCommmonController } from './tcManageIndentureCommmon.controller';
import { TipTreeListHelper } from '../../tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipTreeListColumn, TipTreeListConfig } from '../../tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { TipTreeListComponent } from '../../tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipConditionFormatComponent } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import {
    ConditionFormatColumn,
    ConditionFormatEvent
} from '../../tipBasicComponents/tip-condition-format/tip-condition-format.types';
import dxTreeList, { Column, ToolbarItemLocation } from 'devextreme/ui/tree_list';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { TraceableIndenturedListsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedListsRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { TipChartNode, TipNodeViewComponent } from '../../tipBasicComponents/tip-node-view/tip-node-view.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { ToolbarItemComponent } from 'devextreme/common';
import { TraceableIndenturedViewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedViewRequestDTO.model';

// export interface TcIndentureDTO extends TraceableIndenturedChartView {
//     partNumber?: any;
//     segmentName?: any;
//     customDataSegments?: any;
//     relSegmentList?: any;
//     gUiElementsList?: any;
// }

@Component({
    selector: 'tc-manage-indenture',
    templateUrl: './tcManageIndenture.html'
})
export class TcManageIndentureComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {
    tcManageIndentureContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tcManageIndentureGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    treeListOptions: TipTreeListConfig<any>;
    tcManageIndentureGridHelper: TipTreeListHelper;
    tcIndenturedGridList: any[];
    tcIndenturedNodeList: any;
    printEvaluateFields: { ca: boolean; ch: boolean; ip: boolean; nc: boolean; ri: boolean; };
    showNc: string;
    chartWidth: string;
    pageWidth: string;
    showChartView: string;
    nodeMap: Map<string, any>;
    includeBatchData: any;
    includeInstructions: any;
    includeTimeCharges: any;
    snSetup: SnSetupDTO;
    traceableItemsOnly: boolean;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    @ViewChild(TipNodeViewComponent) tipNodeViewComponent: TipNodeViewComponent;

    constructor(public tcManageIndentureService: TcManageIndentureService, public domain: TraceableConfigurationDomain, tipSharedService: TipSharedService) {
        super('tcManageIndenture', domain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.tcManageIndentureContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_MANAGE_INDENTURE_CONTAINER;
        this.tcManageIndentureGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_MANAGE_INDENTURE_GENERIC_NAME;
        // dynamic setting of column width
        this.chartWidth = "col-md-12";
        this.pageWidth = "hide";
        this.showChartView = "true";
        this.showNc = "show";
        this.printEvaluateFields = {
            'ca': true,
            'ch': true,
            'ip': true,
            'nc': true,
            'ri': true,
        };
        this.nodeMap = new Map();
        this.includeBatchData = window.localStorage.getItem('includeBatchData') == "false" ? false : true;
        this.includeInstructions = window.localStorage.getItem('includeInstructions') == "false" ? false : true;
        this.includeTimeCharges = window.localStorage.getItem('includeTimeCharges') == "false" ? false : true;
        this.tcIndenturedGridList = this.domain.manageIndenturedList.traceableIndenturedTreeView;
        this.tcIndenturedNodeList = this.domain.manageIndenturedList.traceableIndenturedChartView;
        this.generateMap(this.tcIndenturedNodeList);
        this.getSnSetup();

        this.subscribeToEventQueueService(this.domain, 'OPERATION_CHANGED', () => {
            if (this.domain.isShopFloorTc) {
                this.uiRouter.stateService.go('app.shopfloorexecution.sfetraceableconfiguration.sfetclist');
            }
        });

        this.subscribeToEventQueueService(this.domain, 'REQUEST_RELOAD_EVENT_HISTORY', () => {
            this.getIndenturedList();
        });

        this.subscribeToEventQueueService(this.domain, 'CONDITIONFORMAT_READY', () => {
            this.conditionFormatComponent.setupConditionFormat();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.tcManageIndentureGridHelper = new TipTreeListHelper(this.dataService, this.tcManageIndentureContainer, this.tcManageIndentureGenericName, this.treeListComponent.getTreeListInstance());
        this.treeListOptions = this.getTreeListGridConfig();
        this.populateGridWithCustomDataSegments();
        if (this.tcIndenturedNodeList) {
            this.ncNodeView(this.showNc);
        }
    }

    // get SnSetup Data
    getSnSetup(): void {
        this.tcManageIndentureService.getSnSetup().subscribe(data => {
            $log.info('get snSetup: ', data);
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.snSetup = data.snSetup;
            }
        });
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
            this.domain.showEventIntervalSegments = false;
            this.uiRouter.stateService.go('app.traceableconfiguration.tcdetail');
        });
    }

    generateMap(nodeData: any): void {
        if (nodeData) {
            if (nodeData.description) {
                let desc: any = nodeData.description;
                desc = desc.replace(/<\/?[^>]+(>|$)/g, "");
                this.nodeMap[desc] = nodeData;
            }
            if (nodeData.children && nodeData.children.length > 0) {
                for (let child of  nodeData.children) {
                    this.generateMap(child);
                }
            }
        }
    }

    ncNodeView(value: string): void {
        if (value == "show" && !this.traceableItemsOnly) {
            this.tipNodeViewComponent.updateChart(this.tcIndenturedNodeList as TipChartNode);
        } else {
            if (this.tcIndenturedNodeList) {
                this.filterChartViewList(this.tcIndenturedNodeList);
            }
        }
        if (value == "show") {
            $(".isNcButOpen").css("background-color", "#ff3333");
            $(".isNcButClosed").css("background-color", "#33ff33");
            $(".isNc").addClass("ncOrgchart");
        }
    }

    filterChartViewList(listData: any): void {
        this.removeFilteredNodes(lodash.cloneDeep(listData));
        this.tipNodeViewComponent.updateChart(this.tcIndenturedNodeList as TipChartNode);
    }

    removeFilteredNodes(nodes: any): void {
        if (nodes.children) {
            let filtered: boolean = nodes.children.filter(record => {
                if (this.traceableItemsOnly) {
                    return record.traceableItem || (this.showNc == "show" && record.ncnumber);
                } else {
                    return this.showNc == "show" || !record.ncnumber;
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

    getTreeListGridConfig(): TipTreeListConfig<any> {
        let gridConfig: TipTreeListConfig<any> = TipTreeListComponent.getTreeListDefaultConfig();
        gridConfig.columns = this.tcManageIndentureService.getIndentureGridColumns(this.vari[0], this.domain.showEventIntervalSegments);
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
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData[0] && !e.selectedRowsData[0].ncnumber) {
                this.traceableIndenturedListsData(e.selectedRowsData[0]);
                this.domain.manageIndenturedSelectedRow = e.selectedRowsData[0];
            } else if (e.selectedRowsData[0] && e.selectedRowsData[0].ncsn) {
                if (TipTreeListComponent.treeListDoubleClick(e)) {
                    let params: any = {
                        "ncsn":          e.selectedRowsData[0].ncsn,
                        "stateToReturn": this.uiRouter.globals.current.name
                    };
                   this.uiRouter.stateService.go('app.nonconformance.ncidentification', params);
                }
            }
        };
        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (e.data.ncnumber) {
                    if (e.data.ncStatus && e.data.ncStatus == 'CLS') {
                        $(e.rowElement).css('background', '#33ff33');
                        $(e.rowElement).removeClass("dx-row-alt");
                    } else if (e.data.ncStatus && e.data.ncStatus != 'CLS') {
                        $(e.rowElement).css('background', '#ff3333');
                        $(e.rowElement).removeClass("dx-row-alt");
                    }
                } else if (e.data.ulsn || e.data.llsn || e.data.segmentName) {
                    this.formatRows(e);
                }
            }
        };

        gridConfig.stateStoring = this.tcManageIndentureGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tcManageIndentureGridHelper.getToolBarConfig(gridConfig.columns);
        if (this.userData.licenseInfo.fleetManagement) {
            let settings: any = {
                "location": "after" as ToolbarItemLocation,
                "widget":   "dxButton" as ToolbarItemComponent,
                "options":  {
                    "hint":     this.vari[0].CONDITIONAL_FORMATTING,
                    "disabled": false,
                    "icon":     "fa fa-dashboard",
                    "onClick":  () => {
                        this.openConditionalFormattingModal.bind(this);
                    },
                    "onInitialized": (e) => {
                    }
                }
            };
            gridConfig.toolbar.items.unshift(settings);
        }
        return gridConfig;
    }

    openConditionalFormattingModal(): void {
        this.conditionFormatComponent.openConditionFormat();
    }

    formatRows(e: any): void {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.FLEET_MANAGEMENT);
        let getterMap: Map<string, Function> = new Map();
        getterMap[conditionalFormatMap.get("segmentName").columnValue] = (data) => data.segmentName;
        getterMap[conditionalFormatMap.get("segmentType").columnValue] = (data) => data.segmentType;
        getterMap[conditionalFormatMap.get("intervalHours").columnValue] = (data) => data.hoursInterval;
        getterMap[conditionalFormatMap.get("intervalHoursWarn").columnValue] = (data) => data.hoursWarnAt;
        getterMap[conditionalFormatMap.get("intervalHoursLifeLimit").columnValue] = (data) => data.hoursLifeLimit;
        getterMap[conditionalFormatMap.get("intervalHoursLifeLimitWarn").columnValue] = (data) => data.hourslifeLimitWarnAt;
        getterMap[conditionalFormatMap.get("intervalUse").columnValue] = (data) => data.useInterval;
        getterMap[conditionalFormatMap.get("intervalUseWarn").columnValue] = (data) => data.useWarnAt;
        getterMap[conditionalFormatMap.get("intervalUseLifeLimit").columnValue] = (data) => data.useLifeLimit;
        getterMap[conditionalFormatMap.get("intervalUseLifeLimitWarn").columnValue] = (data) => data.uselifeLimitWarnAt;

        this.conditionFormatComponent.formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.FLEET_MANAGEMENT);
    }

    formatConditionsUpdated (e: ConditionFormatEvent): void {
        let treeList: dxTreeList = this.treeListComponent.getTreeListInstance();
        treeList.refresh();
    }

    traceableIndenturedListsData(data: any): void {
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
        let treeList: dxTreeList = this.treeListComponent.getTreeListInstance();
        treeList.beginUpdate();
        let filteredList: any[] = this.tcIndenturedGridList.filter(item => !item.segmentName);
        this.tcIndenturedGridList.splice(0, this.tcIndenturedGridList.length, ...filteredList);
        if (this.domain.showEventIntervalSegments) {
            let gUiElementsMap: Map<any, any> = new Map();
            let gUiElementsList: any[] = [];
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
            let newTcIndenturedGridList: any[] = this.tcIndenturedGridList.slice();
            this.tcIndenturedGridList.forEach(row => {
                if (row.customDataSegments) {
                    let index: number = newTcIndenturedGridList.findIndex(row1 => row1 == row);
                    row.customDataSegments.forEach(customDataSegment => {
                        let gUiElement : any= gUiElementsMap.get(`${customDataSegment.elementId}`);
                        this.createCustomDataSegmentEntry(customDataSegment, gUiElement).then(data => {
                            row[`${customDataSegment.elementId}`] = data;
                        });
                        let relSegment: any = row.relSegmentList.find(relSegment => relSegment.elementId == customDataSegment.elementId);
                        newTcIndenturedGridList.splice(index + 1, 0, this.createSegmentRow(row, relSegment, customDataSegment, gUiElement));
                        index++;
                    });
                }
            });
            let columns: TipTreeListColumn[] = this.tcManageIndentureService.getIndentureGridColumns(this.vari[0], true);
            this.tcIndenturedGridList.splice(0, this.tcIndenturedGridList.length, ...newTcIndenturedGridList);
            gUiElementsList.forEach(gUiElement => columns.push(this.createCustomDataSegmentColumn(gUiElement)));
            columns = columns.filter(column => column);
            treeList.option('columns', columns as Column[]);
        } else {
            treeList.option('columns', this.tcManageIndentureService.getIndentureGridColumns(this.vari[0], false) as Column[]);
        }
        treeList.refresh();
        treeList.endUpdate();
    }

    createSegmentRow(row: any, relSegment: any, customDataSegment: any, gUiElement: any): any {
        let newRow: any = {
            "keyId":       `customDataSegment:${customDataSegment.snCustomDataPk}`,
            "parentId":    row.keyId,
            "segmentName": gUiElement.label,
            "segmentType": gUiElement.elementType
        };
        if (gUiElement.elementType == 'number') {
            if (relSegment.segmentStyleHours == true || relSegment.segmentStyleHours == 'T') {
                newRow.currentIntervalHours = customDataSegment.numberValue;
                newRow.totalIntervalHours = customDataSegment.numberValue;
                newRow.hoursInterval = relSegment.intervalHours;
                newRow.hoursWarnAt = relSegment.intervalHoursWarn;
                newRow.hoursLifeLimited = relSegment.lifeLimitHours ? 'T' : 'F';
                newRow.hoursLifeLimit = relSegment.lifeLimitHours;
                newRow.hoursLifeLimitWarnAt = relSegment.lifeHoursWarn;
            }
            if (relSegment.segmentStyleUse == true || relSegment.segmentStyleUse == 'T') {
                newRow.currentIntervalUse = customDataSegment.numberValue;
                newRow.useIntervalHours = customDataSegment.numberValue;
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

    createCustomDataSegmentEntry(customDataSegment: any, gUiElement: any): Promise<any> {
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

    createCustomDataSegmentColumn(gUiElement: any): any {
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
                field.caption = `${gUiElement.label} ${this.vari[0].MINIMUM}`;
            } else if (gUiElement.segmentStyle == 'F' && gUiElement.segmentStyleFormData == 'H' && gUiElement.elementType == 'number') {
                field.caption = `${gUiElement.label} ${this.vari[0].MAXIMUM}`;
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
        if (this.pageWidth == "hide") {
            this.pageWidth = "col-md-8";
            this.chartWidth = "col-md-4";
        } else {
            this.pageWidth = "hide";
            this.chartWidth = "col-md-12";
        }
    }

    // sets tab width when tab is selected
    openPage(): void {
        this.pageWidth = "col-md-8";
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
        let params: any = {
            "traceableIndenturedTreeView": this.tcIndenturedGridList,
            "upperLevelRecord":            this.domain.tcSelectedRow,
            "selectedIndenturedRecord":    this.domain.manageIndenturedSelectedRow,
            "generateCH":                  this.printEvaluateFields.ch,
            "generateCA":                  this.printEvaluateFields.ca,
            "generateIP":                  this.printEvaluateFields.ip,
            "generateNC":                  this.printEvaluateFields.nc,
            "generateRI":                  this.printEvaluateFields.ri,
            "businessUnit":                this.userData.businessUnit,
            "includeBatchData":            this.includeBatchData,
            "includeInstructions":         this.includeInstructions,
            "includeTimeCharges":          this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges : false,
            "lowerLevelCustomElementIds":  this.domain.lowerLevelCustomElementIds,
            "upperLevelCustomElementIds":  this.domain.upperLevelCustomElementIds,
            "includeWoTravelerReport":     this.doesUserHaveSfeLicense()
        };
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'tc/traceableConfigurationPrintFunction', fields: params}, null, true);
    }

    updateLocalStorage(): void {
        window.localStorage.setItem('includeBatchData', this.includeBatchData);
        window.localStorage.setItem('includeInstructions', this.includeInstructions);
        window.localStorage.setItem('includeTimeCharges', this.includeTimeCharges);
    }

    disablePrintButton(): boolean {
        return isNullOrEmpty(this.domain.manageIndenturedSelectedRow);
    }

    // nodeView.controller.js method
    setCurrentSelectedFromChartView(partNumber: string): void {
        this.domain.manageIndenturedSelectedRow = this.tcIndenturedGridList.find(row => row.partNumber === partNumber);
        if (this.domain.manageIndenturedSelectedRow) {
            this.traceableIndenturedListsData(this.domain.manageIndenturedSelectedRow);
        }
    }

    // nodeView.controller.js method
    moveToRelatedScreen(nodeText: string, moduleName: string): void {
        if (this.nodeMap[nodeText] && !this.domain.isShopFloorTc) {
            let recordSnList: any[] = [];
            switch (moduleName) {
                case "NC":
                    recordSnList = this.nodeMap[nodeText].ncList;
                    if (recordSnList.length > 0) {
                        this.generateNcQueryDataAndMove(recordSnList);
                    }
                    break;
                case "RI":
                    recordSnList = this.nodeMap[nodeText].riRecList;
                    if (recordSnList.length > 0) {
                        this.generateRiQueryDataAndMove(recordSnList);
                    }
                    break;
                case "IP":
                    recordSnList = this.nodeMap[nodeText].ipRecList;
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
        if (this.showChartView == "true") {
            this.filterTreeViewForTracebaleItems();
        } else {
            this.ncNodeView(this.showNc);
        }
    }

    filterTreeViewForTracebaleItems(): void {
        let traceableItemsOnlyFilter: any = null;
        if (this.traceableItemsOnly) {
            traceableItemsOnlyFilter = [
                [ "traceByDateCode", true ],
                "or",
                [ "traceByHeatCode", true ],
                "or",
                [ "traceByLotCode", true ],
                "or",
                [ "traceByReceiverNumber", true ],
                "or",
                [ "traceBySerialNumber", true ],
                "or",
                [ "traceByShelfLife", true ],
                "or",
                [ "traceByTraceCode", true ],
                "or",
                [ "traceByUid", true ],
                "or",
                [ "traceByWorkOrder", true ]
            ];
        }
        let treeList: dxTreeList = this.treeListComponent.getTreeListInstance();
        treeList.clearFilter();
        if (traceableItemsOnlyFilter) {
            treeList.filter(traceableItemsOnlyFilter);
        }
    }

    doesUserHaveSfeLicense(): boolean {
        return lodash.get(this, "userData.licenseInfo.sfe", false);
    }
}
