import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridComponent, getGridInstance } from '../../../tipBasicComponents/grid/grid.component';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { AssetCategoryFindFormComponent } from '../assetCategoryFindForm/assetCategoryFindForm.component';
import { SupplierFindFormComponent } from '../supplierFindForm/supplierFindForm.component';
import { CustomerFindFormComponent } from '../customerFindForm/customerFindForm.component';
import { PartNumberFindFormComponent } from '../partNumberFindForm/partNumberFindForm.component';
import { AssetFamilyFindFormComponent } from '../assetFamilyFindForm/assetFamilyFindForm.component';
import { StockRoomLocFindFormComponent } from '../stockRoomLocFindForm/stockRoomLocFindForm.component';



@Component({
  selector: 'tip-asset-number-find-form',
  templateUrl: './assetNumberFindForm.html'
})

export class AssetNumberFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    gtDataReadOnly: boolean = false;
    isForTransfer: boolean = false;
    toggleBtn: number;
    clearObject: any;
    statusCodeGridContainer: string;
    statusCodeGridConfig: TipGridConfig<any>;
    statusCodeList: any[];
    fixedStatusList: any[];
    selectedRows: any;
    partNumberMRUValues: string[];
    supplierMRUValues: string[];
    customerMRUValues: string[];
    isToolRecording: boolean = false;
    findFormLoaded: any;
    @ViewChild(AssetCategoryFindFormComponent) assetCategoryFindFormComponent : AssetCategoryFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent : SupplierFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent : CustomerFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild(AssetFamilyFindFormComponent) assetFamilyFindFormComponent : AssetFamilyFindFormComponent;
    @ViewChild(StockRoomLocFindFormComponent) stockRoomLocFindFormComponent : StockRoomLocFindFormComponent;
    assetNumberListGridData: any;

    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.clearObject.stockRoomList = this.clearObject?.stockRoomList || null;
        this.clearObject.gtype = this.clearObject?.gtype || null ;
        this.clearObject.stockRoom = this.clearObject?.stockRoom || null;
        this.toggleBtn = 1;
        this.selectedRows = [];
        this.statusCodeList = [];
        this.clearFields();
        this.getMRUItems();
        this.statusCodeGridContainer = 'statusCodeAuxillaryGridContainer';
        this.statusCodeGridConfig = this.getStatusCodeGridConfig();
        this.getAssetStatusList();
    }

    
    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    'assetNumberFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }
    
    getMRUItems() {
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.customerMRUValues = this.dataService.getMRUList("customerNumberMRU");
    }

    getAssetStatusList() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "toolRecording": this.isToolRecording
        };
        this.angularDataService.getAssetStatusList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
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
                let dataGrid = getGridInstance(this.statusCodeGridContainer);
                dataGrid.refresh();
                dataGrid.repaint();
                dataGrid.selectAll();
            }
        });
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'left',
                "dataField": 'toolNum',
                "minWidth":  150,
                "caption":   this.lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   this.lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   this.lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   this.lang.ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   this.lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   this.lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "dataType":  'date',
                "caption":   this.lang.DATE_LAST_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "dataType":  'date',
                "caption":   this.lang.DATE_NEXT_CALIBRATION_DUE
            }, {
                "alignment": 'center',
                "dataField": 'totalNumUses',
                "caption":   this.lang.TOTAL_NUMBER_USES
            }, {
                "alignment": 'center',
                "dataField": 'calUses',
                "caption":   this.lang.CALIBRATION_USES
            }, {
                "alignment": 'center',
                "dataField": 'calIntOrExt',
                "caption":   this.lang.INTERNAL_OR_EXTERNAL
            }, {
                "alignment": 'center',
                "dataField": 'calStandard',
                "caption":   this.lang.STANDARD_TOOL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'manufacturerSn',
                "caption":   this.lang.MANUFACTURER_SERIAL_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   this.lang.STATUS_CODE
            }, {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   this.lang.STATUS_REVISED_BY
            }, {
                "alignment": 'center',
                "dataField": 'lastCalBy',
                "caption":   this.lang.LAST_CALIBRATION_BY
            }, {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang.PART_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   this.lang.PART_REVISION
            }, {
                "alignment": 'center',
                "dataField": 'fixedAssetNumber',
                "caption":   this.lang.FIXED_ASSET_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   this.lang.PO_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   this.lang.PO_LINE_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'calStatus',
                "caption":   this.lang.CALIBRATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'useAsTstStation',
                "caption":   this.lang.USE_AS_A_TEST_STATION
            },
            {
                "alignment": 'center',
                "dataField": 'vnumber',
                "caption":   this.lang.CALIBRATION_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'owningOrganization',
                "caption":   this.lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   this.lang.ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   this.lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'owningDepartment',
                "caption":   this.lang.OWNING_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   this.lang.OWNING_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   this.lang.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   this.lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locationCmnts',
                "caption":   this.lang.LOCATION_COMMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'modelNum',
                "caption":   this.lang.MODEL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'rangeNum',
                "caption":   this.lang.RANGE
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
        // gridConfig['bindingOptions'] = {
        //     "dataSource": 'vm.results'
        // };
        gridConfig.selection = {
            "mode":               'multiple',
            "allowSelectAll":     false,
            "selectAllMode":      'allPages',
            "showCheckBoxesMode": 'none'
        };
        return gridConfig;
    }

    getStatusCodeGridColumns() {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   this.lang.STATUS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'statusDesc',
                "caption":   this.lang.DESCRIPTION
            },
        ];
        return columns;
    }

    queryFindFormData() {
        // Add query method here
        // this.gridInfo.gridData = [{'findFormValue': this.findFormData.findFormValue}];
        // this.findFormComponent.navigateToListTab();

        if (this.clearObject?.stockRoomList) {
            if (this.clearObject.stockRoomList.findIndex(item => item.gtype == this.findFormData.gtype && item.stockRoom == this.findFormData.stockRoom) == -1) {
                this.messageDialogBoxService.show(this.lang.CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION, new Enums().MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.findFormData.gtype = this.clearObject?.gtype;
                    this.findFormData.stockRoom = this.clearObject?.stockRoom;
                    $('#findFormGtype').focus();
                });
                return;
            }
        }

        this.assetNumberListGridData = [];
        this.findFormData.isForTransfer = this.isForTransfer;
        let params: any = {
            ...this.findFormData
        };
        let dataGrid = getGridInstance(this.statusCodeGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        params.statusList = selectedRows.map(row => row.gtStatusCode);
        if (params.statusList.length == 0) {
            this.messageDialogBoxService.show('YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING', new Enums().MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.calStandard = params.calStandard == true ? 'T' : ((params.calStandard == 'F' || params.calStandard == false) ? 'F' : null);
        this.saveMRUItems();
        params.businessUnit = this.userData.businessUnit;
        this.dataService.findAssetNumberList(params).then(data => {
            if (data.data.message) {
                // this.showWarningMessage(data.data.message);
                this.messageDialogBoxService.show(data.data.message, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                // this.generateTree(data.data.gtMasterList || []);
                if (!this.isForTransfer) {
                    this.assetNumberListGridData = data.data.gtMasterList || [];
                } else {
                    this.assetNumberListGridData = data.data.transactionList || [];
                    for (let i = 0; i < this.assetNumberListGridData.length; i++) {
                        let item = this.assetNumberListGridData[i];
                        item.gtype = item.inToolType;
                        item.stockRoom = item.inStockRoom;
                        item.keyId = i + 1;
                        item.parentIdExpr = 0;
                    }
                }
                // getTreeListInstance(this.assetNumberListGridContainer).refresh();
                // angular.element('#findAssetResult').trigger('click');
                this.gridInfo.gridData = this.assetNumberListGridData;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    saveMRUItems() {
        if (this.findFormData.partNumber) {
            this.dataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.vnumber) {
            this.dataService.addMRUEntry("supplierMRU", this.findFormData.vnumber);
        }
        if (this.findFormData.owningOrganization) {
            this.dataService.addMRUEntry("customerNumberMRU", this.findFormData.owningOrganization);
        }
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    selectAllOpenStatus() {
        let dataGrid = getGridInstance(this.statusCodeGridContainer);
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

    openPartNumberFind() {
        this.findFormLoaded.partNumberFindForm = true;
        this.partNumberFindFormComponent.showFindForm();
        // openPartNumberFindForm(this, true);
        // this.timeout(() => {
            // angular.element('#partNumberQuery').modal('show');
            // this.hideSubModalEvent('partNumberQuery');
        // }, 0);
    }

    partNumberFindFormGridClickOK ( rows ) {
        // angular.element( '#partNumberQuery' ).modal( 'hide' );
        // if (row && row[0].partNumber) {
        // }
        this.findFormData.partNumber = rows[0].partNumber;
    }

    openAssetCategoryFindForm() {
        this.findFormLoaded.assetCategoryFindForm = true;
        this.assetCategoryFindFormComponent.showFindForm();
        // this.timeout(() => {
        //     openAssetCategoryFindForm(this);
        //     this.hideSubModalEvent('assetCategoryQuery');
        // }, 0);
    }

    assetCategoryFindFormGridClickOK(rows) {
        this.findFormData.category = rows[0].caCategory;
    }

    openSupplierFindForm () {
        this.findFormLoaded.supplierFindForm = true;
        this.supplierFindFormComponent.showFindForm();
        // this.timeout(() => {
        //     angular.element( '#supplierQuery' ).modal( 'show' );
        //     openSupplierFindForm(this);
        //     this.hideSubModalEvent('supplierQuery');
        // }, 0);
    }

    supplierFindFormGridClickOK ( rows ) {
        // angular.element( '#supplierQuery' ).modal( 'hide' );
        this.findFormData.vnumber = rows[0].supplierNumber;
    }

    openCustomerFindForm() {
        this.findFormLoaded.customerFindForm = true;
        this.customerFindFormComponent.showFindForm();
        // this.timeout(() => {
        //     angular.element("#customerQuery").modal("show");
        //     openCustomerFindForm(this);
        //     this.hideSubModalEvent('customerQuery');
        // }, 0);
    }

    customerFindFormGridClickOK(rows) {
        // angular.element("#customerQuery").modal("hide");
        // if (selectedRow && selectedRow[0].customer) {
        // }
        this.findFormData.owningOrganization = rows[0]?.customer;
    }

    openAssetFamilyFindForm () {
        this.findFormLoaded.assetFamilyFindForm = true;
        this.assetFamilyFindFormComponent.showFindForm();
        // this.timeout(() => {
        //     angular.element( '#assetFamilyQuery' ).modal( 'show' );
        //     openAssetFamilyFindForm(this);
        //     this.hideSubModalEvent('assetFamilyQuery');
        // }, 0);
    }

    assetFamilyFindFormGridClickOK(rows) {
        // angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        // if (rows && rows[0].toolFamily) {
        // }
        this.findFormData.toolFamily = rows[0].toolFamily;
    }

    openStockRoomLocFindForm () {
        this.findFormLoaded.stockRoomLocFindForm = true;
        this.stockRoomLocFindFormComponent.showFindForm();
        // this.timeout(() => {
        //     angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
        //     openStockRoomLocFindForm(this);
        //     this.hideSubModalEvent('stockRoomFamilyQuery');
        // }, 0);
    }

    stockRoomLocFindFormGridClickOK(rows) {
        // angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
        // if (rows && rows.length > 0) {
        // }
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
    manufacturerSn?: string;
    rangeNum?: string;
    vnumber?: string;
    toolFamily?: string;
    owningOrganization?: string;
    isForTransfer?: boolean;
    
}