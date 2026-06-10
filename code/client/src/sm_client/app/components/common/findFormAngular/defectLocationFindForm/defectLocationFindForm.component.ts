import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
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
import { GDefectLocation } from 'src/sm_client/app/common/dataservice/domain/gDefectLocation.model';

//possible moudleTypes (CA, IP, NC, RI, SFE)

@Component({
  selector: 'tip-defect-location-find-form',
  templateUrl: './defectLocationFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class DefectLocationFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() moduleType: string;
    @Output() onOkClicked= new EventEmitter<DefectLocationFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: DefectLocationFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    defectLocationMRUValues: string[];
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GDefectLocation> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.defectLocationMRUValues = this.angularDataService.getMRUList("defectLocationMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'defectLocationFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.defectLocationGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   this.lang()?.DEFECT_LOCATION,
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocDesc',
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

    findDefectLocation() {
        this.gridInfo.gridData = [];

        let params = {
            "moduleType":     this.moduleType,
            "defectLocation": this.findFormData.defectLocation,
            "defectLocDesc":  this.findFormData.description,
            "businessUnit":   this.userData.businessUnit
        };

        this.angularDataService.findDefectLocationList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.defectLocationList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    defectLocationGridClickOK() {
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

    showFindForm(type?: string, multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.moduleType = type;
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type DefectLocationFindFormDataType = {
    defectLocation?: string;
    description?: string;
}

export type DefectLocationFindFormEvent = GDefectLocation[];// Missing CommonModule export
