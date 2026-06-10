import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetCommodityCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCommodityCodesRequestDTO.model';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';

@Component({
  selector: 'tip-commodity-find-form',
  templateUrl: './commodityFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FindFormComponent,
        FindFormGridComponent,
        FormsModule
    ]
})

export class CommodityFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() includeInactive: boolean;
    @Output() onOkClicked= new EventEmitter<CommodityFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: CommodityFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GCommCode> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
    commodityCodeMRUValues: string[];
    isOKDisabled: boolean;
	constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        this.isOKDisabled = false;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'commodityFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickCommodityOkFunction.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption:   this.lang()?.COMMODITY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'commDesc',
                caption:   this.lang()?.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            }

        ];

        return columns;
    }

    findCommodities() {
        // Add query method here
        if (this.findFormData.commodity) {
            this.angularDataService.addMRUEntry('commodityCodeMRU', this.findFormData.commodity);
        }
        this.gridInfo.gridData = [];
        let params : GetCommodityCodesRequestDTO = {
            description:   this.findFormData.description,
            commodityCode: this.findFormData.commodity ? this.findFormData.commodity.toUpperCase() : this.findFormData.commodity,
            includeInactive: this.includeInactive
        };
        this.angularDataService.getCommodityList( params ).subscribe( data =>{
            if ( data?.message ) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
            } else {
                this.gridInfo.gridData = data.commodityCodeList;
                this.findFormComponent.navigateToListTab();
                if ( !this.gridInfo.gridData || !( this.gridInfo.gridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
            }
        } );
    }

    clickCommodityOkFunction() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    commodityGridClickCancel() {
        this.onCancelClicked.emit();
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type CommodityFindFormDataType = {
    commodity?: string;
    description?: string;
}

export type CommodityFindFormEvent = GCommCode[];
