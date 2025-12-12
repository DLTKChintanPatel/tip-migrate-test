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
import { AmTypeFindFormRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amTypeFindFormRequestDTO.model';
import { AmType } from 'src/sm_client/app/common/dataservice/domain/amType.model';

@Component({
  selector: 'tip-audit-type-find-form',
  templateUrl: './auditTypeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class AuditTypeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<AuditTypeFindFormEvent[]>();
    multiSelect: boolean = false;
    findFormData: AuditTypeFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<AmType> = {};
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
		let gridContainer = 'auditTypeFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.auditTypeGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[]= [
            {
                alignment: 'center',
                dataField: 'auditTypeCode',
                caption:   this.lang()?.AUDIT_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption:   this.lang()?.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption:   this.lang()?.REVISION,
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption:   this.lang()?.REVISED_BY,
            },
            {
                alignment: 'center',
                dataField: 'revDate',
                dataType:  'date',
                caption:   this.lang()?.DATE_REVISED,
            },
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption:   this.lang()?.ADMINISTRATOR,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    findAuditType() {
        // Add query method here
        this.gridInfo.gridData = [];
        let params : AmTypeFindFormRequestDTO = {
            auditTypeCode: this.findFormData.auditType,
            typeDesc:      this.findFormData.description,
            businessUnit:  this.userData.businessUnit,
        };

        this.angularDataService.findAuditTypeList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
            } else {
                this.gridInfo.gridData = data.auditTypeList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    auditTypeGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    auditTypeGridClickCancel() {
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
}

type AuditTypeFindFormDataType = {
    auditType?: string;
    description?: string;
}

export type AuditTypeFindFormEvent = AmType[];// Missing CommonModule export
