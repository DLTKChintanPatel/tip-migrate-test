import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormDmNumberRecordDTO } from 'src/sm_client/app/common/dataservice/dto/findFormDmNumberRecordDTO.model';

@Component({
  selector: 'tip-dm-number-find-form',
  templateUrl: './dmNumberFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormButtonRowComponent,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class DmNumberFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() customQueryParams: any;
    @Output() onOkClicked= new EventEmitter<DmNumberFindFormEvent>();
    multiSelect: boolean = false;
    findForm: DMNumberFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    dmNumberMRUValues: string[];
    gridInfo: FindFormGridInfo<FindFormDmNumberRecordDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findForm = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.dmNumberMRUValues = this.angularDataService.getMRUList("dmNumberMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'dmNumberFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.dmNumberGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'dmsn',
                "caption":   this.lang()?.DM_NUMBER,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'docTitle',
                "caption":   this.lang()?.TITLE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "caption":   this.lang()?.DOCUMENT_REVISION,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dmCategory',
                "caption":   this.lang()?.DM_CATEGORY_CODE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   this.lang()?.DM_TYPE_CODE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dmReferenceDoc',
                "caption":   this.lang()?.REFERENCE_DOCUMENT,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   this.lang()?.FACTORY_CODE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   this.lang()?.LOCATION,
                "cssClass":  'readonly'
            }
    ];

        return columns;
    }

    findDmNumber() {
        this.gridInfo.gridData = [];

        let params = {
            "dmsn":           this.findForm.dmsn ? this.findForm.dmsn : null,
            "docTitle":       this.findForm.docTitle ? this.findForm.docTitle : null,
            "dmTypeCode":     this.findForm.dmTypeCode ? this.findForm.dmTypeCode : null,
            "dmCategory":     this.findForm.dmCategory ? this.findForm.dmCategory : null,
            "dmReferenceDoc": this.findForm.dmReferenceDoc ? this.findForm.dmReferenceDoc : null,
            "factoryCode":    this.findForm.factoryCode ? this.findForm.factoryCode : null,
            "location":       this.findForm.location ? this.findForm.location : null,
            "keyword":        this.findForm.keyword ? this.findForm.keyword : null,
            "businessUnit":   this.userData.businessUnit,
            ...this.customQueryParams
        };
        this.angularDataService.findDmNumberList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.dmDocumentList;
                this.findFormComponent.navigateToListTab();
            }
        });
        this.findFormComponent.navigateToListTab();
    }

    dmNumberGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    dmNumberGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findForm = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type DMNumberFindFormDataType = {
    dmsn?: number;
    docTitle?: string;
    dmTypeCode?: string;
    dmCategory?: string;
    dmReferenceDoc?: string;
    factoryCode?: string;
    location?: string;
    keyword?: string;
}

export type DmNumberFindFormEvent = FindFormDmNumberRecordDTO[];// Missing CommonModule export
