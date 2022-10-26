// LINT_TAG C1D05A045AAD425550D3F5CCEF2CC8A3188A3976EAA18B0866588DED684E33B1
'use strict';
import WorkInstructionController from '../workInstruction.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, getAllSortOptions, gridDoubleClick } from '../../grid/grid.controller';
import $log from 'hlog';

class WorkInstructionListController extends WorkInstructionController {
    constructor ( dataService, workinstructiondomain, workInstructionListservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( dataService, workinstructiondomain, workInstructionListservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService );
        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        this.clickTimer = null;
        this.routeListGridData = [];
        this.routeListGridContainer = this.enums.SFE_WORK_INST_ROUTE_GRID_CONTAINER;
        this.routeListGridGenericName = this.enums.SFE_WORK_INST_ROUTE_GRID_GENERIC_NAME;
        this.routeListGridConfig = this.routeListGridConfig(this);
        if (this.domain.workInstructions.routingList) {
            this.routeListGridData = this.domain.workInstructions.routingList;
        }

        this.woListGridData = [];
        this.woListGridContainer = this.enums.SFE_WORK_INST_WO_GRID_CONTAINER;
        this.woListGridGenericName = this.enums.SFE_WORK_INST_WO_GRID_GENERIC_NAME;
        this.woListGridConfig = this.woListGridConfig(this);
        if ( this.domain.workInstructions.workOrderList) {
            this.woListGridData = this.domain.workInstructions.workOrderList;
        }

        var self = this;
        $scope.$on('WORK_INSTRUCTIONS_CLEARED', function(event, arg) {
            self.woListGridData = [];
            self.routeListGridData = [];
        });

        $scope.$on("UPDATE_WORK_ORDER_SELECTION", () => {
            this.changeSelectedRow(self.woListGridContainer);
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( " tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        this.isGridFirstLoad = true;
        this.activate();
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.workInstructions.workOrderList) {
            this.domain.workInstructions.workOrderList = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.workInstructions.workOrderList.slice(),
            "paginate": false
        });
        this.woListGridData = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    clearGridSelection() {
        this.domain.workInstructions.selectedWoIndex = -1;
        this.domain.workInstructions.selectedWo = null;
        let dataGrid = getGridInstance(this.woListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.workInstructions.selectedWoIndex = this.woListGridData.indexOf(this.domain.workInstructions.selectedWo);
        if (this.domain.workInstructions.selectedWoIndex == -1) {
            if (this.woListGridData.length > 0) {
                this.domain.workInstructions.selectedWoIndex = 0;
                this.domain.workInstructions.selectedWo = this.woListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    routeListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getRouteListGridColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            if (self.domain.workInstructions.routingList && self.domain.workInstructions.routingList.length > 0 && this.isGridFirstLoad) {
                var keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 && !self.domain.workInstructions.selectedRoutingIndex) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.workInstructions.selectedRoutingIndex = 0;
                } else {
                    e.component.selectRowsByIndexes(self.domain.workInstructions.selectedRoutingIndex);
                }
                self.domain.workInstructions.selectedRouting = self.domain.workInstructions.routingList[self.domain.workInstructions.selectedRoutingIndex];
                self.setHeader();
                self.isGridFirstLoad = false;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // var currentIndex = self.domain.workInstructions.routingList.indexOf(e.selectedRowsData[0]);
            if (self.routeListGridData.length > 0) {
                self.domain.workInstructions.selectedRoutingIndex = self.domain.workInstructions.routingList.indexOf(e.selectedRowsData[0]);
                self.domain.workInstructions.selectedRouting = self.domain.workInstructions.routingList[self.domain.workInstructions.selectedRoutingIndex];

                //wipe out step index in domain due to refreshed operation Step
                self.domain.workInstructions.selectedOperationStepIndex = null;
                self.domain.workInstructions.selectedOperationStep = null;

                // if(this.domain.workInstructions.selectedRouting){
                //     if(this.domain.workInstructions.selectedRouting.partNumber == null || this.domain.workInstructions.selectedRouting.partNumber == "N/A"){
                //         this.warningMessage = this.vari[0].NO_PART_NUMBER_ON_RECORD_FOR_SPEC_INST;
                //         angular.element('#generalWorkInstructionListWarningModal').modal('show');
                //     }
                //     // else{
                //     //     this.clickOk();
                //     // }
                // }
                self.getRoutingStepRelation(self.domain.workInstructions.selectedRouting);
                // else{
                //     this.clickOk();
                // }
                this.setHeader();
                this.domain.workInstructions.disallowApprove = !this.allowApprovalTab();
                if (this.domain.workInstructions.selectedRouting && this.domain.workInstructions.selectedRouting.routeCode) {
                    this.findPartNumbers(this.domain.workInstructions.selectedRouting.routeCode);
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            // self.domain.workInstructions.selectedRouting = e.data;
            // self.getRoutingStepRelation(self.domain.workInstructions.selectedRouting);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.routeListGridContainer, self.routeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.routeListGridContainer, self.routeListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    woListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getWoListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        },
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            if (self.domain.workInstructions.workOrderList.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.workInstructions.selectedWo == null) {
                        self.domain.workInstructions.selectedWo = self.woListGridData[0];
                    }
                    self.domain.workInstructions.selectedWoIndex = self.woListGridData.indexOf(self.domain.workInstructions.selectedWo);
                    if (self.domain.workInstructions.selectedWoIndex >= 0) {
                        self.changeSelectedRow(self.woListGridContainer);
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.woListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.woListGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.workInstructions.selectedWo = e.selectedRowsData[0];
                self.domain.workInstructions.selectedWoIndex = self.woListGridData.indexOf(e.selectedRowsData[0]);
                //wipe out step index in domain due to refreshed operation Step
                self.domain.workInstructions.selectedOperationStepIndex = null;
                self.domain.workInstructions.selectedOperationStep = null;
                self.getWoStepRelation(self.domain.workInstructions.selectedWo);
                self.getWorkOrderSpecificInstructionList(self.domain.workInstructions.selectedWo);
                self.setHeader();
                this.domain.workInstructions.disallowApprove = !this.allowApprovalTab();
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navigateToSpecificInstructionTab();
                } else {
                    self.domain.workInstructions.selectedWo = e.data;
                    self.domain.workInstructions.selectedWoIndex = self.woListGridData.indexOf(e.data);
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.woListGridContainer, self.woListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.woListGridContainer, self.woListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow(container) {
        let dataGrid = this.getDataGrid();
        if (this.domain.workInstructions.queryType == 'routing') {
            dataGrid.selectRows(this.domain.workInstructions.selectedRouting, false).then(() => {
                setTimeout(()=> {
                    this.scrollToSelectedListRow(dataGrid, this.domain.workInstructions.selectedRoutingIndex);
                }, 300);
            });
        } else {
            dataGrid.selectRows(this.domain.workInstructions.selectedWo, false ).then(() => {
                setTimeout(()=> {
                    this.scrollToSelectedListRow(dataGrid, this.domain.workInstructions.selectedWoIndex);
                }, 300);
            });
        }
        this.setHeader();
        // dataGrid.refresh();
        // this.scrollToSelectedListRow( dataGrid, this.domain.currentCommodityRecordIndex );
    }

    getDataGrid () {
        let dataGrid;
        if (this.domain.workInstructions.queryType == 'routing') {
            dataGrid = getGridInstance( this.routeListGridContainer );
        } else {
            dataGrid = getGridInstance( this.woListGridContainer );
        }
        return dataGrid;
    }

    // clickOk(){
    //     this.getRoutingStepRelation(this.domain.workInstructions.selectedRouting);
    // }

    getRouteListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang.ROUTING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORG
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTE_SEQ_ID
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang.ORIGINAL_ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'supersedePrev',
                "caption":   lang.SUPERSEDE_PREVIOUS_REVISIONS
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang.NCSN
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    getWoListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'workOrderStatus',
                "caption":            lang.WO_STATUS,
                //This function will be reformed to a util in migration time
                "calculateCellValue": function (data) {
                    switch (data.workOrderStatus) {
                        case "REL":
                            return lang.RELEASED;
                        case "WIP":
                            return lang.STARTED;
                        case "CMP":
                            return lang.COMPLETE;
                        case "CLS":
                            return lang.CANCELLED;
                        default:
                            return "";
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'woPriority',
                "caption":   lang.PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'adddate',
                "dataType":  'date',
                "caption":   lang.DATE_ADDED_TO_SYSTEM
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate', // find the date
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate', // find the date
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETE_SCHED,
            },
            {
                "alignment": 'center',
                "dataField": 'snPattern',
                "caption":   lang.SN_PATTERN_FORMAT
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'subjobNum',
                "caption":   lang.SUB_JOB_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'woOffset',
                "caption":   lang.WORKORDER_OFFSET
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'configEffDate',
                "caption":   lang.CONF_EFFECTIVE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'bomConfigId',
                "caption":   lang.BOM_CONF_ID
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'workSupervisor',
                "caption":   lang.WORK_SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteCodeUsed',
                "caption":   lang.ROUTING_TEMPLATE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang.ROUTE_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteNumberUsed',
                "caption":   lang.ROUTE_TEMPLATE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplate',
                "caption":   lang.WORK_ORDER_TEMPLATE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplateRev',
                "caption":   lang.WO_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev', // FInd value
                "caption":   lang.ROUTING_HEADER_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'dateModifiedRouting', //Find Value
                "dataType":  'date',
                "caption":   lang.ROUTE_REV_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModifiedRouting', //Find Value
                "caption":   lang.ROUTE_REV_BY
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'acctClassCode',
                "caption":   lang.ACCT_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang.REPAIR_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'routingFromHost',
                "caption":   lang.FROM_HOST
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'changeEventParentWorkOrder',
                "caption":   lang.PARENT_WORK_ORDER
            }
        ];
        return columns;
    }

    //navigation
    prevRecord() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if (this.woListGridData && this.woListGridData.length > 1 && this.domain.workInstructions.selectedWoIndex > 0) {
                this.domain.workInstructions.selectedWoIndex--;
                this.domain.workInstructions.selectedWo = this.woListGridData[this.domain.workInstructions.selectedWoIndex];
                this.changeSelectedRow(this.woListGridContainer);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if (this.routeListGridData && this.routeListGridData.length > 1 && this.domain.workInstructions.selectedRoutingIndex > 0) {
                this.domain.workInstructions.selectedRoutingIndex--;
                this.domain.workInstructions.selectedRouting = this.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
                this.changeSelectedRow(this.routeListGridContainer);
            }
        }
    }

    nextRecord() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if (this.woListGridData && this.woListGridData.length > 1 && this.domain.workInstructions.selectedWoIndex < this.woListGridData.length - 1) {
                this.domain.workInstructions.selectedWoIndex++;
                this.domain.workInstructions.selectedWo = this.woListGridData[this.domain.workInstructions.selectedWoIndex];
                this.changeSelectedRow(this.woListGridContainer);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if (this.routeListGridData && this.routeListGridData.length > 1 && this.domain.workInstructions.selectedRoutingIndex < this.routeListGridData.length - 1) {
                this.domain.workInstructions.selectedRoutingIndex++;
                this.domain.workInstructions.selectedRouting = this.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
                this.changeSelectedRow(this.routeListGridContainer);
            }
        }
    }

    firstRecord() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if (this.woListGridData && this.woListGridData.length > 1) {
                this.domain.workInstructions.selectedWoIndex = 0;
                this.domain.workInstructions.selectedWo = this.woListGridData[this.domain.workInstructions.selectedWoIndex];
                this.changeSelectedRow(this.woListGridContainer);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if (this.routeListGridData && this.routeListGridData.length > 1) {
                this.domain.workInstructions.selectedRoutingIndex = 0;
                this.domain.workInstructions.selectedRouting = this.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
                this.changeSelectedRow(this.routeListGridContainer);
            }
        }
    }

    lastRecord() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if (this.woListGridData && this.woListGridData.length > 1) {
                this.domain.workInstructions.selectedWoIndex = this.woListGridData.length - 1;
                this.domain.workInstructions.selectedWo = this.woListGridData[this.domain.workInstructions.selectedWoIndex];
                this.changeSelectedRow(this.woListGridContainer);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if (this.routeListGridData && this.routeListGridData.length > 1) {
                this.domain.workInstructions.selectedRoutingIndex = this.routeListGridData.length - 1;
                this.domain.workInstructions.selectedRouting = this.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
                this.changeSelectedRow(this.routeListGridContainer);
            }
        }
    }

    allowFirst() {
        let result;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            result = (this.domain.workInstructions.selectedWoIndex > 0 ? true : false);
        } else if (this.domain.workInstructions.queryType == 'routing') {
            result = (this.domain.workInstructions.selectedRoutingIndex > 0 ? true : false);
        }
        return result;
    }

    allowPrev() {
        let result;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            result = (this.domain.workInstructions.selectedWoIndex > 0 ? true : false);
        } else if (this.domain.workInstructions.queryType == 'routing') {
            result = (this.domain.workInstructions.selectedRoutingIndex > 0 ? true : false);
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if ( this.woListGridData ) {
                result =  (this.domain.workInstructions.selectedWoIndex < (this.woListGridData.length - 1) ? true : false);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if ( this.domain.workInstructions.routingList ) {
                result =  (this.domain.workInstructions.selectedRoutingIndex < (this.domain.workInstructions.routingList.length - 1) ? true : false);
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if ( this.woListGridData ) {
                result =  (this.domain.workInstructions.selectedWoIndex < (this.woListGridData.length - 1) ? true : false);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if ( this.domain.workInstructions.routingList ) {
                result =  (this.domain.workInstructions.selectedRoutingIndex < (this.domain.workInstructions.routingList.length - 1) ? true : false);
            }
        }
        return result;
    }

    findPartNumbers (routeCode) {
        let deferred = this.$q.defer();
        let params = {
            "routeCode":    routeCode ? ( routeCode ).toUpperCase() : routeCode,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getPartNumberList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#generalWorkInstructionListWarningModal' ).modal( 'show' );
                deferred.reject();
            } else {
                if (data.data.gItemMasterList && data.data.gItemMasterList.length > 1) {
                    this.openPartNumberFindForm( routeCode, data.data.gItemMasterList);
                } else if (data.data.gItemMasterList && data.data.gItemMasterList.length == 1) {
                    this.domain.workInstructions.selectedRouting.partNumber = data.data.gItemMasterList[0].partNumber;
                    this.domain.workInstructions.selectedRouting.partRevision = data.data.gItemMasterList[0].partRevision;
                    this.domain.workInstructions.header.partRevision = angular.copy(this.domain.workInstructions.selectedRouting.partRevision);
                    this.domain.workInstructions.header.partNumber = angular.copy(this.domain.workInstructions.selectedRouting.partNumber);
                } else {
                    // if(this.domain.workInstructions.selectedRouting.partNumber == null || this.domain.workInstructions.selectedRouting.partNumber == "N/A"){
                    this.warningMessage = this.vari[0].NO_PART_NUMBER_ON_RECORD_FOR_SPEC_INST;
                    angular.element('#generalWorkInstructionListWarningModal').modal('show');
                    // }
                }
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }
}

export default WorkInstructionListController;