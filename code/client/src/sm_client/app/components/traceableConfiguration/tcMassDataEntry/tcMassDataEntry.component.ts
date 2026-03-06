'use strict';
import { TraceableConfigurationService } from '../traceableConfiguration.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MassEntryDataService } from './tcMassDataEntry.service';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import DataSource from 'devextreme/data/data_source';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TraceableConfigurationCommonController } from '../traceableConfigurationCommon';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
@Component({
	selector: 'tc-mass-datae-ntry',
    templateUrl: './tcMassDataEntry.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipUiSortableComponent,
        TipQaUiSignalComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TcMassDataEntry extends TraceableConfigurationCommonController implements OnInit, OnDestroy, AfterViewInit {
   
    tcLowerLevelGridContainer: string;
    tcLowerLevelConfigGenericName: string;
    snUpperLevelFilter: any;
    oldSnUpperLevelFilter: any;
    tcLowerLevelListCanEdit: boolean;
    tcModifiedLowerLevelList: any[];
    snLowerLevelEntry: any;
    tcdomain: TraceableConfigurationDomain;
    otherFilter: any;
    tiOnly = signal<boolean>(false);
    dataGrid = viewChild.required<GridComponent>(GridComponent);
    tiMissing = signal<boolean>(false);
    partNumFilter = signal<string>('');
    massEntrytGridDataSource: TipGridDataSource<any>;
    massEntryGridHelper: GridHelper;
    userCanEditLower: boolean = false;  // Regular property - not used in template
    mapSource: any;
    upperLevelFilterElements = signal<any[]>([]);
    lowerLevelEntryElements = signal<any[]>([]);
    isScreenViewOnly: boolean = false;  // Regular property - not used in template

    lowerRowData: any;

    tcLowerLevelGridConfig = signal<TipGridConfig<any> | null>(null);
    upperLevelAttachSettings: any;
    lowerLevelAttachSettings: any;
  
    constructor(public tcMassDataEntryService: MassEntryDataService, public traceableconfigurationdomain: TraceableConfigurationDomain, public shopfloorexecutiondomain: ShopFloorExecutionDomain, public traceableConfigurationService: TraceableConfigurationService, public tipSharedService: TipSharedService, protected router: Router) {
        super( "tcMassDataEntry", traceableconfigurationdomain, traceableConfigurationService, tipSharedService, router );
     
        this.tcMassDataEntryService = tcMassDataEntryService;
        
    }
    ngOnInit(): void {
        super.onInit();

        var self = this;

        this.tcLowerLevelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TC_LOWER_LEVEL_GRID_CONTAINER;
        this.tcLowerLevelConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.TC_LOWER_LEVEL_GRID_GENERIC_NAME;

        this.snUpperLevelFilter = {
            "ulLotCode":        null,
            "ulSerialNumber":   null,
            "ulHeatCode":       null,
            "ulDateCode":       null,
            "workOrder":        null,
            "ulReceiverNumber": null,
            "ulTraceCode":      null,
            "ulPartNumber":     null
        };
        this.oldSnUpperLevelFilter = {
            "ulLotCode":        null,
            "ulSerialNumber":   null,
            "ulHeatCode":       null,
            "ulDateCode":       null,
            "workOrder":        null,
            "ulReceiverNumber": null,
            "ulTraceCode":      null,
            "ulPartNumber":     null
        };
        this.domain.massEntryLowerLevelList = [];
        this.tcModifiedLowerLevelList = [];
        this.snLowerLevelEntry = {};

        this.tcdomain = this.traceableconfigurationdomain;

        this.otherFilter = {
            "opStepSub": false
        };
        this.tiOnly.set(false);
        this.tiMissing.set(false);
        this.partNumFilter.set('');

        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");

        if ( this.tcdomain.isShopFloorTc() ) {
            this.tcdomain.externalDomain = this.shopfloorexecutiondomain;
            if ( this.tcdomain.externalDomain ) {
                this.tcdomain.externalDomain.tab = 'TC';
            }
        } else {
            this.tcdomain.externalDomain = null;
        }

        if (this.tcdomain.externalDomain && this.tcdomain.externalDomain.selectedWorkOrderData && this.tcdomain.externalDomain.selectedWorkOrderData.workOrder) {
            this.snUpperLevelFilter.workOrder = this.tcdomain.externalDomain.selectedWorkOrderData.workOrder;
            this.oldSnUpperLevelFilter.workOrder = this.tcdomain.externalDomain.selectedWorkOrderData.workOrder;
        }

        this.applyMenuItemAccess();
        this.tcLowerLevelListCanEdit = this.userCanEditLower;

        this.defaultUiFields();

        this.domain.massEntryLowerLevelList = [];
        this.mapSource = new DataSource( {
            "store":    this.domain.massEntryLowerLevelList,
            "paginate": false
        } );

        this.filterChange();
        this.activate();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        const dataGrid = this.dataGrid();
        this.massEntryGridHelper = new GridHelper(this.angularDataService, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName, dataGrid.getGridInstance());
        this.massEntrytGridDataSource = new TipGridDataSource(
            this.domain.getOriginalMassEntryListGridResults.bind(this.domain),
            this.domain.getCurrentMassEntryListGridResults.bind(this.domain),
            this.domain.getSelectedMassEntryListRow.bind(this.domain),
            this.domain.getSelectedMassEntryRowIndex.bind(this.domain),
            this.domain.setCurrentMassEntryListGridResults.bind(this.domain),
            this.domain.setSelectedMassEntryListRow.bind(this.domain),
            this.domain.setSelectedMassEntryRowIndex.bind(this.domain),
        );
        this.getLowerLevelList();
    }

    defaultUiFields() {
        let showTraceCodes = this.tcdomain.showTraceCodes();

        this.upperLevelFilterElements.set([
            {
                "id":             1,
                "elementType":    "sectionHeader",
                "displayLabelID": "UPPER_LEVEL_FILTERS",
                "isVisible":      true,
            }, {
                "id":             2,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource": this.snUpperLevelFilter,
                "bindValue":      "ulLotCode",
            }, {
                "id":              3,
                "elementType":     "checkbox",
                "displayLabelID":  "CURRENT_OPERATION_STEP_ORDER_SUB_STEP_ORDER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes,
                "dataSource":  this.otherFilter,
                "bindValue":       "opStepSub",
                "changeEvent": this.filterChange.bind(this)
            }, {
                "id":             4,
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource": this.snUpperLevelFilter,
                "bindValue":      "ulSerialNumber",
            }, {
                "id":             5,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource": this.snUpperLevelFilter,
                "bindValue":      "ulHeatCode",
            }, {
                "id":             6,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource": this.snUpperLevelFilter,
                "bindValue":      "ulDateCode",
            }, {
                "id":             7,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource": this.snUpperLevelFilter,
                "bindValue":      "workOrder",
            }, {
                "id":             8,
                "elementType":    "input",
                "displayLabelID": "RECEIVER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":      "ulReceiverNumber",
            }, {
                "id":             9,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":      "ulTraceCode",
            }, {
                "id":             19,
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource":  this.snUpperLevelFilter,
                "bindValue":      "ulPartNumber",
            }
        ]);

        this.lowerLevelEntryElements.set([
            {
                "id":             10,
                "elementType":    "sectionHeader",
                "displayLabelID": "LOWER_LEVEL_DATA_ENTRY",
                "isVisible":      true,
            }, {
                "id":               11,
                "elementType":      "button",
                "displayLabelID":   "DEFAULT_ALL_SELECTED",
                "isVisible":        true,
                "isDisabled":       false,
                "ngClickEventName": "defaultAllSelected"
            }, {
                "id":          12,
                "elementType": "filler",
                "isVisible":   true
            }, {
                "id":             13,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource": this.snLowerLevelEntry,
                "bindValue":      "lotCode",
            }, {
                "id":             14,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource": this.snLowerLevelEntry,
                "bindValue":      "heatCode",
            }, {
                "id":             15,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource":  this.snLowerLevelEntry,
                "bindValue":      "dateCode",
            }, {
                "id":             16,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "workOrder",
            }, {
                "id":             17,
                "elementType":    "input",
                "displayLabelID": "RECEIVER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource":  this.snLowerLevelEntry,
                "bindValue":      "receiverNumber",
            }, {
                "id":             18,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSource":  this.snLowerLevelEntry,
                "bindValue":      "traceCode",
            }
        ]);

        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.upperLevelFilterElements());
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.lowerLevelEntryElements());
    }

    checkSnUpperLevelFilterChange() {
        return this.oldSnUpperLevelFilter.ulLotCode != this.snUpperLevelFilter.ulLotCode
            || this.oldSnUpperLevelFilter.ulSerialNumber != this.snUpperLevelFilter.ulSerialNumber
            || this.oldSnUpperLevelFilter.ulHeatCode != this.snUpperLevelFilter.ulHeatCode
            || this.oldSnUpperLevelFilter.ulDateCode != this.snUpperLevelFilter.ulDateCode
            || this.oldSnUpperLevelFilter.workOrder != this.snUpperLevelFilter.workOrder
            || this.oldSnUpperLevelFilter.ulReceiverNumber != this.snUpperLevelFilter.ulReceiverNumber
            || this.oldSnUpperLevelFilter.ulTraceCode != this.snUpperLevelFilter.ulTraceCode
            || this.oldSnUpperLevelFilter.ulPartNumber != this.snUpperLevelFilter.ulPartNumber;
    }

    updateOldSnUpperLevelFilter() {
        this.oldSnUpperLevelFilter.ulLotCode = this.snUpperLevelFilter.ulLotCode;
        this.oldSnUpperLevelFilter.ulSerialNumber = this.snUpperLevelFilter.ulSerialNumber;
        this.oldSnUpperLevelFilter.ulHeatCode = this.snUpperLevelFilter.ulHeatCode;
        this.oldSnUpperLevelFilter.ulDateCode = this.snUpperLevelFilter.ulDateCode;
        this.oldSnUpperLevelFilter.workOrder = this.snUpperLevelFilter.workOrder;
        this.oldSnUpperLevelFilter.ulReceiverNumber = this.snUpperLevelFilter.ulReceiverNumber;
        this.oldSnUpperLevelFilter.ulTraceCode = this.snUpperLevelFilter.ulTraceCode;
        this.oldSnUpperLevelFilter.ulPartNumber = this.snUpperLevelFilter.ulPartNumber;
    }

    defaultAllSelected() {
        let rows = []; // gridGetSelectedRowsDataAll( this.tcLowerLevelGridContainer );
        for (let row of rows) {
            if (row.isConfigComplete !== 'T') {
                let changed = false;
                if (this.snLowerLevelEntry.lotCode && this.snLowerLevelEntry.lotCode !== row.lotCode) {
                    row.lotCode = this.snLowerLevelEntry.lotCode;
                    changed = true;
                }
                if (this.snLowerLevelEntry.heatCode && this.snLowerLevelEntry.heatCode !== row.heatCode) {
                    row.heatCode = this.snLowerLevelEntry.heatCode;
                    changed = true;
                }
                if (this.snLowerLevelEntry.dateCode && this.snLowerLevelEntry.dateCode !== row.dateCode) {
                    row.dateCode = this.snLowerLevelEntry.dateCode;
                    changed = true;
                }
                if (this.snLowerLevelEntry.workOrder && this.snLowerLevelEntry.workOrder !== row.workOrder) {
                    row.workOrder = this.snLowerLevelEntry.workOrder;
                    changed = true;
                }
                if (this.snLowerLevelEntry.receiverNumber && this.snLowerLevelEntry.receiverNumber !== row.receiverNumber) {
                    row.receiverNumber = this.snLowerLevelEntry.receiverNumber;
                    changed = true;
                }
                if (this.snLowerLevelEntry.traceCode && this.snLowerLevelEntry.traceCode !== row.traceCode) {
                    row.traceCode = this.snLowerLevelEntry.traceCode;
                    changed = true;
                }
                if (changed) {
                    row.qaConfirmed = 'F';
                    row.whoQaConfirmed = null;
                    row.dateQaConfirmed = null;
                    this.updateModifiedRow(this.convertRow(row, false, true, false));
                }
            }
        }
    }

    filterChange ( self?:any ) {
        if ( !self ) {
            self = this;
        }

        let opFilter = null;
        let tiOnlyFilter = null;
        let tiMissingFilter = null;
        let partFilter = null;
        let comboFilter = null;

        if ( self.otherFilter.opStepSub ) {
            if ( self.tcdomain.externalDomain && self.tcdomain.externalDomain.currentOperationInfo && self.tcdomain.externalDomain.currentOperationInfo.woOperationStepRecord ) {
                let currentOp = self.tcdomain.externalDomain.currentOperationInfo.woOperationStepRecord;
                opFilter = [
                    [ "operationCode", "=", null ],
                    "or",
                    [
                        [ "operationCode", "=", currentOp.operationCode ],
                        [ "stepOrder", "=", currentOp.stepOrder ],
                        [ "stepOrderSub", "=", currentOp.stepOrderSub ]
                    ]

                ];
            }
        }
        if ( self.tiOnly() ) {
            tiOnlyFilter = [
                [ "traceByDateCode", "T" ],
                "or",
                [ "traceByHeatCode", "T" ],
                "or",
                [ "traceByLotCode", "T" ],
                "or",
                [ "traceByReceiverNumber", "T" ],
                "or",
                [ "traceBySerialNumber", "T" ],
                "or",
                [ "traceByShelfLife", "T" ],
                "or",
                [ "traceByTraceCode", "T" ],
                "or",
                [ "traceByUid", "T" ],
                "or",
                [ "traceByWorkOrder", "T" ],
                // "or",
                // [ "traceByPartNumber", "T" ]
            ];
        }
        if ( self.tiMissing() ) {
            tiMissingFilter = [
                [ [ "traceByDateCode", "T" ], [ "dateCode", "" ] ],
                "or",
                [ [ "traceByHeatCode", "T" ], [ "heatCode", "" ] ],
                "or",
                [ [ "traceByLotCode", "T" ], [ "lotCode", "" ] ],
                "or",
                [ [ "traceByReceiverNumber", "T" ], [ "receiverNumber", "" ] ],
                "or",
                [ [ "traceBySerialNumber", "T" ], [ "llSerialNumber", "" ] ],
                "or",
                [ [ "traceByTraceCode", "T" ], [ "traceCode", "" ] ],
                "or",
                [ [ "traceByUid", "T" ], [ "storedUid", "" ] ],
                "or",
                [ [ "traceByWorkOrder", "T" ], [ "workOrder", "" ] ],
                // "or",
                // [ [ "traceByPartNumber", "T" ], [ "partNumber", "" ] ]
            ];
        }
        if ( self.partNumFilter() ) {
            self.angularDataService.addMRUEntry('partNumberMRU', self.partNumFilter());
            partFilter = [ "llPartNumber", self.partNumFilter() ];
        }

        if ( opFilter || tiOnlyFilter || tiMissingFilter || partFilter ) {
            comboFilter = [];
            if ( opFilter ) {
                comboFilter.push( opFilter );
            }
            if ( tiOnlyFilter ) {
                comboFilter.push( tiOnlyFilter );
            }
            if ( tiMissingFilter ) {
                comboFilter.push( tiMissingFilter );
            }
            if ( partFilter ) {
                comboFilter.push( partFilter );
            }
        }

        if (self.checkSnUpperLevelFilterChange()) {
            self.updateOldSnUpperLevelFilter();
            self.getthis.domain.massEntryLowerLevelList().then(() => {
                let dataGrid = this.dataGrid().getGridInstance();
                if ( dataGrid ) {
                    dataGrid.filter( comboFilter );
                }
            });
        } else {
            let dataGrid = this.dataGrid().getGridInstance();
            if ( dataGrid ) {
                dataGrid.filter( comboFilter );
            }
        }
    }

    applyMenuItemAccess () {
        if ( !this.userData.menuAccessMap.SNfrmSnConfiguration5 ) {
            this.warningMessage = this.lang().NOT_AUTHORIZED_TC_CONFIGURATION;
            this.navigate(['/app/error'], { "data": this.warningMessage });
        } else if ( this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType == "E" ) {
            this.isScreenViewOnly = false;
            this.userCanEditLower = true;
        } else if ( this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType == "V" ) {
            this.isScreenViewOnly = true;
            this.userCanEditLower = false;
        }
    }

    getLowerLevelGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tcMassDataEntryService.getLowerLevelGridColumns( lang, this.userCanEditLower, this.tcdomain );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.tcLowerLevelListCanEdit
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        var self = this;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            this.massEntrytGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.massEntrytGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType === 'data' && e.data.isConfigComplete === 'T') {
                e.rowElement.classList.add('disabled-row');
            }
        };
        gridConfig.onEditingStart = (e) => {
            if (e.data.isConfigComplete === 'T') {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'llSerialNumber' ) {
                    e.editorOptions.dataSource = e.row.data.serialNumList;
                    if ( !e.row.data.serialNumList || e.row.data.serialNumList.length == 0 ) {
                        e.editorOptions.fieldEditEnabled = true;
                        e.editorName = "dxTextBox"; // from "dxSelectBox"
                    } else {
                        e.editorOptions.fieldEditEnabled = false;
                    }
                }
                if ( e.dataField == 'lotCode' ) {
                    e.editorOptions.dataSource = e.row.data.lotCodeList;
                    if ( !e.row.data.lotCodeList || e.row.data.lotCodeList.length == 0 ) {
                        e.editorOptions.fieldEditEnabled = true;
                        e.editorName = "dxTextBox";
                    } else {
                        e.editorOptions.fieldEditEnabled = false;
                    }
                }
                if ( e.dataField == 'dateCode' ) {
                    e.editorOptions.dataSource = e.row.data.dateCodeList;
                    if ( !e.row.data.dateCodeList || e.row.data.dateCodeList.length == 0 ) {
                        e.editorOptions.fieldEditEnabled = true;
                        e.editorName = "dxTextBox";
                    } else {
                        e.editorOptions.fieldEditEnabled = false;
                    }
                }
                if ( e.dataField == 'heatCode' ) {
                    e.editorOptions.dataSource = e.row.data.heatCodeList;
                    if ( !e.row.data.heatCodeList || e.row.data.heatCodeList.length == 0 ) {
                        e.editorOptions.fieldEditEnabled = true;
                        e.editorName = "dxTextBox";
                    } else {
                        e.editorOptions.fieldEditEnabled = false;
                    }
                }
                if ( e.dataField == 'llDesignRevision' ) {
                    e.editorOptions.maxLength = 20;
                }
            }
        };
        gridConfig.onEditorPrepared = ( e ) => {
            if ( e.parentType === 'dataRow' ) {
                if ( e.dataField == 'softwareCscName' ) {
                    let fld = e.editorElement[e.editorElement.dataset.dxComponents[0]]( 'instance' );
                    if ( fld !== undefined ) {
                        fld.option( "disabled", !( e.row.data.softwareRequired == 'T' ) );
                    }
                }
                if ( e.dataField == 'softwareVersion' ) {
                    let fld = e.editorElement[e.editorElement.dataset.dxComponents[0]]( 'instance' );
                    if ( fld !== undefined ) {
                        fld.option( "disabled", !( e.row.data.softwareRequired == 'T' ) );
                    }
                }
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.llPartNumber ) {
                let params = {
                    "partNumber":   e.newData.llPartNumber,
                    "businessUnit": e.key.businessUnit
                };
                self.tcMassDataEntryService.getPartData( params ).subscribe( data => {
                    let message = data.message;
                    if ( message ) {
                        self.warningMessage = self.lang()[message] ? self.lang()[message] : message;
                       
                       this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let dataGrid = this.dataGrid().getGridInstance();
                        let i = dataGrid.getRowIndexByKey( e.key );
                        if (data.itemMaster) {
                            dataGrid.cellValue( i, "partDesc", data.itemMaster.partDesc );
                            dataGrid.cellValue( i, "partCriticality", data.itemMaster.partCriticalityCode );
                        }
                        this.removeRowConfirm(e.key);
                    }
                } );
            } else {
                this.removeRowConfirm(e.key);
            }
        };
        gridConfig.onInitNewRow = ( e ) => {
            e.data = {
                "allowRevisionDifference": self.tcdomain.snSetup.defaultAllowRevDiffValue
            };
        };
        // gridConfig.stateStoring = initGridStateStoring( this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName );
        // gridConfig.onToolbarPreparing = ( e ) => {
        //     getToolBarConfig( e, this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName, this.gridConfigList, this.lang() );
        // };
        return gridConfig;
    }

    removeRowConfirm(key) {
        let dataGrid = this.dataGrid().getGridInstance();
        let i = dataGrid.getRowIndexByKey(key);
        dataGrid.cellValue(i, "qaConfirmed", 'F');
        dataGrid.cellValue(i, "whoQaConfirmed", null);
        dataGrid.cellValue(i, "dateQaConfirmed", null);
        let modifiedRow = dataGrid.getVisibleRows()[i];
        this.updateModifiedRow(this.convertRow(modifiedRow.data, false, true, false));
    }

    getLowerLevelList () {
        
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "ulLotCode":        this.snUpperLevelFilter.ulLotCode ? this.snUpperLevelFilter.ulLotCode : null,
            "ulSerialNumber":   this.snUpperLevelFilter.ulSerialNumber ? this.snUpperLevelFilter.ulSerialNumber : null,
            "ulHeatCode":       this.snUpperLevelFilter.ulHeatCode ? this.snUpperLevelFilter.ulHeatCode : null,
            "ulDateCode":       this.snUpperLevelFilter.ulDateCode ? this.snUpperLevelFilter.ulDateCode : null,
            "workOrder":        this.snUpperLevelFilter.workOrder ? this.snUpperLevelFilter.workOrder : null,
            "ulReceiverNumber": this.snUpperLevelFilter.ulReceiverNumber ? this.snUpperLevelFilter.ulReceiverNumber : null,
            "ulTraceCode":      this.snUpperLevelFilter.ulTraceCode ? this.snUpperLevelFilter.ulTraceCode : null,
            "ulPartNumber":     this.snUpperLevelFilter.ulPartNumber ? this.snUpperLevelFilter.ulPartNumber : null
        };
        this.tcMassDataEntryService.filterTraceableConfiguration(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                //.element('#warningMessageTcMassDataEntry').modal('show');
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                while (this.domain.massEntryLowerLevelList.length > 0) {
                    this.domain.massEntryLowerLevelList.pop();
                }
                for (let item of data.itemList) {
                    for (let snLowerLevel of item.lowerConfigurationList) {
                        let entry = {
                            "ulSerialNumber":   item.snUpperLevel.ulSerialNumber,
                            "isConfigComplete": item.snUpperLevel.isConfigComplete
                        };
                        for (let key in snLowerLevel) {
                            entry[key] = snLowerLevel[key];
                        }
                        this.domain.massEntryLowerLevelList.push(entry);
                    }
                }
                this.tcModifiedLowerLevelList = [];
                for (let row of this.domain.massEntryLowerLevelList) {
                    if (row.isConfigComplete !== 'T') {
                        this.tcModifiedLowerLevelList.push(this.convertRow(row, false, false, false));
                    }
                }
                this.mapSource = new DataSource({
                    "store":    this.domain.massEntryLowerLevelList,
                    "paginate": false
                });
                //if (this.snUpperLevel.isConfigComplete == 'T') {
                //    this.userCanEditLower = false;
                //    this.domain.massEntryLowerLevelListCanEdit = this.userCanEditLower;
                //    this.domain.snUpperLevel = this.snUpperLevel;
                //}
                this.tcLowerLevelGridConfig.set(this.getLowerLevelGridConfig(this.lang()));
                // wait to apply filter so all is prepped before we do
                setTimeout(this.filterChange, 1000, true, this);
                return Promise.resolve([]);
            }
        });
        return new Promise((resolve,reject)=>{});
    }

    getIndenturedList () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "ulsn":         this.tcdomain.tcSelectedRow.ulsn,
        };

        this.tcMassDataEntryService.getTcManageIndentureList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;
                    
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tcdomain.manageIndenturedList = data;
                    if ( this.tcdomain.isShopFloorTc() ) {
                        this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureconfig']);
                    }
                }
            } );
    }

    allowChangeNontraceFields () {
        return ( ( this.tcdomain.snPwadmin.allowChangeNontraceFields == 'T' ) && this.userCanEditLower );
    }

    getSelectedRow () {
        // let rows = gridGetSelectedRowsDataAll( this.tcLowerLevelGridContainer );
        return null; // rows[0];
    }

    toggleView ( toggleFullView ) {
        this.tcdomain.fullView = toggleFullView;
        if (this.tcdomain.isShopFloorTc()) {
            this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail']);
        }
    }

    cleanup ( eventType ) {
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                doLogout = false;
                break;
            case "tip:download":
                if ( this.lowerLevelAttachSettings.viewingDoc || this.upperLevelAttachSettings.viewingDoc ) {
                    this.lowerLevelAttachSettings.viewingDoc = false;
                    this.upperLevelAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    changeSelectedRow () {
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.selectRows( this.domain.massEntrycurrentLowerRecord, false );
    }

    apply() {
        this.updateRows();
    }

    cancel() {
        this.getLowerLevelList();
    }

    updateModifiedRow(row) {
        if (row.isConfigComplete !== 'T') {
            for (let i = 0; i < this.tcModifiedLowerLevelList.length; i++) {
                let existingRow = this.tcModifiedLowerLevelList[i];
                if (row.businessUnit == existingRow.businessUnit && row.llsn == existingRow.llsn) {
                    this.tcModifiedLowerLevelList.splice(i, 1, row);
                    return;
                }
            }
            if (row.isModified) {
                row.isModified = false;
                row.isInserted = true;
            }
            this.tcModifiedLowerLevelList.push(row);
        }
    }

    cloneFields(ourObject, fields) {
        if (ourObject === null || typeof ourObject !== 'object') {
            return ourObject;
        }
        let copy = {};
        for (let field of fields) {
            if (ourObject[field] !== undefined) {
                copy[field] = ourObject[field];
            } else {
                copy[field] = null;
            }
        }
        return copy;
    }

    convertRow(row, isDeleted, isModified, isInserted) {
        let fields = [
            'llUlsn',
            'llSerialNumber',
            'llPartNumber',
            'llCustCode',
            'llsn',
            'llPartRevision',
            'ulRev',
            'risn',
            'llCustMtsn',
            'llRefDesignator',
            'businessUnit',
            'llOrder',
            'attachmentGrp',
            'lotCode',
            'dateCode',
            'receiverNumber',
            'traceBySerialNumber',
            'traceByLotCode',
            'traceByDateCode',
            'traceByReceiverNumber',
            'heatCode',
            'traceCode',
            'traceByHeatCode',
            'traceByTraceCode',
            'uidConfirmed',
            'dateConfirmed',
            'whoConfirmed',
            'storedUid',
            'llQuantity',
            'llQtyType',
            'llComponentFindNumber',
            'llComponentLnNumber',
            'llComponentType',
            'llMakeBuy',
            'llEffectStartDate',
            'llEffectEndDate',
            'llComponentRelease',
            'llComponentReleaseDate',
            'llComponentBomConfigId',
            'traceByUid',
            'rawUid',
            'concatenatedUid',
            'traceByWorkOrder',
            'workOrder',
            'llDesignRevision',
            'allowRevDifference',
            'traceByShelfLife',
            'lifeCycleDuration',
            'timeControlledItem',
            'softwareRequired',
            'itemType',
            'softwareType',
            'softwareCscName',
            'softwareVersion',
            'removedLlSerialNumber',
            'buildComment',
            'lineReplaceableUnit',
            'componentId',
            'componentRev',
            'qaConfirmed',
            'dateQaConfirmed',
            'whoQaConfirmed',
            'drawingRev',
            'drawingNumber',
            'supplier',
            'faiNumber',
            'customerReportable',
            'llPartPlanner',
            'phantomNextAssembly',
            'ecpNumber',
            'partDesc',
            'llcustText',
            'totalQuantity'
        ];
        let rowCopy = this.cloneFields(row, fields);
        rowCopy.isDeleted = isDeleted;
        rowCopy.isModified = isModified;
        rowCopy.isInserted = isInserted;
        rowCopy.validateLotCode = false;
        rowCopy.isTextRevised = false;
        return rowCopy;
    }

    updateRows() {
        let rows = [];
        for (let row of this.tcModifiedLowerLevelList) {
            if (row.isConfigComplete !== 'T') {
                rows.push(row);
            }
        }
        let upperLevels = [];
        for (let row of rows) {
            let upperLevel = this.findUpperLevel(upperLevels, this.userData.businessUnit, row.llUlsn, row.ulRev);
            upperLevel.lowerConfigurationList.push(row);
        }
        let filteredUpperLevels = [];
        for (let upperLevel of upperLevels) {
            for (let lowerLevel of upperLevel.lowerConfigurationList) {
                if (lowerLevel.isDeleted || lowerLevel.isModified || lowerLevel.isInserted) {
                    filteredUpperLevels.push(upperLevel);
                    break;
                }
            }
        }
        this.actuallyUpdateRows(filteredUpperLevels);
    }

    findUpperLevel(upperLevels, businessUnit, ulsn, ulRev) {
        for (let upperLevel of upperLevels) {
            if (upperLevel.businessUnit === businessUnit && upperLevel.ulsn === ulsn && upperLevel.ulRev == ulRev) {
                return upperLevel;
            }
        }
        let upperLevel = {
            "loginId":                this.userData.loginId,
            "businessUnit":           businessUnit,
            "ulsn":                   ulsn,
            "ulRev":                  ulRev,
            "lowerConfigurationList": []
        };
        upperLevels.push(upperLevel);
        return upperLevel;
    }

    actuallyUpdateRows(upperLevels) {
        if (upperLevels.length > 0) {
            this.tcMassDataEntryService.updateTcLowerLevel(upperLevels[0]).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    upperLevels.splice(0, 1);
                    this.actuallyUpdateRows(upperLevels);
                }
            });
        } else {
            this.getLowerLevelList();
        }
    }

    validateRows(rows) {
        // let deferred = this.$q.defer();
        // deferred.resolve([]); // Change this later;
        return Promise.resolve([]);
    }
}

