// LINT_TAG F5C43902C21DA937BFE9889677C73C3C246EA5EED6096A0447FD21CE0EF44E5C
'use strict';
import $log from 'hlog';
import ViewAllocationsController from '../viewAllocations.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from './../../../grid/grid.controller';
import { setupConditionFormat, openConditionFormat, formatGridRows } from "../../../common/conditionFormat/conditionFormat.controller";
import moment from 'moment';

class ViewAllocationsListController extends ViewAllocationsController {
    constructor ( viewAllocationsListService, dataService, $state, viewAllocationsDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'viewAllocationsList', dataService, viewAllocationsDomain, viewAllocationsListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.viewAllocationsListService = viewAllocationsListService;
        this.domain = viewAllocationsDomain;
        let self = this;
        this.domain.clear();
        this.formattingConditions = [];
        this.gridListContainer = this.enums.VIEW_ALLOCATIONS_GRID_LIST_CONTAINER;
        this.gridListGenericName = this.enums.VIEW_ALLOCATIONS_GRID_LIST_GENERIC_NAME;
        this.viewAllocationsrMassListGridContainer = this.enums.VIEW_ALLOCATIONS_MASS_GRID_LIST_CONTAINER;
        this.viewAllocationsrMassListGenericName = this.enums.VIEW_ALLOCATIONS_MASS_GRID_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.materialExpirViewOverrideGridContainer = this.enums.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_CONTAINER;
        this.materialExpirViewOverrideGridGenericName = this.enums.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_GENERIC_NAME;
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this);
        this.materialExpirViewOverrideGridData = [];
        this.currentSelectedViewOverrideRecord = null;
        this.initViewOverrideAttachmentBar();

        this.queryArg = {
            "queryType":    'IM_VIEW_ALLOC',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.queryData,
            "autoLoad":     false,
            "ctx":          this,
        };

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );

        $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
            setupConditionFormat(self, self.enums.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_ALLOCATION);
        });

        $scope.$on( 'VIEW_OVERRIDE', function ( ) {
            self.getMaterialExpirViewOverrideList();
        } );
        this.getCurrentDate();
    }

    getCurrentDate() {
        this.dataService.getCurrentDBTime().then(data => {
            if (data.message) {
                this.currentDate = new Date();
            } else {
                this.currentDate = moment(data.data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    refreshGrid() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.repaint();
    }

    formatRows(e) {
        let conditionalFormatMap = this.enums.CONDITIONAL_FORMAT.TCM_VIEW_ALLOCATION;
        let getterMap = {};
        getterMap[conditionalFormatMap.partNumber.columnValue] = (data) => data.partNumber;
        getterMap[conditionalFormatMap.shelfLifeExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.shelfLifeExpirationDate);
        getterMap[conditionalFormatMap.roomTemperatureExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.roomTemperatureExpirationDate);
        getterMap[conditionalFormatMap.remainingCoolerMinutes.columnValue] = (data) => data.remainingCoolerMinutes;
        getterMap[conditionalFormatMap.coolerExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.coolerExpirationDate);
        getterMap[conditionalFormatMap.matHandlingExpLifeDate.columnValue] = (data) => this.frmtDateToDate(data.matHandlingExpLifeDate);
        getterMap[conditionalFormatMap.shelfLifeWipExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.shelfLifeExpirationDate);
        getterMap[conditionalFormatMap.dateCured.columnValue] = (data) => this.frmtDateToDate(data.dateCured);

        formatGridRows(e, this.formattingConditions, getterMap, conditionalFormatMap);
    }

    processFormatGroup(group, data) {
        $log.info("processFormatGroup", group);
        let relation = group.relation;
        let conditions = group.conditions;
        if (relation == 'AND') {
            for (let i = 0; i < conditions.length; i++) {
                let obj = conditions[i];
                let res;
                if (obj.conditions) {
                    res = this.processFormatGroup(obj, data);
                } else {
                    res = this.processFormatCriteria(obj, data);
                }
                if (!res) {
                    return false;
                }
            }
            return true;
        } else {
            for (let i = 0; i < conditions.length; i++) {
                let obj = conditions[i];
                let res;
                if (obj.conditions) {
                    res = this.processFormatGroup(obj, data);
                } else {
                    res = this.processFormatCriteria(obj, data);
                }
                if (res) {
                    return true;
                }
            }
            return false;
        }
    }

    processFormatCriteria(crit, data) {
        $log.info("processFormatCriteria: ", crit, data);
        let arr = crit.criteriaValue;
        switch (crit.columnValue) {
            case "shelfLifeExpirationDate":
                if (data.shelfLifeExpirationDate) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            let updatedDate = moment(this.currentDate);
                            let shelfLifeExpirationDate = this.frmtDateToDate(data.shelfLifeExpirationDate);
                            if (updatedDate.add(val, 'days').isSame(shelfLifeExpirationDate, 'day')) {
                                return true;
                            }
                        }
                    }
                }
                return false;
            case "roomTemperatureExpirationDate":
                if (data.roomTemperatureExpirationDate) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            let updatedDate = moment(this.currentDate);
                            if (updatedDate.add(val, 'days').isSame(data.roomTemperatureExpirationDate, 'day')) {
                                return true;
                            }
                        }
                    }
                }
                return false;
            case "partNumber":
                if (data.partNumber) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        switch (crit.operationValue) {
                            case "START":
                                if (data.partNumber.startsWith(val)) {
                                    return true;
                                }
                                break;
                            case "END":
                                if (data.partNumber.endsWith(val)) {
                                    return true;
                                }
                                break;
                            case "CONTAIN":
                                if (data.partNumber.indexOf(val) > -1) {
                                    return true;
                                }
                                break;
                            case "NOTCONTAIN":
                                if (data.partNumber.indexOf(val) == -1) {
                                    return true;
                                }
                                break;
                            default:
                                break;
                        }
                    }
                }
                return false;
            default:
                return false;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.viewAllocationsListGridData.length > 0) {
                if (keys.length == 0 && angular.equals(self.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                }
                self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                self.domain.viewAllocationsListGridDataResult = e.component.getDataSource().items();
                self.domain.currentRecordIndex = self.domain.viewAllocationsListGridDataResult.indexOf(self.domain.currentSelectedRecord);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.domain.currentSelectedRecordList = e.selectedRowsData;
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentSelectedRecord = e.data;
                self.domain.currentRecordIndex = self.domain.viewAllocationsListGridDataResult.indexOf(e.data);
            }
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == "data" && !e.data.dateCured) {
                self.formatRows(e);
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
            let settings = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":     self.vari[0].CONDITIONAL_FORMATTING,
                    "disabled": true,
                    "icon":     "fa fa-dashboard",
                    "onClick":  function() {
                        openConditionFormat();
                    },
                    "onInitialized": function(e) {
                        self.getTcmImSetup(e);
                    }
                }
            };
            e.toolbarOptions.items.unshift(settings);
        };

        return gridConfig;
    }

    queryData(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        $log.info('queryData: ', params);
        this.domain.lastQuery = angular.copy(params);
        this.viewAllocationsListService.getViewAllocationQueryList(params).then(data => {
            $log.info('getViewAllocationQueryList: ', data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessViewAllocationsList').modal('show');
            } else {
                this.domain.viewAllocationsListGridData = data.viewAllocationList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
            }
        } );
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "caption":   lang.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.STORAGE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poReleaseNum',
                "caption":   lang.PO_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'vname',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateOfInventory',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'receivedBy',
                "caption":   lang.RECEIVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'mslLevel',
                "caption":   lang.MOISTURE_SENSITIVITY_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'cureType',
                "caption":   lang.CURE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'msdsNumber',
                "caption":   lang.MSDS_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   lang.SHELF_LIFE_DAYS
            },
            {
                "alignment": 'center',
                "dataField": 'roomLifeMinutes',
                "caption":   lang.ROOM_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'requalificationPerformed',
                "dataType":  'number',
                "caption":   lang.REQUALIFICATIONS_PERFORMED
            },
            {
                "alignment": 'center',
                "dataField": 'requalificationsAllowed',
                "dataType":  'boolean',
                "caption":   lang.REQUALIFICATIONS_ALLOWED
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang.REMAINING_ROOM_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateReceiverCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVER_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'inspectedBy',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'receiverDisposition',
                "caption":   lang.RECEIVER_DISPOSITION
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNumber',
                "caption":   lang.CERTIFICATE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'cureLoginId',
                "caption":   lang.CURE_LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'dateCured',
                "caption":   lang.DATE_CURED,
                "dataType":  'datetime'
            },
            {
                "alignment": 'center',
                "dataField": 'ovenAutoclave',
                "caption":   lang.OVEN_AUTOCLAVE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'datetime',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment":          'center',
                "dataField":          'suppressMatAllocToHost',
                "caption":            lang.SUPPRESS_MATERIAL_ALLOCATION_TO_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.suppressMatAllocToHost == 'T' || data.suppressMatAllocToHost == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'roomTemperatureExpirationDate',
                "dataType":  'datetime',
                "caption":   lang.ROOM_TEMP_EXPIRATION
            },
            {
                "alignment": 'center',
                "dataField": 'coolerExpirationDate',
                "dataType":  'date',
                "caption":   lang.COOLER_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'remainingCoolerMinutes',
                "caption":   lang.REMAINING_COOLER_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'matHandlingExpLifeDate',
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.MATERIAL_HANDLING_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'remHandlingLifeMinCure',
                "caption":   lang.REMAINING_HANDLING_LIFE_MINUTES_AT_CURE
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_TRANSACTION
            },
            {
                "alignment": 'center',
                "dataField": 'transactionSn',
                "dataType":  'number',
                "caption":   lang.TRANSACTION_SN
            },
            {
                "alignment": 'center',
                "dataField": 'remRoomMinAtCure',
                "caption":   lang.REMAINING_ROOM_MINUTES_AT_CURE
            },
            {
                "alignment": 'center',
                "dataField": 'parentInventoryItemNumber',
                "caption":   lang.PARENT_INVENTORY_ITEM_NUMBER
            },
        ];
        return columns;
    }

    initViewOverrideAttachmentBar() {
        this.viewOverrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };
        this.setupAttachBars(this.viewOverrideAttachSettings);
    }

    getMaterialExpirViewOverrideGridConfig(self) {
        if (!self) {
            self = this;
        }
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getMaterialExpirViewOverrideGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let veiwOverrideGridData = e.component.getVisibleRows().map(row => row.data);
            if (veiwOverrideGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.viewOverrideAttachSettings.attachmentGrp = e.selectedRowsData[0].overrideAttachmentGrp;
            this.currentSelectedViewOverrideRecord = e.selectedRowsData[0];
        };

        return gridConfig;
    }

    getMaterialExpirViewOverrideGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'whoApproved',
                "caption":   lang.WHO_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  'datetime',
                "caption":   lang.DATE
            },
            {
                "alignment": 'center',
                "dataField": 'comments',
                "caption":   lang.COMMENTS
            },
        ];
        return columns;
    }

    getMaterialExpirViewOverrideList() {
        this.materialExpirViewOverrideGridData = [];
        this.viewOverrideAttachSettings.attachmentGrp = 0;
        let params = {
            "modLinkFrom":  "TCM_MAT_ALLOC",
            "businessUnit": this.userData.businessUnit
        };
        params.matAllocSnsnList = this.domain.currentSelectedRecordList.map(row => {
            return row.imMaterialAllocationPk;
        });
        this.viewAllocationsListService.getMaterialExpirViewOverrideList(params).then(res => {
            if (res.message) {
                this.warningMessage = this.getVariMessage(res.message);
                angular.element('#warningMessViewAllocationsList').modal('show');
            } else {
                this.materialExpirViewOverrideGridData = res.materialExpirSupOverrideList ? res.materialExpirSupOverrideList : [];
                if (this.materialExpirViewOverrideGridData.length > 0) {
                    this.viewOverrideAttachSettings.attachmentGrp = this.materialExpirViewOverrideGridData[0].overrideAttachmentGrp;
                    this.currentSelectedViewOverrideRecord = this.materialExpirViewOverrideGridData[0];
                }
                angular.element('#materialExpirViewOverrideModal').modal('show');
            }
        });
    }

    getViewAllocationsMassUpdateListGridConfig(self) {
        //Load default config from Grid Component
        let viewAllocationsrMassUpdateListGridConfig = new GridController().getGridDefaultConfig();
        viewAllocationsrMassUpdateListGridConfig.wordWrapEnabled = true;
        viewAllocationsrMassUpdateListGridConfig['height'] = 400;
        viewAllocationsrMassUpdateListGridConfig.scrolling = {
            "mode": 'infinite'
        };
        viewAllocationsrMassUpdateListGridConfig.columnAutoWidth = true;
        viewAllocationsrMassUpdateListGridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };
        viewAllocationsrMassUpdateListGridConfig['columns'] =  [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   self.vari[0].WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   self.vari[0].SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'datetime',
                "caption":   self.vari[0].SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'roomTemperatureExpirationDate',
                "dataType":  'datetime',
                "caption":   self.vari[0].ROOM_TEMP_EXPIRATION
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   self.vari[0].REMAINING_ROOM_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   self.vari[0].INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'remainingCoolerMinutes',
                "caption":   self.vari[0].REMAINING_COOLER_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   self.vari[0].PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   self.vari[0].PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'coolerExpirationDate',
                "dataType":  'datetime',
                "caption":   self.vari[0].COOLER_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'matHandlingExpLifeDate',
                "dataType":  'datetime',
                "caption":   self.vari[0].MATERIAL_HANDLING_LIFE_EXPIRATION_DATE
            },

        ];
        viewAllocationsrMassUpdateListGridConfig.onRowPrepared = ( e ) => {
            if ( e.rowType == 'data' && e.data.disableRow) {
                e.rowElement.css('background', '#ababab');
            }
        };

        viewAllocationsrMassUpdateListGridConfig['stateStoring'] = initGridStateStoring(this, this.viewAllocationsrMassListGridContainer, this.viewAllocationsrMassListGenericName);
        viewAllocationsrMassUpdateListGridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.viewAllocationsrMassListGridContainer, self.viewAllocationsrMassListGenericName, self.gridConfigList, self.vari[0]);
        };
        return viewAllocationsrMassUpdateListGridConfig;
    }

    resetMassUpdateData() {
        this.selectedRowsDataForMassUpdate = [];
        this.newShelfLifeExpirationDate = null;
        this.newRoomTempExpirationDate = null;
        this.newCoolerExpirationDate = null;
        this.newMatHandLifeExpirationDate = null;
        this.newShelfLifeWipExpirationDate = null;
        this.newRemainingRoomMinutes = null;
        this.newRemainingCoolerMinutes = null;
    }

    allowMassUpdate () {
        return (!this.domain.isScreenReadOnly && this.domain.currentSelectedRecordList.length > 0 && this.domain.pwAdmin.allowAllocatedMaterialMassUpdate == 'T');
    }

    massUpdateOpen() {
        this.resetMassUpdateData();
        this.selectedRowsDataForMassUpdate = angular.copy(gridGetSelectedRowsDataAll(this.gridListContainer));
        this.viewAllocationsMassListGridConfig = this.getViewAllocationsMassUpdateListGridConfig(this);
        angular.element("#viewAllocationsMassUpdateModal").modal("show");
    }

    updateGridData(updatedInfo) {
        if (this.domain.viewAllocationsListGridData && updatedInfo) {
            updatedInfo.forEach((element) => {
                let index = this.domain.viewAllocationsListGridData.findIndex(item => item.imMaterialAllocationPk == element.imMaterialAllocationPk);
                if (index != -1) {
                    this.domain.viewAllocationsListGridData[index].shelfLifeExpirationDate = element.shelfLifeExpirationDate;
                    this.domain.viewAllocationsListGridData[index].roomTemperatureExpirationDate = element.roomTemperatureExpirationDate;
                    this.domain.viewAllocationsListGridData[index].coolerExpirationDate = element.coolerExpirationDate;
                    this.domain.viewAllocationsListGridData[index].matHandlingExpLifeDate = element.matHandlingExpLifeDate;
                    this.domain.viewAllocationsListGridData[index].shelfLifeWipExpirationDate = element.shelfLifeWipExpirationDate;
                    this.domain.viewAllocationsListGridData[index].remainingRoomMinutes = element.remainingRoomMinutes;
                    this.domain.viewAllocationsListGridData[index].remainingCoolerMinutes = element.remainingCoolerMinutes;
                }
            });
        }
    }

    massUpdateClickOk() {
        let params = {
            "newShelfLifeExpirationDate":    this.dateToFrmtDateDetailedWithoutAmPm(this.newShelfLifeExpirationDate),
            "newRoomTempExpirationDate":     this.dateToFrmtDateDetailedWithoutAmPm(this.newRoomTempExpirationDate),
            "newCoolerExpirationDate":       this.dateToFrmtDateDetailedWithoutAmPm(this.newCoolerExpirationDate),
            "newMatHandLifeExpirationDate":  this.dateToFrmtDateDetailedWithoutAmPm(this.newMatHandLifeExpirationDate),
            "newShelfLifeWipExpirationDate": this.dateToFrmtDateDetailedWithoutAmPm(this.newShelfLifeWipExpirationDate),
            "newRemainingRoomMinutes":       this.newRemainingRoomMinutes,
            "newRemainingCoolerMinutes":     this.newRemainingCoolerMinutes,
            "businessUnit":                  this.userData.businessUnit,
            "imMaterialAllocationPkList":    this.selectedRowsDataForMassUpdate.map(row=> row.imMaterialAllocationPk)
        };
        if (this.newShelfLifeExpirationDate || this.newRoomTempExpirationDate || this.newCoolerExpirationDate || this.newMatHandLifeExpirationDate
            || this.newShelfLifeWipExpirationDate || this.newRemainingRoomMinutes || this.newRemainingCoolerMinutes) {
            this.viewAllocationsListService.massUpdateViewAllocationList(params).then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateGridData(data.viewAllocationList);
                    angular.element("#viewAllocationsMassUpdateModal").modal("hide");
                    getGridInstance(this.gridListContainer).clearSelection();
                }
            });
        }
    }
}

export default ViewAllocationsListController;
