import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { triStateCheckBoxToggled, prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';

@Component({
  selector: 'tip-defect-code-find-form',
  templateUrl: './defectCodeFindForm.html'
})

export class DefectCodeFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    appliesToNcDisabled: boolean;
    appliesToChDisabled: boolean;
    appliesToIpDisabled: boolean;
    appliesToSnDisabled: boolean;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
        this.appliesToNcDisabled = false;
        this.appliesToChDisabled = false;
        this.appliesToIpDisabled = false;
        this.appliesToSnDisabled = false;
        this.gridInfo = {
            "gridContainer":    'defectCodeFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'findFormValue',
                "caption":   this.lang.FIND_FORM_FIELD
            }
        ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [{'findFormValue': this.findFormData.findFormValue}];
        this.findFormComponent.navigateToListTab();
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean, params?: any) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    

}

type FindFormDataType = {
    findFormValue?: string;
    defectCode?: string;
    defLongDesc?: string;
    appliesToNc?: boolean;
    appliesToCh?: boolean;
    appliesToIp?: boolean;
    appliesToSpr?: boolean;
    appliesToSn?: boolean;
    appliesToFracas?: boolean;
    appliesToMtbfReporting?: boolean;
    excludeFromDpm?: boolean;
    forceFailChain?: boolean;
    forceNcCreation?: boolean;
    useForExcessiveDelidding?: boolean;
    useForEscessiveRework?: boolean;
    forceCompDetails?: boolean;
    assembly?: boolean;
    componentDefect?: boolean;
    operErrorDefect?: boolean;
    businessUnit?: string;
}