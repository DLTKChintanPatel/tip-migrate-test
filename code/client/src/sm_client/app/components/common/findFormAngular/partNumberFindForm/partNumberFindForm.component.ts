import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { triStateCheckBoxToggled, prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GItemMaster } from '../../../../common/dataservice/domain/gItemMaster.model';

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
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GItemMaster> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    auxillaryDataLoaded = false;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    loadAuxillaryData() {
        if(this.auxillaryDataLoaded) {
            this.auxillaryDataLoaded = true;
            this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
            this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        }
    }

    prepareGridInfo() {
		let gridContainer = 'partNumberFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickPartNumberOkFunction.bind(this)),
            "gridData":         []
        }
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
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'itemBuy',
                "caption":   this.lang.ITEM_BUY,
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'inspRequired',
                "caption":   this.lang.INSP_REQUIRED,
                "dataType":  'boolean'
            },
            {
                "alignment": 'center',
                "dataField": 'riPlanningRequired',
                "caption":   this.lang.RI_PLANNING_REQUIRED,
                "dataType":  'boolean'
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
                "dataType":  'boolean'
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
        this.gridInfo.gridData = [];
        if ( this.findFormData.partNumber ) {
            this.angularDataService.addMRUEntry( "partNumberMRU", this.findFormData.partNumber );
        }
        if ( this.findFormData.commodityCode ) {
            this.angularDataService.addMRUEntry( "commodityCodeMRU", this.findFormData.commodityCode );
        }
        let params = {
            "partNumber":             this.findFormData.partNumber,
            "partGroup":              this.findFormData.partGroup,
            "partDesc":               this.findFormData.partDesc,
            "commodityCode":          this.findFormData.commodityCode,
            "routeCode":              this.findFormData.routeCode,
            "altMfgPart":             null,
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
            "supplierSiteCodeMap":    this.userData.supplierSiteCodeMap
        };
        this.angularDataService.getPartNumberList( params ).subscribe( data =>{
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.gItemMasterList;
                this.findFormComponent.navigateToListTab();
            }
        } );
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
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean, params?: any) {
        this.clearFields();
        this.loadAuxillaryData();
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
        this.params = params? params : {};
        this.handleParameterConditions(this.params);
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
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
}

export type PartNumberFindFormEvent = GItemMaster[];