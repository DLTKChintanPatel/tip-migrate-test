import { Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import {FindFormPoListRequestDTO} from "../../../../common/dataservice/dto/findFormPoListRequestDTO.model";
import {RiPoLineItemDTO} from "../../../../common/dataservice/domain/riPoLineItemDTO.model";
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

@Component({
  selector: 'tip-po-number-find-form',
  templateUrl: './poNumberFindForm.html'
})

export class PoNumberFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<PoNumberFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    poCustomStore: CustomStore;
    isExporting: boolean = false;

    poNumberMRUValues: string[] = [];
    releaseNumberMRUValues: string[] = [];
    poLineNumberMRUValues: string[] = [];
    partNumberMRUValues: string[] = [];
    supplierMRUValues: string[] = [];
    partGroupMRUValues: string[] = [];
    commodityCodeMRUValues: string[] = [];
    siteCodeMRUValues: string[] = [];
    readOnlySupplierAndSite: boolean;
    isSupplierSiteReadOnly: boolean;
    auxillaryDataLoaded: boolean = false;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
    }

    loadAuxillaryData() {
        if(!this.auxillaryDataLoaded) {
            this.auxillaryDataLoaded = true;
            this.poNumberMRUValues = this.angularDataService.getMRUList('poNumberMRU');
            this.releaseNumberMRUValues = this.angularDataService.getMRUList('releaseNumbersMRU');
            this.poLineNumberMRUValues = this.angularDataService.getMRUList('poLineNumberMRU');
            this.partNumberMRUValues = this.angularDataService.getMRUList('partNumberMRU');
            this.supplierMRUValues = this.angularDataService.getMRUList('supplierMRU');
            this.partGroupMRUValues = this.angularDataService.getMRUList('partGroupMRU');
            this.commodityCodeMRUValues = this.angularDataService.getMRUList('commodityCodeMRU');
            this.siteCodeMRUValues = this.angularDataService.getMRUList('siteCodeMRU');
        }
    }

    prepareGridInfo() {
		let gridContainer = 'poNumberFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       this.getGridConfig(gridContainer),
            "gridData":         this.poCustomStore
        }
    }
    
    getGridConfig(gridContainer: string): TipGridConfig<RiPoLineItemDTO> {
        // const gridConfig = new FindFormGridUtils()
        //     .getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams(gridContainer), this.getGridColumns(), this.multiSelect, this.clickOK.bind(this));

        const gridConfig = new FindFormGridUtils()
            .getDefaultGridConfigWithPagination(
                this.prepareGetGridConfigParams(gridContainer), 
                this.getGridColumns(), 
                this.multiSelect, 
                this.clickOK.bind(this),
                undefined,
                {
                    messageDialogBoxService: this.messageDialogBoxService,
                    lang: this.lang,
                    getFindFormGridComponent: () => this.findFormGridComponent
                }
            );
     
        return gridConfig;
    }

    prepareGetGridConfigParams(gridContainer: string): TipGridConfigPreparationParams {
        return {
            "isListGrid": false,
            "dataSource": this.poCustomStore,
            "gridContainer": gridContainer,
        } as TipGridConfigPreparationParams;
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   this.lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   this.lang.RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   this.lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   this.lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   this.lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   this.lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   this.lang.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
            },
        ];

        return columns;
    }

    queryFindFormData() {
        // Update MRU entries
        if (this.findFormData.poNumber) {
            this.angularDataService.addMRUEntry('poNumberMRU', this.findFormData.poNumber);
        }
        if (this.findFormData.releaseNumber) {
            this.angularDataService.addMRUEntry('releaseNumbersMRU', this.findFormData.releaseNumber);
        }
        if (this.findFormData.poLineNumber) {
            this.angularDataService.addMRUEntry('poLineNumberMRU', this.findFormData.poLineNumber);
        }
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.findFormData.partNumber);
        }
        if (this.findFormData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.findFormData.supplier);
        }
        if (this.findFormData.partGroup) {
            this.angularDataService.addMRUEntry('partGroupMRU', this.findFormData.partGroup);
        }
        if (this.findFormData.commodityCode) {
            this.angularDataService.addMRUEntry('commodityCodeMRU', this.findFormData.commodityCode);
        }
        if (this.findFormData.siteCode) {
            this.angularDataService.addMRUEntry('siteCodeMRU', this.findFormData.siteCode);
        }
        if ( this.userData.restrictSupplier && !this.doesMultipleSupplierExist() ) {
            this.findFormData.supplier = this.userData.restrictSupplier;
        }
        
        const params = this.getPoNumberQueryParams();
        this.gridInfo.gridData = this.getCustomStoreForPoNumberQuery(params);
        //this.gridInfo.rowSelectionKey = this.FIND_FORM_GRID_ROW_KEY;
        
        // 2025-06-05: Reset preserveSelection for new queries to ensure page/selection clearing
        // This allows the clearing logic in navigateToListTab to run for new queries
        this.findFormComponent.preserveSelection = false;
        
        this.findFormComponent.navigateToListTab();
    }
    
    getPoNumberQueryParams(): FindFormPoListRequestDTO {
        const params: FindFormPoListRequestDTO = {
            "poNumber":            this.findFormData.poNumber,
            "releaseNumber":       this.findFormData.releaseNumber,
            "poLineNumber":        this.findFormData.poLineNumber,
            "partNumber":          this.findFormData.partNumber,
            "supplier":            this.findFormData.supplier,
            "partGroup":           this.findFormData.partGroup,
            "commodityCode":       this.findFormData.commodityCode,
            "siteCode":            this.findFormData.siteCode,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap,
            "exportingData":       this.isExporting,
            "requireTotalCount":   true
        };

        return params;
    }
    
    getCustomStoreForPoNumberQuery(params: FindFormPoListRequestDTO): CustomStore {
        // Create a custom composite key from poNumber and poLine as a string
        // This is a workaround since setupCustomStoreForQuery expects a string key
        const customStore = this.setupCustomStoreWithCompositeKey(params);
        this.poCustomStore = customStore;
        return customStore;
    }
    
    // Custom method to create a CustomStore with a composite key
    setupCustomStoreWithCompositeKey(params: FindFormPoListRequestDTO): CustomStore {
        // 2025-06-05: Add missing grid state management logic from setupCustomStoreForQuery
        // This ensures page state gets cleared for new queries and preserved for cached queries
        const gridComponent = this.findFormGridComponent?.dataGrid;
        if (gridComponent?.gridHelper && (!gridComponent.currentGridState || 
            (gridComponent.currentGridState.listQueryInitiated && !gridComponent.currentGridState.shouldUpdateSelectionOnNextLoad))) {
            sessionStorage.removeItem(gridComponent.gridHelper.genericConfigName);
        }
        
        let useParamsFilter = true;
        const customStore = new CustomStore({
            // Define composite key as an array of fields
            "key": ["poNumber", "releaseNum", "poLine"],
            "load": (loadOptions) => {
                // 2025-06-05: Enhanced to use same validation logic as setupCustomStoreForQuery
                // This fixes export and selection issues by using proper load options processing
                if (this.findFormGridComponent.dataGrid.isValidLoadOptions(loadOptions)) {
                    
                    // 2025-06-05: Use standard extractValidLoadOptionsAsPlainObject method
                    // This includes proper export filter handling, sort processing, and GridHelper methods
                    const plainObject = this.findFormGridComponent.dataGrid.extractValidLoadOptionsAsPlainObject(loadOptions);
                    
                    // Handle filter with useParamsFilter flag (same as standard method)
                    if (useParamsFilter) {
                        plainObject.filter = params.loadOptions?.filter;
                        useParamsFilter = false;
                    }
                    
                    if (plainObject) {
                        params.loadOptions = plainObject;
                    }
                    
                    // Set standard export and pagination flags (same as standard method)
                    params.exportingData = this.isExporting ? true : false;
                    params.requireTotalCount = true;
                    
                    return this.performPoNumberQuery(params);
                }
            }
        });
        
        return customStore;
    }
    
    performPoNumberQuery(params: FindFormPoListRequestDTO) {
        return firstValueFrom(this.angularDataService.getPoNumberListWithPagination(params)).then((data) => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            }

            return Promise.resolve({
                "data":       data.poLineItemList || [],
                "totalCount": data.totalCount || 0
            });
            
        }).catch(err => {
            this.messageDialogBoxService.show(err, new Enums().MESSAGE_DIALOG_BOX.OK);
            return Promise.resolve({
                "data":       [],
                "totalCount": 0
            });
        });  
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

    showFindForm(pageScope?: any, multiSelect?: boolean) {
        this.isSupplierSiteReadOnly = false;
        this.readOnlySupplierAndSite = false;
        if (pageScope) {
            if (pageScope?.name == "smAssociatedDocuments") {
                this.findFormData.supplier = pageScope.domain.currentSupplierNumber;
                this.findFormData.siteCode = pageScope.domain.currentSiteCode;
                this.isSupplierSiteReadOnly = true;
            } else {
                if ( pageScope.userData.restrictSupplier ) {
                    let supplierDetails = this.getSupplierInfo();
                    if (supplierDetails.singleSupplier) {
                        this.readOnlySupplierAndSite = true;
                        this.findFormData.supplier = supplierDetails.supplier;
                        this.findFormData.siteCode = supplierDetails.siteCode;
                    }
                }
            }
        }
        this.loadAuxillaryData();
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return (!this.findFormGridComponent?.getGridInstance() || this.findFormGridComponent?.getGridInstance().getSelectedRowKeys().length == 0);
    }

    getSupplierInfo() {
        let supplierDetails : any = {};
        supplierDetails.singleSupplier = !this.doesMultipleSupplierExist();
        if (supplierDetails.singleSupplier) {
            supplierDetails.supplier = this.userData.suppliers[0];
            supplierDetails.siteCode = this.userData.supplierSiteCodeMap[this.userData.suppliers[0]][0];
        }
        return supplierDetails;
    }

    doesMultipleSupplierExist() {
        if (!this.userData.suppliers || this.userData.suppliers.length == 0) {
            return false;
        }
        return this.userData.suppliers.length > 1 ? true :
            (this.userData.supplierSiteCodeMap[this.userData.suppliers[0]].length > 1);
    }
}

type FindFormDataType = {
    poNumber?: string;
    releaseNumber?: number;
    poLineNumber?: number;
    partNumber?: string;
    supplier?: string;
    partGroup?: string;
    commodityCode?: string;
    siteCode?: string;
}

export type PoNumberFindFormEvent = RiPoLineItemDTO[];