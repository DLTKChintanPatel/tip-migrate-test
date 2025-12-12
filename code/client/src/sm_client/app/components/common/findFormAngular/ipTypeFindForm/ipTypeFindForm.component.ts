import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormIpTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormIpTypeRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../enums-angular';
import { IpType } from 'src/sm_client/app/common/dataservice/domain/ipType.model';

@Component({
  selector: 'tip-ip-type-find-form',
  templateUrl: './ipTypeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class IpTypeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<ipTypeFindFormEvent[]>();
    @Output() onCancelClicked= new EventEmitter<void>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    userData: any;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(private tipSharedService: TipSharedService) {
    }

    ngOnInit(): void {
		this.findFormData = {};
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.prepareGridInfo();
    }

    prepareGridInfo(): void {
        this.gridInfo = {
            "gridContainer": GRID_CONTAINERS_GENERIC_NAMES.IP_TYPE_FIND_FORM_GRID_CONTAINER,
            "gridConfig":    new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
                                this.multiSelect, this.clickOK.bind(this)),
            "gridData":      []
        }
    }

    getGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {            
                alignment: 'center',
                dataField: 'typeCode',
                caption:    this.lang()?.IP_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption:    this.lang()?.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption:    this.lang()?.REVISION
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:    this.lang()?.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'revisionDate',
                dataType : 'datetime',
                caption:    this.lang()?.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption:    this.lang()?.ADMINISTRATOR
            }
    ];
        return columns;
    }

    queryFindFormData(): void {
        this.gridInfo.gridData = [];
        let params: FindFormIpTypeRequestDTO = {
            "typeCode":     this.findFormData.typeCode,
            "typeDesc":     this.findFormData.typeDesc,
            "businessUnit": this.userData.businessUnit,
        };
        this.tipSharedService.angularDataService.findIpTypeList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.types;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK(): void {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clickCancel(): void {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
    }

    clearFields(): void {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean): void {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable(): boolean {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    typeCode?: string;
    typeDesc?: string;
}

export type ipTypeFindFormEvent = IpType[];// Missing CommonModule export
