import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Component({
  selector: 'tip-personnel-class-find-form',
  templateUrl: './personnelClassFindForm.html'
})

export class PersonnelClassFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findForm: PersonnelClassFindFormDataType;
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findForm = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'personnelClassFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.personnelClassGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'personnelClass',
                "caption":   this.lang.PERSONNEL_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'personnelClassDesc',
                "caption":   this.lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    findPersonnelClassList() {
        this.gridInfo.gridData = [];
        let params = {
            "personnelClass":     this.findForm.personnelClass,
            "personnelClassDesc": this.findForm.personnelClassDesc,
            "rStatus":            "A",
            "businessUnit":       this.userData.businessUnit
        };

        this.angularDataService.getTmPersonnelClassListFindForm(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.personnelClassList;
                this.findFormComponent.navigateToListTab();
            }
        });
        this.findFormComponent.navigateToListTab();
    }

    personnelClassGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    personnelClassGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findForm = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type PersonnelClassFindFormDataType = {
    personnelClass?: string;
    personnelClassDesc?: string;
}