import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { DmType } from 'src/sm_client/app/common/dataservice/domain/dmType.model';

@Component({
  selector: 'tip-dm-type-find-form',
  templateUrl: './dmTypeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})
export class DmTypeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<DmType[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    userData: any;
    gridInfo: FindFormGridInfo<DmType> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'dmTypeFindFormListGridContainer';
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
                "dataField": 'dmTypeCode',
                "caption":   this.lang()?.FIND_FORM_DM_TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   this.lang()?.DESCRIPTION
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

        let params : DmType = {
            "dmTypeCode":   this.findFormData.dmTypeCode ? this.findFormData.dmTypeCode : null,
            "businessUnit": this.userData.businessUnit,
            "typeDesc":     this.findFormData.typeDesc ? this.findFormData.typeDesc : null
        };

        this.angularDataService.findDmTypeList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.dmTypeList;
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
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    dmTypeCode?: string;
    typeDesc?: string;
}

export type dmTypeFindFormEvent = DmType[];// Missing CommonModule export
