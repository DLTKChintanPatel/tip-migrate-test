import { Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {FindFormPoListRequestDTO} from "../../../../common/dataservice/dto/findFormPoListRequestDTO.model";
import {RiPoLineItemDTO} from "../../../../common/dataservice/domain/riPoLineItemDTO.model";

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
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    poNumberMRUValues: string[] = [];
    releaseNumberMRUValues: number[] = [];
    poLineNumberMRUValues: number[] = [];
    partNumberMRUValues: string[] = [];
    supplierMRUValues: string[] = [];
    partGroupMRUValues: string[] = [];
    commodityCodeMRUValues: string[] = [];
    siteCodeMRUValues: string[] = [];
    readOnlySupplierAndSite: boolean;
    isSupplierSiteReadOnly: boolean;
    auxillaryDataLoaded: boolean = false;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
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
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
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
        this.gridInfo.gridData = [];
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
        if ( this.userData.restrictSupplier ) {
            this.findFormData.supplier = this.userData.restrictSupplier;
        }
        let params : FindFormPoListRequestDTO = {
            "poNumber":            this.findFormData.poNumber,
            "releaseNumber":       this.findFormData.releaseNumber,
            "poLineNumber":        this.findFormData.poLineNumber,
            "partNumber":          this.findFormData.partNumber,
            "supplier":            this.findFormData.supplier,
            "partGroup":           this.findFormData.partGroup,
            "commodityCode":       this.findFormData.commodityCode,
            "siteCode":            this.findFormData.siteCode,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        this.angularDataService.getPoNumberList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.poLineItemList;
                this.findFormComponent.navigateToListTab();
            }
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
        return !(this.gridInfo?.gridData?.length > 0);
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