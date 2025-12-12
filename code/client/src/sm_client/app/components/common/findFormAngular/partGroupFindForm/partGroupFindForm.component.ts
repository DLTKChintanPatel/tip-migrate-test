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
import { GPartGroup } from 'src/sm_client/app/common/dataservice/domain/gPartGroup.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
  selector: 'tip-part-group-find-form',
  templateUrl: './partGroupFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class PartGroupFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<PartGroupFindFormEvent>();
    @Output() onCancelClicked = new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: PartGroupFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<GPartGroup> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    partGroupMRUValues: string[];
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "partGroupListGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getPartGroupListGridColumns(), 
                this.multiSelect, 
                this.partGroupGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getPartGroupListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   this.lang()?.PART_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'partGroupDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    findPartGroup() {
        this.gridInfo.gridData = [];
        let params = {
            "partGroup":    this.findFormData.partGroup,
            "description":  this.findFormData.description,
            "businessUnit": this.userData.businessUnit
        };

        this.angularDataService.findPartGroupList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.partGroupList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    partGroupGridClickOK() {
        let selectedRows: any[] = this.findFormGridComponent.getSelectedRows();
        this.findFormComponent.hideFindForm();
        if(!listNullOrEmpty(selectedRows)) {
            this.onOkClicked.emit(selectedRows);
        }
    }

    partGroupGridClickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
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

type PartGroupFindFormType = {
    partGroup?: string;
    description?: string;
}

export type PartGroupFindFormEvent = GPartGroup[];// Missing CommonModule export
