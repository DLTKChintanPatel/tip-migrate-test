import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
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
import * as lodash from 'lodash';
import moment from 'moment';
import { GLockFile } from 'src/sm_client/app/common/dataservice/domain/gLockFile.model';
import { triStateCheckBoxToggled, prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-record-lock-find-form',
  templateUrl: './recordLockFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        TipDateFieldModule,
        FindFormButtonRowComponent,
        DxCheckBoxModule,
        FormsModule
    ]
})

export class RecordLockFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findForm: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GLockFile> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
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
		let gridContainer = 'recordLockFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'lockSn',
                "caption":   this.lang()?.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lockValue',
                "caption":   this.lang()?.LOCK_VALUE
            },
            {
                "alignment": 'center',
                "dataField": 'lockBy',
                "caption":   this.lang()?.LOCKED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'lockDate',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_LOCKED
            },
            {
                "alignment": 'center',
                "dataField": 'moduleCode',
                "caption":   this.lang()?.MODULE
            },
            {
                "alignment": 'center',
                "dataField": 'recordLocked',
                "caption":   this.lang()?.LOCK_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'lockedForOffline',
                "caption":   this.lang()?.LOCKED_FOR_OFFLINE
            }
        ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [];
       
        let lockDateTo = lodash.cloneDeep(this.findForm.lockDateTo);
        let lockDateFrom = lodash.cloneDeep(this.findForm.lockDateFrom);

        if (lockDateFrom && !lockDateTo) {
            lockDateTo = lockDateFrom;
        } else if (!lockDateFrom && lockDateTo) {
            lockDateFrom = lockDateTo;
        }

        lockDateTo = lockDateTo ? moment(new Date(lockDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

        let params = {
            "lockSn":           this.findForm.lockSn,
            "lockValue":        this.findForm.lockValue,
            "lockBy":           this.findForm.lockBy,
            "lockDateFrom":     lockDateFrom,
            "lockDateTo":       lockDateTo,
            "moduleCode":       this.findForm.moduleCode,
            "recordLocked":     this.findForm.recordLocked == null ? null : (this.findForm.recordLocked ? 'T' : 'F'),
            "lockedForOffline": this.findForm.lockedForOffline == null ? null : (this.findForm.lockedForOffline ? 'T' : 'F'),
            "businessUnit":     this.userData.businessUnit,
        };

        this.angularDataService.findRecordLockList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.lockFileList;
                this.findFormComponent.navigateToListTab();
            }
        });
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
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    dateChanged(dateField?: string) {
        if (this.findForm.lockDateFrom && this.findForm.lockDateTo && this.findForm.lockDateFrom > this.findForm.lockDateTo) {
            let warningMessage = this.lang()?.['FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE'] ? this.lang()?.['FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE'] : 'FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE';
            this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK).then(() => {
                this.findForm[dateField] = null;
            });
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    lockSn?: number;
    lockValue?: string;
    lockBy?: string;
    moduleCode?: string;
    recordLocked?: string;
    lockedForOffline?: string;
    lockDateTo?: Date;
    lockDateFrom?: Date;
}// Missing CommonModule export
