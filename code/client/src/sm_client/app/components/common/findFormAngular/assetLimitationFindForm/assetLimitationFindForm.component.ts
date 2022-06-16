import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { AssetLimitationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/AssetLimitationResponseDTO.model';

@Component({
  selector: 'tip-asset-limitation-find-form',
  templateUrl: './assetLimitationFindForm.html'
})

export class AssetLimitationFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<AssetLimitationResponseDTO[]>();
    multiSelect: boolean = false;
    findFormData: AssetLimitationFindFormType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<AssetLimitationResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.dataService = dataService;
        this.angularDataService = angularDataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    "assetLimitationFindFormGridContainer",
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getCaLimitationListGridColumns(), 
                                            this.multiSelect, this.assetLimitationGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getCaLimitationListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'toolLimitationCode',
                "caption":   this.lang.ASSET_LIMITATION
            },
            {
                "alignment": 'center',
                "dataField": 'toolLimitationDesc',
                "caption":   this.lang.DESCRIPTION

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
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
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.gtToolLimitationsList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    assetLimitationGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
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
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type AssetLimitationFindFormType = {
    toolLimitationCode?: string;
    toolLimitationDesc?: string;
    trainingTypeCode?: string;
    trainingType?: string;
    skillClass?: string;
}