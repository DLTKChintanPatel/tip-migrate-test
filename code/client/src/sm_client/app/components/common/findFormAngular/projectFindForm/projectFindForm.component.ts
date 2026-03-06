import { Component, EventEmitter, AfterViewInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { prepareCheckboxParams, triStateCheckBoxToggled } from "../../../../utils/dxUtils/dxCheckboxUtils";
import { GProject } from "src/sm_client/app/common/dataservice/domain/gProject.model";
import {FindFormProjectListRequestDTO} from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
  selector: 'tip-project-find-form',
  templateUrl: './projectFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        DxCheckBoxModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class ProjectFindFormComponent implements AfterViewInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<ProjectFindFormEvent>();
    @Output() onCancelClicked = new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    auxillaryDataLoaded = false;
    projectFindFormCustomStore: CustomStore;
    isExporting: boolean = false;
    private readonly FIND_FORM_GRID_ROW_KEY: string = "project";
    additionalParams: any;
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
		let gridContainer = 'projectFindFormGridContainer';
        this.gridInfo = {
            "gridContainer": gridContainer,
            "gridConfig": this.getGridConfig(gridContainer),
            "gridData": this.projectFindFormCustomStore
        }
    }

    getGridConfig(gridContainer: string): TipGridConfig<GProject> {
          const gridConfig = new FindFormGridUtils()
              .getDefaultGridConfigWithPagination(
                    this.findFormGridComponent.dataGrid,
                    this.prepareGetGridConfigParams(gridContainer),
                    this.getGridColumns(),
                    this.multiSelect,
                    this.clickProjectOkFunction.bind(this)
              );

          return gridConfig;
    }

     prepareGetGridConfigParams(gridContainer: string): TipGridConfigPreparationParams {
          return {
              "isListGrid": false,
              "dataSource": this.projectFindFormCustomStore,
              "gridContainer": gridContainer,
              "performTaskAfterQueryFunc": () => {}
          } as TipGridConfigPreparationParams;
      }

    getGridColumns() {
        let columns: TipGridColumn[] = [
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
        const params = this.getFindProjectQueryParams();
          this.gridInfo.gridData = this.getCustomStoreForProjectQuery(params);
          this.gridInfo.rowSelectionKey = this.FIND_FORM_GRID_ROW_KEY;
          this.findFormComponent.navigateToListTab();
    }

    getFindProjectQueryParams(): FindFormProjectListRequestDTO 
    {
          const params: FindFormProjectListRequestDTO = {
            "project":             this.findFormData.project,
            "description":         this.findFormData.description,
            "businessUnit":        this.userData.businessUnit,
            "appliesToFracas":     prepareCheckboxParams(this.findFormData, "fracas"),
            "contract":            this.findFormData.contract,
            "priorityRating":      this.findFormData.priorityRating,
            "contractType":        this.findFormData.contractType,
            "useProgramToProject": (this.additionalParams?.useProgramToProject == "T") ? "T" : "F",
            "programCode":         (this.additionalParams?.programCode) ? this.additionalParams.programCode : "",
            "exportingData": this.isExporting
          };

          return params;
      }

      getCustomStoreForProjectQuery(params: FindFormProjectListRequestDTO): CustomStore {
          const customStore = this.findFormGridComponent.dataGrid.setupCustomStoreForQuery(
              this.FIND_FORM_GRID_ROW_KEY,
              params,
              (params) => this.performProjectQuery(params)
          );

          return customStore;
      }

      performProjectQuery(params: FindFormProjectListRequestDTO) {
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

    clickProjectOkFunction() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
      }

    projectGridClickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
      }

    clickOK() {
        let selectedRows: any[] = this.findFormGridComponent.getSelectedRows();
        this.findFormComponent.hideFindForm();
        if(!listNullOrEmpty(selectedRows)) {
            this.onOkClicked.emit(selectedRows);
        }
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(params?: any, multiSelect?: boolean) {
        this.clearFields();
	    this.additionalParams = params ? params : null;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !this.gridInfo?.gridData;
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    project?: string;
    description?: string;
    contract?: string;
    contractType?: string;
    priorityRating?: string;
    fracas?: string;
}

export type ProjectFindFormEvent = GProject[]// Missing CommonModule export
