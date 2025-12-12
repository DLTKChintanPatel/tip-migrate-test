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
import { ExportClassificationFindFormService } from './exportClassificationFindForm.service';
import { AcExportClassification } from 'src/sm_client/app/common/dataservice/domain/acExportClassification.model';

@Component({
  selector: 'tip-export-classification-find-form',
  templateUrl: './exportClassificationFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        FormsModule
    ]
})

export class ExportClassificationFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<AcExportClassificationFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: ExportClassificationFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    exportClassificationFindFormService: ExportClassificationFindFormService;
    gridInfo: FindFormGridInfo<AcExportClassification> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(exportClassificationFindFormService: ExportClassificationFindFormService, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.exportClassificationFindFormService =exportClassificationFindFormService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'exportClassificationFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.exportClassificationFindFormGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'exportClassification',
                "caption":    this.lang()?.EXPORT_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationDesc',
                "caption":    this.lang()?.DESCRIPTION
            }
        ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];
        let params = {
            "exportClassification":     this.findFormData.exportClassification ? this.findFormData.exportClassification.toUpperCase() : "",
            "exportClassificationDesc": this.findFormData.description,
            "rStatus":                  "A",
            "businessUnit":             this.userData.businessUnit
        };
        this.exportClassificationFindFormService.getExportClassificationForCodeMaintenance(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data?.exportClassificationList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    exportClassificationFindFormGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    exportClassificationGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    openExportClassificationFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type ExportClassificationFindFormDataType = {
    exportClassification?: string;
    description?: string;

}

export type AcExportClassificationFindFormEvent = AcExportClassification[];// Missing CommonModule export
