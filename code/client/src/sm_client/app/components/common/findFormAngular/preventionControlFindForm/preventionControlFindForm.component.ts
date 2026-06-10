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
import { FmePreventionControl } from 'src/sm_client/app/common/dataservice/domain/fmePreventionControl.model';

@Component({
  selector: 'tip-prevention-control-find-form',
  templateUrl: './preventionControlFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        FormsModule
    ]
})
export class PreventionControlFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<FmePreventionControl[]>();
    multiSelect: boolean = false;
    findFormData: PreventionControlFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<FmePreventionControl> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    preventionControlMRUValues: string[];
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
        this.preventionControlMRUValues = this.angularDataService.getMRUList("preventionControlMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "preventionControlListGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                this.gridInfo.gridContainer, 
                this.getPreventionControlListGridColumns(), 
                this.multiSelect, 
                this.preventionControlGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getPreventionControlListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'preventionControl',
                "caption":   this.lang()?.PREVENTION_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
    ];

        return columns;
    }

    findPreventionControl() {
        this.gridInfo.gridData = [];
        if ( this.findFormData.preventionControl ) {
            this.angularDataService.addMRUEntry( "preventionControlMRU", this.findFormData.preventionControl );
        }
        let params = {
            "preventionControl": this.findFormData.preventionControl,
            "rStatus":           'A',
            "businessUnit":      this.userData.businessUnit
        };
        this.angularDataService.getPreventionControlList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.preventionControlList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    preventionControlGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    preventionControlGridClickCancel() {
        this.findFormComponent.hideFindForm();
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

type PreventionControlFindFormType = {
    preventionControl?: string;
}// Missing CommonModule export
