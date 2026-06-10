import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { PartNumberFindFormComponent } from '../partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../workOrderFindForm/workOrderFindForm.component';
import { GSerialAssign } from 'src/sm_client/app/common/dataservice/domain/gSerialAssign.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-serial-assign-find-form',
  templateUrl: './serialAssignFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,        
        FindFormButtonRowComponent,        
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent
    ]
})

export class SerialAssignFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() partNumValue: string;
    @Input() woValue: string;
    @Output() onOkClicked= new EventEmitter<SerialAssignFindFormEventType>();
    multiSelect: boolean = false;
    findForm: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GSerialAssign> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;

    partNumberMRUValues?: string[];
    workOrderMRUValues?: string[];
    isPnDisabled: boolean = false;
    isWoDisabled: boolean = false;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findForm = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = 'serialAssignFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   this.lang()?.INTERNAL_SERIAL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang()?.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   this.lang()?.WORK_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   this.lang()?.OPERATOR,
            },
            {
                "alignment": 'center',
                "dataField": 'opdatetime',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_OF_OPERATION,
            },
            {
                "alignment": 'center',
                "dataField": 'lastOperation',
                "caption":   this.lang()?.LAST_OPERATION,
            },
            {
                "alignment": 'center',
                "dataField": 'custSerialNumber',
                "caption":   this.lang()?.CUSTOMER_SERIAL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'assetNumber',
                "caption":   this.lang()?.ASSET_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [];

        if ( this.findForm.workOrder ) {
            this.angularDataService.addMRUEntry( "workOrderMRU", this.findForm.workOrder );
        }
        if ( this.findForm.partNumber ) {
            this.angularDataService.addMRUEntry( "partNumberMRU", this.findForm.partNumber );
        }

        let params = {
            "internalSn":           this.findForm.serialNumber,
            "partNumber":           this.findForm.partNumber,
            "workOrder":            this.findForm.workOrder,
            "operator":             this.findForm.operator,
            "dateOfOperation":      this.findForm.dateOfOperation,
            "lastOperation":        this.findForm.lastOperation,
            "customerSerialNumber": this.findForm.customerSn,
            "assetNumber":          this.findForm.assetNumber,
            "businessUnit":         this.userData.businessUnit
        };

        this.angularDataService.findSerialAssignList( params ).subscribe( data =>{
            if ( data.message ) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.serialAssignList;
                this.findFormComponent.navigateToListTab();
            }
        } );
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findForm = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findForm.partNumber = this.partNumValue;
        this.isPnDisabled = this.partNumValue ? true : false;

        this.findForm.workOrder = this.woValue;
        this.isWoDisabled = this.woValue ? true : false;

        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    openWorkOrderFindForm() {
        this.workOrderFindFormComponent.showFindForm();
    }

    workOrderFindFormOkClicked(row: WorkOrderFindFormEvent) {
        this.findForm.workOrder = row.workOrder;
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm();
    }

    partNumberFindFormOkClicked(rows) {
        this.findForm.partNumber = rows[0].partNumber;
    }

}

export type SerialAssignFindFormEventType = GSerialAssign[];

type FindFormDataType = {
    serialNumber?: string;
    partNumber?: string;
    workOrder?: string;
    operator?: string;
    dateOfOperation?: Date;
    lastOperation?: string;
    customerSn?: string;
    assetNumber?: number;
}// Missing CommonModule export
