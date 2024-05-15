import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormIpTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormIpTypeRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from '../../enums-angular';
import { IpType } from 'src/sm_client/app/common/dataservice/domain/ipType.model';

@Component({
  selector: 'tip-ip-type-find-form',
  templateUrl: './ipTypeFindForm.html'
})

export class IpTypeFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<ipTypeFindFormEvent[]>();
    @Output() onCancelClicked= new EventEmitter<void>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    userData: any;
    ipTypeMRUValues: string[];
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
    }

    ngOnInit(): void {
		this.findFormData = {}
        this.userData = this.angularDataService.getUser().getUserData();
        this.ipTypeMRUValues = this.angularDataService.getMRUList("ipTypeMRU");
        this.prepareGridInfo();
    }

    prepareGridInfo(): void {
        this.gridInfo = {
            "gridContainer": 'ipTypeFindFormGridContainer',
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
                caption:    this.lang.IP_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption:    this.lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption:    this.lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:    this.lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'revisionDate',
                dataType : 'datetime',
                caption:    this.lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption:    this.lang.ADMINISTRATOR
            },
        ];
        return columns;
    }

    queryFindFormData(): void {
        if (this.findFormData.typeCode) {
            this.angularDataService.addMRUEntry('ipTypeMRU', this.findFormData.typeCode);
        }
        this.gridInfo.gridData = [];
        let params: FindFormIpTypeRequestDTO = {
            "typeCode":     this.findFormData.typeCode,
            "typeDesc":     this.findFormData.typeDesc,
            "businessUnit": this.userData.businessUnit,
        };
        this.angularDataService.findIpTypeList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.types;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK(): void {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
        this.findFormComponent.hideFindForm();
    }

    clickCancel(): void {
        this.onCancelClicked.emit();
        this.findFormComponent.hideFindForm();
    }

    clearFields(): void {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean): void {
        this.findFormComponent.showFindForm();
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

export type ipTypeFindFormEvent = IpType[];