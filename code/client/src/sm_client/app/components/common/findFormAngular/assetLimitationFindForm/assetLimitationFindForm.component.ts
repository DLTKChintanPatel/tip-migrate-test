import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { AssetLimitationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/assetLimitationResponseDTO.model';

@Component({
  selector: 'tip-asset-limitation-find-form',
  templateUrl: './assetLimitationFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class AssetLimitationFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<AssetLimitationResponseDTO[]>();
    multiSelect: boolean = false;
    findFormData: AssetLimitationFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<AssetLimitationResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "assetLimitationFindFormGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getCaLimitationListGridColumns(), 
                this.multiSelect, 
                this.assetLimitationGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getCaLimitationListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'toolLimitationCode',
                "caption":   this.lang()?.ASSET_LIMITATION
            },
            {
                "alignment": 'center',
                "dataField": 'toolLimitationDesc',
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

    findAssetLimitation() {
        this.gridInfo.gridData = [];
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "toolLimitationCode": this.findFormData.toolLimitationCode,
            "toolLimitationDesc": this.findFormData.toolLimitationDesc
        };

        this.angularDataService.listAssetLimitation(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.gtToolLimitationsList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    assetLimitationGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    assetLimitationGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type AssetLimitationFindFormType = {
    toolLimitationCode?: string;
    toolLimitationDesc?: string;
    trainingTypeCode?: string;
    trainingType?: string;
    skillClass?: string;
}// Missing CommonModule export
