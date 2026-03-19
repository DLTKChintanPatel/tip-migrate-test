import { Component, EventEmitter, Input, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { triStateCheckBoxToggled, prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GItemMaster } from 'src/sm_client/app/common/dataservice/domain/gItemMaster.model';
import CustomStore from 'devextreme/data/custom_store';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { UserData } from 'src/sm_client/app/common/user/user';

@Component({
  selector: 'tip-part-number-find-form',
  templateUrl: './partNumberFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class PartNumberFindFormComponent implements AfterViewInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<PartNumberFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    params: any = {};
    customerNumberOverride: string = null; // Stores customer number from complaint/context
    useCustomerToPartRel: boolean = false; // Controls whether to apply customer-part relation filtering
    partNumberMRUValues: string[] = [];
    commodityCodeMRUValues: string[] = [];
    disableTraceBySerialNumber: boolean;
    disableIntervalControlledItem: boolean;
    disableAvailableForMtbf: boolean;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: UserData;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GItemMaster> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    auxillaryDataLoaded = false;
    pnFindFormCustomStore: CustomStore;
	isExporting: boolean = false;
    @Input() modalClass: string = "modal";
    private readonly FIND_FORM_GRID_ROW_KEY: string = "partNumber";
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
           this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngAfterViewInit(): void {
        this.prepareGridInfo();
    }

    loadAuxillaryData() {
        if(!this.auxillaryDataLoaded) {
            this.auxillaryDataLoaded = true;
            this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
            this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        }
    }

    prepareGridInfo() {
		let gridContainer = 'partNumberFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       this.getGridConfig(gridContainer),
            "gridData":         this.pnFindFormCustomStore
        }
    }

    getGridConfig (gridContainer: string): TipGridConfig<GItemMaster> {
        const gridConfig = new FindFormGridUtils().getDefaultGridConfigWithPagination(this.findFormGridComponent.dataGrid,
            this.prepareGetGridConfigParams(gridContainer), this.getGridColumns(), this.multiSelect, this.clickPartNumberOkFunction.bind(this));

		return gridConfig;
    }

	prepareGetGridConfigParams(gridContainer: string): TipGridConfigPreparationParams {
		return {
			"isListGrid": false,
			"dataSource": this.pnFindFormCustomStore,
			"gridContainer": gridContainer,
		} as TipGridConfigPreparationParams;
	}

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang()?.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   this.lang()?.PART_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   this.lang()?.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'classCode',
                "caption":   this.lang()?.ITEM_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'invCode',
                "caption":   this.lang()?.INVENTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   this.lang()?.PART_BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   this.lang()?.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   this.lang()?.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'rStatus',
                "caption":   this.lang()?.RECORD_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "caption":   this.lang()?.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'routCodeSn',
                "caption":   this.lang()?.SN_ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   this.lang()?.SHELF_LIFE_DAYS
            },
            {
                "alignment": 'center',
                "dataField": 'snPatternNumber',
                "caption":   this.lang()?.PATTERN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'tarrifCode',
                "caption":   this.lang()?.TARRIF_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   this.lang()?.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   this.lang()?.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'itemMake',
                "caption":   this.lang()?.ITEM_MAKE,
                "dataType":  'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.itemMake == 'T' || data.itemMake == true) ? true : false;
                    return cellvalue;
                },
                calculateFilterExpression: function (filterValue, selectedFilterOperation) {
                    if (filterValue === null) {
                        return [];
                    } else {
                        let filterString = filterValue ? "T" : "F";
                        return ["itemMake", "=", filterString];
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemBuy',
                "caption":   this.lang()?.ITEM_BUY,
                "dataType":  'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.itemBuy == 'T' || data.itemBuy == true) ? true : false;
                    return cellvalue;
                },
                calculateFilterExpression: function (filterValue, selectedFilterOperation) {
                    if (filterValue === null) {
                        return [];
                    } else {
                        let filterString = filterValue ? "T" : "F";
                        return ["itemBuy", "=", filterString];
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'inspRequired',
                "caption":   this.lang()?.INSP_REQUIRED,
                "dataType":  'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.inspRequired == 'T' || data.inspRequired == true) ? true : false;
                    return cellvalue;
                },
                calculateFilterExpression: function (filterValue, selectedFilterOperation) {
                    if (filterValue === null) {
                        return [];
                    } else {
                        let filterString = filterValue ? "T" : "F";
                        return ["inspRequired", "=", filterString];
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'riPlanningRequired',
                "caption":   this.lang()?.RI_PLANNING_REQUIRED,
                "dataType":  'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.riPlanningRequired == 'T' || data.riPlanningRequired == true) ? true : false;
                    return cellvalue;
                }
                ,
                calculateFilterExpression: function (filterValue, selectedFilterOperation) {
                    if (filterValue === null) {
                        return [];
                    } else {
                        let filterString = filterValue ? "T" : "F";
                        return ["riPlanningRequired", "=", filterString];
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   this.lang()?.ITEM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'customerReportable',
                "caption":   this.lang()?.CUSTOMER_REPORTABLE,
                "dataType":  'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.customerReportable == 'T' || data.customerReportable == true) ? true : false;
                    return cellvalue;
                },
                calculateFilterExpression: function (filterValue, selectedFilterOperation) {
                    if (filterValue === null) {
                        return [];
                    } else {
                        let filterString = filterValue ? "T" : "F";
                        return ["customerReportable", "=", filterString];
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    findPartNumbers() {
        // Add query method here
        if ( this.findFormData.partNumber ) {
            this.angularDataService.addMRUEntry( "partNumberMRU", this.findFormData.partNumber );
        }
        if ( this.findFormData.commodityCode ) {
            this.angularDataService.addMRUEntry( "commodityCodeMRU", this.findFormData.commodityCode );
        }

        
        const params = this.getFindPartNumberQueryParams();
        this.gridInfo.gridData = this.getCustomStoreForPartNumberQuery(params);
        this.gridInfo.rowSelectionKey = this.FIND_FORM_GRID_ROW_KEY;
        this.findFormComponent.preserveSelection = false;
        this.findFormComponent.navigateToListTab();
            
    }

    getFindPartNumberQueryParams (): FindPartNumberRequestDTO {
        // Apply customer filtering only if useCustomerToPartRel is enabled
        // If parameter is OFF, pass null to skip customer-based filtering
        let customerNumber = null;
        if (this.useCustomerToPartRel && this.customerNumberOverride) {
            customerNumber = this.customerNumberOverride;
        }

        const params: FindPartNumberRequestDTO = {
            "partNumber":             this.findFormData.partNumber,
            "partGroup":              this.findFormData.partGroup,
            "partDesc":               this.findFormData.partDesc,
            "commodityCode":          this.findFormData.commodityCode,
            "routeCode":              this.findFormData.routeCode,
            "altMfgPart":             this.findFormData.altMfgPart,
            "isTypeAhead":            false,
            "itemMake":               prepareCheckboxParams(this.findFormData, "itemMake"),
            "inspRequired":           prepareCheckboxParams(this.findFormData, "inspRequired"),
            "itemBuy":                prepareCheckboxParams(this.findFormData, "itemBuy"),
            "riPlanningRequired":     prepareCheckboxParams(this.findFormData, "riPlanningRequired"),
            "traceBySerialNumber":    prepareCheckboxParams(this.findFormData, "traceBySerialNumber"),
            "intervalControlledItem": prepareCheckboxParams(this.findFormData, "intervalControlledItem"),
            "availableForMtbf":       prepareCheckboxParams(this.findFormData, "availableForMtbf"),
            "itemType":               this.findFormData.itemType,
            "businessUnit":           this.userData.businessUnit,
            "supplierSiteCodeMap":    this.userData.supplierSiteCodeMap,
            "customerNumber":         customerNumber, // Applied only if useCustomerToPartRel is enabled
			"exportingData":		  this.isExporting
        };

        return params;
    }

    getCustomStoreForPartNumberQuery (params: FindPartNumberRequestDTO): CustomStore {
		const customStore = this.findFormGridComponent.dataGrid.setupCustomStoreForQuery(this.FIND_FORM_GRID_ROW_KEY, params, (params) => this.performPartNumberQuery(params));

        return customStore;
    }

	performPartNumberQuery(params: FindPartNumberRequestDTO) {
		// Bug Fix 2521526: When customer-part relation is required but no customer is selected,
		// return empty results immediately without querying the backend
		if (this.useCustomerToPartRel && !this.customerNumberOverride) {
			return Promise.resolve({
				"data":       [],
				"totalCount": 0
			});
		}

		return firstValueFrom(this.angularDataService.getPartNumberListWithPagination(params)).then((data) => {
			if (data.message) {
				let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
				this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
			}

			return Promise.resolve({
				"data":       data.gItemMasterList,
				"totalCount": data.totalCount
			});
			
		}).catch(err => {
			this.messageDialogBoxService.show(err, new Enums().MESSAGE_DIALOG_BOX.OK);
			return Promise.resolve({
				"data":       [],
				"totalCount": 0
			});
		});  
	}

    clickPartNumberOkFunction() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    partNumberGridClickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
    }

    clearFields() {
        this.findFormData = {};
        this.handleParameterConditions(this.params);
    }

    showFindForm(multiSelect?: boolean, params?: any) {
        this.clearFields();
        this.loadAuxillaryData();
        this.multiSelect = multiSelect ? multiSelect : false;
        this.params = params? params : {};

        // Store customerNumber and useCustomerToPartRel flag from params
        if (params?.customerNumber) {
            this.customerNumberOverride = params.customerNumber;
        } else {
            this.customerNumberOverride = null;
        }

        // Store the useCustomerToPartRel flag to control filtering behavior
        this.useCustomerToPartRel = params?.useCustomerToPartRel === true;

        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.handleParameterConditions(this.params);
    }

    isOkDisable() {
        return (!this.findFormGridComponent?.getGridInstance() || this.findFormGridComponent?.getGridInstance().getSelectedRowKeys().length == 0);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    handleParameterConditions(params: any) {
        if (params?.forceTraceBySerialNumber != null && params.forceTraceBySerialNumber != undefined) {
            this.findFormData.traceBySerialNumber = params.forceTraceBySerialNumber == 'T';
            this.disableTraceBySerialNumber = true;
        } else {
            this.findFormData.traceBySerialNumber = undefined;
            this.disableTraceBySerialNumber = false;
        }
        if (params?.forceIntervalControlledItem != null && params.forceIntervalControlledItem != undefined) {
            this.findFormData.intervalControlledItem = params.forceIntervalControlledItem == 'T';
            this.disableIntervalControlledItem = true;
        } else {
            this.findFormData.intervalControlledItem = undefined;
            this.disableIntervalControlledItem = false;
        }
        if (params?.forceAvailableForMtbf != null && params.forceAvailableForMtbf != undefined) {
            this.findFormData.availableForMtbf = params.forceAvailableForMtbf == 'T';
            this.disableAvailableForMtbf = true;
        } else {
            this.findFormData.availableForMtbf = undefined;
            this.disableAvailableForMtbf = false;
        }
    }
}

type FindFormDataType = {
    partNumber?: string;
    partDesc?: string;
    partGroup?: string;
    commodityCode?: string;
    routeCode?: string;
    itemType?: string;
    itemMake?: boolean;
    inspRequired?: boolean;
    itemBuy?: boolean;
    riPlanningRequired?: boolean;
    traceBySerialNumber?: boolean;
    intervalControlledItem?: boolean;
    availableForMtbf?: boolean;
    altMfgPart?: string;
}

export type PartNumberFindFormEvent = GItemMaster[];// Missing CommonModule export
