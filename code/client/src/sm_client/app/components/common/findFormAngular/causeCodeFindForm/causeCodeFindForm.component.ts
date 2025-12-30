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
import { FindFormCauseCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormCauseCodeRequestDTO.model';
import { GCauseCodes } from 'src/sm_client/app/common/dataservice/domain/gCauseCodes.model';

@Component({
  selector: 'tip-cause-code-find-form',
  templateUrl: './causeCodeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class CauseCodeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<CauseCodeFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: CauseCodeFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GCauseCodes> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
    moduleType: string;
    causeCodeMRUValues: string[];
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
           this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.causeCodeMRUValues = this.angularDataService.getMRUList("causeCodeMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'causeCodeFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.causeCodeGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'causeCode',
                caption:   this.lang()?.CAUSE_CODE,
            },
            {
                alignment: 'center',
                dataField: 'causeLongDesc',
                caption:   this.lang()?.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            },
            {
                alignment: 'center',
                dataField: 'chargeV',
                caption:   this.lang()?.CHARGE_SUPPLIER_WITH_FAILURE,
            },
            {
                alignment: 'center',
                dataField: 'resetSkipLot',
                caption:   this.lang()?.RESET_RI_SKIP_LOT_VALUES,
            },
            {
                alignment: 'center',
                dataField: 'appliesToSampling',
                caption:   this.lang()?.APPLIES_TO_AUTO,
            }
    ];

        return columns;
    }

    findCauseCode() {
        // Add query method here
        // angular.element('#causeCodeListTab').trigger('click');

        if (this.findFormData.causeCode) {
            this.angularDataService.addMRUEntry("causeCodeMRU", this.findFormData.causeCode);
        }

        this.gridInfo.gridData = [];
        let params : FindFormCauseCodeRequestDTO = {
            causeCode:     this.findFormData.causeCode,
            causeLongDesc: this.findFormData.description,
            moduleType:    this.moduleType,
            businessUnit:  this.userData.businessUnit
        };

        this.angularDataService.findCauseCodeList(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
            } else {
                this.gridInfo.gridData = data.causeCodeList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    causeCodeGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    causeCodeGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    /** 
     * @param type : Parent Module as string. 
     *               ie if opening from caTypeRelCauseCode whose parent is Corrective Action
     *               populate field with 'CA'. 
     */
    showFindForm(type?: string, multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.moduleType = type;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type CauseCodeFindFormDataType = {
    causeCode?: string;
    description?: string;
}

export type CauseCodeFindFormEvent = GCauseCodes[];// Missing CommonModule export
