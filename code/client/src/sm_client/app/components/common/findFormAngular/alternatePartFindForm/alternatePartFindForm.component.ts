import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipGridColumn} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {FindFormGridUtils} from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { dateToFrmtDate } from "../../../../utils/dateUtils";
import { GAltItem } from "src/sm_client/app/common/dataservice/domain/gAltItem.model";
import { FindFormAltItemRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormAltItemRequestDTO.model";
import { prepareCheckboxParams, triStateCheckBoxToggled } from "../../../../utils/dxUtils/dxCheckboxUtils";
import { PartNumberFindFormComponent } from "../partNumberFindForm/partNumberFindForm.component";
import { ManufacturerFindFormComponent } from "../manufacturerFindForm/manufacturerFindForm.component";
import { TipInfoDrilldownComponent } from "../../tipInfoDrilldown/tipInfoDrilldown.component";

@Component({
  selector: 'tip-alternate-part-find-form',
  templateUrl: './alternatePartFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        PartNumberFindFormComponent,
        ManufacturerFindFormComponent,
        TipInfoDrilldownComponent
    ]
})

export class AlternatePartFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<AlternatePartFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent : ManufacturerFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;

    partNumberMRUValues: string [] = [];
    supplierMRUValues: string [] = [];
    supplierPartNumberMRUValues: string [] = [];
    supplierPartRevisionMRUValues: string [] = [];
    manufacturerMRUValues: string [] = [];
    manufacturerPartNumberMRUValues: string [] = [];
    manufacturerPartRevisionMRUValues: string [] = [];
    alternatePartRowData: {
        partNumber: string,
        supplierPartNumber: string,
        mfgPartNumber: string
    };
    auxillaryDataLoaded: boolean = false;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.alternatePartRowData = {
            partNumber: "",
            supplierPartNumber: "",
            mfgPartNumber: ""
        };
        this.prepareGridInfo();
    }

    loadAuxillaryData() {
        if(!this.auxillaryDataLoaded) {
            this.auxillaryDataLoaded = true;

            this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
            this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
            this.supplierPartNumberMRUValues = this.angularDataService.getMRUList("supplierPartNumberMRU");
            this.supplierPartRevisionMRUValues = this.angularDataService.getMRUList("supplierPartRevisionMRU");
            this.manufacturerMRUValues = this.angularDataService.getMRUList("manufacturerMRU");
            this.manufacturerPartNumberMRUValues = this.angularDataService.getMRUList("manufacturerPartNumberMRU");
            this.manufacturerPartRevisionMRUValues = this.angularDataService.getMRUList("manufacturerPartRevisionMRU");
        }
    }

    prepareGridInfo() {
		let gridContainer = 'alternatePartFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this), this.setHeaderField.bind(this)),
            "gridData":         []
        }
    }

    setHeaderField(rowData) {
	    this.alternatePartRowData = rowData;
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang()?.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'altPartSeqNo',
                "caption":   this.lang()?.SN,
            },
            {
                "alignment": 'center',
                "dataField": 'preferredPart',
                "caption":   this.lang()?.PREFERRED,
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   this.lang()?.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption":   this.lang()?.SUPPLIER_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   this.lang()?.MANUFACTURER,
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   this.lang()?.MANUFACTURER_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartRev',
                "caption":   this.lang()?.MANUFACTURER_PART_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   this.lang()?.HOST_ORGANIZATION,
            },
            {
                "alignment":     'center',
                "dataField":     'hostLastImportDate',
                "caption":       this.lang()?.HOST_LAST_IMPORT_DATE,
                "customizeText": cellInfo => dateToFrmtDate(cellInfo.value)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      this.lang()?.REVISED_BY,
                "cellTemplate": 'revisedByViewTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.supplier) {
            this.angularDataService.addMRUEntry("supplierMRU", this.findFormData.supplier);
        }
        if (this.findFormData.supplierPartNumber) {
            this.angularDataService.addMRUEntry("supplierPartNumberMRU", this.findFormData.supplierPartNumber);
        }
        if (this.findFormData.supplierPartRevision) {
            this.angularDataService.addMRUEntry("supplierPartRevisionMRU", this.findFormData.supplierPartRevision);
        }
        if (this.findFormData.manufacturer) {
            this.angularDataService.addMRUEntry("manufacturerMRU", this.findFormData.manufacturer);
        }
        if (this.findFormData.manufacturerPartNumber) {
            this.angularDataService.addMRUEntry("manufacturerPartNumberMRU", this.findFormData.manufacturerPartNumber);
        }
        if (this.findFormData.manufacturerPartRevision) {
            this.angularDataService.addMRUEntry("manufacturerPartRevisionMRU", this.findFormData.manufacturerPartRevision);
        }

        let params : FindFormAltItemRequestDTO = {
            "partNumber":          this.findFormData.partNumber,
            "preferredPart":       prepareCheckboxParams(this.findFormData, "preferred"),
            "supplier":            this.findFormData.supplier,
            "supplierPartNumber":  this.findFormData.supplierPartNumber,
            "supplierPartRev":     this.findFormData.supplierPartRevision,
            "manufacturer":        this.findFormData.manufacturer,
            "mfgPartNumber":       this.findFormData.manufacturerPartNumber,
            "mfgPartRev":          this.findFormData.manufacturerPartRevision,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };
        this.angularDataService.findAlternatePartList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
            } else {
                this.gridInfo.gridData = data.altItemList;
                if (this.isOkDisable()) {
                    this.clearAlternatePartHeaderField();
                }
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
        this.clearAlternatePartHeaderField();
    }

    clearAlternatePartHeaderField() {
        this.alternatePartRowData = {
            partNumber: "",
            supplierPartNumber: "",
            mfgPartNumber: ""
        };
    }

    showFindForm(multiSelect?: boolean, partNumber?: string) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.findFormData.partNumber = partNumber;
        this.loadAuxillaryData();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    drilldownRevisedBy(value) {
	    this.infoDrilldown.viewInfoDrilldown(value, this.lang()?.REVISED_BY, new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }

    queryPartNumber () {
        this.partNumberFindFormComponent.showFindForm();
    }

    partNumberFindFormGridClickOK (rows) {
        this.findFormData.partNumber = rows[0].partNumber;
    }

    queryManufacturer() {
        this.manufacturerFindFormComponent.showFindForm();
    }

    manufacturerFindFormGridClickOK(rows) {
        this.findFormData.manufacturer = rows[0].manufacturer ? rows[0].manufacturer : "";
    }

    trackByIndex = (i: number) => i;
}

type FindFormDataType = {
    partNumber?: string;
    supplier?: string;
    preferred?: boolean;
    supplierPartNumber?: string;
    supplierPartRevision?: string;
    manufacturer?: string;
    manufacturerPartNumber?: string;
    manufacturerPartRevision?: string;
}

export type AlternatePartFindFormEvent = GAltItem[]// Missing CommonModule export
