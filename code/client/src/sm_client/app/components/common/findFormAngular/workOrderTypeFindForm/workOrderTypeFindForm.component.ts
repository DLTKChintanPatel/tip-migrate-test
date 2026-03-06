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
import { WorkOrderTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderTypeListRequestDTO.model";
import {GWorkOrderType} from "src/sm_client/app/common/dataservice/domain/gWorkOrderType.model";

@Component({
  selector: 'tip-work-order-type-find-form',
  templateUrl: './workOrderTypeFindForm.html',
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

export class WorkOrderTypeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<GWorkOrderType[]>();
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
		let gridContainer = 'workOrderTypeFindFormGridContainer';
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
                "dataField": 'workOrderType',
                "caption":   this.lang()?.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderTypeDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'autoAssignSerialNumbers',
                "caption":            this.lang()?.AUTO_ASSIGN_SERIAL_NUMBERS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoAssignSerialNumbers == 'T' || data.autoAssignSerialNumbers == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'suppressAutoCreateTc',
                "caption":            this.lang()?.SUPPRESS_AUTO_CREATION_OF_TRACEABLE_CONFIGURATIONS_FOR_THIS_WO_TYPE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.suppressAutoCreateTc == 'T' || data.suppressAutoCreateTc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'updateUidOnReassign',
                "caption":            this.lang()?.UPDATE_UID_ON_REASSIGN,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updateUidOnReassign == 'T' || data.updateUidOnReassign == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];

        let params : WorkOrderTypeListRequestDTO = {
            "workOrderType":           this.findFormData.workOrderType,
            "workOrderTypeDesc":       this.findFormData.workOrderTypeDesc,
            "autoAssignSerialNumbers": prepareCheckboxParams(this.findFormData, "autoAssignSerialNumbers"),
            "suppressAutoCreateTc":    prepareCheckboxParams(this.findFormData, "suppressAutoCreateTc"),
            "updateUidOnReassign":     prepareCheckboxParams(this.findFormData, "updateUidOnReassign"),
            "rStatus":                 "A",
            "businessUnit":            this.userData.businessUnit
        };

        this.angularDataService.getWorkOrderTypeFindFormList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.workRecordList;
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
    workOrderType?: string;
    workOrderTypeDesc?: string;
    autoAssignSerialNumbers?: boolean;
    suppressAutoCreateTc?: boolean;
    updateUidOnReassign?: boolean;
}// Missing CommonModule export
