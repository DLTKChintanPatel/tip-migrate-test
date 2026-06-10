import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums, GRID_CONTAINERS_GENERIC_NAMES } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { FindSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findSupplierRequestDTO.model';
import { FindSupplierRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/findSupplierRecordDataDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-supplier-find-form',
  templateUrl: './supplierFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FindFormButtonRowComponent,
        DxCheckBoxModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class SupplierFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<SupplierFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<FindSupplierRecordDataDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
    mfgReadOnly: boolean;
    siteReturn?: boolean;
    parentScope?: any;
    readOnlySupplierAndSite: boolean;
    supplierMRUValues: string[];
    gridContainer: string;
    gridGenericName: string;

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
        this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.mfgReadOnly = false;
        this.readOnlySupplierAndSite = false;
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_FIND_FORM_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_FIND_FORM_GRID_GENERIC_NAME;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    this.gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.supplierGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'supplierNumber',
                caption:   this.lang()?.SUPPLIER,
            },
            {
                alignment:    'center',
                dataField:    'siteCode',
                caption:      this.lang()?.SITE_CODE,
                visible:      this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false,
            },
            {
                alignment: 'center',
                dataField: 'vName',
                caption:   this.lang()?.NAME,
            },
            {
                alignment: 'center',
                dataField: 'subtierType',
                caption:   this.lang()?.SM_SUPPLIER_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'vStatus',
                caption:   this.lang()?.MRP_STATUS,
            },
            {
                alignment: 'center',
                dataField: 'parentVNumber',
                caption:   this.lang()?.PARENT_SUPPLIER_ID,
            },
            {
                alignment: 'center',
                dataField: 'toolMfgOnly',
                caption:   this.lang()?.ASSET_MANUFACTURER,
            },
            {
                alignment: 'center',
                dataField: 'issuingAgencyCode',
                caption:   this.lang()?.ISSUING_AGENCY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'enterprizeIdentifier',
                caption:   this.lang()?.ENTERPRISE_IDENTIFIER,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            }
    ];

        if(this.userData.businessUnitObj.activateSupplierBySiteCode == 'F') {
            let index: number = columns.findIndex((column: any) => column.dataField == 'siteCode');
            if(index != -1) {
                columns.splice(index, 1);
            }        
        }

        return columns;
    }

    findSuppliers() {
        // Add query method here
        if (this.findFormData.dateLastSurvayedFrom && !this.findFormData.dateLastSurvayedTo) {
            this.findFormData.dateLastSurvayedTo = this.findFormData.dateLastSurvayedFrom;
        }
        if (this.findFormData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.findFormData.supplier);
        }
        this.gridInfo.gridData = [];
        let params : FindSupplierRequestDTO = {
            supplier:             this.findFormData.supplier,
            siteCode:             this.findFormData.siteCode,
            supplierName:         this.findFormData.supplierName,
            supplierName2:        this.findFormData.supplierName2,
            srCategory:           this.findFormData.srCategory,
            city:                 this.findFormData.city,
            state:                this.findFormData.state,
            purchasingContact:    this.findFormData.purchasingContact,
            qualityContact:       this.findFormData.qualityContact,
            supplierType:         this.findFormData.supplierType,
            dateLastSurvayedFrom: this.findFormData.dateLastSurvayedFrom ?  this.angularDataService.dateToFrmtDate(this.findFormData.dateLastSurvayedFrom) : null,
            dateLastSurvayedTo:   this.findFormData.dateLastSurvayedTo ? this.angularDataService.dateToFrmtDate(this.findFormData.dateLastSurvayedTo) : null,
            certified:            this.findFormData.certified == true ? 'T' : (this.findFormData.certified == false ? 'F' : this.findFormData.certified),
            mrpStatus:            this.findFormData.mrpStatus,
            mfgOnly:              this.findFormData.mfgOnly == true ? 'T' : (this.findFormData.mfgOnly == false ? 'F' : this.findFormData.mfgOnly),
            calibrationSupplier:  this.findFormData.calibrationSupplier == true ? 'T' : (this.findFormData.calibrationSupplier == false ? 'F' : this.findFormData.calibrationSupplier),
            parentSupplierId:     this.findFormData.parentSupplierId,
            businessUnit:         this.userData.businessUnit,
            subtierType:          null,
            supplierSiteCodeMap:  this.userData.supplierSiteCodeMap,
            useReqBuOnly:         this.findFormData.useReqBuOnly
        };
        if (this.parentScope?.name == "smAssociatedSubtiers") {
            params.subtierType = "subtier";
            params.mfgOnly = null;
            params.certified = null;
        }

        this.angularDataService.findSupplierList(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.gVendorDataList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    supplierGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    supplierGridClickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }
    
    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    getSupplierInfo() {
        let supplierDetails : SupplierDetailsType = {};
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
            (this.userData.supplierSiteCodeMap[this.userData.suppliers[0]].length > 1 ? true : false);
    }

    showFindForm(pageScope?: any, params?: any, siteReturn?: boolean, multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.parentScope = pageScope;
        this.siteReturn = siteReturn;
        this.findFormData.mfgOnly = undefined;
        this.findFormData.calibrationSupplier = undefined;
        this.mfgReadOnly = false;
        this.readOnlySupplierAndSite = false;
        if (params ) {
            if (params.mfgOnly) {
                this.findFormData.mfgOnly = true;
                this.mfgReadOnly = params.isMfgReadOnly ? true : false;
            }
            if (params.calibrationSupplier) {
                this.findFormData.calibrationSupplier = true;
            }
            if (params.supplierId) {
                this.findFormData.supplier = params.supplierId;
                this.findSuppliers();
            }
            this.findFormData.useReqBuOnly = params.useReqBuOnly;
        }
        if (pageScope?.userData.restrictSupplier) {
            let supplierDetails = this.getSupplierInfo();
            if (supplierDetails.singleSupplier) {
                this.readOnlySupplierAndSite = true;
                this.findFormData.supplier = supplierDetails.supplier;
                this.findFormData.siteCode = supplierDetails.siteCode;
            }
        }
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    supplier?: string;           
    siteCode?: string;            
    supplierName?: string;       
    supplierName2?: string;       
    srCategory?: string;         
    city?: string;               
    state?: string;               
    purchasingContact?: string;   
    qualityContact?: string;      
    supplierType?: string;        
    dateLastSurvayedFrom?: Date;
    dateLastSurvayedTo?: Date;
    certified?: boolean;          
    mrpStatus?: string;           
    mfgOnly?: boolean;            
    parentSupplierId?: string;    
    businessUnit?: string;       
    subtierType?: string;        
    supplierSiteCodeMap?:  string;
    useReqBuOnly?:  boolean;
    calibrationSupplier?: boolean;
}

type SupplierDetailsType = {
    singleSupplier?: boolean;
    supplier?: string;
    siteCode?: string;
};

export type SupplierFindFormEvent = FindSupplierRecordDataDTO[]// Missing CommonModule export
