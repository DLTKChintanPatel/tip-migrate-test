import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CaCategory } from 'src/sm_client/app/common/dataservice/domain/caCategory.model';
import { map } from 'rxjs/operators';
import { GtCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryRequestDTO.model';
import { GtCategoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryResponseDTO.model';

@Component({
  selector: 'tip-asset-category-find-form',
  templateUrl: './assetCategoryFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class AssetCategoryFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<AssetCategoryFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: AssetCategoryFindFormType;
    assetCategoryMRUValues: string[];
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GtCategoryResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
           this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.assetCategoryMRUValues = this.angularDataService.getMRUList("caCategoryMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "asstCatFindFormGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGtCategoryListGridColumns(),
                                            this.multiSelect, this.assetCategoryGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGtCategoryListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   this.lang()?.CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'categoryDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    findAssetCategory() {
        if (this.findFormData.assetCategory) {
            this.angularDataService.addMRUEntry("caCategoryMRU", this.findFormData.assetCategory);
        }

        this.gridInfo.gridData = [];

        let params: GtCategoryRequestDTO = {
            "category":     this.findFormData.assetCategory || null,
            "categoryDesc": this.findFormData.assetCategoryDesc || null,
            "businessUnit":   this.userData.businessUnit,
            "status":        'A'
        };

        this.angularDataService.listAssetCategory(params).pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.gtCategoryList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    assetCategoryGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
    }

    assetCategoryGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type AssetCategoryFindFormType = {
    assetCategory?: string;
    assetCategoryDesc?: string;
}

export type AssetCategoryFindFormEvent = GtCategoryResponseDTO[];
