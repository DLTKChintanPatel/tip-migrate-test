import $log from 'hlog';
import lodash from 'lodash';
import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input, signal } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AssetCategoryFindFormComponent } from '../assetCategoryFindForm/assetCategoryFindForm.component';
import { SupplierFindFormComponent } from '../supplierFindForm/supplierFindForm.component';
import { CustomerFindFormComponent } from '../customerFindForm/customerFindForm.component';
import { PartNumberFindFormComponent } from '../partNumberFindForm/partNumberFindForm.component';
import { AssetFamilyFindFormComponent } from '../assetFamilyFindForm/assetFamilyFindForm.component';
import { StockRoomLocFindFormComponent } from '../stockRoomLocFindForm/stockRoomLocFindForm.component';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipTreeListColumn, TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { showTabContent, hideTabContent, addClassToElement, removeClassFromElement } from '../../../../utils/htmlComponentUtils';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtTransUseInfoObj } from 'src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model';
import { GtStatus } from 'src/sm_client/app/common/dataservice/domain/gtStatus.model';
import { GetAssetStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model';
import { FindFormAssetNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model';
import { LocationFindFormComponent, LocationFindFormEvent } from '../locationFindForm/locationFindForm.component';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import dxTreeList, { Row } from 'devextreme/ui/tree_list';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';

@Component({
  selector: 'tip-asset-number-find-form',
  templateUrl: './assetNumberFindForm.html',
    standalone: true,
    imports: [
        TipTreeListComponent,
        FormsModule,
        CommonModule,
        FindFormButtonRowComponent,
        DxCheckBoxModule,
        GridComponent,
        FindFormComponent,
        AssetCategoryFindFormComponent,
        SupplierFindFormComponent,
        CustomerFindFormComponent,
        PartNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        StockRoomLocFindFormComponent
    ]
})
export class AssetNumberFindFormComponent implements OnInit, AfterViewInit {
	lang = input<any>();
    refreshDataSource = signal<number>(0);
    @Output() onOkClicked= new EventEmitter<AssetNumberFindFormResponseType>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    gtDataReadOnly: boolean = false;
    isForTransfer: boolean = false;
    toggleBtn: number;
    clearObject: ClearObjectDataType;
    statusCodeGridContainer: string;
    statusCodeGridConfig: TipGridConfig<any>;
    assetNumberTreeListConfig: TipTreeListConfig<any>
    statusCodeList: GtStatus[];
    fixedStatusList: string[];
    selectedRows: GtMaster[] | GtTransUseInfoObj[];
    partNumberMRUValues: string[];
    supplierMRUValues: string[];
    customerMRUValues: string[];
    isToolRecording: boolean = false;
    findFormLoaded: FindFormLoadedType;
    assetNumberListGridData: GtMaster[] | GtTransUseInfoObj[];
    assetNumberListGridContainer: string;
    toolNumbersToIdMap: any;
    isQueryClicked: boolean = false;
    @ViewChild(AssetCategoryFindFormComponent) assetCategoryFindFormComponent : AssetCategoryFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent : SupplierFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent : CustomerFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild(AssetFamilyFindFormComponent) assetFamilyFindFormComponent : AssetFamilyFindFormComponent;
    @ViewChild(StockRoomLocFindFormComponent) stockRoomLocFindFormComponent : StockRoomLocFindFormComponent;
    @ViewChild(GridComponent) assetStatusDataGrid: GridComponent;
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.statusCodeGridContainer = 'statusCodeAuxillaryGridContainer';
        this.assetNumberListGridContainer = 'assetNumberFindFormListGridContainer';
        this.initiateFindformLoader();
        this.initialize();
    }

    initiateFindformLoader() {
        this.findFormLoaded = {
            assetCategoryFindForm: false,
            assetFamilyFindForm: false,
            customerFindForm: false,
            partNumberFindForm: false,
            stockRoomLocFindForm: false,
            supplierFindForm: false,
        }
    }

    initialize() {
        this.clearObject = {
            "stockRoomList" : this.clearObject?.stockRoomList || null,
            "gtype": this.clearObject?.gtype || null,
            "stockRoom": this.clearObject?.stockRoom || null,
            "calStandard": this.clearObject?.calStandard || null,
            "currentToolNum": this.clearObject?.currentToolNum || null
        }
        this.toggleBtn = 1;
        this.selectedRows = [];
        this.getMRUItems();
    }

    ngAfterViewInit() {
        this.clearFields();
        this.statusCodeList = [];
        this.statusCodeGridConfig = this.getStatusCodeGridConfig();
        this.getAssetStatusList();
        this.assetNumberTreeListConfig = this.getAssetNumberTreeListConfig();
    }

    getMRUItems() {
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.customerMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
    }

    getAssetStatusList() {
        let params: GetAssetStatusListRequestDTO = {
            businessUnit:  this.userData.businessUnit,
            isToolRecording: this.isToolRecording,
        };
        this.angularDataService.getAssetStatusList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.statusCodeList = data.statusList ? data.statusList : [];
                if (this.fixedStatusList?.length > 0) {
                    this.statusCodeList = this.statusCodeList.filter(row => this.fixedStatusList.includes(row.gtStatusCode));
                    if (this.statusCodeList.length == 0) {
                        this.statusCodeList = this.fixedStatusList.map(row => {
                            return { "gtStatusCode": row };
                        });
                    }
                }
                // OnPush: Grid may not be initialized when async callback fires
                let dataGrid = this.assetStatusDataGrid.getGridInstance();
                if (dataGrid) {
                    dataGrid.refresh();
                    dataGrid.repaint();
                    dataGrid.selectAll();
                }
            }
        });
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'left',
                "dataField": 'toolNum',
                "minWidth":  150,
                "caption":   this.lang()?.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   this.lang()?.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   this.lang()?.ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   this.lang()?.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   this.lang()?.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   this.lang()?.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_LAST_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_NEXT_CALIBRATION_DUE
            }, {
                "alignment": 'center',
                "dataField": 'totalNumUses',
                "caption":   this.lang()?.TOTAL_NUMBER_USES
            }, {
                "alignment": 'center',
                "dataField": 'calUses',
                "caption":   this.lang()?.CALIBRATION_USES
            }, {
                "alignment": 'center',
                "dataField": 'calIntOrExt',
                "caption":   this.lang()?.INTERNAL_OR_EXTERNAL
            }, {
                "alignment": 'center',
                "dataField": 'calStandard',
                "caption":   this.lang()?.STANDARD_TOOL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'manufacturerSn',
                "caption":   this.lang()?.MANUFACTURER_SERIAL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   this.lang()?.STATUS_CODE
            }, {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   this.lang()?.STATUS_REVISED_BY
            }, {
                "alignment": 'center',
                "dataField": 'lastCalBy',
                "caption":   this.lang()?.LAST_CALIBRATION_BY
            }, {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang()?.PART_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   this.lang()?.PART_REVISION
            }, {
                "alignment": 'center',
                "dataField": 'fixedAssetNumber',
                "caption":   this.lang()?.FIXED_ASSET_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   this.lang()?.PO_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   this.lang()?.PO_LINE_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'calStatus',
                "caption":   this.lang()?.CALIBRATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'useAsTstStation',
                "caption":   this.lang()?.USE_AS_A_TEST_STATION
            },
            {
                "alignment": 'center',
                "dataField": 'vnumber',
                "caption":   this.lang()?.CALIBRATION_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'owningOrganization',
                "caption":   this.lang()?.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   this.lang()?.ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   this.lang()?.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'owningDepartment',
                "caption":   this.lang()?.OWNING_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   this.lang()?.OWNING_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   this.lang()?.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   this.lang()?.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locationCmnts',
                "caption":   this.lang()?.LOCATION_COMMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'modelNum',
                "caption":   this.lang()?.MODEL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'rangeNum',
                "caption":   this.lang()?.RANGE
            }
        ];

        return columns;
    }

    getStatusCodeGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.statusCodeGridContainer);
        gridConfig['columns'] = this.getStatusCodeGridColumns();
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode":               'multiple',
            "allowSelectAll":     false,
            "selectAllMode":      'allPages',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.groupPanel = {
            "visible": false
        }
        return gridConfig;
    }

    getStatusCodeGridColumns() {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   this.lang()?.STATUS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'statusDesc',
                "caption":   this.lang()?.DESCRIPTION
            }
    ];
        return columns;
    }

    queryFindFormData() {
        if (this.clearObject?.stockRoomList) {
            if (this.clearObject.stockRoomList.findIndex(item => item.gtype == this.findFormData.gtype && item.stockRoom == this.findFormData.stockRoom) == -1) {
                this.messageDialogBoxService.show(this.lang()?.CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION, new Enums().MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.findFormData.gtype = this.clearObject?.gtype;
                    this.findFormData.stockRoom = this.clearObject?.stockRoom;
                    $('#findFormGtype').focus();
                });
                return;
            }
        }

        this.assetNumberListGridData = [];
        this.findFormData.isForTransfer = this.isForTransfer;
        let params: FindFormAssetNumberRequestDTO = {
            ...this.findFormData
        };
        let dataGrid = this.assetStatusDataGrid.getGridInstance();
        if (!dataGrid) {
            this.messageDialogBoxService.show('Grid not initialized', new Enums().MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let selectedRows = dataGrid.getSelectedRowsData();
        params.statusList = selectedRows.map(row => row.gtStatusCode);
        if (params.statusList.length == 0) {
            this.messageDialogBoxService.show('YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING', new Enums().MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.calStandard = prepareCheckboxParams(params, "calStandard");
        this.saveMRUItems();
        params.businessUnit = this.userData.businessUnit;
        this.isQueryClicked = true;
        this.angularDataService.findAssetNumberList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.generateTree(data.gtMasterList || []);
                if (!this.isForTransfer) {
                    this.assetNumberListGridData = data.gtMasterList || [];
                } else {
                    this.assetNumberListGridData = data.transactionList || [];
                    for (let i = 0; i < this.assetNumberListGridData.length; i++) {
                        let item = this.assetNumberListGridData[i] as GtTransUseInfoObj;
                        item.gtype = item.inToolType;
                        item.stockRoom = item.inStockRoom;
                        item["keyId"] = i + 1;
                        item.parentIdExpr = 0;
                    }
                }
                this.refreshDataSource.set(this.refreshDataSource() + 1);
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    generateTree(assetNumberListGridData) {
        this.toolNumbersToIdMap = {};
        assetNumberListGridData.forEach((row, i) => {
            row["keyId"] = i + 1;
            this.toolNumbersToIdMap[row.toolNum] = row.keyId;
        });
        assetNumberListGridData.forEach(row => {
            row["parentIdExpr"] = lodash.get(this.toolNumbersToIdMap, row.testStationNum, 0);
        });
    }

    saveMRUItems() {
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.vnumber) {
            this.angularDataService.addMRUEntry("supplierMRU", this.findFormData.vnumber);
        }
        if (this.findFormData.owningOrganization) {
            this.angularDataService.addMRUEntry("customerNumberMRU", this.findFormData.owningOrganization);
        }
    }

    clickOK() {
        let findFormResponse: AssetNumberFindFormResponseType = {
            "selectedRows": this.selectedRows,
            "multiSelect": this.multiSelect
        }
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(findFormResponse);
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }

    clearFields() {
        this.findFormData = {
            ...this.clearObject
        };
        this.selectAllOpenStatus();
    }

    onListTabOpen() {
        /*
        * This method will be called when the List tab is opened and will clear the previous selection
        * then will select the first record if data exists.
        */
        // Clear previous selections and select first record
        if (this.treeListComponent && this.treeListComponent.getTreeListInstance) {
            const treeInstance: dxTreeList<any, any> = this.treeListComponent.getTreeListInstance();
            if (treeInstance) {
                // Clear all previous selections
                treeInstance.clearSelection();

                // Select the first record if data exists
                const visibleRows: Row<any, any>[] = treeInstance.getVisibleRows();
                if (visibleRows && visibleRows.length > 0) {
                    // Get the key of the first row
                    const firstRowKey = visibleRows[0].key;
                    if (!isNullOrUndefined(firstRowKey)) {
                        treeInstance.selectRows([firstRowKey], false);
                        // Update the selectedRows property for consistency
                        this.selectedRows = [visibleRows[0].data];
                    }
                }
            }
        }
    }

    showFindForm(multiSelect?: boolean, gtData?: any, statusObj?: any, toolRecording?: any) {
        this.findFormComponent.renderFindForm(false);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.gtDataReadOnly = false;

        if (gtData) {
            this.clearObject.gtype = gtData.gtype;
            this.clearObject.stockRoom = gtData.stockRoom;
            this.clearObject.stockRoomList = gtData.stockRoomList;
            if (gtData.screenName == "specificCalibrationDetail") {
                this.clearObject.calStandard = undefined;
            } else if (gtData.screenName == "gtMasterStandardToolNumberRelation") {
                this.clearObject.calStandard = true;
                this.clearObject.currentToolNum = gtData.currentToolNum;
            } else {
                this.clearObject.calStandard = gtData.calStandard ? true : false;
            }
            this.gtDataReadOnly = gtData.readOnly;
            this.isForTransfer = gtData.isForTransfer ? true : false;
        }
        let fixedStatusList = [];
        if (statusObj) {
            fixedStatusList = statusObj.statusList;
        }
        let isToolRecording = false;
        if (toolRecording) {
            isToolRecording = true;
        }
        this.fixedStatusList = fixedStatusList;
        this.isToolRecording = isToolRecording;
        this.initialize();
        this.clearFields();
        this.getAssetStatusList();
    }

    isOkDisable() {
        return !(this.assetNumberListGridData?.length > 0);
    }

    selectAllOpenStatus() {
        let dataGrid = this.assetStatusDataGrid.getGridInstance();
        if (dataGrid) {
            if (this.toggleBtn) {
                this.toggleBtn = 0;
                dataGrid.selectAll();
            } else {
                this.toggleBtn = 1;
                dataGrid.deselectAll();
            }
        }
    }

    getAssetNumberTreeListConfig() {
        let treeListConfig = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'keyId';
        treeListConfig.columns = this.getAssetNumberListGridColumns();
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.scrolling = {
            "mode": "virtual",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        treeListConfig.filterRow = {
            "visible": true,
            "applyFilter": "auto"
        };
        let onContentReadySuper = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            onContentReadySuper(e);
            let treeList = e.component;
            if (this.multiSelect) {
                treeList.option('selection.mode', 'multiple');
                treeList.option('selection.recursive', true);
            } else {
                treeList.option('selection.mode', 'single');
            }
            if(this.isQueryClicked && !listNullOrEmpty(this.assetNumberListGridData)) {
                let keys = treeList.getSelectedRowKeys();
                if (keys.length == 0) {
                    treeList.selectRowsByIndexes([0]);
                    this.selectedRows = treeList.getSelectedRowsData();
                    if (this.multiSelect) {
                        this.processSelection();
                    }
                }
                this.isQueryClicked = false;
            }

        };
        treeListConfig.onSelectionChanged = (event) => {
            this.selectedRows = event.selectedRowsData;
            if (this.multiSelect) {
                this.processSelection();
            }
        };
        treeListConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    setTimeout(() => {
                        this.clickOK();
                    }, 0);
                }
            }
        };
        return treeListConfig;
    }

    processSelection() {
        let parentList: string[] = [];
        let allTools: string[] = [];
        parentList = this.selectedRows.map((row: GtMaster) => row.toolNum);
        allTools = this.selectedRows.map((row: GtMaster) => row.toolNum);
        while (parentList.length) {
            let assetNumberListTmp = this.assetNumberListGridData as GtMaster[];
            let newList  = assetNumberListTmp.filter((row: GtMaster) => (!allTools.includes(row.toolNum))
                && (parentList.includes(row.testStationNum)));
            parentList = [];
            newList.forEach(row=>{
                this.selectedRows.push(row);
                parentList.push(row.toolNum);
                allTools.push(row.toolNum);
            });
        }
    }

    getAssetNumberListGridColumns() {
        let columns : Array<TipTreeListColumn> = [
            {
                "alignment": 'left',
                "dataField": 'toolNum',
                "minWidth":  150,
                "caption":   this.lang()?.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   this.lang()?.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   this.lang()?.ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   this.lang()?.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   this.lang()?.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_LAST_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_NEXT_CALIBRATION_DUE
            }, {
                "alignment": 'center',
                "dataField": 'totalNumUses',
                "caption":   this.lang()?.TOTAL_NUMBER_USES
            }, {
                "alignment": 'center',
                "dataField": 'calUses',
                "caption":   this.lang()?.CALIBRATION_USES
            }, {
                "alignment": 'center',
                "dataField": 'calIntOrExt',
                "caption":   this.lang()?.INTERNAL_OR_EXTERNAL
            }, {
                "alignment": 'center',
                "dataField": 'calStandard',
                "caption":   this.lang()?.STANDARD_TOOL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'manufacturerSn',
                "caption":   this.lang()?.MANUFACTURER_SERIAL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   this.lang()?.STATUS_CODE
            }, {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   this.lang()?.STATUS_REVISED_BY
            }, {
                "alignment": 'center',
                "dataField": 'lastCalBy',
                "caption":   this.lang()?.LAST_CALIBRATION_BY
            }, {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang()?.PART_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   this.lang()?.PART_REVISION
            }, {
                "alignment": 'center',
                "dataField": 'fixedAssetNumber',
                "caption":   this.lang()?.FIXED_ASSET_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   this.lang()?.PO_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   this.lang()?.PO_LINE_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'calStatus',
                "caption":   this.lang()?.CALIBRATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'useAsTstStation',
                "caption":   this.lang()?.USE_AS_A_TEST_STATION
            },
            {
                "alignment": 'center',
                "dataField": 'vnumber',
                "caption":   this.lang()?.CALIBRATION_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'owningOrganization',
                "caption":   this.lang()?.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   this.lang()?.ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   this.lang()?.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'owningDepartment',
                "caption":   this.lang()?.OWNING_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   this.lang()?.OWNING_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   this.lang()?.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   this.lang()?.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locationCmnts',
                "caption":   this.lang()?.LOCATION_COMMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'modelNum',
                "caption":   this.lang()?.MODEL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'rangeNum',
                "caption":   this.lang()?.RANGE
            }
        ];
        return columns;
    }

    navigateToTreeListTab() {
        this.hideQueryTab();
		this.showListTab();
    }

    hideQueryTab() {
		hideTabContent(this.findFormComponent.queryTabElement.nativeElement);
		removeClassFromElement(this.findFormComponent.queryTabMenuElement.nativeElement, 'active');
	}

    showListTab() {
		showTabContent(this.findFormComponent.listTabElement.nativeElement);
		addClassToElement(this.findFormComponent.listTabMenuElement.nativeElement, 'active');
	}

    openPartNumberFind() {
        this.findFormLoaded.partNumberFindForm = true;
        setTimeout(() => {
            this.partNumberFindFormComponent.showFindForm();
        });
    }

    partNumberFindFormGridClickOK ( rows ) {
        this.findFormData.partNumber = rows[0].partNumber;
    }

    openAssetCategoryFindForm() {
        this.findFormLoaded.assetCategoryFindForm = true;
        setTimeout(() => {
            this.assetCategoryFindFormComponent.showFindForm();
        });
    }

    assetCategoryFindFormGridClickOK(rows) {
        this.findFormData.category = rows[0].category;
    }

    openSupplierFindForm () {
        this.findFormLoaded.supplierFindForm = true;
        setTimeout(() => {
            this.supplierFindFormComponent.showFindForm();
        });
    }

    supplierFindFormGridClickOK ( rows ) {
        this.findFormData.vnumber = rows[0].supplierNumber;
    }

    openCustomerFindForm() {
        this.findFormLoaded.customerFindForm = true;
        setTimeout(() => {
            this.customerFindFormComponent.showFindForm();
        });
    }

    customerFindFormGridClickOK(rows) {
        this.findFormData.owningOrganization = rows[0]?.customer;
    }

    openAssetFamilyFindForm () {
        this.findFormLoaded.assetFamilyFindForm = true;
        setTimeout(() => {
            this.assetFamilyFindFormComponent.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(rows) {
        this.findFormData.toolFamily = rows[0].toolFamily;
    }

    openLocationFindForm() {
        this.locationFindFormComponent.showFindForm({moduleType: 'GT'});
    }

    locationFindFormGridClickOK(rows: LocationFindFormEvent) {
        if (rows && rows.length > 0) {
            this.findFormData.locationCode = rows[0].locateCode;
        }
    }

    openStockRoomLocFindForm () {
        this.findFormLoaded.stockRoomLocFindForm = true;
        setTimeout(() => {
            this.stockRoomLocFindFormComponent.showFindForm();
        });
    }

    stockRoomLocFindFormGridClickOK(rows) {
        this.findFormData.location = rows[0].location;
    }
}

type FindFormDataType = {
    toolNum?: string;
    toolNumDesc?: string;
    gtype?: string;
    stockRoom?: string;
    partNumber?: string;
    category?: string;
    location?: string;
    locationCode?: string;
    manufacturerSn?: string;
    rangeNum?: string;
    vnumber?: string;
    toolFamily?: string;
    owningOrganization?: string;
    isForTransfer?: boolean;

}

type ClearObjectDataType = {
    gtype?: any;
    stockRoom?: any;
    stockRoomList?: any[];
    calStandard?: string | boolean;
    currentToolNum?: string;
}

type FindFormLoadedType = {
    assetCategoryFindForm?: boolean;
    supplierFindForm?: boolean;
    customerFindForm?: boolean;
    partNumberFindForm?: boolean;
    assetFamilyFindForm?: boolean;
    stockRoomLocFindForm?: boolean;
}

export type AssetNumberFindFormResponseType = {
    selectedRows: GtMaster[] | GtTransUseInfoObj[],
    multiSelect: boolean,
}

