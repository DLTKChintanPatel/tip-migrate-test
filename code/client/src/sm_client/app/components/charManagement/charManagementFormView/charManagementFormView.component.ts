// // LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
// import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
// import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// import { UIRouter } from '@uirouter/angular';
// import { CharManagementFormViewService } from './charManagementFormView.service';
// import { CharManagementDomain } from '../charManagement.domain';
// import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
// import $log from 'hlog';
// import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
// import DataService from 'src/sm_client/app/common/dataservice/dataService';
// import angular from 'angular';
// import { data } from 'jquery';
// import lodash from 'lodash';
// import dataService from 'src/sm_client/app/common/dataservice/dataService';
// import { GenericCodeMaintenanceFormViewComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
// import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
// import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
// import GridController, { getGridInstance, gridGetSelectedRowsDataAll, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
// import { GCharMangMentQueryDTO } from 'src/sm_client/app/common/dataservice/dto/gCharMangMentQueryDTO.model';
// import { CharManagementCommonController } from '../charManagementCommon.controller';
// import { frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
// import { Marvin, MarvinImage } from "marvinj-angular/marvinj";
// import createPanZoom, { PanZoomOptions } from "panzoom";
// import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
// import * as createjs from 'createjs-module';

// @Component({
//     selector: 'char-management-form-view',
//     templateUrl: './charManagementFormView.html'
// })
// export class CharManagementFormView extends CharManagementCommonController implements OnInit, OnDestroy {
//     charManagementFormViewService: CharManagementFormViewService;
//     dataService: DataService;
//     domain: CharManagementDomain;
//     messageDialogBoxService: MessageDialogBoxService;
//     uiRouter: UIRouter;
//     newCharManagementRecord: any;
//     record: any;
//     vari: any[];
//     readOnly: boolean;

//     @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
//     scope: any;
//     charManagementDomain: any;
//     timeout: any;
//     toggledOverlay: boolean;
//     pageChanging: boolean;
//     partNumberHeaderGridContainer: string;
//     partNumberHeaderGridConfig: { allowColumnReordering: boolean; columnResizingMode: string; allowColumnResizing: boolean; columnAutoWidth: boolean; columnChooser: { visible: boolean; enabled: boolean; height: number; width: number; mode: string; emptyPanelText: string; }; bindingOptions: { dataSource: string; }; editorOptions: { inputAttr: { autocomplete: string; }; }; export: { enabled: boolean; fileName: string; allowExportSelectedData: boolean; }; grouping: { autoExpandAll: boolean; expandMode: string; }; groupPanel: { visible: boolean; }; filterRow: { visible: boolean; }; headerFilter: { visible: boolean; allowSearch: boolean; }; sorting: { mode: string; }; rowAlternationEnabled: boolean; selection: { mode: string; }; paging: { enabled: boolean; }; scrolling: { mode: string; showScrollbar: string; useNative: boolean; scrollByContent: boolean; scrollByThumb: boolean; }; height: number; wordWrapEnabled: boolean; cacheEnabled: boolean; onContentReady: (e: any, showRecordNum: any) => void; onCellClick: (e: any) => void; customizeColumns: (columns: any) => void; onRowScroll: (e: any) => void; onExporting: (e: any) => void; onContextMenuPreparing: (e: any) => void; };
//     partNumberHeaderToMapGridContainer: string;
//     partNumberHeaderToMapGridConfig: { allowColumnReordering: boolean; columnResizingMode: string; allowColumnResizing: boolean; columnAutoWidth: boolean; columnChooser: { visible: boolean; enabled: boolean; height: number; width: number; mode: string; emptyPanelText: string; }; bindingOptions: { dataSource: string; }; editorOptions: { inputAttr: { autocomplete: string; }; }; export: { enabled: boolean; fileName: string; allowExportSelectedData: boolean; }; grouping: { autoExpandAll: boolean; expandMode: string; }; groupPanel: { visible: boolean; }; filterRow: { visible: boolean; }; headerFilter: { visible: boolean; allowSearch: boolean; }; sorting: { mode: string; }; rowAlternationEnabled: boolean; selection: { mode: string; }; paging: { enabled: boolean; }; scrolling: { mode: string; showScrollbar: string; useNative: boolean; scrollByContent: boolean; scrollByThumb: boolean; }; height: number; wordWrapEnabled: boolean; cacheEnabled: boolean; onContentReady: (e: any, showRecordNum: any) => void; onCellClick: (e: any) => void; customizeColumns: (columns: any) => void; onRowScroll: (e: any) => void; onExporting: (e: any) => void; onContextMenuPreparing: (e: any) => void; };
//     negativeIndex: number;
//     currentBubbleRecord: {};
//     charMangementCritListContainer: string;
//     charMangementCritListGenericName: string;
//     partNumPartRevGridContainer: string;
//     charMangementCritListConfig: { allowColumnReordering: boolean; columnResizingMode: string; allowColumnResizing: boolean; columnAutoWidth: boolean; columnChooser: { visible: boolean; enabled: boolean; height: number; width: number; mode: string; emptyPanelText: string; }; bindingOptions: { dataSource: string; }; editorOptions: { inputAttr: { autocomplete: string; }; }; export: { enabled: boolean; fileName: string; allowExportSelectedData: boolean; }; grouping: { autoExpandAll: boolean; expandMode: string; }; groupPanel: { visible: boolean; }; filterRow: { visible: boolean; }; headerFilter: { visible: boolean; allowSearch: boolean; }; sorting: { mode: string; }; rowAlternationEnabled: boolean; selection: { mode: string; }; paging: { enabled: boolean; }; scrolling: { mode: string; showScrollbar: string; useNative: boolean; scrollByContent: boolean; scrollByThumb: boolean; }; height: number; wordWrapEnabled: boolean; cacheEnabled: boolean; onContentReady: (e: any, showRecordNum: any) => void; onCellClick: (e: any) => void; customizeColumns: (columns: any) => void; onRowScroll: (e: any) => void; onExporting: (e: any) => void; onContextMenuPreparing: (e: any) => void; };
//     partNumPartRevGridConfig: { allowColumnReordering: boolean; columnResizingMode: string; allowColumnResizing: boolean; columnAutoWidth: boolean; columnChooser: { visible: boolean; enabled: boolean; height: number; width: number; mode: string; emptyPanelText: string; }; bindingOptions: { dataSource: string; }; editorOptions: { inputAttr: { autocomplete: string; }; }; export: { enabled: boolean; fileName: string; allowExportSelectedData: boolean; }; grouping: { autoExpandAll: boolean; expandMode: string; }; groupPanel: { visible: boolean; }; filterRow: { visible: boolean; }; headerFilter: { visible: boolean; allowSearch: boolean; }; sorting: { mode: string; }; rowAlternationEnabled: boolean; selection: { mode: string; }; paging: { enabled: boolean; }; scrolling: { mode: string; showScrollbar: string; useNative: boolean; scrollByContent: boolean; scrollByThumb: boolean; }; height: number; wordWrapEnabled: boolean; cacheEnabled: boolean; onContentReady: (e: any, showRecordNum: any) => void; onCellClick: (e: any) => void; customizeColumns: (columns: any) => void; onRowScroll: (e: any) => void; onExporting: (e: any) => void; onContextMenuPreparing: (e: any) => void; };
//     partNumPartRevGridData: any[];
//     gridcanedit: boolean;
//     pdfWidth: number;
//     pdfHeight: number;
//     charDimensionPaneVisible: any;
//     partNumberHeaderInfo: any;
//     selectionMode: any;
//     stage: any;
//     panZoomInstance: any;
//     listElement: HTMLElement;
//     imageToAutoScan: any;
//     fileLoaded: boolean;
//     zoomElement: any;
//     scale: number;
//     namePlateScale: number;
//     attachmentSize: number;
//     fileName: string;
//     currentBubbleId: number;
//     detectionParams: {};
//     originalParams: {};
//     combineMode: boolean;
//     mergeLabel: any;
//     bubblesToCombine: any[];
//     autoScans: any[];
//     showAllListItem: boolean;
//     transform: {};
//     cornerScale: number;
//     panRectangleCommand: any;
//     charDimensionsList: any[];
//     currentBubbleRow: {};
//     panStage: any;
//     activeBubbleColor: string;
//     acceptedBubbleColor: string;
//     combiningBubbleColor: string;
//     selectedBubbleColor: string;
//     bubbleTextFont: string;
//     bubbleHeaderTextFont: string;
//     bubbleTextColor: string;
//     originalCanvas: HTMLCanvasElement;
//     namePlateCanvas: HTMLElement;
//     minResolutionWidth: number;
//     minResolutionHeight: number;
//     xAxisStartLetter: string;
//     yAxisStartLetter: string;
//     textDetectAreaPadding: number;
//     bubbleRadius: number;
//     currentZoomScale: number;
//     bubbleSizeZoomThreshold: number;
//     headerBubbleTextDistance: number;
//     autoScanActiveColor: string;
//     autoScanStopColor: string;
//     autoScanActiveLabel: string;
//     autoScanStopLabel: string;
//     clickedX: number;
//     clickedY: number;
//     bubbleClicked: boolean;
//     selectionButtonActiveColor: string;
//     selectionButtonInactiveColor: string;
//     selectDragStarted: boolean;
//     selectPressedUpOnce: boolean;
//     selectedBubbles: any[];
//     bubbleElements: any[];
//     newBubbleNo: number;
//     manualMode: boolean;
//     autoScanOngoing: boolean;
//     manualScanLabel: string;
//     autoScanLabel: string;
//     mappedHeaderList: any[];
//     charManageDrawerView: any[];
//     lookUpUIElementById: any;
//     sortableOptionsHeaderDrawer: { disabled: boolean; };
//     methodElementArrayList: { id: string; name: string; }[];
//     frequencyTypeList: string[];
//     qtyTypeList: string[];
//     toleranceTypeList: { id: string; name: string; }[];
//     charDropDownList: { name: string; symbol: string; fontSymbol: string; }[];
//     headerFields: any[];
//     accountabilityValues: { label: string; value: string; }[];
//     sensitivityLevelList: { id: string; name: string; }[];
//     charManagementStatus: string;
//     autoScanDetectionParams: {
//         //populating autoScanDetectionParams from system properties
//         whiteSpaceParam: any; maxFontLineWidthParam: any; minTextWidthParam: any; greyScaleParam: any;
//     };
//     nameplateDetectionParams: { whiteSpaceParam: number; maxFontLineWidthParam: number; minTextWidthParam: number; greyScaleParam: number; };
//     drawingSegmentsDetectionParams: { whiteSpaceParam: number; maxFontLineWidthParam: number; minTextWidthParam: number; greyScaleParam: number; };
//     partNumPartRevModalOpen: any;
//     detectingHighestSegments: any;
//     currentPage: any;
//     totalPage: number;
//     pdf: any;
//     xAxisSegCnt: number;
//     yAxisSegCnt: number;
//     aqlArrayList: any[];
//     levelList: any;
//     levelElementArrayList: any[];
//     classCodeElementArrayList: any[];
//     classCodeList: any[];
//     charDimEdited: boolean;
//     charDimEnabled: string;
//     acceptEditLabel: string;
//     headerToMap: string;
//     criteriaList: any;
//     isScreenReadOnly: boolean;
//     critRecordList: any;
//     segX: any[];
//     segY: any[];
//     minTop: number;
//     minLeft: number;
//     cropped: boolean;
//     critRecordEdited: boolean;
//     currentCritRecord: any;
//     currentBubbleRowIndex: any;
//     currentCriteriaModalScope: any;
//     criteriaModalOpened: boolean;
//     drawingSegmentModified: any;
//     ipCriteriaModalScope: any;
//     riCriteriaModalScope: any;
//     pageLabel: string;
//     inspectionTypeRi: boolean;
//     inspectionTypeIp: boolean;
//     fromModule: string;
//     critInstructionElement: { id: string; isReadOnly: boolean; dataSource: any; bindValue: string; };
//     mapHeaderLabel: string;
//     jspdf: any;
//     pageBeforeExporting: any;
//     charManagementRecord: any;

//     constructor(charManagementFormViewService: CharManagementFormViewService,
//             charManagementDomain: CharManagementDomain, tipSharedService: TipSharedService) {
//         super("charManagementFormView", charManagementFormViewService, tipSharedService.uiRouter, charManagementDomain, tipSharedService);

//         this.charManagementFormViewService = charManagementFormViewService;
//         this.domain = charManagementDomain;
//         this.dataService = tipSharedService.dataService;
//         this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
//         this.record = {};
//         $log.info("CharManagementFormViewController");
//         this.charManagementFormViewService = charManagementFormViewService;
//         this.charManagementDomain = charManagementDomain;
//         this.dataService = tipSharedService.dataService;
//         this.toggledOverlay = false;
//         this.pageChanging = false;
//     }

//     ngOnInit(): void {
//         super.onInit();
//         this.partNumberHeaderGridContainer = this.enums.CHAR_MNG_PART_NUMBER_HEADER_GRID_CONTAINER;
//         this.partNumberHeaderGridConfig = this.getPartNumberHeaderGridConfig();
//         this.partNumberHeaderToMapGridContainer = this.enums.CHAR_MNG_PART_NUMBER_HEADER_TO_MAP_GRID_CONTAINER;
//         this.partNumberHeaderToMapGridConfig = this.getPartNumberHeaderToMapGridConfig();
//         this.negativeIndex = 0;
//         this.initUi();
//         this.loadScreenRelatedData();
//         this.currentBubbleRecord = {};
//         this.charMangementCritListContainer = this.enums.CHAR_MANAGEMENT_CRIT_LIST_CONTAINER;
//         this.charMangementCritListGenericName = this.enums.CHAR_MANAGEMENT_CRIT_LIST_GENERIC_NAME;
//         this.partNumPartRevGridContainer = this.enums.PART_NUM_PART_REV_CONTAINER;
//         this.charMangementCritListConfig = this.getCharManagementCritListGridConfigs();
//         this.partNumPartRevGridConfig = this.getPartNumPartRevGridConfig();
//         this.partNumPartRevGridData = [];
//         this.gridcanedit = true;
//         this.pdfWidth = 0;
//         this.pdfHeight = 0;
//         this.domain.formViewScope = this;

//         if (this.domain.fileRef) {
//             this.loadFile(this);
//         }

//         this.subscribeToEventQueueService(this.domain,'CREATE_NEW', () => {
//             this.initUi();
//             this.loadFile(this);
//         });

//         this.subscribeToEventQueueService(this.domain,'SAVE_RECORD', () => {
//             if (this.charDimensionPaneVisible) {
//                 this.closeCharDimensionPane();
//             }
//             this.saveRecord(this.charManagementRecord, {
//                 "savePartNumberRelList":        this.partNumberHeaderInfo.savePartNumberRelList,
//                 "partNumberRelList":            this.partNumberHeaderInfo.partNumberList,
//                 "partNumberListUpdateCallback": (updatedPartNumbers) => {
//                     this.partNumberHeaderInfo.savePartNumberRelList = false;
//                     this.partNumberHeaderInfo.partNumberList = updatedPartNumbers;
//                 }
//             });
//         });

//         this.subscribeToEventQueueService(this.domain,'RECORD_CHANGED', () => {
//             this.initUi();
//             this.loadScreenRelatedData();
//         });

//         this.subscribeToEventQueueService(this.domain,'ESCAPE_PRESSED_MODAL_CLOSED', () => {
//             if (this.selectionMode) {
//                 this.selectionModeClicked();
//             }
//         });

//         this.subscribeToEventQueueService(this.domain,'DEL_BUTTON_PRESSED', () => {
//             this.removeBubbles(null);
//         });

//         this.subscribeToEventQueueService(this.domain,'EXPORT_BUBBLE_DRAW', () => {
//             this.exportDrawing();
//         });
//     }

//     ngOnDestroy(): void {
//         super.onDestroy();
//     }

//     validationCheck(): boolean {
//         // Add your validations here
//         return false;
//     }

//     // saveData(): void {
//     //     if (this.validationCheck()) {
//     //         return;
//     //     }
//     //     // Add your save data logic here

//     //     // use following methods to update/push data in grid and change record after saving
//     //     // record is the record which has been just saved
//     //     this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
//     //     this.codeMaintenanceFormViewComponent.changeRecordTo(record);
//     //     this.domain.clearFlags();
//     // }


//     /**
//     * The method that is used to filter the record which has been just saved from the grid lists.
//     * @param  record  the record which has been just saved
//     * @param  item  each item in gridList
//     * example for country code commented.
//     */
//     // filterBy(record, item): boolean {
//     //     // return item.countryCode == record.countryCode;
//     // }


//     // cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
//     //     $log.info("cleanup eventType =" + eventType);
//     //     switch (eventType) {
//     //         case "stateChange":
//     //             super.cleanup()
//     //             $log.info("goingtostate=", transitionInfo.goingToState);
//     //             if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
//     //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
//     //                 this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
//     //                 return false;
//     //             }
//     //             break;
//     //         case "unloadHandler":
//     //         case "tip:logout":
//     //             super.cleanup(eventType);
//     //             break;
//     //     }
//     //     return true;
//     // }

//     recordChanged(record: any) {
//         this.record = record;
//         this.readOnly = this.domain.isViewOnly() || (this.objectIsNullOrEmpty(record) && !this.domain.isNewRecord());
//     }



//     loadPartNumbersOfHeader() {
//         if (!this.objectIsEmpty(this.charManagementRecord) && this.charManagementRecord.gCharManagementPk) {
//             let params = {
//                 "charManagementPk": this.charManagementRecord.gCharManagementPk,
//                 "businessUnit":     this.charManagementRecord.businessUnit,
//             };
//             this.charManagementFormViewService.getCharManagementPartNumbers(params)
//                 .subscribe(data => {
//                     if (data.message) {
//                         this.showWarningMessage(data.message);
//                     } else {
//                         this.partNumberHeaderInfo.partNumberList = data.partNumberList;
//                         this.partNumberHeaderInfo.savePartNumberRelList = false;
//                     }
//                 });
//         }
//     }

//     loadScreenRelatedData() {
//         // Both are async and will run in parallel
//         this.loadDrawingFile();
//         this.loadPartNumbersOfHeader();
//     }

//     getNegativeIndex() {
//         this.negativeIndex--;
//         return this.negativeIndex;
//     }

//     initUi() {
//         this.setOriginalSelectedRecord(this.domain.currentSelectedRecord);
//         if (!this.pageChanging) {
//             this.partNumberHeaderInfo = {
//                 "partNumberList":        [],
//                 "savePartNumberRelList": false
//             };
//         }
//         this.charManagementRecord = this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord : {};
//         this.charManagementRecord.dateExpires = frmtDateToDateWithoutTime(this.charManagementRecord.dateExpires);
//         this.initInspectionType();
//         if (this.stage) {
//             this.stage.enableDOMEvents(false);
//         }
//         if (this.panZoomInstance) {
//             this.panZoomInstance.dispose();
//         }
//         this.initHeaderDrawer();
//         this.initDropDownLists();
//         this.initEventListeners();
//         this.initBubbleCanvas();
//         this.getAdditionalDropdownValues();
//         this.setViewOnly();
//     }

//     initEventListeners() {
//         let self = this;
//         this.listElement = document.getElementById("rightClickMenu");
//         this.listElement.style.display = "none";

//         this.imageToAutoScan = new MarvinImage();

//         this.listElement.addEventListener("contextmenu", (event) => {
//             event.stopPropagation();
//             event.preventDefault();
//         });

//         document.addEventListener('contextmenu', event => event.preventDefault());
//     }

//     initBubbleCanvas() {
//         this.fileLoaded = false;
//         this.zoomElement = document.querySelector(".pan");
//         this.initPanZoom();
//         this.scale = 2.5;
//         this.namePlateScale = 2.5;
//         this.attachmentSize = 300;
//         this.fileName = "";
//         this.currentBubbleId = -1;
//         this.detectionParams = {};
//         this.originalParams = {};
//         this.combineMode = false;
//         this.mergeLabel = this.vari[0].MERGE;
//         this.bubblesToCombine = [];
//         this.autoScans = [];
//         this.initDetectionParams();
//         this.showAllListItem = false;
//         this.transform = {};
//         this.cornerScale = .06;
//         this.panRectangleCommand = null;
//         this.charDimensionsList = [];
//         this.currentBubbleRecord = null;
//         this.currentBubbleRow = {};
//         this.stage = null;
//         this.panStage = null;
//         this.activeBubbleColor = "#E50000";
//         this.acceptedBubbleColor = "#5B9618";
//         this.combiningBubbleColor = "#0000E5";
//         this.selectedBubbleColor = "#828282";
//         this.bubbleTextFont =  "18px Arial";
//         this.bubbleHeaderTextFont =  "16px Arial";
//         this.bubbleTextColor =  "#FFFFFF";
//         this.originalCanvas = document.getElementById("original") ;
//         this.namePlateCanvas = document.getElementById("namePlate");
//         this.minResolutionWidth = 1024;
//         this.minResolutionHeight = 768;
//         this.xAxisStartLetter = "1";
//         this.yAxisStartLetter = "A";
//         this.textDetectAreaPadding = 7;
//         this.bubbleRadius = 15;
//         this.currentZoomScale = 0.5;
//         this.bubbleSizeZoomThreshold = 0.7;
//         this.headerBubbleTextDistance = 20;
//         this.autoScanActiveColor = "#00ff00";
//         this.autoScanStopColor = "#ff0000";
//         this.autoScanActiveLabel = "AUTO_SCAN";
//         this.autoScanStopLabel = "STOP_SCAN";
//         this.clickedX = 0;
//         this.clickedY = 0;
//         this.bubbleClicked = false;
//         this.selectionButtonActiveColor = "#e2e2e2";
//         this.selectionButtonInactiveColor = "#f2f2f2";
//         this.selectDragStarted = false;
//         this.selectPressedUpOnce = false;
//         this.selectedBubbles = [];

//         if (!this.pageChanging) {
//             this.bubbleElements = [];
//             this.newBubbleNo = 0;
//             this.domain.bubbleList = [];
//             this.domain.updatedBubbleList = [];
//             this.manualMode = false;
//             this.autoScanOngoing = false;
//             this.manualScanLabel = this.getVariMessage("MANUAL_MODE");
//             this.autoScanLabel = this.getVariMessage(this.autoScanActiveLabel);
//             this.mappedHeaderList = [];
//             this.selectionMode = false;
//             $("#selectionButton").css("background-color", this.selectionButtonInactiveColor);
//         }
//     }

//     initPanZoom() {
//         this.panZoomInstance = createPanZoom(this.zoomElement, {
//             "bounds":               true,
//             "boundsPadding":        0.1,
//             "maxZoom":              1,
//             "minZoom":              0.25,
//             "initialX":             0,
//             "initialY":             0,
//             "initialZoom":          0.5,
//             "zoomDoubleClickSpeed": 1,
//             "zoomSpeed":            0.050,
//             "beforeMouseDown":      (e) => {
//                 if (this.listElement.style.display != "none") {
//                     this.listElement.style.display = "none";
//                 }
//                 this.clickedX = e.layerX;
//                 this.clickedY = e.layerY;
//                 let ignore = this.manualMode || this.combineMode || this.bubbleClicked || this.selectionMode;
//                 return ignore;
//             }
//         });

//         this.panZoomInstance.on('transform', (e) => {
//             let transform = e.getTransform();
//             if (this.panRectangleCommand) {
//                 this.panRectangleCommand.h = (screen.availHeight - 240) * this.cornerScale / transform.scale;
//                 this.panRectangleCommand.w = (screen.availWidth - 240) * this.cornerScale / transform.scale;
//                 this.panRectangleCommand.x = (-transform.x) * this.cornerScale;
//                 this.panRectangleCommand.y = (-transform.y) * this.cornerScale;
//                 this.panStage.update();
//             }

//             if (transform.scale >= this.bubbleSizeZoomThreshold && this.currentZoomScale < this.bubbleSizeZoomThreshold) {
//                 this.bubbleRadius = 9;
//                 this.bubbleTextFont =  "11px Arial";
//                 this.clearBubbles(true);
//                 this.drawBubbles();
//             } else if (transform.scale < this.bubbleSizeZoomThreshold && this.currentZoomScale >= this.bubbleSizeZoomThreshold) {
//                 this.bubbleRadius = 15;
//                 this.bubbleTextFont =  "18px Arial";
//                 this.clearBubbles(true);
//                 this.drawBubbles();
//             }
//             this.currentZoomScale = transform.scale;
//         });
//         this.panZoomInstance.on('panstart', () => {
//             this.showLoadPanel();
//         });
//         this.panZoomInstance.on('panend', () => {
//             this.hideLoadPanel();
//         });
//     }

//     initHeaderDrawer() {
//         this.charManageDrawerView = [];
//         this.headerUiFields();
//         this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.charManageDrawerView ]);
//         this.sortableOptionsHeaderDrawer = {
//             "disabled": true
//         };
//     }

//     setEmptyDataSourceIfNullAndDefaultValues(): void {
//         uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.charManageDrawerView);
//     }

//     initDropDownLists() {
//         this.charManagementRecord.uomTypeList = [
//             {
//                 "id":   "M",
//                 "name": "Metric"
//             },
//             {
//                 "id":   "I",
//                 "name": "Imperial"
//             } ];
//         this.charManagementRecord.siteCodeList = [];
//         this.methodElementArrayList = [
//             {
//                 "id":   "%",
//                 "name": "%-Percent"
//             },
//             {
//                 "id":   "1916",
//                 "name": "1916 - MIL-STD 1916 Sampling Procedure"
//             },
//             {
//                 "id":   "AUTO",
//                 "name": "AUTO - Automatic Sampling Code"
//             },
//             {
//                 "id":   "F",
//                 "name": "F -Fixed Quantity"
//             },
//             {
//                 "id":   "Z14",
//                 "name": "Z14 - ANSI/ASQC Z1.4 Sampling Procedure"
//             } ];
//         this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
//         this.qtyTypeList = [ "", "P", "L" ];
//         this.toleranceTypeList = [
//             {
//                 "id":   "A",
//                 "name": this.getVariMessage("ATTRIBUTE")
//             },
//             {
//                 "id":   "B",
//                 "name": this.getVariMessage("BI_LATETERAL")
//             },
//             {
//                 "id":   "U",
//                 "name": this.getVariMessage("UNILATERAL")
//             },
//             {
//                 "id":   "N",
//                 "name": this.getVariMessage("UNILATERAL_MIN_ONLY")
//             },
//             {
//                 "id":   "X",
//                 "name": this.getVariMessage("UNILATERAL_MAX_ONLY")
//             },
//             {
//                 "id":   "M",
//                 "name": this.getVariMessage("UNILATERAL_MIN_MAX")
//             },
//             {
//                 "id":   "T",
//                 "name": this.getVariMessage("TARGET_ONLY")
//             },
//             {
//                 "id":   "D",
//                 "name": this.getVariMessage("DATA_COLLECTION")
//             },
//             {
//                 "id":   "P",
//                 "name": this.getVariMessage("POSITION")
//             }
//         ];

//         this.charDropDownList = [
//             {
//                 "name":       "Straightness",
//                 "symbol":     "¥",
//                 "fontSymbol": "_",
//             },
//             {
//                 "name":       "Flatness",
//                 "symbol":     "è",
//                 "fontSymbol": "[",
//             },
//             {
//                 "name":       "Circularity",
//                 "symbol":     "£",
//                 "fontSymbol": "{",
//             },
//             {
//                 "name":       "Cylindricity",
//                 "symbol":     "µ",
//                 "fontSymbol": "}",
//             },
//             {
//                 "name":       "Profile: Surface",
//                 "symbol":     "Æ",
//                 "fontSymbol": "~",
//             },
//             {
//                 "name":       "Profile: Line",
//                 "symbol":     "Ç",
//                 "fontSymbol": "!",
//             },
//             {
//                 "name":       "Perpendicularity",
//                 "symbol":     "à",
//                 "fontSymbol": "&",
//             },
//             {
//                 "name":       "Angularity",
//                 "symbol":     "ß",
//                 "fontSymbol": "^"
//             },
//             {
//                 "name":       "Parallelism",
//                 "symbol":     "æ",
//                 "fontSymbol": "*",
//             },
//             {
//                 "name":       "Position",
//                 "symbol":     "È",
//                 "fontSymbol": "#",
//             },
//             {
//                 "name":       "Concentricity",
//                 "symbol":     "Ì",
//                 "fontSymbol": "$",
//             },
//             {
//                 "name":       "Symmetry",
//                 "symbol":     "Ð",
//                 "fontSymbol": "%",
//             },
//             {
//                 "name":       "Runout: Circle",
//                 "symbol":     "Ý",
//                 "fontSymbol": ";",
//             },
//             {
//                 "name":       "Runout: Total",
//                 "symbol":     "Þ",
//                 "fontSymbol": "\\",
//             },
//             {
//                 "name":       "Diameter",
//                 "symbol":     "À",
//                 "fontSymbol": ":",
//             },
//             {
//                 "name":       "Radius",
//                 "symbol":     "R",
//                 "fontSymbol": "R",
//             },
//             {
//                 "name":       "Other",
//                 "symbol":     "",
//                 "fontSymbol": "",
//             }
//         ];

//         this.headerFields = [];

//         this.charManageDrawerView.forEach(fields => {
//             if (fields.id == "partNumberGrid") {
//                 this.headerFields.push({
//                     "id":   "partNumber",
//                     "name": this.getVariMessage("PART_NUMBER")
//                 });
//                 this.headerFields.push({
//                     "id":   "partRevision",
//                     "name": this.getVariMessage("PART_REVISION")
//                 });
//             } else {
//                 this.headerFields.push({
//                     "id":   fields.id,
//                     "name": this.getVariMessage(fields.displayLabelID)
//                 });
//             }
//         });

//         this.headerFields = this.headerFields.concat([
//             {
//                 "id":   "decimalTol",
//                 "name": this.getVariMessage("DECIMAL_TOL")
//             },
//             {
//                 "id":   "decimalTolX",
//                 "name": this.getVariMessage("DECIMAL_TOL_X")
//             },
//             {
//                 "id":   "decimalTolXX",
//                 "name": this.getVariMessage("DECIMAL_TOL_XX")
//             },
//             {
//                 "id":   "decimalTolXXX",
//                 "name": this.getVariMessage("DECIMAL_TOL_XXX")
//             },
//             {
//                 "id":   "angleTol",
//                 "name": this.getVariMessage("ANGLE_TOL")
//             },
//             {
//                 "id":   "angleTolX",
//                 "name": this.getVariMessage("ANGLE_TOL_X")
//             }
//         ]);

//         this.accountabilityValues = [
//             { "label": "", "value": "" },
//             { "label": "A - Acceptance Report", "value": "A" },
//             { "label": "C - Characteristic", "value": "C" },
//             { "label": "F - Functional Test", "value": "F" },
//             { "label": "P - Product", "value": "P" }
//         ];

//         this.sensitivityLevelList = [
//             { "id": "L", "name": this.getVariMessage("LOW") },
//             { "id": "M", "name": this.getVariMessage("MEDIUM") },
//             { "id": "H", "name": this.getVariMessage("HIGH") }
//         ];

//         if (this.domain.currentSelectedRecord) {
//             this.charManagementStatus = this.getCharManagementStatus();
//         }
//     }

//     initDetectionParams() {
//         this.autoScanDetectionParams = {
//             //populating autoScanDetectionParams from system properties
//             "whiteSpaceParam":       lodash.get(this.vari[0], 'autoScanDetectionParams.WHITE_SPACE_PARAM', 20),
//             "maxFontLineWidthParam": lodash.get(this.vari[0], 'autoScanDetectionParams.MAX_FONTLINE_WIDTH_PARAM', 10),
//             "minTextWidthParam":     lodash.get(this.vari[0], 'autoScanDetectionParams.MIN_TEXT_WIDTH_PARAM', 40),
//             "greyScaleParam":        this.getGreyScaleValueForAutoScan()
//         };
//         this.nameplateDetectionParams = {
//             "whiteSpaceParam":       25,
//             "maxFontLineWidthParam": 20,
//             "minTextWidthParam":     20,
//             "greyScaleParam":        100
//         };
//         this.drawingSegmentsDetectionParams = {
//             "whiteSpaceParam":       18,
//             "maxFontLineWidthParam": 20,
//             "minTextWidthParam":     20,
//             "greyScaleParam":        150
//         };
//     }

//     getAdditionalDropdownValues() {
//         this.getAqlSampleListByPlanCode();
//         this.loadDescriptionListsData();
//         this.validateSupplierAndGetSiteCodes();
//     }

//     enableStageSelection() {
//         if (this.stage) {
//             this.stage.preventSelection  = false;
//         }
//         if (this.panStage) {
//             this.panStage.preventSelection  = false;
//         }
//     }

//     disableStageSelection() {
//         if (this.stage) {
//             this.stage.preventSelection  = true;
//         }
//         if (this.panStage) {
//             this.panStage.preventSelection  = true;
//         }
//     }

//     prepareEaselCanvas() {
//         let self = this;
//         let stageCanvas = document.getElementById('demoCanvas') as HTMLCanvasElement;
//         stageCanvas.height = self.originalCanvas.height;
//         stageCanvas.width = self.originalCanvas.width;

//         self.fileLoaded = true;

//         self.stage = new createjs.Stage("demoCanvas");
//         self.stage.enableDOMEvents(true);
//         let bitmap = new createjs.Bitmap(self.originalCanvas);
//         self.stage.addChild(bitmap);

//         let x, y, width, height, selectCommand;
//         let rectangle;

//         bitmap.on("mousedown", (event) => {
//             if (event.nativeEvent.button == 0) {
//                 if (self.listElement.style.display != "none") {
//                     self.listElement.style.display = "none";
//                 }
//                 if (self.manualMode || (self.selectionMode && !self.selectPressedUpOnce)) {
//                     x = event.stageX;
//                     y = event.stageY;
//                     self.selectDragStarted = true;
//                     rectangle = new createjs.Shape();
//                     selectCommand = self.prepareNewRectangle(rectangle, x - 1, y - 1, 1, 1);
//                 }
//             }
//         });

//         bitmap.on('pressmove', (event) => {
//             if (self.manualMode || self.selectDragStarted) {
//                 width = event.stageX - x;
//                 height = event.stageY - y;
//                 selectCommand.h = height;
//                 selectCommand.w  = width;
//                 self.stage.update();
//             }
//         });

//         self.stage.on('stagemousemove', (event) => {
//             if (self.selectPressedUpOnce && selectCommand) {
//                 width = event.stageX - x;
//                 height = event.stageY - y;
//                 selectCommand.h = height;
//                 selectCommand.w  = width;
//                 self.stage.update();
//             }
//         });

//         bitmap.on('pressup', (event) => {
//             if (this.partNumPartRevModalOpen) {
//                 this.hidePartNumPartRevModal();
//             }
//             if (this.charDimensionPaneVisible) {
//                 this.closeCharDimensionPane();
//             }
//             if (event.nativeEvent.button == 2 && !this.charDimensionPaneVisible) {
//                 this.showAllListItem = false;
//                 this.displayRightClickMenu();
//             }
//             if (this.manualMode) {
//                 if (Math.abs(width) > 5 || Math.abs(height) > 5) {
//                     this.cropAndDetect(x, y, height, width, rectangle, selectCommand);
//                 } else {
//                     this.removeRectangle(rectangle);
//                 }
//             }
//             if (this.selectionMode) {
//                 if (this.selectPressedUpOnce || this.checkDragged(width, height)) {
//                     this.selectPressedUpOnce = false;
//                     if (Math.abs(width) > 15 || Math.abs(height) > 15) {
//                         this.selectBubbles(x, y, height, width);
//                     }
//                     selectCommand = null;
//                     this.removeRectangle(rectangle);
//                 } else {
//                     this.selectPressedUpOnce = true;
//                 }
//                 this.selectDragStarted = false;
//             }

//             width = 0;
//             height = 0;
//         });

//         self.stage.update();
//         self.loadBubbles();
//     }



//     cropAndDetect(x, y, height, width, rectangle, selectCommand) {
//         let scan = {};
//         if (!x && this.autoScans.length > 0) {
//             scan = this.autoScans.shift();
//             x = scan.x;
//             y = scan.y;
//             height = scan.height;
//             width = scan.width;
//         }
//         if (!x) {
//             this.stopAutoScan(false);
//             this.scopeApply();
//             return;
//         }
//         x = width >= 0 ? x : x + width;
//         y = height >= 0 ? y : y + height;
//         width = Math.abs(width);
//         height = Math.abs(height);
//         this.cropInBufferCanvas(x, y, height, width, scan.fromNamePlate ? this.namePlateCanvas : this.originalCanvas);

//         this.detectionParams = {
//             "x":             scan.fromNamePlate ? (x / this.namePlateScale) + scan.namePlateX : x,
//             "y":             scan.fromNamePlate ? (y / this.namePlateScale) + scan.namePlateY : y,
//             "circleX":       scan.fromNamePlate ? (x / this.namePlateScale) + scan.namePlateX : x,
//             "height":        scan.fromNamePlate ? height / this.namePlateScale : height,
//             "width":         scan.fromNamePlate ? width / this.namePlateScale : width,
//             "rectangle":     rectangle,
//             "selectCommand": selectCommand,
//             "bubbleState":   "N",
//             "fromNamePlate": scan.fromNamePlate ? true : this.isFromNamePlate(x, y)
//         };

//         this.detect();
//     }

//     detect() {
//         let self = this;
//         let bufferCanvas = document.getElementById('cropped');
//         if (this.manualMode) {
//             this.showLoadPanel();
//         }
//         this.domain.tesseractWorker.recognize(bufferCanvas.toDataURL())
//             .then(({ "data": { text } }) => {
//                 if (text && self.detectingHighestSegments) {
//                     self.updateHighestSeg(self, text);
//                 } else if (text && (!self.autoScanOngoing || text.length > 2) && this.detectionParams.x) {
//                     self.postDetection(text);
//                 } else {
//                     self.removeCurrentRectAndContinue(self);
//                 }
//                 if (this.manualMode) {
//                     this.hideLoadPanel();
//                 }
//             })
//             .catch((error) => {
//                 console.log(error);
//                 self.removeCurrentRectAndContinue(self);
//             });
//     }

//     postDetection(text, loading) {
//         this.removeRectangle(this.detectionParams.rectangle);
//         let newRectangle = new createjs.Shape();
//         this.detectionParams.selectCommand = this.prepareNewRectangle(newRectangle, this.detectionParams.x,
//             this.detectionParams.y, this.detectionParams.height, this.detectionParams.width);
//         if (this.detectionParams.x == 0) {
//             alert("0 params for text: " + text + "\nparams: " + this.detectionParams);
//         }
//         if (!loading && !this.combineMode && !this.selectionMode) {
//             this.checkToleranceText(text);
//             this.initNewBubble(text);
//         } else {
//             this.combineMode = false;
//         }
//         this.createBubble(text, newRectangle);
//     }

//     removeRectangle(rectangle) {
//         if (rectangle) {
//             this.stage.removeChild(rectangle);
//             this.stage.update();
//             rectangle = null;
//         }
//     }

//     createBubble(textVal, rectangle) {
//         let bubbleElement = this.getBubbleElement(this.newBubbleNo);
//         if (!bubbleElement) {
//             bubbleElement = {
//                 'id':          this.newBubbleNo,
//                 'value':       textVal,
//                 'location':    this.detectionParams,
//                 'rStatus':     'A',
//                 'bubbleState': this.detectionParams.bubbleState,
//                 'pageNo':      this.currentPage
//             };
//             this.bubbleElements.push(bubbleElement);
//         }

//         bubbleElement.rectangle = rectangle;
//         this.prepareBubbleContainer(bubbleElement);

//         this.detectionParams = {};

//         if (this.autoScans.length > 0)  {
//             if (!this.autoScanOngoing) {
//                 this.autoScans = [];
//             } else {
//                 this.cropAndDetect();
//             }
//         } else if (this.autoScanOngoing) {
//             this.stopAutoScan(false);
//             this.scopeApply();
//         } else {
//             this.scopeApply();
//         }
//     }

//     loadFile(self) {
//         if (self.domain.fileRef && self.domain.fileRef.name.endsWith("pdf")) {
//             let fileReader = new FileReader();
//             fileReader.onload = function() {
//                 let typedarray = new Uint8Array(this.result);
//                 self.renderPdf(typedarray);
//             };
//             fileReader.readAsArrayBuffer(self.domain.fileRef);
//         } else if (self.domain.fileRef) {
//             self.renderImage(window.URL.createObjectURL(self.domain.fileRef));
//         }
//     }

//     renderImage(url) {
//         let self = this;
//         this.showLoadPanel();
//         let image = new Image();
//         let originalContext = self.originalCanvas.getContext('2d');
//         image.onload = function() {
//             if (self.checkMinResolution(image.height, image.width)) {
//                 return;
//             }
//             self.totalPage = 1;
//             self.setScale(image.width);

//             self.originalCanvas.height = image.height;
//             self.originalCanvas.width = image.width;
//             originalContext.drawImage(image, 0, 0, self.originalCanvas.width, self.originalCanvas.height);

//             self.updatePage(1);
//             self.initPanCanvas();
//             self.prepareEaselCanvas();
//             if (self.domain.newRecord && !self.domain.segmentsDetected) {
//                 self.getHighestSegments();
//             }
//         };
//         image.src = url;
//     }

//     renderPdf(typedarray) {
//         let self = this;

//         let pdfjsLib = window['pdfjs-dist/build/pdf'];
//         pdfjsLib.GlobalWorkerOptions.workerSrc = './scripts/pdf.worker.min.js';

//         let loadingTask = pdfjsLib.getDocument(typedarray);
//         loadingTask.promise.then((pdf) => {
//             console.log('PDF loaded');
//             self.totalPage = pdf.numPages;
//             self.pdf = pdf;
//             self.loadPage(1);
//         }, function (reason) {
//             console.error(reason);
//         });
//     }

//     reset() {
//         this.panStage.clear();
//         this.stage.clear();
//         this.initBubbleCanvas();
//         this.fileLoaded = false;
//         let canvas = document.getElementById("demoCanvas");
//         const ctx1 = canvas.getContext('2d');
//         $("#demoCanvas").off();
//         ctx1.clearRect(0, 0, canvas.width, canvas.height);
//         canvas = document.getElementById("cropped");
//         const ctx2 = canvas.getContext('2d');
//         $("#canvas").off();
//         ctx2.clearRect(0, 0, canvas.width, canvas.height);
//         canvas = document.getElementById("original");
//         const ctx3 = canvas.getContext('2d');
//         $("#original").off();
//         ctx3.clearRect(0, 0, canvas.width, canvas.height);
//         canvas = document.getElementById("cornerPan");
//         const ctx4 = canvas.getContext('2d');
//         $("#cornerPan").off();
//         ctx4.clearRect(0, 0, canvas.width, canvas.height);
//     }

//     prepareText(textData, bx, by, color, font) {
//         let textHandler = function (text) {
//             text.textAlign = 'center';
//             text.textBaseline = "middle";
//             text.x = bx;
//             text.y = by;
//         };
//         let text = new createjs.Text();
//         text.text = textData;
//         text.color = color;
//         text.font = font;
//         textHandler.apply(this, [ text ]);
//         return text;
//     }

//     autoScan(pageChanged) {
//         let self = this;
//         if (this.autoScanOngoing && !pageChanged) {
//             this.stopAutoScan(true);
//             return;
//         }
//         if (!pageChanged) {
//             if (this.bubbleElements && this.bubbleElements.length > 0) {
//                 this.removeAllBubbles();
//             }
//             this.autoScanOngoing = true;
//             this.showHideAutoScanPrompt(false);
//             if (this.currentPage != 1) {
//                 this.currentPage = 2;
//                 this.prevPage();
//                 return;
//             }
//         }

//         this.imageToAutoScan.load(self.originalCanvas.toDataURL('image/png'), function() {
//             let segments = self.imageToAutoScanLoaded(self.autoScanDetectionParams);
//             self.cropAndScanNamePlate(segments);
//         });
//     }

//     imageToAutoScanLoaded(textSegmentDetectionParams) {
//         return Marvin.findTextRegions(this.imageToAutoScan, textSegmentDetectionParams.whiteSpaceParam, textSegmentDetectionParams.maxFontLineWidthParam,
//             textSegmentDetectionParams.minTextWidthParam, textSegmentDetectionParams.greyScaleParam);
//     }

//     prepareSegments(segments) {
//         if (this.autoScans.length > 0) {
//             return;
//         }
//         for (let seg of segments) {
//             if (seg.height >= 12 && seg.height < 100) {
//                 let newSeg = {
//                     "x":             seg.x1 - 3,
//                     "y":             seg.y1 - 3,
//                     "height":        seg.height + 5,
//                     "width":         seg.width - 3,
//                     "rectangle":     null,
//                     "selectCommand": null,
//                     "fromNamePlate": seg.fromNamePlate ? true : false,
//                     "namePlateX":    seg.namePlateX,
//                     "namePlateY":    seg.namePlateY
//                 };
//                 let merged = false;
//                 for (let j in this.autoScans) {
//                     let existingSeg = this.autoScans[j];
//                     if ((existingSeg.fromNamePlate == newSeg.fromNamePlate) &&
//                         this.checkIfOverlap(existingSeg, newSeg)) {
//                         this.mergeTwoSegments(existingSeg, newSeg);
//                         merged = true;
//                         break;
//                     }
//                 }
//                 if (!merged) {
//                     this.autoScans.push(newSeg);
//                 }
//             }
//         }
//         this.cropAndDetect();
//     }

//     checkIfOverlap(segA, segB) {
//         let aLeftOfB = (segA.x + segA.width) < segB.x;
//         let bLeftOfA = (segB.x + segB.width) < segA.x;
//         let aTopOfB = (segA.y + segA.height) < segB.y;
//         let bTopOfA = (segB.y + segB.height) < segA.y;
//         return !(aLeftOfB || bLeftOfA || aTopOfB || bTopOfA);
//     }

//     combineBubbles() {
//         if (this.selectionMode) {
//             this.bubblesToCombine = this.selectedBubbles.map(b => b.id);
//         }
//         this.bubblesToCombine.sort(function(a, b) {
//             return b - a;
//         });
//         let combinedText = "";
//         let bubble = this.getBubbleElement(this.bubblesToCombine[0]);
//         let combinedX = bubble.location.x;
//         let combinedY = bubble.location.y;
//         let combinedHeight = bubble.location.height;
//         let combinedWidth = bubble.location.width;
//         let removeList = [];
//         for (let i = 0; i < this.bubblesToCombine.length; i++) {
//             bubble = this.getBubbleElement(this.bubblesToCombine[i]);
//             combinedText = bubble.value + combinedText;
//             let values = this.updateCombinedParams(bubble.location.x, combinedX,
//                 bubble.location.width, combinedWidth);
//             combinedX = values[0];
//             combinedWidth = values[1];
//             values = this.updateCombinedParams(bubble.location.y, combinedY,
//                 bubble.location.height, combinedHeight);
//             combinedY = values[0];
//             combinedHeight = values[1];
//             if (i < this.bubblesToCombine.length - 1) {
//                 removeList.push(bubble);
//             } else {
//                 bubble.rStatus = 'I';
//                 this.stage.removeChild(bubble.rectangle);
//                 this.stage.removeChild(bubble.container);
//                 this.detectionParams = {
//                     "x":             combinedX,
//                     "y":             combinedY,
//                     "circleX":       combinedX,
//                     "height":        combinedHeight,
//                     "width":         combinedWidth,
//                     "rectangle":     null,
//                     "selectCommand": null,
//                     "bubbleState":   "N"
//                 };
//                 this.newBubbleNo = bubble.id;
//                 this.bubblesToCombine = [];
//                 this.updateCombinedBubble(bubble.id, combinedText);
//                 this.postDetection(combinedText);
//             }
//         }
//         this.removeBubbles(removeList);
//     }

//     updateCombinedParams(bubbleX, combinedX, bubbleW, combinedW) {
//         if (bubbleX < combinedX) {
//             if (bubbleX + bubbleW > combinedX + combinedW) {
//                 return [ bubbleX, bubbleW ];
//             } else {
//                 return [ bubbleX, (combinedX - bubbleX) + combinedW ];
//             }
//         } else {
//             if (bubbleX + bubbleW > combinedX + combinedW) {
//                 return [ combinedX, (bubbleX - combinedX) + bubbleW ];
//             }
//         }
//         return [ combinedX, combinedW ];
//     }

//     changeCombineMode() {
//         if (this.selectionMode) {
//             this.combineBubbles();
//         } else if (this.combineMode) {
//             this.mergeLabel = this.vari[0].MERGE;
//             this.combineBubbles();
//         } else {
//             this.bubbleElements.sort(function(a, b) {
//                 return a.id - b.id;
//             });
//             this.bubblesToCombine.push(this.currentBubbleId);
//             let bubble = this.getBubbleElement(this.currentBubbleId);
//             this.colorCircle(bubble.circle, this.combiningBubbleColor);
//             this.stage.update();
//             this.combineMode = true;
//             this.mergeLabel = this.vari[0].MERGE_ALL_SELECTED;
//         }
//         this.listElement.style.display = "none";
//     }

//     manualScanToggle() {
//         if (this.manualMode) {
//             this.manualMode = false;
//             this.manualScanLabel = this.getVariMessage("MANUAL_MODE");
//         } else {
//             this.manualMode = true;
//             this.manualScanLabel = this.getVariMessage("STOP_MANUAL");
//         }
//     }

//     initPanCanvas() {
//         let self = this;
//         let panCanvas = document.getElementById('cornerPan');
//         panCanvas.width = self.originalCanvas.width * this.cornerScale;
//         panCanvas.height = self.originalCanvas.height * this.cornerScale;

//         this.panStage = new createjs.Stage("cornerPan");
//         let image = new createjs.Bitmap(self.originalCanvas);
//         image.scaleX = this.cornerScale;
//         image.scaleY = this.cornerScale;
//         this.panStage.addChild(image);

//         let rectangle = new createjs.Shape();
//         rectangle.graphics.beginStroke("black").setStrokeStyle(2);
//         rectangle.graphics.drawRect(0, 0, panCanvas.width, panCanvas.height);
//         this.panStage.addChild(rectangle);

//         let transform = this.panZoomInstance.getTransform();
//         let panRectangle = new createjs.Shape();
//         panRectangle.graphics.beginStroke("#FF7E82").setStrokeStyle(2);
//         let rectHeight = (screen.availHeight - 240) * this.cornerScale / transform.scale;
//         let rectWidth = (screen.availWidth - 240) * this.cornerScale / transform.scale;
//         panRectangle.alpha = .3;
//         panRectangle.graphics.beginFill('#FF7E82');
//         this.panRectangleCommand = panRectangle.graphics.drawRect(0, 0, rectWidth, rectHeight).command;
//         let x, y;

//         const mousedownFunc = function(event) {
//             if (event.nativeEvent.button == 0) {
//                 if (self.listElement.style.display != "none") {
//                     self.listElement.style.display = "none";
//                 }
//                 x = event.stageX;
//                 y = event.stageY;
//             }
//         };

//         panRectangle.addEventListener('mousedown', mousedownFunc);

//         const pressMoveFunc = function (event) {
//             let width = (event.stageX - x) / self.cornerScale;
//             let height = (event.stageY - y) / self.cornerScale;
//             transform = self.panZoomInstance.getTransform();
//             self.panZoomInstance.smoothMoveTo(transform.x - width, transform.y - height);
//         };

//         panRectangle.addEventListener('pressmove', pressMoveFunc);

//         this.panStage.addChild(panRectangle);
//         this.panStage.update();
//     }

//     headerUiFields() {
//         this.charManageDrawerView = [
//             {
//                 "id":                "drawingNo",
//                 "elementType":       "input",
//                 "displayLabelID":    "DRAWING_NO",
//                 "drawRedBorder":     true,
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "drawingNo",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         30,
//             },
//             {
//                 "id":                "drawingRev",
//                 "elementType":       "input",
//                 "displayLabelID":    "DRAWING_REV",
//                 "drawRedBorder":     true,
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "drawingRev",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         10,
//             }, {
//                 "id":                   "partNumberGrid",
//                 "elementType":          "tipgrid",
//                 "displayLabelID":       "ASSOCIATED_PART_NUMBERS",
//                 "isVisible":            true,
//                 "isReadOnly":           false,
//                 "dataSourceName":       "partNumberHeaderInfo",
//                 "bindValue":            "partNumberList",
//                 "isDeleteEnabled":      true,
//                 "isAddEnabled":         true,
//                 "addClickEventName":    "insertHeaderPartNumber",
//                 "deleteClickEventName": "deleteHeaderPartNumber",
//                 "gridConfig":           this.partNumberHeaderGridConfig,
//                 "gridContainer":        this.partNumberHeaderGridContainer,
//                 "isRequired":           true
//             },
//             {
//                 "id":                "supplier",
//                 "elementType":       "searchableinput",
//                 "displayLabelID":    "SUPPLIER",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "ngClickEventName":  "openSupplierFindForm",
//                 "bindValue":         "supplier",
//                 "ngChangeEventName": "supplierUpdated",
//                 "maxlength":         30,
//             },
//             {
//                 "id":                "siteCode",
//                 "elementType":       "dropdown",
//                 "displayLabelID":    "SITE_CODE",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "siteCode",
//                 "ngChangeEventName": "dataModified",
//                 "dropdownselection": "siteCodeList",
//             },
//             {
//                 "id":                "customerNumber",
//                 "elementType":       "searchableinput",
//                 "displayLabelID":    "CUSTOMER",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "customerNumber",
//                 "ngClickEventName":  "openCustomerFindForm",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         30,
//             },
//             {
//                 "id":                "manufacturer",
//                 "elementType":       "searchableinput",
//                 "displayLabelID":    "MANUFACTURER",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "manufacturer",
//                 "ngClickEventName":  "openManufacturerFindForm",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         25,
//             },
//             {
//                 "id":                "poNumber",
//                 "elementType":       "searchableinput",
//                 "displayLabelID":    "PO_NUMBER",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "poNumber",
//                 "ngClickEventName":  "insertPoNumber",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         20,
//             },
//             {
//                 "id":                "poLine",
//                 "elementType":       "number",
//                 "displayLabelID":    "PO_LINE",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "poLine",
//                 "ngChangeEventName": "dataModified",
//                 "integerLen":        10,
//                 "floatLen":          0
//             },
//             {
//                 "id":                "operationCode",
//                 "elementType":       "searchableinput",
//                 "displayLabelID":    "OPERATION_CODE",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "operationCode",
//                 "ngClickEventName":  "openOperationFindForm",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         15,
//             },
//             {
//                 "id":                "stepOrder",
//                 "elementType":       "number",
//                 "displayLabelID":    "STEP_ORDER",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "stepOrder",
//                 "ngChangeEventName": "dataModified",
//                 "integerLen":        10,
//                 "floatLen":          0
//             },
//             {
//                 "id":                "stepOrderSub",
//                 "elementType":       "number",
//                 "displayLabelID":    "SUB_STEP_ORDER",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "stepOrderSub",
//                 "ngChangeEventName": "dataModified",
//                 "integerLen":        10,
//                 "floatLen":          0
//             },
//             {
//                 "id":                "processCode",
//                 "elementType":       "searchableinput",
//                 "displayLabelID":    "PROCESS_CODE",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "processCode",
//                 "ngClickEventName":  "openProcessCodeFindForm",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         20,
//             },
//             {
//                 "id":                "critStatus",
//                 "elementType":       "input",
//                 "displayLabelID":    "CRITERIA_STATUS",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "critStatus",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         1,
//             },
//             {
//                 "id":                "critDesc",
//                 "elementType":       "textareaForTextSummary",
//                 "displayLabelID":    "DESCRIPTION",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "critDesc",
//                 "ngChangeEventName": "dataModified",
//                 "zoomMemoEventName": "openZoomMemoForm",
//                 "maxlength":         30,
//             },
//             {
//                 "id":                "uomType",
//                 "elementType":       "dropdownExtended",
//                 "displayLabelID":    "UOM_TYPE",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "uomType",
//                 "ngChangeEventName": "dataModified",
//                 "dropdownselection": "uomTypeList",
//             },
//             {
//                 "id":                "units2",
//                 "elementType":       "input",
//                 "displayLabelID":    "UOM",
//                 "isVisible":         true,
//                 "isReadOnly":        false,
//                 "dataSourceName":    "charManagementRecord",
//                 "bindValue":         "units2",
//                 "ngChangeEventName": "dataModified",
//                 "maxlength":         4
//             }
//         ];
//     }

//     sensitivityLevelModified() {
//         this.dataModified();
//         this.initDetectionParams();
//     }

//     openZoomMemoForm(element) {
//         this.zoomElement = element;
//         angular.element("#zoomMemo").modal("show");
//         openZoomMemoForm(this);
//     }

//     default() {
//         angular.element("#defaultPopUpModal").modal("show");
//     }

//     dataModified() {
//         this.checkHeaderChanged();
//         this.domain.recordEdited = true;
//     }

//     insertHeaderPartNumber() {
//         openPartNumberFindForm(this, false);
//     }

//     deleteHeaderPartNumber() {
//         if (getGridInstance(this.partNumberHeaderGridContainer)) {
//             const rows = gridGetSelectedRowsDataAll(this.partNumberHeaderGridContainer);
//             if (rows && rows.length > 0) {
//                 const partNumberList = this.partNumberHeaderInfo.partNumberList;
//                 const partToDelete = rows[0];
//                 const index = partNumberList.findIndex(part => part.gCharMngmntPartNumRelPk == partToDelete.gCharMngmntPartNumRelPk);
//                 if (index >= 0) {
//                     if (this.isThePartNumberAssociatedToAcceptedBubbles(partToDelete)) {
//                         let message = this.getVariMessage("PART_NUMBER_DELETE_WARNING_FOR_ACCEPTED_BUBBLES");
//                         this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
//                             .then(response => {
//                                 if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
//                                     partNumberList.splice(index, 1);
//                                     this.updateHeaderInfo(partToDelete);
//                                 }
//                             });
//                     } else {
//                         this.messageDialogBoxService.show(this.getVariMessage("ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
//                             .then(res => {
//                                 if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
//                                     partNumberList.splice(index, 1);
//                                     this.updateHeaderInfo(partToDelete);
//                                 }
//                             });
//                     }
//                 }
//             } else {
//                 this.showWarningMessage("SELECT_A_RECORD");
//             }
//         }
//     }

//     partNumberFindFormGridClickOK(selectedRows) {
//         angular.element('#partNumberQuery').modal('hide');
//         if (selectedRows && selectedRows.length > 0) {
//             this.validateHeaderPartNumbersAndAdd(selectedRows);
//         }
//     }

//     validateHeaderPartNumbersAndAdd(partNumbers) {
//         const commonParts = lodash.intersection(this.partNumberHeaderInfo.partNumberList.map(r=>r.partNumber),
//             partNumbers.map(r => r.partNumber));
//         if (commonParts.length > 0) {
//             this.showWarningMessage("DUPLICATE_PART_NUMBER_REL_EXIST");
//             return [];
//         }
//         const newIds = partNumbers.map(part => {
//             part.partRevision = this.checkIgnorePartRev() ? this.getSubstPartRev(this.charManagementRecord.inspectionType) : part.partRevision;
//             return this.addPartNumberToHeader(part);
//         });
//         this.headerPartNumberRelationGridUpdated();
//         return newIds;
//     }

//     addPartNumberToHeader({ partNumber, partRevision }) {
//         const id = this.getNegativeIndex();
//         this.partNumberHeaderInfo.partNumberList.push({
//             partNumber,
//             partRevision,
//             "gCharManagementPk":       this.charManagementRecord.gCharManagementPk,
//             "businessUnit":            this.charManagementRecord.businessUnit,
//             "gCharMngmntPartNumRelPk": id
//         });
//         return id;
//     }

//     openProcessCodeFindForm() {
//         this.domain.findFormLoaded.processCode = true;
//         setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
//             angular.element('#processCodeQuery').modal('show');
//             openProcessCodeFindForm(this);
//         }, 0);
//     }

//     processCodeFindFormGridClickOK(selectedRow) {
//         angular.element('#processCodeQuery').modal('hide');
//         this.charManagementRecord.processCode = selectedRow[0].processCode;
//         this.dataModified();
//     }

//     openOperationFindForm() {
//         this.domain.findFormLoaded.operation = true;
//         setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
//             let findFormParams = {};
//             openOperationFindForm(this, findFormParams);
//             angular.element('#OperationFind').modal('show');
//         }, 0);
//     }

//     selectOperationFind(selectedRow) {
//         angular.element('#OperationFind').modal('hide');
//         if (selectedRow && selectedRow[0]) {
//             this.charManagementRecord.operationCode = selectedRow[0].operationCode;
//             this.dataModified();
//         }
//     }

//     insertPoNumber() {
//         this.domain.findFormLoaded.poNumber = true;
//         setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
//             angular.element('#poNumberQuery').modal('show');
//             openPoNumberFindForm(this, false);
//         }, 0);
//     }

//     poNumberFindFormGridClickOK(selectedRow) {
//         angular.element('#poNumberQuery').modal('hide');
//         this.charManagementRecord.poNumber = selectedRow[0].poNumber;
//         this.charManagementRecord.poLine = selectedRow[0].poLine;
//         this.dataModified();
//     }

//     openManufacturerFindForm() {
//         this.domain.findFormLoaded.manufacturer = true;
//         setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
//             angular.element('#manufacturerQuery').modal('show');
//             openManufacturerFindForm(this);
//         }, 0);
//     }

//     manufacturerFindFormGridClickOK(selectedRow) {
//         angular.element('#manufacturerQuery').modal('hide');
//         this.charManagementRecord.manufacturer = selectedRow[0].manufacturer;
//     }

//     openCustomerFindForm() {
//         this.domain.findFormLoaded.customer = true;
//         setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
//             angular.element('#customerQuery').modal('show');
//             openCustomerFindForm(this);
//         }, 0);
//     }

//     customerFindFormGridClickOK(selectedRow) {
//         angular.element('#customerQuery').modal('hide');
//         this.charManagementRecord.customerNumber = selectedRow[0].customer;
//         this.dataModified();
//     }

//     openSupplierFindForm() {
//         this.domain.findFormLoaded.supplier = true;
//         setTimeout(() => {
//             angular.element('#supplierQuery').modal('show');
//             openSupplierFindForm(this);
//         }, 0);
//     }

//     supplierFindFormGridClickOK(supplierRowData) {
//         this.supplierUpdated();
//         this.charManagementRecord.supplier = supplierRowData.supplierNumber;
//         if (supplierRowData && supplierRowData.siteCode) {
//             this.charManagementRecord.siteCode = supplierRowData.siteCode;
//         }
//     }

//     loadDrawingFile() {
//         let self = this;
//         if (!this.objectIsEmpty(this.charManagementRecord) && this.charManagementRecord.gCharManagementPk) {
//             if (this.charManagementRecord.xAxisSegmentStart && this.charManagementRecord.xAxisSegmentEnd
//                 && this.charManagementRecord.yAxisSegmentStart && this.charManagementRecord.yAxisSegmentEnd) {
//                 this.xAxisSegCnt = Math.abs(this.charManagementRecord.xAxisSegmentStart - this.charManagementRecord.xAxisSegmentEnd) + 1;
//                 this.yAxisSegCnt = Math.abs(this.charManagementRecord.yAxisSegmentStart.charCodeAt(0)
//                                     - this.charManagementRecord.yAxisSegmentEnd.charCodeAt(0)) + 1;
//             }

//             let params = {
//                 "charManagementPk": this.charManagementRecord.gCharManagementPk,
//                 "businessUnit":     this.charManagementRecord.businessUnit
//             };
//             this.dataService.getCharManagementDrawingFile(params)
//                 .then(response => {
//                     if (response.message) {
//                         self.showWarningMessage(data.message);
//                     } else {
//                         if (response.data) {
//                             let typedarray = new Uint8Array(response.data);
//                             if (this.charManagementRecord.fileName.endsWith("pdf")) {
//                                 self.renderPdf(typedarray);
//                             } else {
//                                 var blob = new Blob( [ typedarray ], { "type": "image/jpeg" } );
//                                 self.renderImage(URL.createObjectURL( blob ));
//                             }
//                         }
//                     }
//                 });
//         }
//     }

//     loadBubbles() {
//         let self = this;
//         if (!this.objectIsEmpty(this.charManagementRecord)
//             && this.charManagementRecord.gCharManagementPk && !this.pageChanging && !this.toggledOverlay) {
//             let params = {
//                 "charManagementPk": this.charManagementRecord.gCharManagementPk,
//                 "businessUnit":     this.charManagementRecord.businessUnit
//             };
//             this.charManagementFormViewService.getCharManagementBubbles(params)
//                 .then(data => {
//                     if (data.message) {
//                         self.showWarningMessage(data.message);
//                         this.hideLoadPanel();
//                     } else {
//                         if (data.bubblesList && data.bubblesList.length > 0) {
//                             self.domain.bubbleList = data.bubblesList;
//                             self.drawBubbles();
//                             this.convertBubbleAdditionalPropertiesToObj();
//                         }
//                         this.hideLoadPanel();
//                         if (this.domain.exporting) {
//                             this.exportDrawing();
//                         }
//                     }
//                 });
//         } else if (this.pageChanging) {
//             this.hideLoadPanel();
//             this.drawBubbles();
//             if (this.autoScanOngoing) {
//                 this.autoScan(this.pageChanging);
//             }
//             this.pageChanging = false;
//             if (this.domain.exporting) {
//                 this.exportCurrentPage();
//             }
//         } else if (!this.domain.newRecord) {
//             this.hideLoadPanel();
//         }
//     }

//     supplierUpdated() {
//         this.charManagementRecord.siteCodeList = [];
//         if (this.userData.restrictSupplier) {
//             this.charManagementRecord.siteCodeList = this.charManagementRecord.supplier ? this.charManagementRecord.supplier : [];
//             this.charManagementRecord.siteCodeList.sort();
//         } else {
//             this.validateSupplierAndGetSiteCodes();
//         }
//         this.dataModified();
//     }

//     validateSupplierAndGetSiteCodes() {
//         let self = this;
//         if (this.charManagementRecord && this.charManagementRecord.supplier) {
//             let params = {
//                 "businessUnit": this.userData.businessUnit,
//                 "supplier":     this.charManagementRecord.supplier
//             };
//             this.charManagementFormViewService.validateSupplier(params).then(data => {
//                 self.charManagementRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
//                 self.charManagementRecord.siteCodeList.sort();
//             });
//         }
//     }

//     getAqlSampleListByPlanCode() {
//         let self = this;
//         if (this.charManagementRecord && this.charManagementRecord.planCode && this.charManagementRecord.businessUnit) {
//             let params = {
//                 "businessUnit": this.charManagementRecord.businessUnit,
//                 "planCode":     this.charManagementRecord.planCode
//             };
//             this.charManagementFormViewService.getAqlSampleList(params).then(data =>{
//                 if (data.message) {
//                     self.showWarningMessage(data.message);
//                 } else {
//                     let initAqlArrayList = [];
//                     for (let item of data.aqlSampleList) {
//                         if (initAqlArrayList.indexOf(item.aql) == -1) {
//                             initAqlArrayList.push(item.aql);
//                         }
//                     }
//                     let index = 0;
//                     this.aqlArrayList = [];
//                     for (let item of initAqlArrayList) {
//                         this.aqlArrayList.push({
//                             "aql":   item,
//                             "order": index++
//                         });
//                     }
//                 }
//             } );
//         }
//     }

//     methodChanged() {
//         this.poplulateListsByPlanCode();
//         this.dataModified();
//     }

//     poplulateListsByPlanCode() {
//         this.getAqlSampleListByPlanCode();
//         let tempArray = this.levelList.filter(item => item.planCode == this.charManagementRecord.planCode);
//         this.levelElementArrayList = [];
//         this.generateElementArrayFromObjects(tempArray, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
//     }

//     loadDescriptionListsData() {
//         let self = this;
//         this.classCodeElementArrayList = [];
//         this.classCodeList = [];
//         this.levelList = [];
//         let params = {
//             "appliesToModule": ((this.charManagementRecord && this.charManagementRecord.inspectionType) ? this.charManagementRecord.inspectionType : "IR")
//         };
//         this.charManagementFormViewService.getDescriptionListsData(params).then(data =>{
//             if (data.message) {
//                 self.showWarningMessage(data.message);
//             } else {
//                 self.classCodeList = data.classCodeList;
//                 self.levelList = data.inspectionLevelList;
//                 self.generateElementArrayFromObjects( self.classCodeList, self.classCodeElementArrayList, "classification", "description" );
//                 if (self.charManagementRecord && self.charManagementRecord.planCode) {
//                     self.poplulateListsByPlanCode();
//                 }
//             }
//         } );
//     }

//     generateElementArrayFromObjects(objectArrayToBeConverted, resultElementArrayList, fieldName, fieldDesc, includeBlank = true) {
//         if (objectArrayToBeConverted) {
//             if (fieldDesc) {
//                 resultElementArrayList.length = 0;
//                 if (includeBlank) {
//                     resultElementArrayList.push({ "value": '', "label": '' });
//                 }
//                 for (let i = 0; i < objectArrayToBeConverted.length; i++ ) {
//                     resultElementArrayList.push( {
//                         "value": objectArrayToBeConverted[i][fieldName],
//                         "label": objectArrayToBeConverted[i][fieldName] + ' - ' + objectArrayToBeConverted[i][fieldDesc]
//                     });
//                 }
//                 resultElementArrayList.sort((a, b) => (a.label > b.label) ? 1 : -1);
//             } else {
//                 resultElementArrayList.length = 0;
//                 if (includeBlank) {
//                     resultElementArrayList.push("");
//                 }
//                 for (let i = 0; i < objectArrayToBeConverted.length; i++) {
//                     resultElementArrayList.push(objectArrayToBeConverted[i][fieldName]);
//                 }
//                 resultElementArrayList.sort();
//             }
//         }
//     }

//     initNewBubble(text) {
//         this.bubbleElements.sort(function(a, b) {
//             return a.id - b.id;
//         });

//         this.newBubbleNo = this.getNewBubbleId();

//         let bubbleLocation = {
//             "x":       this.detectionParams.x,
//             "y":       this.detectionParams.y,
//             "height":  this.detectionParams.height,
//             "width":   this.detectionParams.width,
//             "circleX": this.detectionParams.circleX
//         };
//         let bubble = {
//             "gCharManagementPk":          this.domain.currentSelectedRecord.gCharManagementPk,
//             "bubbleNo":                   this.newBubbleNo,
//             "bubbleLocation":             JSON.stringify(bubbleLocation),
//             "bubbleState":                "N",
//             "bubbleText":                 text,
//             "businessUnit":               this.userData.businessUnit,
//             "rStatus":                    "A",
//             "pageNo":                     this.currentPage,
//             "bubbleAdditionalProperties": this.getDefaultBubbleAdditionalProperties()
//         };
//         this.initCharDimProperties(text, bubble, this.newBubbleNo);
//         this.domain.bubbleList.push(bubble);
//         let clonedBubble = lodash.cloneDeep(bubble);
//         clonedBubble.bubbleAdditionalProperties = JSON.stringify(clonedBubble.bubbleAdditionalProperties);
//         this.domain.updatedBubbleList.push(clonedBubble);
//         this.stage.update();
//         this.dataModified();
//     }

//     drawBubbles() {
//         this.domain.bubbleList.forEach(bubble => {
//             if (bubble.pageNo == this.currentPage && bubble.rStatus == "A") {
//                 this.newBubbleNo = bubble.bubbleNo;
//                 let bubbleLocation = JSON.parse(bubble.bubbleLocation);
//                 this.detectionParams = bubbleLocation;
//                 this.detectionParams.bubbleState = bubble.bubbleState;
//                 this.postDetection(bubble.bubbleText, true);
//             }
//         });
//     }

//     removeBubbles(removeList) {
//         this.listElement.style.display = "none";
//         this.bubbleElements.sort(function(a, b) {
//             return a.id - b.id;
//         });

//         if (!removeList) {
//             removeList = this.selectionMode ? this.selectedBubbles : [ this.getBubbleElement(this.currentBubbleId) ];
//         }

//         removeList.sort(function(a, b) {
//             return a.id - b.id;
//         });

//         let index = this.bubbleElements.findIndex(b => b.id == removeList[0].id && b.rStatus == "A");
//         let newId = this.bubbleElements[index].id;
//         let removeIndexList = [];
//         let acceptedBubbles = [];

//         for (let i = index; i < this.bubbleElements.length; i++) {
//             let bubble = this.bubbleElements[i];
//             let findIndex = removeList.findIndex(b => b.id == bubble.id);
//             if (findIndex > -1 || bubble.rStatus == 'I') {
//                 this.stage.removeChild(bubble.rectangle);
//                 this.stage.removeChild(bubble.container);
//                 removeIndexList.push(i);
//                 this.bubbleUpdated(bubble.id, 0, true);
//             } else if (this.getBubble(bubble.id, this.domain.bubbleList).bubbleState == 'A') {
//                 acceptedBubbles.push(bubble.id);
//             } else {
//                 this.bubbleUpdated(bubble.id, newId, false);
//                 bubble.id = newId;
//                 bubble.text.text = bubble.id;
//                 newId = this.nextNewBubbleId(newId, acceptedBubbles);
//             }
//         }
//         removeIndexList.sort(function(a, b) {
//             return b - a;
//         });
//         removeIndexList.forEach(b => {
//             this.bubbleElements.splice(b, 1);
//         });

//         this.stage.update();
//         this.dataModified();
//         this.scopeApply();
//     }

//     nextNewBubbleId(newId, acceptedBubbles) {
//         newId++;
//         while (acceptedBubbles.includes(newId)) {
//             newId++;
//         }
//         return newId;
//     }

//     bubbleUpdated(id, newId, removed) {
//         let bubbleIndex = this.getBubbleIndex(id, this.domain.bubbleList);
//         if (bubbleIndex > -1) {
//             if (newId > 0) {
//                 this.domain.bubbleList[bubbleIndex].bubbleNo = newId;
//                 this.updateReferenceLocation(this.domain.bubbleList[bubbleIndex]);
//             }
//             if (removed) {
//                 this.domain.bubbleList[bubbleIndex].rStatus = "I";
//                 if (this.domain.bubbleList[bubbleIndex].bubbleType == "H") {
//                     this.removeIfPreviousHeaderExist(this.domain.bubbleList[bubbleIndex].mappedField, false, this.domain.bubbleList[bubbleIndex].mappedFieldRelPk, false);
//                 }
//             }
//             const clonedBubble = lodash.cloneDeep(this.domain.bubbleList[bubbleIndex]);
//             clonedBubble.bubbleAdditionalProperties = JSON.stringify(clonedBubble.bubbleAdditionalProperties);
//             let updatedIndex = this.getBubbleIndex(id, this.domain.updatedBubbleList);
//             if (updatedIndex > -1) {
//                 if (removed && !this.domain.bubbleList[bubbleIndex].gCharMngmntBubblesPk) {
//                     this.domain.updatedBubbleList.splice(updatedIndex, 1);
//                     this.domain.bubbleList.splice(bubbleIndex, 1);
//                 } else if (removed) {
//                     this.domain.updatedBubbleList[updatedIndex].rStatus = "I";
//                 } else {
//                     this.domain.updatedBubbleList[updatedIndex] = clonedBubble;
//                 }
//             } else {
//                 this.domain.updatedBubbleList.push(clonedBubble);
//             }
//         }
//     }

//     updateCombinedBubble(id, text) {
//         let bubbleIndex = this.getBubbleIndex(id, this.domain.bubbleList);
//         if (bubbleIndex > -1) {
//             let bubbleLocation = {
//                 "x":       this.detectionParams.x,
//                 "y":       this.detectionParams.y,
//                 "height":  this.detectionParams.height,
//                 "width":   this.detectionParams.width,
//                 "circleX": this.detectionParams.circleX
//             };
//             this.domain.bubbleList[bubbleIndex].bubbleText = text;
//             this.domain.bubbleList[bubbleIndex].bubbleLocation = JSON.stringify(bubbleLocation);
//             this.domain.bubbleList[bubbleIndex].bubbleAdditionalProperties = this.getDefaultBubbleAdditionalProperties();
//             this.initCharDimProperties(text, this.domain.bubbleList[bubbleIndex], id);
//             const clonedBubble = lodash.cloneDeep(this.domain.bubbleList[bubbleIndex]);
//             clonedBubble.bubbleAdditionalProperties = JSON.stringify(clonedBubble.bubbleAdditionalProperties);
//             let updatedIndex = this.getBubbleIndex(id, this.domain.updatedBubbleList);
//             if (updatedIndex > -1) {
//                 this.domain.updatedBubbleList[updatedIndex] = clonedBubble;
//             } else {
//                 this.domain.updatedBubbleList.push(clonedBubble);
//             }
//             let index = this.bubbleElements.findIndex(b => b.id == id && b.rStatus == 'I');
//             this.bubbleElements.splice(index, 1);
//         }
//     }

//     toggleOverlay() {
//         if (this.toggledOverlay) {
//             this.toggledOverlay = false;
//             if (this.charManagementRecord.gCharManagementPk) {
//                 this.drawBubbles();
//             }
//         } else {
//             this.toggledOverlay = true;
//             this.removeAllBubbles();
//         }
//     }

//     getEditorConfigForStandardDisp() {
//         let self = this;
//         let editorConfig = this.getDefaultHtmlEditorConfig();
//         editorConfig.height = 250;
//         editorConfig.readOnly = 'false';
//         editorConfig.bindingOptions = {
//             "value":    'vm.standardDispoModalValue',
//             "readOnly": 'false',
//             "disabled": 'false'
//         };
//         return editorConfig;
//     }

//     initCharDimProperties(text, bubble, bubbleId) {
//         let textRows = text.split('\n');
//         let charDimList = [];
//         let critRecordList = [];
//         textRows = textRows.filter(row => !this.isNullOrEmptyString(row));
//         let hasMultiple = textRows.length > 1;
//         let index = 1;
//         textRows.forEach(textRow => {
//             let row = textRow.replaceAll(/\s/g, '');
//             if (row.length > 0) {
//                 let datum = this.parseDatum(row);
//                 let referenceLocation = this.getReferenceLocation(bubbleId);
//                 let propertyRow = {
//                     "rowText":            textRow,
//                     "characteristic":     this.parseCharacteristics(row),
//                     "toleranceType":      this.checkMultipleNumeric(row) ? null : "T",
//                     "multi":              this.parseMulti(row),
//                     "valueType":          "V",
//                     "critInstruction":    this.parseNotes(row),
//                     "primary":            datum.length > 0 ? datum[0] : "",
//                     "secondary":          datum.length > 1 ? datum[1] : "",
//                     "tertiary":           datum.length > 2 ? datum[2] : "",
//                     "target":             this.parseTarget(row),
//                     "bilateralTolerance": this.parseTolerance(row),
//                     "accountability":     "C",
//                     "referenceLocation":  referenceLocation,
//                     "critCode":           referenceLocation
//                 };
//                 if (hasMultiple) {
//                     propertyRow.critCode += "." + index;
//                 }
//                 if (propertyRow.characteristic == '#') {
//                     propertyRow.toleranceType = 'P';
//                 }
//                 if (!propertyRow.bilateralTolerance && propertyRow.target) {
//                     this.applyToleranceOnCharDim(propertyRow);
//                 }
//                 charDimList.push(propertyRow);
//                 critRecordList.push(this.initNewCritRecord(propertyRow));
//                 index++;
//             }
//         });
//         bubble.charDimProperties = JSON.stringify(charDimList);
//         bubble.critRecordList = JSON.stringify(critRecordList);
//     }

//     updateCharDimProperties(self, charDimensionList, bubbleRecord) {
//         if (self.charDimEdited) {
//             bubbleRecord = bubbleRecord ? bubbleRecord : self.currentBubbleRecord;
//             self.charDimEdited = false;
//             if (charDimensionList && bubbleRecord) {
//                 bubbleRecord.charDimProperties = JSON.stringify(charDimensionList);
//             } else {
//                 self.charDimensionsList[self.currentBubbleRowIndex] = self.currentBubbleRow;
//                 self.updateCritRecordWithCharDimProperties(self.critRecordList[self.currentBubbleRowIndex], self.currentBubbleRow);
//                 self.currentBubbleRecord.charDimProperties = JSON.stringify(self.charDimensionsList);
//                 self.currentBubbleRecord.critRecordList = JSON.stringify(self.critRecordList);
//             }
//             if (self.charDimTextEdited) {
//                 let updatedText = "";
//                 self.charDimensionsList.forEach(row => {
//                     updatedText += row.rowText + '\n';
//                 });
//                 self.currentBubbleRecord.bubbleText = updatedText;
//                 self.charDimTextEdited = false;
//             }
//             self.bubbleUpdated(bubbleRecord ? bubbleRecord.bubbleNo : self.currentBubbleId, 0, false);
//         }
//     }

//     charDimModified() {
//         this.charDimEdited = true;
//         this.dataModified();
//     }

//     updateCharDim(self, charDimensionList) {
//         self.clearCharDimModal(self);
//         let index = 1;

//         self.charDimHeight = 25;
//         charDimensionList.forEach(row => {
//             self.addTextToCharDim(self, row.rowText, index++);
//         });
//         self.prepareCharDimensionHint(1, charDimensionList.length);
//     }

//     addTextToCharDim(self, text, index) {
//         let html = document.createElement('div');
//         html.id = self.getCharDimensionTextId(index);
//         html.innerHTML = self.prepareGdtSymbol(text);
//         html.contentEditable = this.charDimEnabled;
//         html.style.width =  "300px";
//         html.style.position = "relative";
//         html.style.top = '20px';
//         html.style.left = '20px';
//         html.style.border = "none";
//         html.style.resize = "none";
//         html.readOnly = !this.charDimEnabled;
//         html.oninput = function() {
//             if (self.charDimEnabled) {
//                 let updatedText = self.replaceSpanTags(html.innerHTML);
//                 self.charDimModified();
//                 self.charDimTextEdited = true;
//                 self.parseFromUpdatedText(self, updatedText);
//                 self.scopeApply();
//             }
//         };
//         html.onkeydown = function() {
//             if (!self.charDimEnabled) {
//                 return false;
//             }
//         };
//         html.onclick = function() {
//             if (self.currentBubbleRowIndex != index - 1) {
//                 self.updateCharDimProperties(self);
//                 self.currentBubbleRowIndex = index - 1;
//                 self.currentBubbleRow = self.charDimensionsList[self.currentBubbleRowIndex];
//                 self.prepareCharDimensionHint(index, self.charDimensionsList.length);
//                 self.initiateCritInstructionElement();
//                 self.scopeApply();
//             }
//         };
//         $('#charBody').append(html);
//     }

//     replaceSpanTags(text) {
//         let gdt = [ ":", "~", "!", "#", "$", "%", ">", "<", "?", "]", ";", "\\", "^", "&", "*", "[", "_", "{", "}" ];
//         let subst = [ "À", "Æ", "Ç", "È", "Ì", "Ð", "Ò", "Ñ", "Ù", "¶", "Ý", "Þ", "ß", "à", "æ", "è", "¥", "£", "µ" ];
//         text = text.replace(/<\/?span[^>]*>/g, "");
//         for (let i = 0; i < gdt.length; i++) {
//             if (text.includes(gdt[i])) {
//                 text = text.replaceAll(gdt[i], subst[i]);
//             }
//         }
//         return text;
//     }

//     clearCharDimModal(self) {
//         // self.charDimStage.clear();
//         let charBody = document.getElementById('charBody');
//         while (charBody.childElementCount > 0) {
//             charBody.removeChild(charBody.lastElementChild);
//         }
//     }

//     prepareGdtSymbol(text) {
//         let gdt = [ ":", "~", "!", "#", "$", "%", ">", "<", "?", "]", ";", "\\", "^", "&", "*", "[", "_", "{", "}" ];
//         let subst = [ "À", "Æ", "Ç", "È", "Ì", "Ð", "Ò", "Ñ", "Ù", "¶", "Ý", "Þ", "ß", "à", "æ", "è", "¥", "£", "µ" ];

//         for (let i = 0; i < gdt.length; i++) {
//             if (text.includes(subst[i])) {
//                 text = text.replaceAll(subst[i], "<span class='gdtSymbolSpan'>" + gdt[i] + "</span>");
//             }
//         }
//         return text;
//     }

//     //Finds and returns the first gdt symbol found in the string.
//     parseCharacteristics(text) {
//         // let subst = [ "À", "Æ", "Ç", "È", "Ì", "Ð", "Ò", "Ñ", "Ù", "¶", "Ý", "Þ", "ß", "à", "æ", "è", "¥", "£", "µ" ];
//         for (let i = 0; i < text.length; i++) {
//             let findIndex = this.charDropDownList.findIndex(c => c.symbol == text[i]);
//             if (findIndex > -1) {
//                 if (this.charDropDownList[findIndex].fontSymbol != "R") {
//                     return this.charDropDownList[findIndex].fontSymbol;
//                 }
//             }
//         }
//         return "";
//     }

//     //Finds and returns integer found before or after x/X.
//     //Example: "x2 123.113" will return 2
//     //Example: "ABC 12X 12.12" will return 12
//     parseMulti(text) {
//         let matches = text.match(/((\d+X)|(X\d+))/ig);
//         if (matches && matches.length > 0) {
//             return parseInt(matches[0].match(/\d+/g)[0]);
//         }
//         return 1;
//     }

//     //Finds and returns integer or float found after +-
//     //Example: "x2 +-123.113" will return 123.113
//     //Example: "ABC 12X 10+-.12" will return .12
//     parseTolerance(text) {
//         let matches = text.match(/¶(\d*\.?\d+|\d+)/g);
//         if (matches && matches.length > 0) {
//             return this.getNumericMatches(matches[0])[0];
//         }
//         return "";
//     }

//     //Finds Characters given in last frames of feature control frame
//     //Example: "12|10.121|A|B|C" will return [A, B, C]
//     //Example: "12|10.12 D|A|C" will return [A, C]
//     parseDatum(text) {
//         let subStrList = text.split("|");
//         let datums = [];
//         if (subStrList && subStrList.length > 0) {
//             subStrList.forEach(subStr => {
//                 if (subStr.length === 1 && subStr.match(/[a-z]/ig)) {
//                     datums.push(subStr);
//                 }
//             });
//         }
//         return datums;
//     }

//     //Finds the first number in the string that is not tolerance or multi
//     //Example: "x2 123.113" will return 123.113
//     //Example: "ABC 12X 10+-.12" will return 10
//     parseTarget(text) {
//         let matches = this.getNumericMatches(text);
//         matches = this.filterToleranceMultiValues(text, matches, true);
//         return matches && matches.length > 0 ? matches[0] : "";
//     }

//     // checks if more than one numeric value exists excluding the numeric values that indicates multi.
//     //Example: "x2 123.113" will return 1
//     //Example: "ABC 12X 10+-.12" will return 2
//     checkMultipleNumeric(text) {
//         let matches = this.getNumericMatches(text);
//         matches = this.filterToleranceMultiValues(text, matches, false);
//         return matches && matches.length > 1;
//     }

//     getNumericMatches(text) {
//         return text.match(/(\d*\.?\d+|\d+)/ig);
//     }

//     filterToleranceMultiValues(text, matches, filterTol) {
//         let result = [];
//         if (matches) {
//             for (let match of matches) {
//                 let index = text.indexOf(match);
//                 if (!this.checkPrecedingChar(text, "X", index - 1)
//                     && !this.checkFollowingChar(text, "X", index + match.length)
//                     && (!filterTol || !this.checkPrecedingChar(text, "¶", index - 1)) ) {
//                     result.push(match);
//                 }
//                 text = text.substring(index + match.length + 1);
//             }
//         }
//         return result;
//     }

//     checkPrecedingChar(text, char, index) {
//         return index >= 0 && lodash.toUpper(text[index]) == char;
//     }

//     checkFollowingChar(text, char, index) {
//         return index < text.length && lodash.toUpper(text[index]) == char;
//     }

//     parseNotes(text) {
//         let matches = text.match(/([a-z][a-z]([a-z]|\s)*)/ig);
//         return matches && matches.length > 0 ? matches[0] : "";
//     }

//     parseFromUpdatedText(self, text) {
//         self.currentBubbleRow.rowText = text;
//         text = text.replaceAll(/\s/g, '');
//         self.currentBubbleRow.characteristic = self.parseCharecteristics(text);
//         self.currentBubbleRow.multi = self.parseMulti(text);
//         self.currentBubbleRow.critInstruction = self.parseNotes(text);
//         self.currentBubbleRow.target = self.parseTarget(text);
//         self.currentBubbleRow.bilateralTolerance = self.parseTolerance(text);
//         let datum = this.parseDatum(text);
//         self.currentBubbleRow.primary = datum.length > 0 ? datum[0] : "";
//         self.currentBubbleRow.secondary = datum.length > 1 ? datum[1] : "";
//         self.currentBubbleRow.tertiary = datum.length > 2 ? datum[2] : "";
//     }

//     prepareCharDimensionHint(index, length) {
//         let hintLabel = document.getElementById('dimensionHint');

//         if (hintLabel) {
//             hintLabel.innerHTML = this.getVariMessage("DIMENSION_X_OF_Y").replace("%1%", index).replace("%2%", length);
//         } else {
//             let hintLabel = document.createElement('p');
//             hintLabel.id = 'dimensionHint';
//             hintLabel.innerHTML = this.getVariMessage("DIMENSION_X_OF_Y").replace("%1%", index).replace("%2%", length);
//             hintLabel.style.position = "absolute";
//             hintLabel.style.bottom = '0px';
//             hintLabel.style.right = '35px';
//             hintLabel.style.fontSize = "12px";
//             hintLabel.style.color = "#808080";
//             $('#charBody').append(hintLabel);
//         }
//     }

//     deleteBubble() {
//         this.removeBubbles();
//         this.hideCharDimensionPanel();
//     }

//     bubbleAcceptEdit() {
//         let bubble = this.getBubbleElement(this.currentBubbleId);

//         if (this.charDimEnabled) {
//             this.charDimEdited = true;
//             this.updateCharDimProperties(this);
//             if (this.preAcceptValidations()) {
//                 this.currentBubbleRecord.bubbleState = "A";
//                 this.updateBubbleAdditionalProperties(this.currentBubbleRecord.bubbleState);
//                 this.bubbleUpdated(this.currentBubbleId, 0, false);
//                 if (bubble) {
//                     bubble.bubbleState = "A";
//                     this.colorCircle(bubble.circle, this.acceptedBubbleColor);
//                     this.stage.update();
//                 }
//                 this.dataModified();
//                 this.hideCharDimensionPanel();
//             }
//         } else {
//             this.charDimEnabled = true;
//             this.charDimEdited = true;
//             this.currentBubbleRecord.bubbleState = "N";
//             this.updateBubbleAdditionalProperties(this.currentBubbleRecord.bubbleState);
//             this.acceptEditLabel = this.getVariMessage("ACCEPT");
//             this.bubbleUpdated(this.currentBubbleId, 0, false);
//             if (bubble) {
//                 bubble.bubbleState = "N";
//                 this.colorCircle(bubble.circle, this.activeBubbleColor);
//                 this.stage.update();
//             }
//             this.initiateCritInstructionElement();
//             this.makeCharDimTextEditable();
//             this.dataModified();
//         }
//     }

//     colorCircle(circle, color) {
//         circle.graphics.beginStroke("black").beginFill(color).drawCircle(0, 0, this.bubbleRadius);
//     }

//     showCharDimensionPanel() {
//         this.charDimensionPaneVisible = true;
//         $('#tab_identification').removeClass("col-md-12");
//         $('#charDimensionPane').removeClass("char-dimension-pane");
//         $('#tab_identification').addClass("col-md-8");
//         $('#charDimensionPane').addClass("col-md-4");
//         $('#charDimensionPane').addClass("char-dimension-pane-active");
//         this.scopeApply();
//     }

//     hideCharDimensionPanel() {
//         this.currentBubbleId = -1;
//         this.currentBubbleRecord = null;
//         this.charDimensionsList = [];
//         this.currentBubbleRow = {};
//         this.charDimensionPaneVisible = false;
//         $('#tab_identification').removeClass("col-md-8");
//         $('#charDimensionPane').removeClass("col-md-4");
//         $('#charDimensionPane').removeClass("char-dimension-pane-active");
//         $('#tab_identification').addClass("col-md-12");
//         $('#charDimensionPane').addClass("char-dimension-pane");
//         this.scopeApply();
//     }

//     mapToHeaderField() {
//         let bubble = this.getBubble(this.currentBubbleId, this.domain.bubbleList);
//         if (bubble && bubble.bubbleType == "H") {
//             this.removeIfPreviousHeaderExist(bubble.mappedField, false, bubble.mappedFieldRelPk, false);
//         } else {
//             this.headerToMap = "";
//             angular.element("#mapHeaderModal").modal("show");
//         }
//         this.listElement.style.display = "none";
//     }

//     mapToHeaderOkClicked() {
//         let bubble = this.getBubble(this.currentBubbleId, this.domain.bubbleList);
//         let headerValue = bubble ? bubble.bubbleText.replaceAll("\n", "") : null;
//         if (this.headerToMap && bubble && headerValue) {
//             if (this.headerToMap == 'partNumber') {
//                 this.getPartRevisionForPartNumber(headerValue).then((partRevision) => {
//                     const ids = this.validateHeaderPartNumbersAndAdd([ { "partNumber": headerValue, "partRevision": partRevision } ]);
//                     if (ids.length) {
//                         this.mapBubbleToHeaderAndLink(ids[0]);
//                     }
//                 });
//             } else if (this.headerToMap == 'partRevision') {
//                 this.showPartNumberToMapModal();
//             } else {
//                 this.mapBubbleToHeaderAndLink();
//             }
//         }
//     }

//     mapBubbleToHeaderAndLink(mappedFieldRelPk) {
//         let self = this;
//         let bubble = self.getBubble(self.currentBubbleId, self.domain.bubbleList);
//         let element = self.getBubbleElement(self.currentBubbleId);

//         if (bubble) {
//             let headerValue = bubble.bubbleText.replaceAll("\n", "");
//             if (this.headerToMap.includes("Tol")) {
//                 headerValue = this.parseTarget(headerValue);
//             }

//             this.removeIfPreviousHeaderExist(this.headerToMap, false, bubble.mappedFieldRelPk, false);

//             if (this.headerToMap == "siteCode") {
//                 this.charManagementRecord.siteCodeList.push(headerValue);
//             }
//             if (!this.isPartRelatedHeader(this.headerToMap)) {
//                 this.charManagementRecord[this.headerToMap] = headerValue;
//                 this.mappedHeaderList.push({
//                     "headerField":      this.headerToMap,
//                     "headerValue":      headerValue,
//                     "bubbleNo":         self.currentBubbleId,
//                     "mappedFieldRelPk": mappedFieldRelPk,
//                 });
//             }
//             bubble.bubbleType = "H";
//             bubble.mappedField = this.headerToMap;
//             bubble.mappedFieldRelPk = mappedFieldRelPk;

//             this.bubbleUpdated(bubble.bubbleNo, 0, false);

//             this.prepareBubbleContainer(element);

//             this.dataModified();
//             if (this.headerToMap.includes("Tol")) {
//                 angular.element('#globalTolerancesModal').modal('show');
//             } else {
//                 self.timeout(() => {
//                     $("#openCloseAdminPaneAnchor").trigger("click");
//                 }, 10);
//             }
//         }
//     }

//     drawLinkedIcon(element, x, y) {
//         x = Math.max(x - 2 * this.bubbleRadius, this.bubbleRadius);
//         y = Math.max(y - 2 * this.bubbleRadius, this.bubbleRadius);
//         let diagram = new Image();
//         diagram.src = "images/icons/mapped_bubble_icon.png";

//         let text = this.prepareText(element.id, x + this.headerBubbleTextDistance, y + this.headerBubbleTextDistance, this.bubbleTextColor, this.bubbleHeaderTextFont);
//         let container = new createjs.Container();
//         element.text = text;
//         diagram.onload = () => {
//             let bitmap = new createjs.Bitmap(diagram);
//             bitmap.x = x;
//             bitmap.y = y;
//             container.addChild(bitmap, text);
//             element.container = container;
//             this.setBubbleContainerOnClick(element, container);
//             this.stage.addChild(element.container);
//             this.stage.update();
//         };
//     }

//     getBubble(id, list) {
//         return list.find(b => b.bubbleNo == id && b.rStatus == 'A');
//     }

//     getBubbleElement(id) {
//         return this.bubbleElements.find(b => b.id == id && b.rStatus == 'A');
//     }

//     getBubbleAssociatedWithHeaderField(mappedField, mappedFieldRelPk) {
//         return this.domain.bubbleList
//             .find(bubble => bubble.rStatus == "A" && bubble.mappedField == mappedField && bubble.mappedFieldRelPk == mappedFieldRelPk);
//     }

//     isPartRelatedHeader(headerField) {
//         return headerField == "partNumber" || headerField == "partRevision";
//     }

//     removeIfPreviousHeaderExist(headerField, keepText, mappedFieldRelPk, warn) {
//         const partAssociatedHeader = this.isPartRelatedHeader(headerField);
//         let bubble = partAssociatedHeader
//             ? this.getBubbleAssociatedWithHeaderField(headerField, mappedFieldRelPk)
//             : this.domain.bubbleList.find(b => b.mappedField == headerField && b.rStatus == 'A');
//         if (bubble) {
//             bubble.bubbleType = "N";
//             bubble.mappedField = null;
//             this.bubbleUpdated(bubble.bubbleNo, 0, false);
//             let element = this.getBubbleElement(bubble.bubbleNo);
//             if (!partAssociatedHeader) {
//                 if (!keepText) {
//                     this.charManagementRecord[headerField] = null;
//                 }
//                 let index = this.mappedHeaderList.findIndex(rec => rec.headerField == headerField);
//                 if (index > -1) {
//                     this.mappedHeaderList.splice(index, 1);
//                 }
//             }
//             if (warn) {
//                 let message = this.getVariMessage("BUBBLE_UNLINKED_DUE_TO_MANUAL_EDIT").replace("%1%", bubble.bubbleNo);
//                 this.showWarningMessage(message);
//             }
//             this.prepareBubbleContainer(element);
//             this.dataModified();
//         }
//     }

//     complete() {
//         if (!this.completeValidation()) {
//             return;
//         }
//         if (this.areBubbleSequenced()) {
//             let message = this.getVariMessage("BEGIN_THE_CRITERIA_CREATION_PROCESS");
//             this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
//                 .then(response => {
//                     if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
//                         this.completeYes();
//                     }
//                 });
//         } else {
//             let message = this.getVariMessage("WOULD_YOU_LIKE_TO_RESEQUENCE_ALL_COMPLETED_BUBBLES") + "\n"
//                 + this.getVariMessage("NOTE_THIS_WILL_UPDATE_ALL_BUBBLES_PUT_INTO_SEQUENTIAL_ORDER_AND_UPDATE_THE_REF_LOCATION_WITH_NEW_VALUE");
//             this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL)
//                 .then(response => {
//                     if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
//                         this.completeYes();
//                     } else if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
//                         this.resequenceAcceptedBubbles();
//                     }
//                 });
//         }
//     }

//     completeYes() {
//         let self = this;
//         let bubbleList = lodash.cloneDeep(this.domain.bubbleList);
//         this.prepareCritRecordListForComplete(bubbleList);
//         bubbleList.sort((a, b) => a.bubbleNo - b.bubbleNo);
//         let params = {
//             "charManagement": this.charManagementRecord,
//             "newRecord":      false,
//             "businessUnit":   this.userData.businessUnit,
//             "bubbles":        bubbleList.map(bubble => {
//                 const clonedBubble = lodash.cloneDeep(bubble);
//                 clonedBubble.bubbleAdditionalProperties = JSON.stringify(clonedBubble.bubbleAdditionalProperties);
//                 return clonedBubble;
//             }),
//             "moduleType": this.charManagementRecord.inspectionType
//         };
//         this.charManagementFormViewService.completeCharManagement(params)
//             .then(data => {
//                 if (data.message) {
//                     let message = self.getVariMessage(data.message);
//                     if (data.failedBubbleNo) {
//                         message = message.replace("%1%", data.failedBubbleNo);
//                     }
//                     self.showWarningMessage(message);
//                 } else {
//                     self.saveDataCompleted(data.charManagement, this.partNumberHeaderInfo.partNumberList);
//                     self.setViewOnly();
//                 }
//                 if ((data.riCriteriaList && data.riCriteriaList.length > 0)
//                     || (data.ipCriteriaList && data.ipCriteriaList.length > 0)) {
//                     self.criteriaList = data.riCriteriaList ? data.riCriteriaList : [];
//                     self.criteriaList = data.ipCriteriaList ? data.ipCriteriaList : self.criteriaList;
//                     angular.element("#criteriaListModal").modal("show");
//                 }
//                 if (data.bubbles && data.bubbles.length > 0) {
//                     self.clearBubbles(false);
//                     self.domain.bubbleList = data.bubbles;
//                     this.convertBubbleAdditionalPropertiesToObj();
//                     self.drawBubbles();
//                 }
//             });
//     }

//     getCharManagementCritListGridConfigs() {
//         let self = this;
//         let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
//         gridConfig.columns = this.charManagementFormViewService.getCritListGridColumns(this.vari[0]);
//         gridConfig.columnAutoWidth = true;
//         gridConfig.wordWrapEnabled = true;
//         gridConfig.editing = {
//             "mode": 'row'
//         };
//         gridConfig.scrolling = {
//             "mode": 'virtual'
//         };

//         let superOnContentReady = gridConfig.onContentReady;
//         gridConfig.onContentReady = ( e ) => {
//             superOnContentReady(e);
//         };

//         gridConfig.stateStoring = initGridStateStoring(self, self.charMangementCritListContainer, self.charMangementCritListGenericName);
//         gridConfig.onToolbarPreparing = (e) => {
//             getToolBarConfig(e, self, self.charMangementCritListContainer, self.charMangementCritListGenericName, self.gridConfigList, self.vari[0]);
//         };
//         return gridConfig;
//     }

//     setViewOnly() {
//         this.isScreenReadOnly = false;
//         if (!this.domain.currentSelectedRecord || this.charManagementRecord.isComplete == "T" || !this.domain.userHasEditAccess) {
//             this.setScreenViewOnly([ this.charManageDrawerView ]);
//             this.isScreenReadOnly = true;
//         }
//     }

//     clearBubbles(keepDomain) {
//         this.bubbleElements.forEach(element => {
//             this.stage.removeChild(element.rectangle);
//             this.stage.removeChild(element.container);
//         });

//         this.bubbleElements = [];
//         if (!keepDomain) {
//             this.domain.bubbleList = [];
//             this.domain.updatedBubbleList = [];
//         }
//     }

//     preAcceptValidations() {
//         let message = null;
//         let i;
//         for (i = 0; i < this.critRecordList.length; i++) {
//             let record = this.critRecordList[i];
//             if (this.isNullOrEmptyString(record.critCode)) {
//                 message = this.getVariMessage("CAN_NOT_BE_BLANK_WARNING");
//                 message = message.replace("%1%", this.getVariMessage("CRITERIA_CODE"));
//                 this.showAcceptValidationFailedWarning(message, i + 1, false);
//                 return false;
//             }

//             if (this.checkIfInspectionTypesEmpty(record)) {
//                 message = this.getVariMessage("NONE_OF_INSPECTION_TYPES_SELECTED");
//             }
//             if (this.checkIfNoMethodSpecified(record)) {
//                 message = this.getVariMessage("PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING");
//             }
//             if (this.checkIfNoQuantityOrPercentageSpecified(record)) {
//                 message = this.getVariMessage("THE_SAMPLING_METHOD_IS_SET_TO_PERCENTAGE_OR_FIXED_WHICH_REQUIRES_QUANTITY_OR_PCNTG_TO_BE_DEFINED");
//             }
//             if (!this.isNullOrEmptyString(message)) {
//                 this.showAcceptValidationFailedWarning(message, i + 1, true);
//                 return false;
//             }
//         }
//         return this.checkAtLeastOnePartNumberAssociated() && this.checkIfAtleastOnePartNumberIsAssociatedWithBubble();
//     }

//     showAcceptValidationFailedWarning(message, dimNo, openCriteria) {
//         if (openCriteria) {
//             let dimMessage = this.getVariMessage("CANNOT_SAVE_DIMENSION");
//             dimMessage = dimMessage.replace("%1%", dimNo);
//             message = dimMessage + "\n\n" + message;
//         } else {
//             let initMessage = this.getVariMessage("BUBBLE_HAS_MULTIPLE_CHARACTERISTICS_DEFINED_THIS_CANNOT_BE_SAVED_FOR_FOLLOWING");
//             let dimMessage = this.getVariMessage("DIMENSION") + " " + dimNo + ": ";
//             message = initMessage + ":\n- " + dimMessage + message;
//         }
//         $('#' + this.getCharDimensionTextId(dimNo)).trigger("click");
//         this.showWarningMessage(message)
//             .then(() => {
//                 if (openCriteria) {
//                     this.openCriteria();
//                 }
//             });
//         return;
//     }

//     resetCanvasSize() {
//         this.listElement.style.display = "none";
//         let transform  = this.panZoomInstance.getTransform();
//         this.panZoomInstance.smoothZoom(transform.x, transform.y, .5 / transform.scale);
//         this.panZoomInstance.smoothMoveTo(0, 0);
//     }

//     compareDrawings(existingBubbles) {
//         let self = this;
//         if (existingBubbles && existingBubbles.length > 0) {
//             existingBubbles.forEach(b => {
//                 let element = self.bubbleElements.find(elem => elem.value == b.bubbleText);
//                 if (element) {
//                     let location = JSON.parse(b.bubbleLocation);
//                     if (self.checkIfOverlap(element.location, location)) {
//                         self.colorCircle(element.circle, self.acceptedBubbleColor);
//                     }
//                 }
//             });
//             self.stage.update();
//         }
//     }

//     saveAttachment(self, bufferCanvas, moduleType) {
//         let deferred = this.$q.defer();
//         bufferCanvas.toBlob((blob) => {
//             let file = new File([ blob ], "visibleAttachment.jpg", { "type": "image/jpeg" });
//             let attachParams = {
//                 "attachmentFile": file,
//                 "moduleType":     moduleType,
//                 "updateKind":     "Insert",
//                 "filename":       "visibleAttachment.jpg",
//                 "storeFile":      "T",
//                 "businessUnit":   self.userData.businessUnit,
//                 "storeDoc":       "F",
//                 "proprietary":    "T",
//                 "docViewed":      "F",
//                 "reuseAttachGrp": false,
//                 "isDmTemplate":   false
//             };
//             return self.dataService.updateAttachmentWithMultipart(attachParams.attachmentFile, attachParams, true)
//                 .then(response => {
//                     if ( response.data.attachmentGrp != null && response.data.attachmentGrp > 0 ) {
//                         deferred.resolve(response.data.attachmentGrp);
//                     } else if (response.data.message) {
//                         let message = this.getVariMessage(response.data.message);
//                         self.showWarningMessage(message);
//                         deferred.resolve(0);
//                     }
//                 });
//         });
//         return deferred.promise;
//     }

//     checkIfInspectionTypesEmpty(record) {
//         let result = false;
//         if ("F" == record.firstarticle && "F" == record.lotByLot &&
//             "F" == record.periodicInsp && "F" == record.engineering &&
//             "F" == record.sourceInsp) {
//             result = true;
//         }
//         return result;
//     }

//     checkIfNoMethodSpecified (record) {
//         return !record.planCode ? true : false;
//     }

//     checkIfNoQuantityOrPercentageSpecified (record) {
//         return (record.planCode == 'F' || record.planCode == '%')
//             && (!record.percentQty || record.percentQty < 1 || Math.ceil(record.percentQty) != record.percentQty);
//     }

//     completeDisabled() {
//         return this.domain.recordEdited || this.isScreenReadOnly || !this.domain.bubbleList
//             || this.domain.bubbleList.length == 0 || !this.checkAllBubbleAccepted();
//     }

//     checkAllBubbleAccepted() {
//         let index = this.domain.bubbleList.findIndex(b => b.bubbleState == "N" && b.bubbleType != "H");
//         return index == -1;
//     }

//     cleanup ( eventType, event ) {
//         $log.info( "cleanup eventType =" + eventType );
//         var doLogout = true;
//         switch ( eventType ) {
//             case "stateChange":
//                 super.cleanup();
//                 $log.info( "goingtostate=", super.getGoingToState() );
//                 if (this.domain.recordEdited) {
//                     event.preventDefault();
//                     let warningMessage = this.vari[0].SAVE_DATA_WARNING;
//                     this.showWarningMessage(warningMessage);
//                 }
//                 doLogout = false;

//                 break;
//             case "tip:download":
//                 doLogout = false;
//                 break;
//             case "unloadHandler":
//                 super.cleanup("unloadHandler");
//                 break;
//             case "tip:logout":
//                 $log.info( "unloadHandler" );
//                 doLogout = false;
//                 break;
//         }
//         return doLogout;
//     }

//     loadPage(pageNumber) {
//         let self = this;
//         this.showLoadPanel();
//         this.pdf.getPage(pageNumber).then((page) => {
//             let testViewport = page.getViewport({ "scale": 1 });

//             if (self.checkMinResolution(testViewport.height, testViewport.width)) {
//                 return;
//             }

//             self.setScale(page.getViewport().viewBox[3]);

//             let viewport = page.getViewport({ "scale": self.scale });

//             let context = self.originalCanvas.getContext('2d');
//             self.originalCanvas.height = viewport.height;
//             self.originalCanvas.width = viewport.width;

//             // Render PDF page into canvas context
//             let renderContext = {
//                 "canvasContext": context,
//                 "viewport":      viewport
//             };
//             let renderTask = page.render(renderContext);

//             renderTask.promise.then(() => {
//                 console.log('Page rendered');
//                 self.updatePage(pageNumber);
//                 //preparing easel canvus when pdf render complete
//                 self.initPanCanvas();
//                 self.prepareEaselCanvas();
//                 if (self.domain.newRecord && !self.domain.segmentsDetected) {
//                     self.getHighestSegments();
//                 }
//                 self.scopeApply();
//             });
//         });
//     }

//     allowPrevPage() {
//         return this.currentPage > 1;
//     }

//     allowNextPage() {
//         return this.currentPage < this.totalPage;
//     }

//     prevPage() {
//         this.pageChanging = true;
//         this.initUi();
//         this.loadPage(this.currentPage - 1);
//     }

//     nextPage() {
//         this.pageChanging = true;
//         this.initUi();
//         this.loadPage(this.currentPage + 1);
//     }

//     checkBubbleNoGreater(bubbleElement) {
//         if (bubbleElement.pageNo != this.currentPage) {
//             return bubbleElement.pageNo > this.currentPage;
//         }
//         if (bubbleElement.location.y > this.detectionParams.y) {
//             return true;
//         }
//         return (bubbleElement.location.y == this.detectionParams.y
//             && bubbleElement.location.x > this.detectionParams.x);
//     }

//     stopAutoScan(forced) {
//         if (forced || this.currentPage == this.totalPage) {
//             this.autoScanOngoing = false;
//             this.autoScans = [];
//             this.showHideAutoScanPrompt(true);
//         } else if (!this.manualMode) {
//             this.nextPage();
//         }
//     }

//     showHideAutoScanPrompt(stopping) {
//         angular.element("#autoScanLoadPanel").modal(stopping ? "hide" : "show");
//     }

//     removeAllBubbles() {
//         let self = this;
//         this.bubbleElements.forEach(bubble => {
//             self.stage.removeChild(bubble.rectangle);
//             self.stage.removeChild(bubble.container);
//         });
//         if (!this.toggledOverlay) {
//             this.domain.bubbleList.forEach(bubble => {
//                 self.bubbleUpdated(bubble.bubbleNo, 0, true);
//             });
//         }
//         this.bubbleElements = [];
//         this.stage.update();
//     }

//     checkHeaderChanged() {
//         for (let i = 0; i < this.mappedHeaderList.length; i++) {
//             if (this.charManagementRecord[this.mappedHeaderList[i].headerField] != this.mappedHeaderList[i].headerValue) {
//                 this.removeIfPreviousHeaderExist(this.mappedHeaderList[i].headerField, true, this.mappedHeaderList[i].mappedFieldRelPk, true);
//                 return;
//             }
//         }
//     }

//     globalTolerances() {
//         angular.element('#globalTolerancesModal').modal('show');
//     }

//     getHighestSegments() {
//         let self = this;
//         this.detectingHighestSegments = true;
//         let segments = [];
//         self.segX = [];
//         self.segY = [];
//         this.imageToAutoScan.load(self.originalCanvas.toDataURL('image/png'), function() {
//             segments = self.imageToAutoScanLoaded(self.drawingSegmentsDetectionParams);
//             self.minTop = 10000;
//             self.minLeft = 10000;
//             for (let seg of segments) {
//                 if (seg.height >= 10 && seg.height < 200) {
//                     let newSeg = {
//                         "x":             seg.x1 - self.textDetectAreaPadding,
//                         "y":             seg.y1 - self.textDetectAreaPadding,
//                         "height":        seg.height + self.textDetectAreaPadding,
//                         "width":         seg.width + self.textDetectAreaPadding,
//                         "rectangle":     null,
//                         "selectCommand": null
//                     };

//                     self.autoScans.push(newSeg);

//                     if (newSeg.y + newSeg.height < self.minTop) {
//                         self.minTop = newSeg.y + newSeg.height;
//                     }
//                     if (newSeg.x + newSeg.width < self.minLeft) {
//                         self.minLeft = newSeg.x + newSeg.width;
//                     }
//                 }
//             }
//             self.autoScans = self.autoScans.filter(seg => seg.x < self.minLeft || seg.y < self.minTop);
//             if (self.autoScans.length == 0) {
//                 self.detectingHighestSegments = false;
//                 self.openDrawingSegments();
//             } else {
//                 self.cropAndDetect();
//             }
//         });
//     }

//     removeCurrentRectAndContinue(self) {
//         if (self.detectionParams.rectangle) {
//             self.removeRectangle(self.detectionParams.rectangle);
//         }
//         self.detectionParams = {};
//         if (self.autoScans.length > 0) {
//             self.cropAndDetect();
//         } else if (self.detectingHighestSegments) {
//             self.detectingHighestSegments = false;
//             self.determineHighestSeg(self.segX, true);
//             self.determineHighestSeg(self.segY, false);
//             self.hideLoadPanel();
//             self.openDrawingSegments();
//             self.scopeApply();
//             return;
//         } else {
//             self.stopAutoScan(false);
//             self.scopeApply();
//         }
//     }

//     updateHighestSeg(self, text) {
//         text = text.replace("|", "").replace("\n", "").replace(" ", "");
//         if (text.length == 1) {
//             let val = text[0];
//             if (self.detectionParams.x < self.minLeft) {
//                 if (val >= "A" && val <= "Z") {
//                     self.segY.push({
//                         "val":   val,
//                         "coord": self.detectionParams.y
//                     });
//                 }
//             }
//             if (self.detectionParams.y < self.minTop) {
//                 if (val > 0 && val < 100) {
//                     self.segX.push({
//                         "val":   val,
//                         "coord": self.detectionParams.x
//                     });
//                 }
//             }
//         }
//         self.removeCurrentRectAndContinue(self);
//     }

//     determineHighestSeg(segs, xAxis) {
//         let totalSegCntMap = [];
//         let total = xAxis ? this.originalCanvas.width : this.originalCanvas.height;
//         let posDirCnt = 0;
//         let negDirCnt = 0;
//         let length = segs.length;
//         if (length < 2) {
//             return;
//         }
//         for (let i = 0; i < length; i++) {
//             for (let j = i + 1; j < length; j++) {
//                 let charDifference = segs[i].val.charCodeAt(0) - segs[j].val.charCodeAt(0);
//                 let coordDistance = segs[i].coord - segs[j].coord;

//                 let totalSegCnt = this.getSegmentCount(total, coordDistance, charDifference);

//                 if (this.isSegmentsInPositiveDirection(coordDistance, charDifference)) {
//                     posDirCnt++;
//                 } else {
//                     negDirCnt++;
//                 }
//                 totalSegCntMap.sort((a, b) => b.count - a.count);
//                 this.updateTotalSegCntMap(totalSegCntMap, totalSegCnt);
//             }
//         }

//         totalSegCntMap;
//         this.setSegmentStartEnd(totalSegCntMap[0].val, posDirCnt > negDirCnt, xAxis);
//     }

//     getSegmentCount(total, dist, diff) {
//         return Math.round(total / (Math.abs(dist) / Math.abs(diff)));
//     }

//     isSegmentsInPositiveDirection(dist, diff) {
//         return (dist > 0 && diff > 0) || (dist < 0 && diff < 0);
//     }

//     setSegmentStartEnd(totalSegCnt, positiveDirection, xAxis) {
//         let start = xAxis ? this.xAxisStartLetter : this.yAxisStartLetter;
//         let end = String.fromCharCode(start.charCodeAt(0) + totalSegCnt - 1);
//         if (xAxis) {
//             this.xAxisSegCnt = totalSegCnt;
//             this.charManagementRecord.xAxisSegmentStart = positiveDirection ?
//                 start : end;
//             this.charManagementRecord.xAxisSegmentEnd = positiveDirection ?
//                 end : start;
//         } else {
//             this.yAxisSegCnt = totalSegCnt;
//             this.charManagementRecord.yAxisSegmentStart = positiveDirection ?
//                 start : end;
//             this.charManagementRecord.yAxisSegmentEnd = positiveDirection ?
//                 end : start;
//         }
//     }

//     updateTotalSegCntMap(totalSegCntMap, segCnt) {
//         let index = totalSegCntMap.findIndex(rec => rec.val == segCnt);
//         if (index > -1) {
//             totalSegCntMap[index].count++;
//         } else {
//             totalSegCntMap.push({
//                 "val":   segCnt,
//                 "count": 1
//             });
//         }
//     }

//     cropAndScanNamePlate(segments) {
//         let self = this;
//         if (this.xAxisSegCnt && this.yAxisSegCnt) {
//             this.cropped = true;
//             let xAxisSegArea = this.originalCanvas.width / this.xAxisSegCnt;
//             let yAxisSegArea = this.originalCanvas.height / this.yAxisSegCnt;
//             let namePlateContext = this.namePlateCanvas.getContext('2d');
//             let x = this.originalCanvas.width - xAxisSegArea * (this.xAxisSegCnt / 2 + .5);
//             let y = this.originalCanvas.height - yAxisSegArea;
//             let width = this.originalCanvas.width - x;
//             let height = this.originalCanvas.height - y;
//             this.namePlateCanvas.width = width * this.namePlateScale;
//             this.namePlateCanvas.height = height * this.namePlateScale;
//             namePlateContext.drawImage(this.originalCanvas, x, y,
//                 width, height, 0, 0, this.namePlateCanvas.width, this.namePlateCanvas.height);
//             this.imageToAutoScan.load(this.namePlateCanvas.toDataURL('image/png'), function() {
//                 let namePlateSegments = self.imageToAutoScanLoaded(self.nameplateDetectionParams);
//                 self.prepareSegments(self.mergeSegments(segments, namePlateSegments, x, y));
//             });
//         } else {
//             this.prepareSegments(segments);
//         }
//     }

//     applyGlobalTolerances() {
//         this.domain.bubbleList.forEach(bubble => {
//             if (bubble.bubbleType != "H" && bubble.bubbleState == "N") {
//                 let charDimensionsList = JSON.parse(bubble.charDimProperties);
//                 if (charDimensionsList && charDimensionsList.length > 0) {
//                     let needUpdate = false;
//                     charDimensionsList.forEach(critRow => {
//                         if (!critRow.bilateralTolerance && critRow.target) {
//                             needUpdate = this.applyToleranceOnCharDim(critRow);
//                         }
//                     });
//                     if (needUpdate) {
//                         this.charDimModified();
//                         this.updateCharDimProperties(this, charDimensionsList, bubble);
//                     }
//                 }
//             }
//         });
//     }

//     applyToleranceOnCharDim(critRow) {
//         let decPlace = critRow.target.toString().indexOf(".");
//         if (critRow.rowText.includes("°")) {
//             critRow.bilateralTolerance = decPlace == -1 ?
//                 this.charManagementRecord.angleTol : this.charManagementRecord.angleTolX;
//         } else {
//             if (decPlace > -1) {
//                 let decCnt = critRow.target.toString().length - decPlace - 1;
//                 if (decCnt == 1) {
//                     critRow.bilateralTolerance = this.charManagementRecord.decimalTolX;
//                 } else if (decCnt == 2) {
//                     critRow.bilateralTolerance = this.charManagementRecord.decimalTolXX;
//                 } else if (decCnt == 3) {
//                     critRow.bilateralTolerance = this.charManagementRecord.decimalTolXXX;
//                 }
//             } else {
//                 critRow.bilateralTolerance = this.charManagementRecord.decimalTol;
//             }
//         }
//         return critRow.bilateralTolerance;
//     }

//     mergeSegments(segments, namePlateSegments, x, y) {
//         segments = segments.filter(seg => seg.x1 < x || seg.y1 < y);
//         namePlateSegments.forEach(seg => {
//             seg.fromNamePlate = true;
//             seg.namePlateX = x;
//             seg.namePlateY = y;
//             segments.push(seg);
//         });
//         return segments;
//     }

//     checkToleranceText(text) {
//         if (this.detectionParams.fromNamePlate) {
//             text = text.replaceAll(/\s/g, '');
//             let tolerance = this.parseTolerance(text);
//             if (!this.isNullOrEmptyString(tolerance)) {
//                 let decPlace = tolerance.toString().indexOf(".");
//                 let decCnt = tolerance.toString().length - decPlace - 1;
//                 this.populateGlobalTolerance(text, tolerance, decCnt);
//             }
//         }
//     }

//     initNewCritRecord(charDimProperties) {
//         let critRecord = {};
//         critRecord.attachmentGrpViewable = 0;
//         critRecord.attachmentGrp = 0;
//         critRecord.attachmentGrpTemplate = 0;
//         critRecord.toolNumbersRequired = "F";
//         critRecord.minimumNumberToolsRequired = 0;
//         critRecord.allowAttributeSpecs = "F";
//         critRecord.critSn = 0;
//         critRecord.measurementReq = "F";
//         critRecord.businessUnit = this.userData.businessUnit;
//         critRecord.critStatus = this.domain.getIpRiSetup(this.charManagementRecord.inspectionType).reqCritApproval == "F" ? "A" : "W";
//         critRecord.toleranceType = "T";
//         critRecord.dateExpires = null;
//         critRecord.machineCapable = "F";
//         critRecord.machineDataRetrievalMethod = "S";
//         critRecord.critDate = null;
//         critRecord.attachmentCreated = false;
//         this.updateCritRecordWithSessionDefault(critRecord);
//         this.updateCritRecordWithCharDimProperties(critRecord, charDimProperties);
//         return critRecord;
//     }

//     updateCritRecordWithSessionDefault(critRecord) {
//         critRecord.firstarticle = this.charManagementRecord.firstarticle;
//         critRecord.lotByLot = this.charManagementRecord.lotByLot;
//         critRecord.periodicInsp = this.charManagementRecord.periodicInsp;
//         critRecord.sourceInsp = this.charManagementRecord.sourceInsp;
//         critRecord.appliesToCertify = this.charManagementRecord.appliesToCertify;
//         critRecord.engineering = this.charManagementRecord.engineering;
//         critRecord.planCode = this.charManagementRecord.planCode;
//         critRecord.percentQty = this.charManagementRecord.percentQty;
//         critRecord.classification = this.charManagementRecord.classification;
//         critRecord.aql = this.charManagementRecord.aql;
//         critRecord.inspectionLevel = this.charManagementRecord.inspectionLevel;
//         critRecord.periodType = this.charManagementRecord.periodType;
//         critRecord.frequencyType = this.charManagementRecord.frequencyType;
//         critRecord.frequency = this.charManagementRecord.frequency;
//         critRecord.quantityType = this.charManagementRecord.quantityType;
//         critRecord.quantity = this.charManagementRecord.quantity;
//         critRecord.dateExpires = this.charManagementRecord.dateExpires;
//         critRecord.units2 = this.charManagementRecord.units2;
//     }

//     saveVisibleAttachment(bubbleLocation, moduleType) {
//         let x = Math.max((bubbleLocation.x + bubbleLocation.width / 2) - 0.5 * this.attachmentSize * this.scale, 0);
//         let y = Math.max((bubbleLocation.y + bubbleLocation.height / 2) - 0.5 * this.attachmentSize * this.scale, 0);
//         let bufferCanvas = this.cropInBufferCanvas(x, y, this.attachmentSize * this.scale, this.attachmentSize * this.scale, this.originalCanvas);
//         return this.saveAttachment(this, bufferCanvas, moduleType).then(data => data);
//     }

//     updateCritRecordWithCharDimProperties(critRecord, charDimProperties) {
//         critRecord.critCode = charDimProperties.critCode;
//         critRecord.gdtPrimary = charDimProperties.characteristic;
//         critRecord.toleranceType = charDimProperties.toleranceType;
//         critRecord.measurementType = charDimProperties.valueType;
//         critRecord.preloadQtyType = this.isNullOrEmptyString(charDimProperties.multi) ? "1" : "S";
//         if (critRecord.preloadQtyType == "S") {
//             critRecord.numberRowsPerPiece = charDimProperties.multi - 0;
//         }
//         critRecord.target = charDimProperties.target;
//         critRecord.bilateralTolerance = charDimProperties.bilateralTolerance;
//         critRecord.specMin = charDimProperties.minimum;
//         critRecord.specMax = charDimProperties.maximum;
//         critRecord.negativeTolerance = charDimProperties.negativeTolerance;
//         critRecord.positiveTolerance = charDimProperties.positiveTolerance;
//         critRecord.gdtDescription = charDimProperties.charOthers;
//         critRecord.instText = charDimProperties.critInstruction;
//         critRecord.accountability = charDimProperties.accountability;
//         critRecord.referenceLocation = charDimProperties.referenceLocation;
//         if (critRecord.target) {
//             if (critRecord.measurementType == "V") {
//                 critRecord.measurementReq = "T";
//             } else {
//                 critRecord.allowAttributeSpecs = "T";
//             }
//         }
//     }

//     openCriteria() {
//         if (!this.checkInspectionTypePopulated()) {
//             return;
//         }
//         this.critRecordEdited = false;
//         this.currentCritRecord = this.critRecordList[this.currentBubbleRowIndex];
//         if (this.currentCritRecord.critSn) {
//             this.getCriteriaAndShowModal(this.currentCritRecord.critSn, this.currentBubbleRow.inspectionType);
//         } else {
//             this.showCriteriaModal();
//         }
//     }

//     criteriaClickOk() {
//         if (this.critRecordEdited) {
//             this.critRecordList[this.currentBubbleRowIndex] = this.currentCritRecord;
//             this.updateBubbleCritRecordList(this.currentBubbleRecord, this.critRecordList);
//             this.currentCriteriaModalScope.clearFlags();
//             this.dataModified();
//         }
//         this.criteriaModalOpened = false;
//         angular.element('#openCriteriaModal').modal('hide');
//     }

//     criteriaClickCancel() {
//         this.currentCriteriaModalScope.cancelEdit();
//         this.critRecordList = JSON.parse(this.currentBubbleRecord.critRecordList);
//         this.currentCriteriaModalScope.clearFlags();
//         this.criteriaModalOpened = false;
//     }

//     getReferenceLocation(bubbleId) {
//         if (this.charManagementRecord.xAxisSegmentStart && this.charManagementRecord.xAxisSegmentEnd
//             && this.charManagementRecord.yAxisSegmentStart && this.charManagementRecord.yAxisSegmentEnd) {
//             let xSeg = this.originalCanvas.width / this.xAxisSegCnt;
//             let ySeg = this.originalCanvas.height / this.yAxisSegCnt;
//             let xLoc = Math.floor(this.detectionParams.x / xSeg);
//             let yLoc = Math.floor(this.detectionParams.y / ySeg);
//             let xLocStr = this.charManagementRecord.xAxisSegmentStart.charCodeAt(0) > this.charManagementRecord.xAxisSegmentEnd.charCodeAt(0)
//                 ?  String.fromCharCode(this.charManagementRecord.xAxisSegmentStart.charCodeAt(0) - xLoc)
//                 : String.fromCharCode(this.charManagementRecord.xAxisSegmentStart.charCodeAt(0) + xLoc);
//             let yLocStr = this.charManagementRecord.yAxisSegmentStart.charCodeAt(0) > this.charManagementRecord.yAxisSegmentEnd.charCodeAt(0)
//                 ?  String.fromCharCode(this.charManagementRecord.yAxisSegmentStart.charCodeAt(0) - yLoc)
//                 : String.fromCharCode(this.charManagementRecord.yAxisSegmentStart.charCodeAt(0) + yLoc);
//             return xLocStr + "." + yLocStr + "." + this.currentPage + "." + bubbleId;
//         } else {
//             return this.currentPage + "." + bubbleId;
//         }
//     }

//     openDrawingSegments() {
//         this.domain.segmentsDetected = true;
//         angular.element('#drawingSegmentsModal').modal('show');
//     }

//     drawingSegmentAccept() {
//         if (this.drawingSegmentModified) {
//             this.dataModified();
//         }
//     }

//     drawingSegmentChanged() {
//         this.drawingSegmentModified = true;
//     }

//     showCriteriaModal() {
//         this.updateCritRecordWithCharDimProperties(this.currentCritRecord, this.currentBubbleRow);
//         this.criteriaModalOpened = true;
//         this.currentCriteriaModalScope = this.charManagementRecord.inspectionType == "IP" ? this.ipCriteriaModalScope : this.riCriteriaModalScope;
//         if (this.currentBubbleRecord.bubbleState != "C" && !this.currentCritRecord.attachmentCreated) {
//             this.saveVisibleAttachment(JSON.parse(this.currentBubbleRecord.bubbleLocation),
//                 this.charManagementRecord.inspectionType).then(data => {
//                 if (data) {
//                     this.currentCritRecord.attachmentGrpViewable = data;
//                     this.currentCritRecord.attachmentCreated = true;
//                     this.critRecordList[this.currentBubbleRowIndex] = this.currentCritRecord;
//                     this.updateBubbleCritRecordList(this.currentBubbleRecord, this.critRecordList);
//                 }
//                 this.initCriteriaModal(this.currentCriteriaModalScope);
//                 angular.element('#openCriteriaModal').modal('show');
//             });
//         } else {
//             this.initCriteriaModal(this.currentCriteriaModalScope);
//             angular.element('#openCriteriaModal').modal('show');
//         }
//     }

//     getCriteriaAndShowModal(critSn, inspectionType) {
//         let params = {
//             "critSn":       critSn,
//             "businessUnit": this.userData.businessUnit,
//             "parentBu":     this.userData.businessUnit
//         };
//         this.charManagementFormViewService.getCriteriaByCritSn(params, inspectionType).then(data => {
//             if (data.message) {
//                 this.showWarningMessage(data.message);
//             } else {
//                 this.currentCritRecord = data.criteria ? data.criteria : this.currentCritRecord;
//                 this.showCriteriaModal();
//             }
//         });
//     }

//     defaultModalOkClicked() {
//         if (this.domain.recordEdited) {
//             this.domain.bubbleList.forEach(bubble => {
//                 if (bubble.bubbleType != "H" && bubble.bubbleState == "N") {
//                     let critRecordList = JSON.parse(bubble.critRecordList);
//                     critRecordList.forEach(critRecord => {
//                         this.updateCritRecordWithSessionDefault(critRecord);
//                     });
//                     this.updateBubbleCritRecordList(bubble, critRecordList);
//                 }
//             });
//         }
//     }

//     updateBubbleCritRecordList(bubble, critRecordList) {
//         bubble.critRecordList = JSON.stringify(critRecordList);
//         let updatedIndex = this.getBubbleIndex(bubble.bubbleNo, this.domain.updatedBubbleList);
//         const clonedBubble = lodash.cloneDeep(bubble);
//         clonedBubble.bubbleAdditionalProperties = JSON.stringify(clonedBubble.bubbleAdditionalProperties);
//         if (updatedIndex > -1) {
//             this.domain.updatedBubbleList[updatedIndex] = clonedBubble;
//         } else {
//             this.domain.updatedBubbleList.push(clonedBubble);
//         }
//     }

//     getIpCriteriaScope(criteriaScope) {
//         this.ipCriteriaModalScope = criteriaScope;
//     }

//     getRiCriteriaScope(criteriaScope) {
//         this.riCriteriaModalScope = criteriaScope;
//     }

//     initCriteriaModal(criteriaScope) {
//         criteriaScope.setDatafromExternal(this, this.currentCritRecord);
//         criteriaScope.clearFlags();

//         if (this.charManagementRecord.inspectionType == "RI") {
//             this.prepareRiDomain(criteriaScope);
//         } else {
//             this.prepareIpDomain(criteriaScope);
//         }

//         criteriaScope.initializeCustomDataVariables();
//         criteriaScope.emptyDescriptionFields();
//         criteriaScope.loadDataOnScreen(true);
//     }

//     prepareRiDomain(criteriaScope) {
//         if (!criteriaScope.rispecificcriteriadomain) {
//             criteriaScope.rispecificcriteriadomain = {};
//         }
//         criteriaScope.rispecificcriteriadomain.requiredToolsList = this.currentCritRecord.requiredToolsList ? this.currentCritRecord.requiredToolsList : [];
//     }

//     prepareIpDomain(criteriaScope) {
//         if (!criteriaScope.specificcriteriadomain) {
//             criteriaScope.specificcriteriadomain = {};
//         }
//         criteriaScope.specificcriteriadomain.requiredToolsList = this.currentCritRecord.requiredToolsList ? this.currentCritRecord.requiredToolsList : [];
//     }

//     scopeApply() {
//         this.timeout(() => {
//         }, 0);
//     }

//     checkMinResolution(height, width) {
//         if (height < this.minResolutionHeight || width < this.minResolutionWidth) {
//             this.showWarningMessage("THE_IMPORTED_IMAGE_RESOLUTION_NOT_SUPPORTED");
//             this.cancelChanges();
//             this.hideLoadPanel();
//         }
//     }

//     cropInBufferCanvas(x, y, height, width, originalCanvas) {
//         let bufferCanvas = document.getElementById('cropped');
//         let bufferContext = bufferCanvas.getContext('2d');
//         bufferCanvas.width = Math.max(height, width);
//         bufferCanvas.height = Math.max(height, width);
//         bufferContext.clearRect(0, 0, bufferCanvas.width, bufferCanvas.height);
//         bufferContext.drawImage(originalCanvas, x - 1, y - 1,
//             width + 1, height + 1, 0, 0, (width + 1), (height + 1));
//         return bufferCanvas;
//     }

//     prepareNewRectangle(newRectangle, x, y, height, width) {
//         newRectangle.graphics.beginStroke("black").setStrokeStyle(2);
//         newRectangle.alpha = .1;
//         newRectangle.graphics.beginFill('#EBBB39');
//         let selectCommand = newRectangle.graphics.drawRect(x,
//             y, width, height).command;
//         selectCommand.alpha = .1;
//         this.stage.addChild(newRectangle);
//         return selectCommand;
//     }

//     setScale(width) {
//         this.scale = 3000 / width;

//         if (this.scale < 2) {
//             this.autoScanDetectionParams.greyScaleParam = 200;
//             this.autoScanDetectionParams.whiteSpaceParam = 35;
//         } else {
//             this.scale = 2.5;
//         }
//     }

//     updatePage(pageNumber) {
//         this.currentPage = pageNumber;
//         this.pageLabel = "Page " + this.currentPage + " of " + this.totalPage;
//     }

//     mergeTwoSegments(existingSeg, newSeg) {
//         let newx = Math.min(existingSeg.x, newSeg.x);
//         let newy = Math.min(existingSeg.y, newSeg.y);
//         existingSeg.width =  Math.max(existingSeg.x + existingSeg.width, newSeg.x + newSeg.width) - newx;
//         existingSeg.height = Math.max(existingSeg.y + existingSeg.height, newSeg.y + newSeg.height) - newy;
//         existingSeg.x = newx;
//         existingSeg.y = newy;
//     }

//     prepareCritRecordListForComplete(bubbleList) {
//         bubbleList.forEach(bubble => {
//             let critRecordList = JSON.parse(bubble.critRecordList);
//             if (critRecordList && critRecordList.length > 0) {
//                 critRecordList = critRecordList.map(record => {
//                     let keys = Object.keys(record);
//                     keys.forEach(key => {
//                         if (key.endsWith("Revised")) {
//                             delete record[key];
//                         }
//                     });
//                     delete record.attachmentCreated;
//                     return record;
//                 });
//                 bubble.critRecordList = JSON.stringify(critRecordList);
//             }
//         });
//     }

//     initInspectionType() {
//         this.inspectionTypeRi = !this.domain.newRecord && this.charManagementRecord.inspectionType == "RI";
//         this.inspectionTypeIp = !this.domain.newRecord && this.charManagementRecord.inspectionType == "IP";
//         if (!this.inspectionTypeRi && !this.inspectionTypeIp) {
//             if (this.fromModule === "IP") {
//                 this.inspectionTypeIp = true;
//                 this.inspectionTypeRi = false;
//                 this.charManagementRecord.inspectionType = "IP";
//             } else {
//                 this.inspectionTypeIp = false;
//                 this.inspectionTypeRi = true;
//                 this.charManagementRecord.inspectionType = "RI";
//             }
//         }
//     }

//     inspectionTypeChanged(type) {
//         if (type == "RI" && this.inspectionTypeRi) {
//             this.inspectionTypeIp = false;
//             this.charManagementRecord.inspectionType = "RI";
//         } else if (type == "IP" && this.inspectionTypeIp) {
//             this.inspectionTypeRi = false;
//             this.charManagementRecord.inspectionType = "IP";
//         }
//         if (!this.inspectionTypeRi && !this.inspectionTypeIp) {
//             this.charManagementRecord.inspectionType = null;
//         }
//         this.loadDescriptionListsData();
//         this.dataModified();
//     }

//     checkInspectionTypePopulated() {
//         if (!this.charManagementRecord.inspectionType) {
//             this.showWarningMessage("PLEASE_ENTER_INSPECTION_TYPE_BEFORE_EDITING_CRITERIA");
//             return false;
//         } else {
//             return true;
//         }
//     }

//     headerPanelClicked(showPanel) {
//         $('#canvasDiv').css('margin-right', showPanel ? "5px" : "245px");
//         $('#miniMap').css('margin-right', showPanel ? "10px" : "250px");
//     }

//     initiateCritInstructionElement() {
//         this.critInstructionElement = {
//             "id":         "critInstruction",
//             "isReadOnly": !this.charDimEnabled,
//             "dataSource": this.currentBubbleRow,
//             "bindValue":  "critInstruction"
//         };
//     }

//     drawCircle(element, x, y, bubbleState) {
//         x = Math.max(x - this.bubbleRadius, this.bubbleRadius);
//         y = Math.max(y - this.bubbleRadius, this.bubbleRadius);
//         let circle = new createjs.Shape();
//         this.colorCircle(circle, bubbleState == 'N' ? this.activeBubbleColor : this.acceptedBubbleColor);
//         circle.aplha = .2;
//         circle.x = x;
//         circle.y = y;
//         element.circle = circle;

//         let text = this.prepareText(element.id, x, y, this.bubbleTextColor, this.bubbleTextFont);
//         element.text = text;

//         let container = new createjs.Container();
//         container.x = element.location.circleX - x;
//         container.y = 0;
//         container.addChild(circle, text);
//         element.container = container;
//         this.setBubbleContainerOnClick(element, container);
//         this.setBubbleContainerPressMove(element, container);
//         this.stage.addChild(element.container);
//         this.stage.update();
//     }

//     prepareBubbleContainer(element) {
//         if (element.container) {
//             this.stage.removeChild(element.container);
//         }
//         let bubble = this.getBubble(element.id, this.domain.bubbleList);
//         if (bubble) {
//             let location = JSON.parse(bubble.bubbleLocation);
//             if (bubble.bubbleType == "H") {
//                 this.drawLinkedIcon(element, location.x, location.y);
//             } else {
//                 this.drawCircle(element, location.x, location.y, bubble.bubbleState);
//             }
//         }
//     }

//     setBubbleContainerOnClick(bubbleElement, container) {
//         container.on("mousedown", (evt) => {
//             this.bubbleClicked = true;
//         });
//         container.on("pressup", (evt) => {
//             this.bubbleClicked = false;
//             let bubble = this.getBubble(bubbleElement.id, this.domain.bubbleList);
//             if (evt.nativeEvent.button == 0 && !this.selectionMode) {
//                 if (this.combineMode && bubble.bubbleState != 'A') {
//                     let index = this.bubblesToCombine.findIndex(rec => rec == bubbleElement.id);
//                     if (index == -1) {
//                         this.bubblesToCombine.push(bubbleElement.id);
//                         this.colorCircle(bubbleElement.circle, this.combiningBubbleColor);
//                     } else {
//                         this.bubblesToCombine.splice(index, 1);
//                         this.colorCircle(bubbleElement.circle, this.activeBubbleColor);
//                     }
//                     this.stage.update();
//                 } else if (!this.combineMode) {
//                     this.updateCharDimProperties(this);
//                     if (this.currentBubbleId != bubbleElement.id || !this.charDimensionPaneVisible) {
//                         this.activateCharDimensionPanel(bubbleElement);
//                     } else {
//                         this.hideCharDimensionPanel();
//                     }
//                 }
//             } else if (evt.nativeEvent.button == 2) {
//                 this.currentBubbleId = bubbleElement.id;
//                 this.mapHeaderLabel = bubble.bubbleType == "H" ? this.getVariMessage("UNMAP_FROM_HEADER") : this.getVariMessage("MAP_TO_HEADER");
//                 this.showAllListItem = !this.isScreenReadOnly && bubble.bubbleState != 'A';
//                 this.displayRightClickMenu();
//             }
//         });
//     }

//     setBubbleContainerPressMove(bubbleElement, container) {
//         container.on('pressmove', (event) => {
//             if (this.checkMouseInTextBox(event.stageX, bubbleElement.location)
//                 && bubbleElement.location.x != event.stageX) {
//                 bubbleElement.location.circleX = event.stageX;
//                 let bubble = this.getBubble(bubbleElement.id, this.domain.bubbleList);
//                 if (bubble) {
//                     this.updateBubbleCircleLocation(event.stageX, bubble);
//                     container.x = event.stageX - bubbleElement.location.x;
//                     this.bubbleUpdated(bubbleElement.id, 0, false);
//                 }
//                 this.stage.update();
//             }
//         });
//     }

//     checkMouseInTextBox(x, location) {
//         return x < location.x + location.width + this.bubbleRadius && x > location.x;
//     }

//     updateBubbleCircleLocation(x, bubble) {
//         let location = JSON.parse(bubble.bubbleLocation);
//         location.circleX = x;
//         bubble.bubbleLocation = JSON.stringify(location);
//     }

//     activateCharDimensionPanel(bubbleElement) {
//         this.currentBubbleId = bubbleElement.id;
//         this.currentBubbleRecord = this.getBubble(bubbleElement.id, this.domain.bubbleList);
//         if (this.currentBubbleRecord) {
//             this.charDimensionsList = JSON.parse(this.currentBubbleRecord.charDimProperties);
//             this.currentBubbleRow = (this.charDimensionsList && this.charDimensionsList.length > 0) ?
//                 this.charDimensionsList[0] : {};
//             this.currentBubbleRowIndex = 0;
//             this.critRecordList = JSON.parse(this.currentBubbleRecord.critRecordList);
//             this.charDimEnabled = this.currentBubbleRecord.bubbleState == "N" && !this.isScreenReadOnly;
//             this.acceptEditLabel = this.charDimEnabled ? this.getVariMessage("ACCEPT") : this.getVariMessage("EDIT");
//             this.updateCharDim(this, this.charDimensionsList);
//             this.initiateCritInstructionElement();
//             if (!this.charDimensionPaneVisible) {
//                 this.showCharDimensionPanel();
//             } else {
//                 this.scopeApply();
//             }
//         }
//     }

//     toggleDisabled() {
//         return !this.toggledOverlay && (this.domain.recordEdited || this.isScreenReadOnly || !this.domain.bubbleList
//             || this.domain.bubbleList.length == 0);
//     }

//     datumModified(datumType) {
//         if (this.checkIfDatumSame() || !this.checkIfLetter(this.currentBubbleRow[datumType])) {
//             this.currentBubbleRow[datumType] = null;
//         } else {
//             this.charDimModified();
//         }
//     }

//     checkIfDatumSame() {
//         let datums = [ this.currentBubbleRow.primary, this.currentBubbleRow.secondary, this.currentBubbleRow.tertiary ];
//         datums = datums.filter(d => !this.isNullOrEmptyString(d));
//         return new Set(datums).size !== datums.length;
//     }

//     checkIfLetter(char) {
//         return /[a-zA-Z]/.test(char);
//     }

//     isFromNamePlate(x, y) {
//         if (this.xAxisSegCnt && this.yAxisSegCnt) {
//             let xAxisSegArea = this.originalCanvas.width / this.xAxisSegCnt;
//             let yAxisSegArea = this.originalCanvas.height / this.yAxisSegCnt;
//             let namePlateX = this.originalCanvas.width - xAxisSegArea * (this.xAxisSegCnt / 2 + .5);
//             let namePlateY = this.originalCanvas.height - yAxisSegArea;
//             return x > namePlateX && y > namePlateY;
//         }
//         return false;
//     }

//     getCharDimensionTextId(index) {
//         return 'charDimText' + index;
//     }

//     populateGlobalTolerance(text, tolerance, decCnt) {
//         if (text.includes("°")) {
//             if (decCnt == 1) {
//                 this.charManagementRecord.angleTolX = tolerance;
//             } else {
//                 this.charManagementRecord.angleTol = tolerance;
//             }
//         } else {
//             switch (decCnt) {
//                 case 0:
//                     this.charManagementRecord.decimalTol = tolerance;
//                     break;
//                 case 1:
//                     this.charManagementRecord.decimalTolX = tolerance;
//                     break;
//                 case 2:
//                     this.charManagementRecord.decimalTolXX = tolerance;
//                     break;
//                 case 3:
//                     this.charManagementRecord.decimalTolXXX = tolerance;
//                     break;
//             }
//         }
//     }

//     displayRightClickMenu() {
//         this.listElement.style.display = "block";
//         this.listElement.style.top = this.clickedY + "px";
//         this.listElement.style.left = this.clickedX + "px";
//         this.scopeApply();
//     }

//     closeCharDimensionPane() {
//         this.updateCharDimProperties(this);
//         this.hideCharDimensionPanel();
//     }

//     getNewBubbleId() {
//         let acceptedBubbles = [];

//         for (let i = this.bubbleElements.length - 1; i >= 0; i--) {
//             let bubbleElement = this.bubbleElements[i];
//             let bubbleAccepted = this.getBubble(bubbleElement.id, this.domain.bubbleList).bubbleState == 'A';
//             if (!bubbleAccepted) {
//                 if (this.checkBubbleNoGreater(bubbleElement)) {
//                     let nextId = this.nextNewBubbleId(bubbleElement.id, acceptedBubbles);
//                     this.bubbleUpdated(bubbleElement.id, nextId, false);
//                     bubbleElement.id = nextId;
//                     bubbleElement.text.text = nextId;
//                 } else {
//                     return this.nextNewBubbleId(bubbleElement.id, acceptedBubbles);
//                 }
//             } else {
//                 acceptedBubbles.push(bubbleElement.id);
//             }
//         }

//         return this.nextNewBubbleId(0, acceptedBubbles);
//     }

//     updateBubbleAdditionalProperties(goingToBubbleState) {
//         if (this.isNullOrUndefined(this.currentBubbleRecord.bubbleAdditionalProperties)) {
//             this.currentBubbleRecord.bubbleAdditionalProperties = this.getDefaultBubbleAdditionalProperties();
//         } else {
//             if (goingToBubbleState === "A") {
//                 let selectDeSelectPN = new Set(this.currentBubbleRecord.bubbleAdditionalProperties.deselectedPartNumberPkList);
//                 this.currentBubbleRecord.bubbleAdditionalProperties.selectedPartNumberPkList = this.getSelectDeselectPN(selectDeSelectPN);
//                 this.currentBubbleRecord.bubbleAdditionalProperties.deselectedPartNumberPkList = [];
//             } else {
//                 let selectDeSelectPN = new Set(this.currentBubbleRecord.bubbleAdditionalProperties.selectedPartNumberPkList);
//                 this.currentBubbleRecord.bubbleAdditionalProperties.deselectedPartNumberPkList = this.getSelectDeselectPN(selectDeSelectPN);
//                 this.currentBubbleRecord.bubbleAdditionalProperties.selectedPartNumberPkList = [];
//             }
//         }
//     }
//     getPartNumPartRevGridConfig() {
//         let self = this;
//         let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
//         gridConfig.columns = self.charManagementFormViewService.getParNumPartRevGridColumns(self.vari[0]);
//         gridConfig.export = { "enabled": false };
//         gridConfig.columnChooser = {
//             "visible": false,
//             "enabled": false,
//         };
//         gridConfig.groupPanel = {
//             "visible": false
//         };
//         gridConfig.editing = {
//             "mode":          'cell',
//             "allowUpdating": true
//         };
//         gridConfig.bindingOptions = {
//             "dataSource":            'vm.results',
//             'editing.allowUpdating': 'vm.gridcanedit',
//         };
//         delete gridConfig.height;
//         const superOnContentReady = gridConfig.onContentReady;
//         gridConfig.onContentReady = (e) => {
//             superOnContentReady(e);
//             let selectedKeys = e.component.getSelectedRowKeys();
//             if (selectedKeys.length == 0 && lodash.size(self.partNumPartRevGridData) > 0) {
//                 e.component.selectRows(self.partNumPartRevGridData[0]);
//             }
//         };
//         gridConfig.onEditorPreparing = ( e ) => {
//             $log.info( 'onEditorPreparing', e );
//             if ( e.parentType === "dataRow" && e.dataField == "isPNSelected" ) {
//                 e.editorOptions.onValueChanged =  ( args ) => {
//                     $log.info( 'onValueChanged', args );
//                     if (args.value || self.countSelectedPartNumber() > 1) {
//                         e.row.data.isPNSelected = args.value;
//                         let index = self.partNumPartRevGridData.indexOf(e.row.data);
//                         e.component.selectRowsByIndexes(index);
//                         if (args.value) {
//                             lodash.remove(self.currentBubbleRecord.bubbleAdditionalProperties.deselectedPartNumberPkList,
//                                 function(obj) {
//                                     return obj === self.partNumPartRevGridData[index].gCharMngmntPartNumRelPk;
//                                 });
//                         } else {
//                             self.currentBubbleRecord.bubbleAdditionalProperties.deselectedPartNumberPkList.push(self.partNumPartRevGridData[index].gCharMngmntPartNumRelPk);
//                         }
//                         self.bubblePartNumRelChanged();
//                     } else {
//                         e.setValue(!args.value);
//                     }
//                 };
//             }
//         };
//         gridConfig.onCellClick = (e) => {
//             let index = self.partNumPartRevGridData.indexOf(e.data);
//             e.component.selectRowsByIndexes(index);
//         };

//         return gridConfig;
//     }

//     openPartNumPartRevGrid() {
//         this.partNumPartRevGridData = [];
//         let selectedPkList = new Set(lodash.get(this, "currentBubbleRecord.bubbleAdditionalProperties.selectedPartNumberPkList", []));
//         let deSelectedPkList = new Set(lodash.get(this, "currentBubbleRecord.bubbleAdditionalProperties.deselectedPartNumberPkList", []));
//         const acceptedBubble = this.currentBubbleRecord.bubbleState == 'A' || this.currentBubbleRecord.bubbleState == 'C';
//         lodash.forEach(this.partNumberHeaderInfo.partNumberList, (headerPN) => {
//             let data = {};
//             if ((acceptedBubble && selectedPkList.has(headerPN.gCharMngmntPartNumRelPk))
//                 || (!acceptedBubble && !deSelectedPkList.has(headerPN.gCharMngmntPartNumRelPk))) {
//                 data.isPNSelected = true;
//             } else {
//                 data.isPNSelected = false;
//             }
//             data.partNumPartRev = headerPN.partNumber + "/" + (this.isNullOrEmptyString(headerPN.partRevision) ? "" : headerPN.partRevision);
//             data.gCharMngmntPartNumRelPk = headerPN.gCharMngmntPartNumRelPk;
//             this.partNumPartRevGridData.push(data);
//         });
//         angular.element("#partNumPartRevGridModal").modal('show');
//         this.partNumPartRevModalOpen = true;
//     }
//     headerPartNumberRelationGridUpdated() {
//         this.partNumberHeaderInfo.savePartNumberRelList = true;
//         this.dataModified();
//     }

//     getPartNumberHeaderGridConfig() {
//         const gridConfig = new GridController().getGridDefaultConfig();
//         gridConfig.columns = this.charManagementFormViewService.getPartNumberGridColumns(this.vari[0]);
//         gridConfig.export = { "enabled": false };
//         gridConfig.columnChooser = {
//             "visible": false,
//             "enabled": false,
//         };
//         gridConfig.groupPanel = {
//             "visible": false
//         };
//         gridConfig.editing = {
//             "mode": "cell",
//         };
//         gridConfig.bindingOptions = {
//             "dataSource":            'vm.results',
//             'editing.allowUpdating': 'vm.gridcanedit',
//         };
//         delete gridConfig.height;
//         const superOnContentReady = gridConfig.onContentReady;
//         gridConfig.onContentReady = (e) => {
//             superOnContentReady(e);
//             let selectedKeys = e.component.getSelectedRowKeys();
//             if (selectedKeys.length == 0 && this.partNumberHeaderInfo.partNumberList.length > 0) {
//                 e.component.selectRows(this.partNumberHeaderInfo.partNumberList[0]);
//             }
//         };
//         gridConfig.onCellDblClick = (e) => {
//             if ((e.column.dataField == "partNumber" || e.column.dataField == "partRevision")
//                 && e.rowType === "data"
//                 && this.isThePartNumberAssociatedToAcceptedBubbles(e.row.data)) {
//                 this.showWarningMessage("CANNOT_EDIT_PART_NUMBER_ASSOCIATED_TO_BUBBLE");
//             }
//         };
//         gridConfig.onEditorPreparing = (e) => {
//             if ((e.dataField == "partNumber" || e.dataField == "partRevision") && e.parentType === "dataRow") {
//                 if (!this.isThePartNumberAssociatedToAcceptedBubbles(e.row.data)
//                         && !(e.dataField == "partRevision" && this.checkIgnorePartRev())) {
//                     e.editorOptions.onValueChanged = (args) => {
//                         const previousValue = args.previousValue;
//                         const newValue = lodash.toUpper(args.value);
//                         if (previousValue != newValue) {
//                             this.removePartNumberFromDeselectListOfBubbles(e.row.data, this, this.partNumberHeaderInfo.partNumberList);
//                             this.updatePartDetailsInGridRow(e, newValue);
//                         }
//                     };
//                     e.editorOptions.onFocusOut = () => {
//                         this.disableStageSelection();
//                     };
//                     e.editorOptions.onFocusIn = () => {
//                         this.enableStageSelection();
//                     };
//                 } else {
//                     e.editorOptions.readOnly = true;
//                 }
//                 e.component.selectRows(e.row.data);
//             }
//         };
//         return gridConfig;
//     }

//     getPartNumberHeaderToMapGridConfig() {
//         const gridConfig = new GridController().getGridDefaultConfig();
//         gridConfig.columns = this.charManagementFormViewService.getPartNumberHeaderToMapGridColumns(this.vari[0]);
//         gridConfig.export = { "enabled": false };
//         gridConfig.columnChooser = {
//             "visible": false,
//             "enabled": false,
//         };
//         gridConfig.groupPanel = {
//             "visible": false
//         };
//         gridConfig.bindingOptions = {
//             "dataSource": 'vm.results',
//         };
//         gridConfig.height = 300;
//         const superOnContentReady = gridConfig.onContentReady;
//         gridConfig.onContentReady = (e) => {
//             superOnContentReady(e);
//             let selectedKeys = e.component.getSelectedRowKeys();
//             if (selectedKeys.length == 0 && this.partNumberHeaderInfo.partNumberList.length > 0) {
//                 e.component.selectRows(this.partNumberHeaderInfo.partNumberList[0]);
//             }
//         };
//         gridConfig.onCellDblClick = (e) => {
//             if (e.rowType === "data") {
//                 this.mapToSelectedHeaderPartNumber();
//             }
//         };
//         return gridConfig;
//     }

//     showPartNumberToMapModal() {
//         $('#partNumberListForMappingModal').modal('show');
//     }

//     mapToSelectedHeaderPartNumber() {
//         const rows = gridGetSelectedRowsDataAll(this.partNumberHeaderToMapGridContainer);
//         let bubble = this.getBubble(this.currentBubbleId, this.domain.bubbleList);
//         let headerValue = bubble ? bubble.bubbleText.replaceAll("\n", "") : null;
//         if (rows && rows.length > 0 && bubble && headerValue) {
//             // validate accepted bubbles
//             const row = rows[0];
//             row.partRevision = headerValue;
//             this.headerPartNumberRelationGridUpdated();
//             $('#partNumberListForMappingModal').modal('hide');
//             this.mapBubbleToHeaderAndLink(row.gCharMngmntPartNumRelPk);
//         }
//     }

//     updatePartDetailsInGridRow(e, newValue) {
//         const field = e.dataField;
//         if (field == "partNumber" && this.partNumberHeaderInfo.partNumberList
//             .find(r => r.partNumber == newValue && r.gCharMngmntPartNumRelPk != e.row.data.gCharMngmntPartNumRelPk)) {
//             this.showWarningMessage("DUPLICATE_PART_NUMBER_REL_EXIST");
//         } else {
//             e.setValue(newValue);
//             if (field == "partNumber") {
//                 this.getPartRevisionForPartNumber(newValue).then(partRevision => this.updatePartRevision(e.row.data.gCharMngmntPartNumRelPk, partRevision));
//             }
//             this.removeIfPreviousHeaderExist(field, true, e.row.data.gCharMngmntPartNumRelPk, true);
//             this.headerPartNumberRelationGridUpdated();
//         }
//     }

//     isThePartNumberAssociatedToAcceptedBubbles(partNumberRow) {
//         return this.domain.bubbleList.find(bubble => bubble.rStatus == 'A' &&
//             bubble.bubbleState == 'A' &&
//             lodash
//                 .get(bubble, "bubbleAdditionalProperties.selectedPartNumberPkList", [])
//                 .includes(partNumberRow.gCharMngmntPartNumRelPk));
//     }

//     hidePartNumPartRevModal() {
//         this.partNumPartRevModalOpen = false;
//         $('#partNumPartRevGridModal').modal('hide');
//     }

//     getGreyScaleValueForAutoScan() {
//         let greyScaleValueFromSystem = lodash.get(this.vari[0], 'autoScanDetectionParams.GREY_SCALE_PARAM', null);
//         if (greyScaleValueFromSystem) {
//             return greyScaleValueFromSystem;
//         }

//         let sensitivityLevel = lodash.get(this.charManagementRecord, 'sensitivityLevel');
//         let greyScaleValue;
//         switch (sensitivityLevel) {
//             case 'L':
//                 greyScaleValue = 50;
//                 break;
//             case 'H':
//                 greyScaleValue = 200;
//                 break;
//             default:
//                 greyScaleValue = 100;
//                 break;
//         }
//         return greyScaleValue;
//     }
//     bubblePartNumRelChanged() {
//         this.bubbleUpdated(this.currentBubbleId, 0, false);
//         this.dataModified();
//     }
//     getSelectDeselectPN(selectDeselectPnList) {
//         let PNList = [];
//         lodash.forEach(this.partNumberHeaderInfo.partNumberList, (headerPN) => {
//             if (!selectDeselectPnList.has(headerPN.gCharMngmntPartNumRelPk)) {
//                 PNList.push(headerPN.gCharMngmntPartNumRelPk);
//             }
//         });
//         return PNList;
//     }

//     getCharManagementStatus() {
//         if (this.domain.newRecord) {
//             return "NEW";
//         } else if (this.domain.currentSelectedRecord.isComplete === 'T') {
//             return "CMP";
//         }
//         return "WIP";
//     }

//     showResetRevertModal() {
//         angular.element("#resetRevertModal").modal("show");
//     }

//     resetBubbles() {
//         this.removeBubbles(this.bubbleElements);
//         this.dataModified();
//     }

//     revertBubbles() {
//         this.domain.bubbleList.forEach(bubble => {
//             if (bubble.bubbleState == 'A') {
//                 this.currentBubbleId = bubble.bubbleNo;
//                 this.currentBubbleRecord = bubble;
//                 this.charDimEnabled = false;
//                 this.bubbleAcceptEdit();
//             }
//         });
//         this.currentBubbleId = -1;
//         this.currentBubbleRecord = null;
//         this.dataModified();
//         this.stage.update();
//     }

//     selectBubbles(x, y, height, width) {
//         x = width >= 0 ? x : x + width;
//         y = height >= 0 ? y : y + height;
//         width = Math.abs(width);
//         height = Math.abs(height);
//         this.deselectBubbles();
//         this.selectedBubbles = this.getBubblesInArea(x, x + width, y, y + height);
//         this.selectedBubbles.forEach(bubble => {
//             this.colorCircle(bubble.circle, this.selectedBubbleColor);
//         });
//     }

//     getBubblesInArea(x1, x2, y1, y2) {
//         return this.bubbleElements.filter(bubble =>
//             bubble.rStatus == "A" && bubble.pageNo == this.currentPage && bubble.bubbleState != 'C' && this.checkBubbleInArea(bubble, x1, x2, y1, y2));
//     }

//     checkBubbleInArea(bubble, x1, x2, y1, y2) {
//         return bubble.location.circleX > x1 && bubble.location.circleX < x2
//             && bubble.location.y > y1 && bubble.location.y < y2;
//     }

//     selectionModeClicked() {
//         if (this.selectionMode && !this.selectPressedUpOnce) {
//             this.stopSelectionMode();
//         } else if (!this.selectionMode) {
//             this.selectionMode = true;
//             this.selectionModeUiChanges(false);
//         }
//         $("#selectionButton").trigger('blur');
//         this.scopeApply();
//     }

//     deselectBubbles() {
//         if (this.selectedBubbles && this.selectedBubbles.length > 0) {
//             this.selectedBubbles.forEach(bubble => {
//                 this.colorCircle(bubble.circle, bubble.bubbleState == 'A' ? this.acceptedBubbleColor : this.activeBubbleColor);
//             });
//         }
//         this.selectedBubbles = [];
//         this.stage.update();
//     }

//     updateReferenceLocation(bubble) {
//         let charDimensionList = JSON.parse(bubble.charDimProperties);
//         if (charDimensionList[0].referenceLocation) {
//             bubble.charDimProperties = JSON.stringify(this.updateRefLocationInList(charDimensionList, bubble.bubbleNo));
//             let critRecordList = JSON.parse(bubble.critRecordList);
//             bubble.critRecordList = JSON.stringify(this.updateRefLocationInList(critRecordList, bubble.bubbleNo));
//         }
//     }

//     updateRefLocationInList(list, id) {
//         let refLocation = this.updateReferenceLocationString(list[0].referenceLocation, id);
//         list.forEach(item => item.referenceLocation = refLocation);
//         return list;
//     }

//     updateReferenceLocationString(referenceLocation, id) {
//         let idIndex = referenceLocation.lastIndexOf(".");
//         return referenceLocation.substring(0, idIndex + 1) + id;
//     }

//     checkDragged(width, height) {
//         return this.selectDragStarted && Math.abs(width) > 15 || Math.abs(height) > 15;
//     }

//     resequenceAcceptedBubbles() {
//         this.sortedBubblesByPosition(this.bubbleElements);
//         let newId = 1;
//         let newBubbleList = [];
//         let updatedBubbles = [];
//         this.bubbleElements.forEach(elem => {
//             let oldBubble = this.getBubble(elem.id, this.domain.bubbleList);
//             if (oldBubble) {
//                 let newBubble = lodash.cloneDeep(oldBubble);
//                 if (newBubble.bubbleNo != newId) {
//                     newBubble.bubbleNo = newId;
//                     updatedBubbles.push(newBubble);
//                 }
//                 newBubbleList.push(newBubble);
//                 this.updateReferenceLocation(newBubble);
//             }
//             elem.id = newId;
//             elem.text.text = newId;
//             newId++;
//         });

//         this.domain.bubbleList = newBubbleList;

//         updatedBubbles.forEach(bubble => this.bubbleUpdated(bubble.bubbleNo, bubble.bubbleNo, false));

//         this.stage.update();
//         this.scopeApply();
//         this.saveRecord(this.charManagementRecord).then(() => {
//             let message = this.getVariMessage("THE_RESEQUENCING_PROCESS_COMPLETED_WOULD_YOU_REVIEW_THE_RESULTS_BEFORE_FINALIZING_COMPLETION");
//             this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
//                 .then(response => {
//                     if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
//                         this.completeYes();
//                     }
//                 });
//         });
//     }

//     sortedBubblesByPosition(list) {
//         list.sort((a, b) => {
//             if (a.pageNo == b.pageNo && a.location.y == b.location.y) {
//                 return a.location.circleX - b.location.circleX;
//             } else if (a.pageNo == b.pageNo) {
//                 return a.location.y - b.location.y;
//             } else {
//                 return a.pageNo - b.pageNo;
//             }
//         });
//     }

//     areBubbleSequenced() {
//         let sortedBubbles = lodash.cloneDeep(this.bubbleElements);
//         this.sortedBubblesByPosition(sortedBubbles);
//         let id = 1;
//         for (let bubble of sortedBubbles) {
//             if (bubble.id != id) {
//                 return false;
//             }
//             id++;
//         }
//         return true;
//     }

//     finallyExport() {
//         this.jspdf.save(this.charManagementRecord.fileName, { "returnPromise": true }).then(() => {
//             this.domain.exporting = false;
//             if (this.currentPage != this.pageBeforeExporting) {
//                 this.currentPage = this.pageBeforeExporting - 1;
//                 this.nextPage();
//             }
//             this.hideLoadPanel();
//         });
//     }

//     exportDrawing () {
//         this.showLoadPanel();

//         this.jspdf = new jsPDF("l", "px", [ this.originalCanvas.width / this.scale,
//             this.originalCanvas.height / this.scale ], true);
//         this.pdfWidth = this.jspdf.internal.pageSize.getWidth();
//         this.pdfHeight = this.jspdf.internal.pageSize.getHeight();
//         this.pageBeforeExporting = this.currentPage;
//         if (this.currentPage == 1) {
//             this.exportCurrentPage();
//         } else {
//             this.currentPage = 0;
//             this.nextPage();
//         }
//     }

//     exportCurrentPage() {
//         let demoCanvas = document.getElementById('demoCanvas');
//         let imgData = demoCanvas.toDataURL("image/jpeg", 1.0);
//         this.jspdf.addImage(imgData, 'JPG', 0, 0, this.pdfWidth, this.pdfHeight);
//         if (this.currentPage == this.totalPage) {
//             this.finallyExport();
//         } else {
//             this.jspdf.addPage();
//             this.nextPage();
//         }
//     }

//     stopSelectionMode() {
//         this.selectionMode = false;
//         this.selectDragStarted = false;
//         this.selectPressedUpOnce = false;
//         this.selectionModeUiChanges(true);
//         this.deselectBubbles();
//     }

//     selectionModeUiChanges(stop) {
//         $("#selectionButton").css("background-color", stop ? this.selectionButtonInactiveColor : this.selectionButtonActiveColor);
//         this.mergeLabel = stop ? this.vari[0].MERGE : this.vari[0].MERGE_ALL_SELECTED;
//     }

//     completeValidation() {
//         return this.checkInspectionTypePopulated() && this.checkAtLeastOnePartNumberAssociated();
//     }

//     checkAtLeastOnePartNumberAssociated() {
//         if (!this.partNumberHeaderInfo.partNumberList || this.partNumberHeaderInfo.partNumberList.length == 0) {
//             this.showWarningMessage("DRAWING_REQUIRES_AT_LEAST_ONE_PART_NUMBER");
//             return false;
//         } else {
//             return true;
//         }
//     }

//     getPartRevisionForPartNumber(partNumber) {
//         if (this.checkIgnorePartRev()) {
//             return Promise.resolve(this.getSubstPartRev(this.charManagementRecord.inspectionType));
//         }
//         let params = {
//             "partNumber":   partNumber,
//             "businessUnit": this.userData.businessUnit
//         };
//         return this.dataService.getItemMaster(params).then(data => {
//             if (data.data.message) {
//                 this.showWarningMessage(data.data.message);
//                 return null;
//             } else if (this.objectIsEmpty(data.data.itemMaster)) {
//                 this.showWarningMessage("PART_NUMBER_NOT_FOUND_PART_REV_NOT_AUTOMATICALLY_SET");
//                 return null;
//             } else {
//                 return data.data.itemMaster.partRevision;
//             }
//         });
//     }

//     countSelectedPartNumber() {
//         return this.partNumPartRevGridData.filter(row => row.isPNSelected).length;
//     }

//     updatePartRevision(gCharMngmntPartNumRelPk, partRevision) {
//         let rowIndex = this.partNumberHeaderInfo.partNumberList.findIndex(row => row.gCharMngmntPartNumRelPk == gCharMngmntPartNumRelPk);
//         if (rowIndex > -1) {
//             this.partNumberHeaderInfo.partNumberList[rowIndex].partRevision = partRevision;
//         }
//     }

//     checkIgnorePartRev() {
//         return this.domain.getIpRiSetup(this.charManagementRecord.inspectionType).ignorePartRev == "T";
//     }

//     makeCharDimTextEditable() {
//         let charDimensionTextRows = document.getElementById('charBody').children;
//         if (charDimensionTextRows && charDimensionTextRows.length > 0) {
//             for (let element of charDimensionTextRows) {
//                 if (lodash.startsWith(element.id, "charDimText")) {
//                     element.contentEditable = true;
//                 }
//             }
//         }
//     }
//     getBubbleIndex(id, list) {
//         return list.findIndex(b => b.bubbleNo == id && b.rStatus == 'A');
//     }
//     checkIfAtleastOnePartNumberIsAssociatedWithBubble() {
//         if (lodash.size(lodash.get(this.currentBubbleRecord, "bubbleAdditionalProperties.deselectedPartNumberPkList", []))
//         === lodash.size(lodash.get(this.partNumberHeaderInfo, "partNumberList", []))) {
//             this.showWarningMessage("DRAWING_REQUIRES_AT_LEAST_ONE_PART_NUMBER");
//             return false;
//         }
//         return true;
//     }
//     updateHeaderInfo(partToDelete) {
//         this.removeIfPreviousHeaderExist("partNumber", true, partToDelete.gCharMngmntPartNumRelPk, true);
//         this.removeIfPreviousHeaderExist("partRevision", true, partToDelete.gCharMngmntPartNumRelPk, true);
//         this.removePartNumberFromDeselectListOfBubbles(partToDelete, this, this.partNumberHeaderInfo.partNumberList);
//         this.headerPartNumberRelationGridUpdated();
//     }
// }
