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
import { BinLocationDTO } from 'src/sm_client/app/common/dataservice/domain/binLocationDTO.model';

@Component({
  selector: 'tip-bin-location-find-form',
  templateUrl: './binLocationFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class BinLocationFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() locationCode: string; //Input filter by location code
    @Output() onOkClicked= new EventEmitter<BinLocationFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<BinLocationDTO> = {};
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
		let gridContainer = 'binLocationFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.binLocationClickOk.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        let columns : TipGridColumn[]= [
            {
                alignment: 'center',
                dataField: 'binLocationCode',
                caption:   this.lang()?.BIN_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'binLocationCodeDesc',
                caption:   this.lang()?.DESCRIPTION
            }

        ];
        return columns;
    }

    findBinLocs() {
        // Add query method here
        this.gridInfo.gridData = [];
        let params : BinLocationDTO = {
            binLocationCode:     this.findFormData.binLocationCode,
            binLocationCodeDesc: this.findFormData.binLocationCodeDesc,
            locationCode:        this.locationCode || "" // Use locationCode for filtering
        };
        this.angularDataService.findBinLocList( params ).subscribe( data =>{
            if ( data?.message ) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
            } else {
                this.gridInfo.gridData = data.list;
                this.findFormComponent.navigateToListTab();
            }
        } );
    }

    binLocationClickOk() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    binLocationClickCancel() {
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

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    binLocationCode?: string;
    binLocationCodeDesc?: string;
}

export type BinLocationFindFormEvent = BinLocationDTO[];// Missing CommonModule export
