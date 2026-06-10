import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { prepareCheckboxParams, triStateCheckBoxToggled } from "../../../../utils/dxUtils/dxCheckboxUtils";
import { FindFormDispositionCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormDispositionCodeRequestDTO.model";
import { GDispCodes } from "src/sm_client/app/common/dataservice/domain/gDispCodes.model";

@Component({
  selector: 'tip-disposition-code-find-form',
  templateUrl: './dispositionCodeFindForm.html',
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

export class DispositionCodeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<DispositionCodeFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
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
		let gridContainer = 'dispositionCodeFindFormGridContainer';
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
                "dataField": 'disCode',
                "caption":   this.lang()?.DISPOSITION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'disLongDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'mrpDisCode',
                "caption":   this.lang()?.MRP_DISPOSITION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'forceFailChain',
                "caption":   this.lang()?.FORCE_FAILURE_CHAIN,
            },
            {
                "alignment": 'center',
                "dataField": 'forcePopupComplete',
                "caption":   this.lang()?.FORCE_POPUP_COMPLETE,
            },
            {
                "alignment": 'center',
                "dataField": 'promptForConfigUpdate',
                "caption":   this.lang()?.PROMPT_USER_FOR_TRACEABLE_CONFIGURATION_UPDATE,
            },
            {
                "alignment": 'center',
                "dataField": 'deviceHistoryCheck',
                "caption":   this.lang()?.DEVICE_HISTORY_EXCEPTION_CHECKING,
            },
            {
                "alignment": 'center',
                "dataField": 'useForRework',
                "caption":   this.lang()?.USED_FOR_QUALIFYING_EXCESSIVE_REWORK,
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
        let params : FindFormDispositionCodeRequestDTO = {
            "disCode":                  this.findFormData.disCode,
            "disLongDesc":              this.findFormData.disLongDesc,
            "mrpDisCode":               this.findFormData.mrpDisCode,
            "forceFailChain":           prepareCheckboxParams(this.findFormData, "forceFailChain"),
            "forcePopupComplete":       prepareCheckboxParams(this.findFormData, "forcePopupComplete"),
            "promptForConfigUpdate":    prepareCheckboxParams(this.findFormData, "promptForConfigUpdate"),
            "deviceHistoryCheck":       prepareCheckboxParams(this.findFormData, "deviceHistoryCheck"),
            "useForRework":             prepareCheckboxParams(this.findFormData, "useForRework"),
            "markNoNaAppr":             prepareCheckboxParams(this.findFormData, "markNoNaAppr"),
            "businessUnit":             this.userData.businessUnit
        };
        this.angularDataService.findDispositionCodeList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.dispositionCodeList;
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
    }

    showFindForm(multiSelect?: boolean) {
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
    disCode?: string;
    disLongDesc?: string;
    mrpDisCode?: string;
    forceFailChain?: boolean;
    forcePopupComplete?: boolean;
    promptForConfigUpdate?: boolean;
    deviceHistoryCheck?: boolean;
    useForRework?: boolean;
    markNoNaAppr?: boolean;
}

export type DispositionCodeFindFormEvent = GDispCodes[];// Missing CommonModule export
