import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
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
import { GetProcessCodesRequestDTO } from "src/sm_client/app/common/dataservice/dto/getProcessCodesRequestDTO.model";
import { GProcessCode } from "src/sm_client/app/common/dataservice/domain/gProcessCode.model";

@Component({
  selector: 'tip-process-find-form',
  templateUrl: './processFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class ProcessFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<ProcessFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    screen: string
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'processFindFormGridContainer';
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
                "dataField": 'processCode',
                "caption":   this.lang()?.PROCESS_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'processSpec',
                "caption":   this.lang()?.SPECIFICATION,
            },
            {
                "alignment": 'center',
                "dataField": 'processSRev',
                "caption":   this.lang()?.REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'processCategory',
                "caption":   this.lang()?.CATEGORY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processIntS',
                "caption":   this.lang()?.INTERNAL_SPECIFICATION,
            },
            {
                "alignment": 'center',
                "dataField": 'processIntSRev',
                "caption":   this.lang()?.REVISION,
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAm',
                "caption":            this.lang()?.APPLIES_TO_AM,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToAm == 'T' || data.appliesToAm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            this.lang()?.APPLIES_TO_CA,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            this.lang()?.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNcIdent',
                "caption":            this.lang()?.APPLIES_TO_NC_IDENTIFICATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNcIdent == 'T' || data.appliesToNcIdent == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNcCreate',
                "caption":            this.lang()?.APPLIES_TO_NC_CREATE_PRESDISP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNcCreate == 'T' || data.appliesToNcCreate == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSr',
                "caption":            this.lang()?.APPLIES_TO_SR,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSr == 'T' || data.appliesToSr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESSS_UNIT,
            }
    ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];

        let params : GetProcessCodesRequestDTO = {
            "processCode":                   this.findFormData.processCode,
            "description":                   this.findFormData.description,
            "businessUnit":                  this.userData.businessUnit,
            "screen":                        this.screen,
            "specification":                 this.findFormData.specification,
            "specificationRevision":         this.findFormData.specificationRevision,
            "categoryCode":                  this.findFormData.categoryCode,
            "internalSpecification":         this.findFormData.internalSpecification,
            "internalSpecificationRevision": this.findFormData.internalSpecificationRevision
        };

        this.angularDataService.findProcessCodeList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.processCodeList;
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
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(params?: any, multiSelect?: boolean) {
	    if (params) {
	        this.screen = "";
            if (params.name == "auditIdentification" || params.name == "amspecificcriteriaquery") {
                this.screen = "AM";
            } else if (params.name == "ipInspect") {
                this.screen = "IP";
            } else if (params.name == "ncIdentification") {
                this.screen = "NC_IDENTIFICATION";
            } else if (params == "caTypeRelProcessCode") {
                this.screen = "CA";
            }
        }
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    processCode?: string;
    description?: string;
    specification?: string;
    specificationRevision?: string;
    categoryCode?: string;
    internalSpecification?: string;
    internalSpecificationRevision?: string;
}

export type ProcessFindFormEvent = GProcessCode[];// Missing CommonModule export
