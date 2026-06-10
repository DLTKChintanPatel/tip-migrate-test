import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { GSubscriptionIdent } from 'src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model';

@Component({
  selector: 'tip-subscription-identifier-find-form',
  templateUrl: './subscriptionIdentifierFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        FormsModule
    ]
})
export class SubscriptionIdentifierFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<GSubscriptionIdent[]>();
    multiSelect: boolean = false;
    findFormData: SubscriptionIdentifierFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<GSubscriptionIdent> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "subscriptionIdentifierFindFormGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getSubscriptionIdentifierListGridColumns(), 
                this.multiSelect, 
                this.subscriptionIdentifierGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getSubscriptionIdentifierListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   this.lang()?.SUBSCRIPTION_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'tipDefault',
                "caption":            this.lang()?.TIP_DEFAULT,
                "calculateCellValue": function (data) {
                    return data.tipDefault == 'T' ? true : false;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
    ];

        return columns;
    }

    findSubscriptionIdentifier() {
        this.gridInfo.gridData = [];
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "subscriptionIdent": this.findFormData.subscriptionIdent,
            "subscriptionDesc":  this.findFormData.subscriptionDesc
        };
        this.angularDataService.findSubscriptionIdentifierList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.subscriptionIdentList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    subscriptionIdentifierGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    subscriptionIdentifierGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type SubscriptionIdentifierFindFormType = {
    subscriptionIdent?: string;
    subscriptionDesc?: string;
}// Missing CommonModule export
