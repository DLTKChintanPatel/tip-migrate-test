import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtFedSupplyCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeRequestDTO.model';
import { map } from 'rxjs/operators';
import { GtFedSupplyCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeResponseDTO.model';

@Component({
  selector: 'tip-fed-supply-code-find-form',
  templateUrl: './fedSupplyCodeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        FormsModule
    ]
})

export class FedSupplyCodeFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<FedSupplyCodeFindFormEvent>();

    angularDataService: AngularDataService;
    findFormData: FindFormDataType;
    fedSupplyCodeListGridContainer: string;
    gridInfo: FindFormGridInfo<any> = {};
    messageDialogBoxService: MessageDialogBoxService;
    multiSelect: boolean = false;
    userData: any;
    vari: any;

    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
		this.findFormData = {}
        this.fedSupplyCodeListGridContainer = 'fedSupplyCodeListGridContainer';
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    isNullOrEmpty(field: any) {
        if (field == '' || field == null || field == 0) { return true; }
        return false;
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer" : 'fedSupplyCodeFindFormGridContainer',
            "gridConfig"    : new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), this.multiSelect, this.clickOK.bind(this)),
            "gridData"      : []
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'fedSupplyCode',
                "caption":   this.lang.FEDERAL_SUPPLY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'fedSupplyCodeDesc',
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

    queryFindFormData() {
        this.gridInfo.gridData = [];
        let params: GtFedSupplyCodeRequestDTO = {
            "fedSupplyCode":     this.findFormData.fedSupplyCode,
            "fedSupplyCodeDesc": this.findFormData.fedSupplyCodeDesc,
            "businessUnit":      this.userData.businessUnit,
        };
        this.angularDataService.listFederalSupplyCode(params)
            .pipe(map(response => response.body))
            .subscribe(data => {
                if (data?.message) {
                    let warningMessage = data.message;
                    this.findFormComponent.hideFindForm();
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.gtFedSupplyCodeList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clickCancel() {
        this.clearFields();
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.initialize();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    initialize() {
        ($('#fedSupplyCodeFindFormQuery').find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
        ($('#fedSupplyCodeFindFormQuery').find('.modal-dialog') as any).draggable({ "handle": '.modal-header' });
        $('#fedSupplyCodeFindFormQuery').on('show.bs.modal', ()=>{
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#fedSupplyCodeFindFormQuery').on('shown.bs.modal', ()=>{
            $(document).off('focusin.modal');
        });
    }
}

type FindFormDataType = {
    fedSupplyCode?: string;
    fedSupplyCodeDesc?: string;
    businessUnit?: string;
    status?: string;
    supervisor?: any;
    isNew?: boolean;
}

export type FedSupplyCodeFindFormEvent = GtFedSupplyCodeResponseDTO[];
