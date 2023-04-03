
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TcManageIndentureService } from './tcManageIndenture.service';
import { TcManageIndentureCommmonController } from './tcManageIndentureCommmon.controller';
import { TraceableConfigurationDomain } from '../../traceableConfigurationAngular/traceableConfiguration.domain';
@Component({
    selector: 'tc-manage-indenture',
    templateUrl: './tcManageIndenture.html'
})
export class TcManageIndentureComponent extends TcManageIndentureCommmonController implements OnInit, OnDestroy, AfterViewInit  {

    constructor(public tcManageIndentureService: TcManageIndentureService, public domain: TraceableConfigurationDomain, tipSharedService: TipSharedService) {
        super('tcManageIndenture', domain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        // this.scope = $scope;
        // this.state = $state;
        // this.$compile = $compile;
        // this.location = $location;
        // this.fromState = $stateParams.fromState;
        // this.tcManageIndentureService = tcManageIndentureService;
        // this.parentScope = $scope.$parent.$parent.vm;
        // this.traceableconfigurationdomain = traceableconfigurationdomain;
        // this.tcManageIndentureContainer = this.enums.TC_MANAGE_INDENTURE_CONTAINER;
        // this.tcManageIndentureGenericName = this.enums.TC_MANAGE_INDENTURE_GENERIC_NAME;
        // this.messageDialogBoxService = messageDialogBoxService;
        // var self = this;

        // //dynamic setting of column width
        // this.chartWidth = "col-md-12";
        // this.pageWidth = "hide";
        // this.showChartView = "true";
        // this.nodeMap = {};
        // this.conditionalFormatEmailTemplate = "";
        // this.getSnSetup();

        // this.domain.allAttachmentBarSettings = [];

        // // this.tcIndenturedGridContainer = "tcIndenturedGridContainer";
        // this.tcIndenturedGridList = traceableconfigurationdomain.manageIndenturedList.traceableIndenturedTreeView;
        // this.tcIndenturedNodeList = traceableconfigurationdomain.manageIndenturedList.traceableIndenturedChartView;

        // this.includeBatchData = window.localStorage.getItem('includeBatchData') == "false" ? false : true;
        // this.includeInstructions = window.localStorage.getItem('includeInstructions') == "false" ? false : true;
        // this.includeTimeCharges = window.localStorage.getItem('includeTimeCharges') == "false" ? false : true;

        // this.generateMap(this.tcIndenturedNodeList);
        // this.treeListOptions = this.getTreeListGridConfig();
        // $timeout(() => {
        //     this.populateGridWithCustomDataSegments();
        // }, 0);
        // this.$timeout = $timeout;
        // this.nodeView = new NodeViewController();
        // this.showNc = "show";
        // if (this.tcIndenturedNodeList) {
        //     this.ncNodeView(this.showNc);
        // }

        // $scope.$on( 'tip:logout', () => {
        //     $log.info( "tcManageIndenture tip:logout" );
        //     self.removeOrAddListeners( false );
        //     var doLogout = self.cleanup( "tip:logout" );
        //     if ( angular.isUndefined( doLogout ) ) {
        //         doLogout = true;
        //     }
        //     if ( doLogout ) {
        //         self.logout( true );
        //     } else {
        //         self.springlogout();
        //     }
        // } );
        // this.printEvaluateFields = {
        //     'ca': true,
        //     'ch': true,
        //     'ip': true,
        //     'nc': true,
        //     'ri': true,
        // };

        // $scope.$on('OPERATION_CHANGED', function(event, arg) {
        //     if (self.domain.isShopFloorTc) {
        //         self.$state.go('app.shopfloorexecution.sfetraceableconfiguration.sfetclist');
        //     }
        // });

        // $scope.$on('REQUEST_RELOAD_EVENT_HISTORY', (event, arg) => {
        //     this.getIndenturedList();
        // });

        // $scope.$on('CONDITIONFORMAT_READY', (event, val) => {
        //     setupConditionFormat(this, this.enums.CONDITIONAL_FORMAT_MODULE_NAMES.FLEET_MANAGEMENT).then(() => {
        //         this.refreshGrid();
        //     });
        // });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
    }

    // getIndenturedList () {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit,
    //         "ulsn":         this.traceableconfigurationdomain.tcSelectedRow.ulsn,
    //     };
    //     this.dataService.getTcManageIndentureList(params).then(result => result.data).then(data => {
    //         if (data.message) {
    //             this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             this.traceableconfigurationdomain.manageIndenturedList = data;
    //             this.tcIndenturedGridList = this.traceableconfigurationdomain.manageIndenturedList.traceableIndenturedTreeView;
    //             this.tcIndenturedNodeList = this.traceableconfigurationdomain.manageIndenturedList.traceableIndenturedChartView;
    //             this.generateMap(this.tcIndenturedNodeList);
    //             this.populateGridWithCustomDataSegments();
    //         }
    //     });
    // }

    // //get SnSetup Data
    // getSnSetup() {
    //     return this.dataService.getSnSetup()
    //         .then(data => {
    //             $log.info('get snSetup: ', data.data);
    //             if (data.data.message) {
    //                 this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 this.snSetup = data.data.snSetup;
    //             }
    //         });
    // }

    // showEventIntervalSegmentsChanged () {
    //     this.$timeout(() => {
    //         this.populateGridWithCustomDataSegments();
    //     }, 0);
    // }

    // clickOk () {
    //     cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
    //         this.traceableconfigurationdomain.showEventIntervalSegments = false;
    //         this.state.go('app.traceableconfiguration.tcdetail');
    //     });
    // }

    // generateMap(nodeData) {
    //     if (nodeData) {
    //         if (nodeData.description) {
    //             let desc = nodeData.description;
    //             // if (nodeData.description.indexOf('<') > -1) {
    //             desc = desc.replace(/<\/?[^>]+(>|$)/g, "");
    //             // }

    //             this.nodeMap[desc] =  nodeData;
    //         }
    //         if (nodeData.children && nodeData.children.length > 0) {
    //             for (let i = 0;i < nodeData.children.length;i++) {
    //                 this.generateMap(nodeData.children[i]);
    //             }
    //         }
    //     }
    // }

    // ncNodeView(value) {
    //     if (value == "show" && !this.traceableItemsOnly) {
    //         this.nodeView.nodeViewConfig(this.tcIndenturedNodeList, this.state, true, this);
    //         //$(".hasNc").css("background-color", "#ff3333");
    //     } else {
    //         if (this.tcIndenturedNodeList) {
    //             this.filterChartViewList(this.tcIndenturedNodeList);
    //         }
    //         //$(".hasNc").css("background-color", "steelblue");
    //     }
    //     if (value == "show") {
    //         $(".isNcButOpen").css("background-color", "#ff3333");
    //         $(".isNcButClosed").css("background-color", "#33ff33");
    //         $(".isNc").addClass("ncOrgchart");
    //     }
    // }

    // filterChartViewList(listData) {
    //     let temp = angular.copy(listData);
    //     this.removeFilteredNodes(temp);
    //     this.nodeView.nodeViewConfig(temp, this.state, true, this.scope);
    // }

    // removeFilteredNodes(nodes) {
    //     if (nodes.children) {
    //         var filtered = nodes.children.filter(record => {
    //             if (this.traceableItemsOnly) {
    //                 return record.traceableItem || (this.showNc == "show" && record.ncnumber);
    //             } else {
    //                 return this.showNc == "show" || !record.ncnumber;
    //             }
    //         });
    //         nodes.children = filtered;
    //         if (nodes.children) {
    //             for (let i = 0; i < nodes.children.length; i++) {
    //                 this.removeFilteredNodes(nodes.children[i]);
    //             }
    //         }
    //     }
    // }

    // getTreeListGridConfig() {
    //     let self = this;
    //     let gridConfig = new TreeListController().getGridDefaultConfig();
    //     gridConfig['columns'] = this.tcManageIndentureService.getIndentureGridColumns(this.vari[0], this.traceableconfigurationdomain.showEventIntervalSegments);
    //     gridConfig['height'] = 550;
    //     gridConfig['bindingOptions'] =  {
    //         "dataSource": 'vm.results',
    //     };
    //     gridConfig['columnChooser'] = {
    //         "visible":        true,
    //         "enabled":        true,
    //         "height":         550,
    //         "width":          400,
    //         "mode":           'select',
    //         "emptyPanelText": 'A place to hide the columns'
    //     };
    //     gridConfig['columnAutoWidth'] = true;
    //     gridConfig['wordWrapEnabled'] = true;
    //     gridConfig['keyExpr'] = "keyId";
    //     gridConfig['parentIdExpr'] = "parentId";
    //     gridConfig['showRowLines'] = true;
    //     gridConfig['onSelectionChanged'] = (e) => {
    //         if (e.selectedRowsData[0] && !e.selectedRowsData[0].ncnumber) {
    //             this.traceableIndenturedListsData(e.selectedRowsData[0]);
    //             this.traceableconfigurationdomain.manageIndenturedSelectedRow = e.selectedRowsData[0];
    //         } else if (e.selectedRowsData[0] && e.selectedRowsData[0].ncsn) {
    //             if (treeListDoubleClick(e)) {
    //                 let params = {
    //                     "ncsn":          e.selectedRowsData[0].ncsn,
    //                     "stateToReturn": this.state.current.name
    //                 };
    //                 this.state.go('app.nonconformance.ncidentification', params);
    //             }
    //         }
    //     };
    //     let superOnContentReady = gridConfig['onContentReady'];
    //     gridConfig['onContentReady'] = (e) => {
    //         superOnContentReady(e);
    //         $log.info('onContentReady', e);
    //         e.component.selectRowsByIndexes(0);
    //     };
    //     gridConfig['onRowClick'] = (e) => {
    //         $log.info( 'onRowClick', e );
    //     };
    //     gridConfig['onRowPrepared'] = (e) => {
    //         $log.info('onRowPrepared', e);
    //         if (e.rowType == 'data') {
    //             if (e.data.ncnumber) {
    //                 if (e.data.ncStatus && e.data.ncStatus == 'CLS') {
    //                     e.rowElement.css('background', '#33ff33');
    //                     e.rowElement.removeClass("dx-row-alt");
    //                 } else if (e.data.ncStatus && e.data.ncStatus != 'CLS') {
    //                     e.rowElement.css('background', '#ff3333');
    //                     e.rowElement.removeClass("dx-row-alt");
    //                 }
    //             } else if (e.data.ulsn || e.data.llsn || e.data.segmentName) {
    //                 self.formatRows(e);
    //             }
    //         }
    //     };
    //     gridConfig.stateStoring = initTreeStateStoring( this, this.tcManageIndentureContainer, this.tcManageIndentureGenericName );
    //     gridConfig.onToolbarPreparing = (e) => {
    //         getTreeToolBarConfig(e,
    //             this,
    //             this.tcManageIndentureContainer,
    //             this.tcManageIndentureGenericName,
    //             this.gridConfigList,
    //             this.vari[0]);
    //         if (this.userData.licenseInfo.fleetManagement) {
    //             let settings = {
    //                 "location": "after",
    //                 "widget":   "dxButton",
    //                 "options":  {
    //                     "hint":     this.vari[0].CONDITIONAL_FORMATTING,
    //                     "disabled": false,
    //                     "icon":     "fa fa-dashboard",
    //                     "onClick":  function() {
    //                         openConditionFormat();
    //                     },
    //                     "onInitialized": function(e) {
    //                     }
    //                 }
    //             };
    //             e.toolbarOptions.items.unshift(settings);
    //         }
    //     };
    //     return gridConfig;
    // }

    // formatRows(e) {
    //     let conditionalFormatMap = this.enums.CONDITIONAL_FORMAT.FLEET_MANAGEMENT;
    //     let getterMap = {};

    //     getterMap[conditionalFormatMap.segmentName.columnValue] = (data) => data.segmentName;
    //     getterMap[conditionalFormatMap.segmentType.columnValue] = (data) => data.segmentType;
    //     getterMap[conditionalFormatMap.intervalHours.columnValue] = (data) => data.hoursInterval;
    //     getterMap[conditionalFormatMap.intervalHoursWarn.columnValue] = (data) => data.hoursWarnAt;
    //     getterMap[conditionalFormatMap.intervalHoursLifeLimit.columnValue] = (data) => data.hoursLifeLimit;
    //     getterMap[conditionalFormatMap.intervalHoursLifeLimitWarn.columnValue] = (data) => data.hourslifeLimitWarnAt;
    //     getterMap[conditionalFormatMap.intervalUse.columnValue] = (data) => data.useInterval;
    //     getterMap[conditionalFormatMap.intervalUseWarn.columnValue] = (data) => data.useWarnAt;
    //     getterMap[conditionalFormatMap.intervalUseLifeLimit.columnValue] = (data) => data.useLifeLimit;
    //     getterMap[conditionalFormatMap.intervalUseLifeLimitWarn.columnValue] = (data) => data.uselifeLimitWarnAt;

    //     formatGridRows(e, this.formattingConditions, getterMap, conditionalFormatMap);
    // }

    // refreshGrid () {
    //     let treeList = getTreeListInstance(this.tcManageIndentureContainer);
    //     treeList.refresh();
    // }

    // traceableIndenturedListsData(data) {
    //     let params = [];
    //     if (data.ulsn) {
    //         params = {
    //             "ulsn":         data.ulsn,
    //             "businessUnit": this.userData.businessUnit
    //         };
    //     } else {
    //         params = {
    //             "llPartNumber":   data.llPartNumber,
    //             "llSerialNumber": data.llSerialNumber,
    //             "lotCode":        data.lotCode,
    //             "heatCode":       data.heatCode,
    //             "dateCode":       data.dateCode,
    //             "businessUnit":   data.businessUnit,
    //             "workOrder":      data.workOrder,
    //             "receiverNumber": data.receiverNumber
    //         };
    //     }

    //     this.tcManageIndentureService.getTraceableIndenturedLists(params)
    //         .then(data1 => {
    //             if (data1.message) {
    //                 this.messageDialogBoxService.show(this.getVariMessage(data1.message), this.enums.MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 this.traceableconfigurationdomain.manageIndenturedListsData = data1;

    //                 if (data1.serialRelation) {
    //                     this.getMemoData();
    //                 } else {
    //                     this.traceableconfigurationdomain.manageIndenturedMemoText = "";
    //                     this.scope.$broadcast('tcManageIndentureRowChange');
    //                 }
    //             }
    //         });
    // }

    // getMemoData() {
    //     let params = {
    //         "moduleType":   "SN",
    //         "rStatus":      "A",
    //         "mtsn":         this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation.custSnMtsn,
    //         "businessUnit": this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation.businessUnit
    //     };
    //     this.tcManageIndentureService.getMemoText(params)
    //         .then(data => {
    //             if (data.message) {
    //                 this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 this.traceableconfigurationdomain.manageIndenturedMemoText = data;
    //                 this.scope.$broadcast('tcManageIndentureRowChange');
    //             }
    //         });
    // }

    // populateGridWithCustomDataSegments() {
    //     let treeList = getTreeListInstance(this.tcManageIndentureContainer);
    //     treeList.beginUpdate();
    //     let filteredList = this.tcIndenturedGridList.filter(item => !item.segmentName);
    //     this.tcIndenturedGridList.splice(0, this.tcIndenturedGridList.length, ...filteredList);
    //     if (this.traceableconfigurationdomain.showEventIntervalSegments) {
    //         let gUiElementsMap = new Map();
    //         let gUiElementsList = [];
    //         this.tcIndenturedGridList.forEach(row => {
    //             if (row.gUiElementsList) {
    //                 row.gUiElementsList.forEach(gUiElement => {
    //                     gUiElementsMap.set(`${gUiElement.elementId}`, gUiElement);
    //                 });
    //             }
    //         });
    //         for (let gUiElement of gUiElementsMap.values()) {
    //             gUiElementsList.push(gUiElement);
    //         }
    //         gUiElementsList.sort((a, b) => a.elementId - b.elementId);
    //         let newTcIndenturedGridList = this.tcIndenturedGridList.slice();
    //         this.tcIndenturedGridList.forEach(row => {
    //             if (row.customDataSegments) {
    //                 let index = newTcIndenturedGridList.findIndex(row1 => row1 == row);
    //                 row.customDataSegments.forEach(customDataSegment => {
    //                     let gUiElement = gUiElementsMap.get(`${customDataSegment.elementId}`);
    //                     this.createCustomDataSegmentEntry(customDataSegment, gUiElement).then(data => {
    //                         row[`${customDataSegment.elementId}`] = data;
    //                     });
    //                     let relSegment = row.relSegmentList.find(relSegment => relSegment.elementId == customDataSegment.elementId);
    //                     newTcIndenturedGridList.splice(index + 1, 0, this.createSegmentRow(row, relSegment, customDataSegment, gUiElement));
    //                     index++;
    //                 });
    //             }
    //         });
    //         let columns = this.tcManageIndentureService.getIndentureGridColumns(this.vari[0], true);
    //         this.tcIndenturedGridList.splice(0, this.tcIndenturedGridList.length, ...newTcIndenturedGridList);
    //         gUiElementsList.forEach(gUiElement => columns.push(this.createCustomDataSegmentColumn(gUiElement)));
    //         columns = columns.filter(column => column);
    //         treeList.option('columns', columns);
    //     } else {
    //         treeList.option('columns', this.tcManageIndentureService.getIndentureGridColumns(this.vari[0], false));
    //     }
    //     treeList.refresh();
    //     treeList.endUpdate();
    // }

    // createSegmentRow (row, relSegment, customDataSegment, gUiElement) {
    //     let newRow = {
    //         "keyId":       `customDataSegment:${customDataSegment.snCustomDataPk}`,
    //         "parentId":    row.keyId,
    //         "segmentName": gUiElement.label,
    //         "segmentType": gUiElement.elementType
    //     };
    //     if (gUiElement.elementType == 'number') {
    //         if (relSegment.segmentStyleHours == true || relSegment.segmentStyleHours == 'T') {
    //             newRow.currentIntervalHours = customDataSegment.numberValue;
    //             newRow.totalIntervalHours = customDataSegment.numberValue;
    //             newRow.hoursInterval = relSegment.intervalHours;
    //             newRow.hoursWarnAt = relSegment.intervalHoursWarn;
    //             newRow.hoursLifeLimited = relSegment.lifeLimitHours ? 'T' : 'F';
    //             newRow.hoursLifeLimit = relSegment.lifeLimitHours;
    //             newRow.hoursLifeLimitWarnAt = relSegment.lifeHoursWarn;
    //         }
    //         if (relSegment.segmentStyleUse == true || relSegment.segmentStyleUse == 'T') {
    //             newRow.currentIntervalUse = customDataSegment.numberValue;
    //             newRow.useIntervalHours = customDataSegment.numberValue;
    //             newRow.useInterval = relSegment.intervalUse;
    //             newRow.useWarnAt = relSegment.intervalUseWarn;
    //             newRow.useLifeLimited = relSegment.lifeLimitUse ? 'T' : 'F';
    //             newRow.useLifeLimit = relSegment.lifeLimitUse;
    //             newRow.useLifeLimitWarnAt = relSegment.lifeUseWarn;
    //         }
    //     }
    //     this.createCustomDataSegmentEntry(customDataSegment, gUiElement).then(data => {
    //         newRow[`${customDataSegment.elementId}`] = data;
    //     });
    //     return newRow;
    // }

    // createCustomDataSegmentEntry (customDataSegment, gUiElement) {
    //     switch (gUiElement.elementType) {
    //         case 'date':
    //         case 'datetime':
    //         case 'datetimewithtimestamp': {
    //             return this.$q.resolve(customDataSegment.dateValue);
    //         }
    //         case 'input':
    //         case 'dropdown':
    //         case 'checkbox':
    //         case 'radiogroup': {
    //             return this.$q.resolve(customDataSegment.textValue);
    //         }
    //         case 'number': {
    //             return this.$q.resolve(customDataSegment.numberValue);
    //         }
    //         case 'textarea':
    //         case 'attachmentbarWithTextarea': {
    //             return this.getMemoTextByMtsn(customDataSegment.textMtsn).then(data => data.text);
    //         }
    //         default: {
    //             return this.$q.resolve(null);
    //         }
    //     }
    // }

    // createCustomDataSegmentColumn (gUiElement) {
    //     let field = null;
    //     // The below is structured as it is because in the future, 'dropdown', 'checkbox', and 'radiogroup' will need
    //     // to set more fields than just 'dataType'. This is the way it is just for the time being.
    //     switch (gUiElement.elementType) {
    //         case 'date': {
    //             field = {
    //                 "dataType": 'date'
    //             };
    //             break;
    //         }
    //         case 'datetime':
    //         case 'datetimewithtimestamp': {
    //             field = {
    //                 "dataType": 'datetime'
    //             };
    //             break;
    //         }
    //         case 'input':
    //         case 'dropdown': // Fix later
    //         case 'checkbox': // Fix later
    //         case 'radiogroup': { // Fix later
    //             field = {
    //                 "dataType": 'string'
    //             };
    //             break;
    //         }
    //         case 'number': {
    //             field = {
    //                 "dataType": 'number'
    //             };
    //             break;
    //         }
    //         case 'textarea':
    //         case 'attachmentbarWithTextarea': {
    //             field = {
    //                 "dataType": 'string'
    //             };
    //             break;
    //         }
    //     }
    //     if (field) {
    //         field.alignment = 'center';
    //         field.dataField = `${gUiElement.elementId}`;
    //         if (gUiElement.segmentStyle == 'F' && gUiElement.segmentStyleFormData == 'L' && gUiElement.elementType == 'number') {
    //             field.caption = `${gUiElement.label} ${this.vari[0].MINIMUM}`;
    //         } else if (gUiElement.segmentStyle == 'F' && gUiElement.segmentStyleFormData == 'H' && gUiElement.elementType == 'number') {
    //             field.caption = `${gUiElement.label} ${this.vari[0].MAXIMUM}`;
    //         } else {
    //             field.caption = gUiElement.label;
    //         }
    //     }
    //     return field;
    // }

    // getMemoTextByMtsn( mtsn ) {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit,
    //         "moduleType":   'SN',
    //         "rStatus":      'A',
    //         "mtsn":         mtsn
    //     };
    //     return this.dataService.getMemoText(params).then(data => {
    //         if (data.data) {
    //             return data.data;
    //         }
    //     });
    // }

    // //toggle widths
    // toggleCharts() {
    //     if (this.pageWidth == "hide") {
    //         this.pageWidth = "col-md-8";
    //         this.chartWidth = "col-md-4";
    //     } else {
    //         this.pageWidth = "hide";
    //         this.chartWidth = "col-md-12";
    //     }
    // }

    // //sets tab width when tab is selected
    // openPage() {
    //     this.pageWidth = "col-md-8";
    //     this.chartWidth = "col-md-4";
    // }

    // printTraceableConfigReport(optionSelected) {
    //     if (!optionSelected && this.doesUserHaveSfeLicense()) {
    //         angular.element('#travelerReportOptionModal').modal('show');
    //         return;
    //     }
    //     if (this.disablePrintButton()) {
    //         return;
    //     }
    //     let params = {
    //         "traceableIndenturedTreeView": this.tcIndenturedGridList,
    //         "upperLevelRecord":            this.traceableconfigurationdomain.tcSelectedRow,
    //         "selectedIndenturedRecord":    this.traceableconfigurationdomain.manageIndenturedSelectedRow,
    //         "generateCH":                  this.printEvaluateFields.ch,
    //         "generateCA":                  this.printEvaluateFields.ca,
    //         "generateIP":                  this.printEvaluateFields.ip,
    //         "generateNC":                  this.printEvaluateFields.nc,
    //         "generateRI":                  this.printEvaluateFields.ri,
    //         "businessUnit":                this.userData.businessUnit,
    //         "includeBatchData":            this.includeBatchData,
    //         "includeInstructions":         this.includeInstructions,
    //         "includeTimeCharges":          this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges : false,
    //         "lowerLevelCustomElementIds":  this.domain.lowerLevelCustomElementIds,
    //         "upperLevelCustomElementIds":  this.domain.upperLevelCustomElementIds,
    //         "includeWoTravelerReport":     this.doesUserHaveSfeLicense()
    //     };
    //     downloadFileFromServer('PUT', 'tc/traceableConfigurationPrintFunction', params, null, true);
    // }

    // updateLocalStorage() {
    //     window.localStorage.setItem('includeBatchData', this.includeBatchData);
    //     window.localStorage.setItem('includeInstructions', this.includeInstructions);
    //     window.localStorage.setItem('includeTimeCharges', this.includeTimeCharges);
    // }

    // disablePrintButton() {
    //     return this.isNullOrEmpty(this.traceableconfigurationdomain.manageIndenturedSelectedRow);
    // }

    // setCurrentSelectedFromChartView(partNumber) {
    //     this.traceableconfigurationdomain.manageIndenturedSelectedRow = this.tcIndenturedGridList.find(row => row.partNumber === partNumber);
    //     if (this.traceableconfigurationdomain.manageIndenturedSelectedRow) {
    //         this.traceableIndenturedListsData(this.traceableconfigurationdomain.manageIndenturedSelectedRow);
    //     }
    // }

    // moveToRelatedScreen(nodeText, moduleName) {
    //     if (this.nodeMap[nodeText] && !this.domain.isShopFloorTc) {
    //         let recordSnList = [];
    //         switch (moduleName) {
    //             case "NC":
    //                 recordSnList = this.nodeMap[nodeText].ncList;
    //                 if (recordSnList.length > 0) {
    //                     this.generateNcQueryDataAndMove(recordSnList);
    //                 }
    //                 break;
    //             case "RI":
    //                 recordSnList = this.nodeMap[nodeText].riRecList;
    //                 if (recordSnList.length > 0) {
    //                     this.generateRiQueryDataAndMove(recordSnList);
    //                 }
    //                 break;
    //             // case "TI":
    //             //     recordSnList = this.nodeMap[nodeText].tiList;
    //             //     if (recordSnList.length > 0) {
    //             //         this.generateIpQueryDataAndMove(recordSnList);
    //             //     }
    //             //     break;
    //             case "IP":
    //                 recordSnList = this.nodeMap[nodeText].ipRecList;
    //                 if (recordSnList.length > 0) {
    //                     this.generateIpQueryDataAndMove(recordSnList);
    //                 }
    //                 break;
    //             default:
    //                 break;
    //         }
    //     }
    // }

    // moveToRelatedScreenOnGridClick(recordSn, moduleName) {
    //     if (recordSn && !this.domain.isShopFloorTc) {
    //         let recordSnList = [];
    //         switch (moduleName) {
    //             case "NC":
    //                 recordSnList.push({ "ncnumber": recordSn });
    //                 if (recordSnList.length > 0) {
    //                     this.generateNcQueryDataAndMove(recordSnList);
    //                 }
    //                 break;
    //             case "RI":
    //                 recordSnList.push({ "receiverNumber": recordSn });
    //                 if (recordSnList.length > 0) {
    //                     this.generateRiQueryDataAndMove(recordSnList);
    //                 }
    //                 break;
    //             // case "TI":
    //             //     recordSnList = this.nodeMap[nodeText].tiList;
    //             //     if (recordSnList.length > 0) {
    //             //         this.generateIpQueryDataAndMove(recordSnList);
    //             //     }
    //             //     break;
    //             case "IP":
    //                 recordSnList.push({ "ipsn": recordSn });
    //                 if (recordSnList.length > 0) {
    //                     this.generateIpQueryDataAndMove(recordSnList);
    //                 }
    //                 break;
    //             default:
    //                 break;
    //         }
    //     }
    // }

    // generateNcQueryDataAndMove(ncList) {
    //     let params = {
    //         "queryType": "NC"
    //     };
    //     let cond = {
    //         "relation":   "AND",
    //         "conditions": [
    //             {
    //                 "columnValue":    115,
    //                 "operationValue": "10",
    //                 "criteriaValue":  [ ]
    //             },
    //         ]
    //     };
    //     cond.conditions[0].criteriaValue = ncList.map(elem => elem.ncnumber);
    //     params.conditions = JSON.stringify(cond);
    //     // this.$state.go('app.nonconformance.nclist', { "data": { "params": params } } );
    //     this.openInNewWindow('app.nonconformance.nclist', params);
    // }

    // generateRiQueryDataAndMove(riRecList) {
    //     let params = {
    //         "queryType": "RI"
    //     };
    //     let cond = {
    //         "relation":   "AND",
    //         "conditions": [
    //             {
    //                 "columnValue":    385,
    //                 "operationValue": "10",
    //                 "criteriaValue":  [ ]
    //             },
    //         ]
    //     };
    //     cond.conditions[0].criteriaValue = riRecList.map(elem => elem.receiverNumber);
    //     params.conditions = JSON.stringify(cond);
    //     // this.$state.go('app.receivinginspection.receivinginspectionlist', { "data": { "params": params } } );
    //     this.openInNewWindow('app.receivinginspection.receivinginspectionlist', params);
    // }

    // generateIpQueryDataAndMove(ipRecList) {
    //     let params = {
    //         "queryType": "IP"
    //     };
    //     let cond = {
    //         "relation":   "AND",
    //         "conditions": [
    //             {
    //                 "columnValue":    532,
    //                 "operationValue": "10",
    //                 "criteriaValue":  [ ]
    //             },
    //         ]
    //     };
    //     cond.conditions[0].criteriaValue = ipRecList.map(elem => elem.ipsn);
    //     params.conditions = JSON.stringify(cond);
    //     // this.$state.go('app.ipinspect.ipinspectlist', { "data": { "params": params } } );
    //     this.openInNewWindow('app.ipinspect.ipinspectlist', params);
    // }

    // openInNewWindow(state, query) {
    //     let link = window.location.href;
    //     let split = link.split("/", 3);
    //     let clipboardLink = "%http%//%url%/TipQAWeb/views/index.spa.html?state=%state%&query=%query%&module=TC#!/app/transfer";
    //     clipboardLink = clipboardLink.replace("%http%", split[0]);
    //     clipboardLink = clipboardLink.replace("%url%", split[2]);
    //     clipboardLink = clipboardLink.replace("%state%", state);
    //     clipboardLink = clipboardLink.replace("%query%", encodeURIComponent(JSON.stringify(query)));
    //     window.open(clipboardLink, "_blank");
    // }

    // traceableItemsOnlyChanged() {
    //     if (this.showChartView == "true") {
    //         this.filterTreeViewForTracebaleItems();
    //     } else {
    //         this.ncNodeView(this.showNc);
    //     }
    // }

    // filterTreeViewForTracebaleItems() {
    //     let traceableItemsOnlyFilter = null;
    //     if ( this.traceableItemsOnly ) {
    //         traceableItemsOnlyFilter = [
    //             [ "traceByDateCode", true ],
    //             "or",
    //             [ "traceByHeatCode", true ],
    //             "or",
    //             [ "traceByLotCode", true ],
    //             "or",
    //             [ "traceByReceiverNumber", true ],
    //             "or",
    //             [ "traceBySerialNumber", true ],
    //             "or",
    //             [ "traceByShelfLife", true ],
    //             "or",
    //             [ "traceByTraceCode", true ],
    //             "or",
    //             [ "traceByUid", true ],
    //             "or",
    //             [ "traceByWorkOrder", true ]
    //         ];
    //     }
    //     let treeList = getTreeListInstance( this.tcManageIndentureContainer );
    //     treeList.clearFilter();
    //     if (traceableItemsOnlyFilter) {
    //         treeList.filter(traceableItemsOnlyFilter);
    //     }
    // }

    // doesUserHaveSfeLicense() {
    //     return lodash.get(this, "userData.licenseInfo.sfe", false);
    // }
}