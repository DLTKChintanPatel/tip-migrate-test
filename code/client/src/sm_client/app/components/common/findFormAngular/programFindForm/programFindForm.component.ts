import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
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
import { prepareCheckboxParams, triStateCheckBoxToggled } from "../../../../utils/dxUtils/dxCheckboxUtils";
import { FindFormProgramListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProgramListRequestDTO.model";
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';

@Component({
  selector: 'tip-program-find-form',
  templateUrl: './programFindForm.html',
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

export class ProgramFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<ProgramFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GProgramCode> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    additionalParams: any;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'programFindFormGridContainer';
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
                "dataField": 'programCode',
                "caption":   this.lang()?.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            this.lang()?.APPLIES_TO_FRACAS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'useAutogenTraceInRi',
                "caption":   this.lang()?.AUTO_GENERATED_TYRACE_CODES_IF_ACTIVATED_WILL_BE_APPLIED_TO_RECEIVERS_FOR_THIS_PROGRAM
            },
            {
                "alignment": 'center',
                "dataField": 'useProgramMrbAppr',
                "caption":   this.lang()?.USE_PROGRAM_TO_NCR_RELATION_FOR_APPROVING_THIS_PROGRAM
            }
    ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];

        let params : FindFormProgramListRequestDTO = {
            "programCode":          this.findFormData.program ? this.findFormData.program.toUpperCase() : "",
            "description":          this.findFormData.description,
            "businessUnit":         this.userData.businessUnit,
            "appliesToFracas":      prepareCheckboxParams(this.findFormData, "appliesToFracas"),
            "useContractToProgram": (this.additionalParams?.useContractToProgram == "T") ? "T" : "F",
            "contract":             (this.additionalParams?.contract) ? this.additionalParams.contract : "",
            "useProjectToProgram":  (this.additionalParams?.useProjectToProgram == "T") ? "T" : "F",
            "project":              (this.additionalParams?.project) ? this.additionalParams.project : "",
            "useChTypeToProgram":   (this.additionalParams?.useChTypeToProgram == "T") ? "T" : "F",
            "chType":               (this.additionalParams?.chType) ? this.additionalParams.chType : ""
        };

        this.angularDataService.getProgramList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.programCodes;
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
        return !(this.gridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    program?: string;
    description?: string;
    appliesToFracas?: boolean;
}

export type ProgramFindFormEvent = GProgramCode[]
