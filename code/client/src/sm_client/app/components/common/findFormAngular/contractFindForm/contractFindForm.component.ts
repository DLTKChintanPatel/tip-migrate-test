import { Component, EventEmitter, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { prepareCheckboxParams, triStateCheckBoxToggled } from "../../../../utils/dxUtils/dxCheckboxUtils";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { GProject } from 'src/sm_client/app/common/dataservice/domain/gProject.model';
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

@Component({
  selector: 'tip-contract-find-form',
  templateUrl: './contractFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        DxCheckBoxModule,
        FormsModule
    ]
})

export class ContractFindFormComponent implements AfterViewInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<ContractFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GProject> = {};
    isOkButtonDisable: boolean;
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    contractFindFormCustomStore: CustomStore;
    private readonly FIND_FORM_GRID_ROW_KEY: string = "project";
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngAfterViewInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
        let gridContainer = 'contractFindFormGridContainer';
        this.gridInfo = {
            "gridContainer": gridContainer,
            "gridConfig": this.getGridConfig(gridContainer),
            "gridData": this.contractFindFormCustomStore
        }
    }

   getGridConfig(gridContainer: string): TipGridConfig<GProject> {
      const gridConfig = new FindFormGridUtils()
          .getDefaultGridConfigWithPagination(
                this.findFormGridComponent.dataGrid,
                this.prepareGetGridConfigParams(gridContainer),
                this.getGridColumns(),
                this.multiSelect,
                this.clickOK.bind(this)
          );

      return gridConfig;
  }

    prepareGetGridConfigParams(gridContainer: string): TipGridConfigPreparationParams {
        return {
            "isListGrid": false,
            "dataSource": this.contractFindFormCustomStore,
            "gridContainer": gridContainer,
            "performTaskAfterQueryFunc": () => {}
        } as TipGridConfigPreparationParams;
    }

    getGridColumns() {
        let columns : TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   this.lang()?.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractType',
                "caption":   this.lang()?.CONTRACT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   this.lang()?.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   this.lang()?.PROJECT_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   this.lang()?.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   this.lang()?.APPLIES_TO_FRACAS
            }
    ];

        return columns;
    }

    queryFindFormData() {
        const params = this.getFindContractQueryParams();
        this.gridInfo.gridData = this.getCustomStoreForContractQuery(params);
        this.gridInfo.rowSelectionKey = this.FIND_FORM_GRID_ROW_KEY;
        this.findFormComponent.navigateToListTab();
    }

    getFindContractQueryParams(): FindFormProjectListRequestDTO {
        const params: FindFormProjectListRequestDTO = {
            "project": this.findFormData.project,
            "description": this.findFormData.description,
            "businessUnit": this.userData.businessUnit,
            "appliesToFracas": prepareCheckboxParams(this.findFormData, "fracas"),
            "contract": this.findFormData.contract,
            "priorityRating": this.findFormData.priorityRating,
            "contractType": this.findFormData.contractType,
            "fromContractFindForm": true,
            // Initialize with empty loadOptions to prevent previous filters from persisting
            "loadOptions": {}
        };

        return params;
    }

    getCustomStoreForContractQuery(params: FindFormProjectListRequestDTO): CustomStore {
        const customStore = this.findFormGridComponent.dataGrid.setupCustomStoreForQuery(
            this.FIND_FORM_GRID_ROW_KEY,
            params,
            (params) => {
                return this.performContractQuery(params);
            }
        );

        return customStore;
    }

    performContractQuery(params: FindFormProjectListRequestDTO) {
        return firstValueFrom(this.angularDataService.getProjectListWithPagination(params)).then((data) => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            }

            return Promise.resolve({
                "data": data.projectList || [],
                "totalCount": data.totalCount || 0
            });
        }).catch(err => {
            this.messageDialogBoxService.show(err, new Enums().MESSAGE_DIALOG_BOX.OK);
            return Promise.resolve({
                "data": [],
                "totalCount": 0
            });
        });
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
        this.clearFields();
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
        //this.clearFields();
    }

    clearFields() {
        this.findFormData = {};
    }

    showFindForm(multiSelect?: boolean) {
        this.clearFields(); 
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !this.gridInfo?.gridData;
    }

    checkBoxToggled(event: any): void {
	    triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    contract?: string;
    contractType?: string;
    project?: string;
    description?: string;
    priorityRating?: string;
    fracas?: boolean;
}

export type ContractFindFormEvent = GProject[];// Missing CommonModule export
