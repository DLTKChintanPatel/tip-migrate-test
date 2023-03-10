import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GtFedSupplyCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeRequestDTO.model';
import { map } from 'rxjs/operators';
import { TipInfoDrilldownComponent } from '../../tipInfoDrilldown/tipInfoDrilldown.component';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { getGridInstance } from '../../../grid/grid.controller';

@Component({
  selector: 'tip-fed-supply-code-find-form',
  templateUrl: './fedSupplyCodeFindForm.html'
})

export class FedSupplyCodeFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<FedSupplyCodeFindFormEvent>();

    angularDataService: AngularDataService;
    dataService: DataService;
    findFormData: FindFormDataType;
    fedSupplyCodeListGridContainer: string;
    gridInfo: FindFormGridInfo<any> = {};
    messageDialogBoxService: MessageDialogBoxService;
    multiSelect: boolean = false;
    userData: any;
    vari: any;

    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
        //this.dataService = dataService;
		this.findFormData = {}
        this.fedSupplyCodeListGridContainer = 'fedSupplyCodeListGridContainer';
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();// dataService.getUser().getUserData();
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
                if (data.message) {
                    let warningMessage = data.message;
                    hideModal('#fedSupplyCodeFindFormQuery');
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.gtFedSupplyCodeList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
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
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
        this.initialize();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    initialize() {
        ($('#fedSupplyCodeFindFormQuery').find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
        ($('#fedSupplyCodeFindFormQuery').find('.modal-dialog') as any).draggable({ "handle": '.modal-header' });
        $('#fedSupplyCodeFindFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#fedSupplyCodeFindFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    drilldownFedSupplyCode(index: number) {
        let datagrid = getGridInstance(this.fedSupplyCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.fedSupplyCode, this.vari[0].LOGIN_ID, new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index: number) {
        let datagrid = getGridInstance(this.fedSupplyCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, new Enums().INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index: number) {
        let datagrid = getGridInstance(this.fedSupplyCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partPlanner, this.vari[0].PLANNER, new Enums().INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.findFormData.supervisor, this.vari[0].SUPERVISOR, new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(value: any, caption: any, type: any) {
        //caption is the title for said drilldown
        if (!this.isNullOrEmpty(value) && type != null) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrilldown.showInfoDrilldown(caption, params);
            // showInfoDrilldown(this, caption, params);
        }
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

export type FedSupplyCodeFindFormEvent = any[]; // TODO: find correct type
