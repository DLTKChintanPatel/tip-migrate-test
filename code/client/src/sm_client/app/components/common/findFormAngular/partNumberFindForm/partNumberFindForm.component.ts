import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { triStateCheckBoxToggled, prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GItemMaster } from '../../../../common/dataservice/domain/gItemMaster.model';
import CustomStore from 'devextreme/data/custom_store';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { UserData } from 'src/sm_client/app/common/user/user';

@Component({
  selector: 'tip-part-number-find-form',
  templateUrl: './partNumberFindForm.html'
})

export class PartNumberFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<PartNumberFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    params: any = {};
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

    ngOnInit(): void {
        this.prepareGridInfo()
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
        // const gridConfig = new FindFormGridUtils()
		// 					.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams(gridContainer), this.getGridColumns(), this.multiSelect, this.clickPartNumberOkFunction.bind(this));
        
         const gridConfig = new FindFormGridUtils()
                                        .getDefaultGridConfigWithPagination(
                                            this.prepareGetGridConfigParams(gridContainer), 
                                            this.getGridColumns(), 
                                            this.multiSelect, 
                                            this.clickPartNumberOkFunction.bind(this),
                                            undefined,
                                            {
                                                messageDialogBoxService: this.messageDialogBoxService,
                                                lang: this.lang,
                                                getFindFormGridComponent: () => this.findFormGridComponent
                                            }
                                        );
        // gridConfig.onExporting = (e) => {
        //     // Set the grid component's isExporting flag
        //     this.findFormGridComponent.dataGrid.isExporting = true;
    
        //     // Call the standard export handler but don't use its isExporting callback
        //     GridHelper.handleExporting(e, (value) => {
        //         this.findFormGridComponent.dataGrid.isExporting = value;
        //     });
        // };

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
                "caption":   this.lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   this.lang.PART_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   this.lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'classCode',
                "caption":   this.lang.ITEM_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'invCode',
                "caption":   this.lang.INVENTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   this.lang.PART_BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   this.lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   this.lang.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'rStatus',
                "caption":   this.lang.RECORD_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "caption":   this.lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'routCodeSn',
                "caption":   this.lang.SN_ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   this.lang.SHELF_LIFE_DAYS
            },
            {
                "alignment": 'center',
                "dataField": 'snPatternNumber',
                "caption":   this.lang.PATTERN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'tarrifCode',
                "caption":   this.lang.TARRIF_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   this.lang.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   this.lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'itemMake',
                "caption":   this.lang.ITEM_MAKE,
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
                "caption":   this.lang.ITEM_BUY,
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
                "caption":   this.lang.INSP_REQUIRED,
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
                "caption":   this.lang.RI_PLANNING_REQUIRED,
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
                "caption":   this.lang.ITEM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'customerReportable',
                "caption":   this.lang.CUSTOMER_REPORTABLE,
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
                "caption":   this.lang.BUSINESS_UNIT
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
			"exportingData":		  this.isExporting
        };

        return params;
    }

    getCustomStoreForPartNumberQuery (params: FindPartNumberRequestDTO): CustomStore {
		const customStore = this.findFormGridComponent.dataGrid.setupCustomStoreForQuery(this.FIND_FORM_GRID_ROW_KEY, params, (params) => this.performPartNumberQuery(params));

        return customStore;
    }

	performPartNumberQuery(params: FindPartNumberRequestDTO) {
		return firstValueFrom(this.angularDataService.getPartNumberListWithPagination(params)).then((data) => {
			if (data.message) {
				let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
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
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    partNumberGridClickCancel() {
        this.onCancelClicked.emit();
        this.findFormComponent.hideFindForm();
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
        this.findFormComponent.showFindForm();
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

export type PartNumberFindFormEvent = GItemMaster[];