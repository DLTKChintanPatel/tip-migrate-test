import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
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
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CaCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caCodeListRequestDTO.model';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GCaCode } from 'src/sm_client/app/common/dataservice/domain/gCaCode.model';

@Component({
  selector: 'tip-ca-code-find-form',
  templateUrl: './caCodefindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class CaCodeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<CaCodeFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: CaFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GCaCode> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
    correctCodeMRUValues: string[];
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.correctCodeMRUValues = this.angularDataService.getMRUList("correctCodeMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'caCodefindFormDataGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.caCodeClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'correctCode',
                caption:   this.lang()?.CORRECTIVE_ACTION_CODE
            },
            {
                alignment: 'center',
                dataField: 'correctLongDesc',
                caption:   this.lang()?.CORRECTIVE_ACTION_CODE_DESC
            },
            {
                alignment:           'center',
                dataField:           'ncTrace',
                dataType:            'boolean',
                caption:             this.lang()?.APPLIES_TO_NC,
                calculateCellValue: (data) => data.ncTrace === 'T'
            },
            {
                alignment:           'center',
                dataField:           'caTrace',
                dataType:            'boolean',
                caption:             this.lang()?.APPLIES_TO_CA,
                calculateCellValue: (data) => data.caTrace === 'T'
            },
            {
                alignment:           'center',
                dataField:           'chTrace',
                dataType:            'boolean',
                caption:             this.lang()?.APPLIES_TO_CH,
                calculateCellValue: (data) => data.chTrace === 'T'
            },
            {
                alignment:           'center',
                dataField:           'appliesToFracas',
                dataType:            'boolean',
                caption:             this.lang()?.APPLIES_TO_FRACAS,
                calculateCellValue: (data) => data.appliesToFracas === 'T'
            },
            {
                alignment:           'center',
                dataField:           'appliesToSpr',
                dataType:            'boolean',
                caption:             this.lang()?.APPLIES_TO_SPR,
                calculateCellValue: (data) => data.appliesToSpr === 'T'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    findCaCode() {
        // Add query method here
        if (this.findFormData.correctCode) {
            this.angularDataService.addMRUEntry("correctCodeMRU", this.findFormData.correctCode);
        }

        this.gridInfo.gridData = [];
        let params : CaCodeListRequestDTO = {
            correctCode:     this.findFormData.correctCode || null,
            correctLongDesc: this.findFormData.correctLongDesc || null,
            ncTrace:         this.findFormData.ncTrace === true ? 'T' : this.findFormData.ncTrace === false ? 'F' : null,
            caTrace:         this.findFormData.caTrace === true ? 'T' : this.findFormData.caTrace === false ? 'F' : null,
            chTrace:         this.findFormData.chTrace === true ? 'T' : this.findFormData.chTrace === false ? 'F' : null,
            appliesToFracas: this.findFormData.appliesToFracas === true ? 'T' : this.findFormData.appliesToFracas === false ? 'F' : null,
            appliestoSpr:    this.findFormData.appliestoSpr === true ? 'T' : this.findFormData.appliestoSpr === false ? 'F' : null,
            businessUnit:    this.userData.businessUnit,
            rStatus:         'A'
        };

        this.angularDataService.getCaCodeList(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.caCodeList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    caCodeClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    caCodeClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean, appliesTo?: string) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        switch (appliesTo) {
            case "NC":
                this.findFormData.ncTrace = true;
                break;
            case "CA":
                this.findFormData.caTrace = true;
                break;
        }
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type CaFindFormDataType = {
    correctCode?: string;
    correctLongDesc?: string;
    ncTrace?: boolean;
    caTrace?: boolean;
    chTrace?: boolean;
    appliesToFracas?: boolean;
    appliestoSpr?: boolean;
}

export type CaCodeFindFormEvent = GCaCode[];// Missing CommonModule export
