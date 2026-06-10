import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { triStateCheckBoxToggled, prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { map } from 'rxjs/operators';
import { GDefectCodes } from 'src/sm_client/app/common/dataservice/domain/gDefectCodes.model';

@Component({
  selector: 'tip-defect-code-find-form',
  templateUrl: './defectCodeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        DxCheckBoxModule,
        FormsModule
    ]
})

export class DefectCodeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<DefectCodeFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    appliesToNcDisabled: boolean;
    appliesToChDisabled: boolean;
    appliesToIpDisabled: boolean;
    appliesToSnDisabled: boolean;
    gridInfo: FindFormGridInfo<GDefectCodes> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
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
        this.appliesToNcDisabled = false;
        this.appliesToChDisabled = false;
        this.appliesToIpDisabled = false;
        this.appliesToSnDisabled = false;
		let gridContainer = 'defectCodeFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: any[] = [
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   this.lang()?.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defLongDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            this.lang()?.APPLIES_TO_SN,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCh',
                "caption":            this.lang()?.APPLIES_TO_CH,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            this.lang()?.APPLIES_TO_NC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            this.lang()?.APPLIES_TO_CA,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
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
                "dataField":          'appliesToMtbfReporting',
                "caption":            this.lang()?.APPLIES_TO_MTBF_REPORTING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToMtbfReporting == 'T' || data.appliesToMtbfReporting == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'excludeFromDpm',
                "caption":            this.lang()?.EXCLUDE_THIS_DEFECT_FROM_CALCULATIONS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.excludeFromDpm == 'T' || data.excludeFromDpm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forceFailChain',
                "caption":            this.lang()?.FORCE_CREATION_OF_FAILURE_CHAIN_TRANSACTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forceNcCreation',
                "caption":            this.lang()?.FORCE_NC_CREATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceNcCreation == 'T' || data.forceNcCreation == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForExcessiveDelidding',
                "caption":            this.lang()?.DEFECT_TOWARDS_EXCESSIVE_DELIDDING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForExcessiveDelidding == 'T' || data.useForExcessiveDelidding == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForEscessiveRework',
                "caption":            this.lang()?.DEFECT_TOWARDS_EXCESSIVE_REWORK,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForEscessiveRework == 'T' || data.useForEscessiveRework == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forceCompDetails',
                "caption":            this.lang()?.FORCE_ENTRY_OF_COMPONENT_PARTS_FOR_DEFECTS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceCompDetails == 'T' || data.forceCompDetails == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'componentDefect',
                "caption":            this.lang()?.COMPONENT,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.componentDefect == 'T' || data.componentDefect == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'assembly',
                "caption":            this.lang()?.ASSEMBLY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.assembly == 'T' || data.assembly == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'operErrorDefect',
                "caption":            this.lang()?.OPERATOR,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.operErrorDefect == 'T' || data.operErrorDefect == true) ? true : false;
                    return cellvalue;
                },
            }
    ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [];
        let params = {
            "defectCode":               this.findFormData.defectCode,
            "defLongDesc":              this.findFormData.defLongDesc,
            "appliesToNc":              prepareCheckboxParams(this.findFormData, "appliesToNc"),
            "appliesToCh":              prepareCheckboxParams(this.findFormData, "appliesToCh"),
            "appliesToIp":              prepareCheckboxParams(this.findFormData, "appliesToIp"),
            "appliesToSpr":             prepareCheckboxParams(this.findFormData, "appliesToSpr"),
            "appliesToSn":              prepareCheckboxParams(this.findFormData, "appliesToSn"),
            "intervalControlledItem":   prepareCheckboxParams(this.findFormData, "intervalControlledItem"),
            "appliesToFracas":          prepareCheckboxParams(this.findFormData, "appliesToFracas"),
            "appliesToMtbfReporting":   prepareCheckboxParams(this.findFormData, "appliesToMtbfReporting"),
            "excludeFromDpm":           prepareCheckboxParams(this.findFormData, "excludeFromDpm"),
            "forceFailChain":           prepareCheckboxParams(this.findFormData, "forceFailChain"),
            "forceNcCreation":          prepareCheckboxParams(this.findFormData, "forceNcCreation"),
            "useForExcessiveDelidding": prepareCheckboxParams(this.findFormData, "useForExcessiveDelidding"),
            "useForEscessiveRework":    prepareCheckboxParams(this.findFormData, "useForEscessiveRework"),
            "forceCompDetails":         prepareCheckboxParams(this.findFormData, "forceCompDetails"),
            "assembly":                 prepareCheckboxParams(this.findFormData, "assembly"),
            "componentDefect":          prepareCheckboxParams(this.findFormData, "componentDefect"),
            "operErrorDefect":          prepareCheckboxParams(this.findFormData, "operErrorDefect"),
            "businessUnit":             this.userData.businessUnit,
        };

        this.angularDataService.getDefectCodesList(params).pipe(map(response=>response.body)).subscribe(data => {
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data?.gDefectCodes;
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
        this.clearFields();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean, params?: any) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.handleDefectCodeModuleParams(params);
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    handleDefectCodeModuleParams(params: any) {
        switch (params.moduleType) {
            case "NC":
                this.findFormData.appliesToNc = true;
                this.appliesToNcDisabled = true;
                break;
            case "CH":
                this.findFormData.appliesToCh = true;
                this.appliesToChDisabled = true;
                break;
            case "IP":
                this.findFormData.appliesToIp = true;
                this.appliesToIpDisabled = true;
                break;
            case "SN":
                this.findFormData.appliesToSn = true;
                this.appliesToSnDisabled = true;
                break;
            default:
                break;
        }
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

export type DefectCodeFindFormEvent = GDefectCodes[];// Missing CommonModule export
