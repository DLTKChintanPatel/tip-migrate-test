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
import { GClauseCode } from 'src/sm_client/app/common/dataservice/domain/gClauseCode.model';
import { ClauseCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model';
import { map } from 'rxjs/operators';

@Component({
  selector: 'tip-clause-id-find-form',
  templateUrl: './clauseCodeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class ClauseIdFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<ClauseIdFindFormEvent>();
    multiSelect: boolean = false;
    findFormData:  ClauseIdFindFormType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GClauseCode> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
           this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'clauseIdFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clauseIdGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = 
        [
            {
				"id":	'riClauseListGrid1',
                "alignment": 'center',
                "dataField": 'clauseCode',
                "caption":   this.lang()?.CLAUSE_ID,
            },
            {
				"id":	'riClauseListGrid2',
                "alignment": 'center',
                "dataField": 'clauseDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
				"id":	'riClauseListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            },
            {
				"id":	'riClauseListGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   this.lang()?.REVISED_BY,
            },
            {
				"id":	'riClauseListGrid5',
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   this.lang()?.DATE_REVISED,
            }
        ];
        return columns;
    }

    findClauseIdList() {
        this.gridInfo.gridData = [];
        let params : ClauseCodeListRequestDTO = {
            "clauseCode": this.findFormData.clauseCode,
            "clauseDesc": this.findFormData.clauseDesc,
            "RStatus":      "A",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     false
        };
        this.angularDataService.listClauseCodes(params)
        .pipe(map(response => response.body)).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.clauseCodeList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clauseIdGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clauseIdGridClickCancel() {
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
}

type ClauseIdFindFormType = {
    clauseCode?: string;
    clauseDesc?: string;
}

export type ClauseIdFindFormEvent = GClauseCode[];// Missing CommonModule export
