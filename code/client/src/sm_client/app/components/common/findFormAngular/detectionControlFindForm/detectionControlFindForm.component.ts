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
import { FmeDetectionControl } from 'src/sm_client/app/common/dataservice/domain/fmeDetectionControl.model';

@Component({
  selector: 'tip-detection-control-find-form',
  templateUrl: './detectionControlFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class DetectionControlFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<FmeDetectionControl[]>();
    multiSelect: boolean = false;
    findFormData: DetectionControlFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<FmeDetectionControl> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    detectionControlMRUValues: string[];
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
        this.detectionControlMRUValues = this.angularDataService.getMRUList("detectionControlMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "detectionControlFindFormGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getDetectionControlListGridColumns(), 
                this.multiSelect, 
                this.detectionControlGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getDetectionControlListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'detectionControl',
                "caption":   this.lang()?.DETECTION_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    findDetectionControl() {
        if ( this.findFormData.detectionControl ) {
            this.angularDataService.addMRUEntry( "detectionControlMRU", this.findFormData.detectionControl );
        }
        this.gridInfo.gridData = [];
        let params = {
            "detectionControl": this.findFormData.detectionControl,
            "rStatus":          'A',
            "businessUnit":     this.userData.businessUnit
        };

        this.angularDataService.getDetectionControlList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.detectionControlList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    detectionControlGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    detectionControlGridClickCancel() {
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

type DetectionControlFindFormType = {
    detectionControl?: string;
}// Missing CommonModule export
