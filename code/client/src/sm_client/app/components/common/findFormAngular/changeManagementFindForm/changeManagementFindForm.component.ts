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
import { FindFormChangeManagementListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormChangeManagementRequestDTO.model';

@Component({
  selector: 'tip-change-management-find-form',
  templateUrl: './changeManagementFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FindFormComponent,
        FindFormGridComponent,
        FormsModule
    ]
})

export class ChangeManagementFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: ChangeManagementFindFormDataType;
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
		let gridContainer = 'changeManagementFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.changeManagementGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'cmnumber',
                caption:   this.lang()?.CM_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'cmSummary',
                caption:   this.lang()?.SUMMARY
            },
            {
                alignment: 'center',
                dataField: 'cmType',
                caption:   this.lang()?.CM_TYPE
            },
            {
                alignment: 'center',
                dataField: 'cmStyle',
                caption:   this.lang()?.CM_STYLE
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption:   this.lang()?.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'cmSupplier',
                caption:   this.lang()?.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    findChangeManagement() {
        // Add query method here
        this.gridInfo.gridData = [];
        let params : FindFormChangeManagementListRequestDTO = {
            cmnumber:     this.findFormData.cmnumber,
            cmSummary:    this.findFormData.cmSummary,
            cmType:       this.findFormData.cmType,
            cmStyle:      this.findFormData.cmStyle,
            partNumber:   this.findFormData.partNumber,
            cmSupplier:   this.findFormData.cmSupplier,
            businessUnit: this.userData.businessUnit
        };

        this.angularDataService.findChangeManagement(params).subscribe(data => {
                if (data?.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
                } else {
                    this.gridInfo.gridData = data.changeManagementList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    changeManagementGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    changeManagementGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type ChangeManagementFindFormDataType = {
    cmnumber?: string;
    cmSummary?: string;
    cmType?: string;
    cmStyle?: string;
    partNumber?: string;
    cmSupplier?: string;
}// Missing CommonModule export
