import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormLocationCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLocationCodeRequestDTO.model";
import { LoginIdFindFormComponent } from "../loginIdFindForm/loginIdFindForm.component";
import { GLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gLocationCodes.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
  selector: 'tip-location-find-form',
  templateUrl: './locationFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        LoginIdFindFormComponent
    ]
})

export class LocationFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() moduleType: string;
    @Output() onOkClicked= new EventEmitter<LocationFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent : LoginIdFindFormComponent;

    findFormParams: any;
    loginIdType: string;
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
		let gridContainer = 'locationFindFormGridContainer';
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
                "dataField": 'locateCode',
                "caption":   this.lang()?.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locateCodeDesc',
                "caption":   this.lang()?.DESCRIPTION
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
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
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
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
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
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToDm',
                "caption":            this.lang()?.APPLIES_TO_DM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToDm == 'T' || data.appliesToDm == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToGt',
                "caption":            this.lang()?.APPLIES_TO_GT,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToGt == 'T' || data.appliesToGt == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            this.lang()?.APPLIES_TO_IP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            this.lang()?.APPLIES_TO_NC,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRi',
                "caption":            this.lang()?.APPLIES_TO_RI,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            this.lang()?.APPLIES_TO_SN,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToTm',
                "caption":            this.lang()?.APPLIES_TO_TM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToTm == 'T' || data.appliesToTm == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'primaryLocationContact',
                "caption":   this.lang()?.PRIMARY_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'secondaryLocationContact',
                "caption":   this.lang()?.SECONDARY_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'alternateLocationContact',
                "caption":   this.lang()?.ALTERNATE_CONTACT
            },
            {
                "alignment":          'center',
                "dataField":          'useLocToBinLocRel',
                "caption":            this.lang()?.USE_LOCATION_TO_BIN_LOCATION_RELATION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useLocToBinLocRel == 'T' || data.useLocToBinLocRel == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
    ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];

        let params : FindFormLocationCodeRequestDTO = {
            "locationCode":          this.findFormData.locationCode,
            "description":           this.findFormData.description,
            "moduleType":            this.moduleType,
            "businessUnit":          this.userData.businessUnit,
            "primaryContact":        this.findFormData.primaryContact,
            "alternateContact":      this.findFormData.alternateContact,
            "secondaryContact":      this.findFormData.secondaryContact,
            "useContractToLocation": (this.findFormParams?.useContractToLocation == "T") ? "T" : "F",
            "contract":              (this.findFormParams?.contract) ? this.findFormParams.contract : "",
        };

        this.angularDataService.getLocationList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.locationCodesList;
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
        this.onCancelClicked.emit();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(findFormParams?: any, multiSelect?: boolean) {
        this.clearFields();
	    this.findFormParams = findFormParams;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    primaryContact() {
        this.loginIdType = 'primary';
        this.loginIdFindFormComponent.showFindForm();
    }

    secondaryContact() {
        this.loginIdType = 'secondary';
        this.loginIdFindFormComponent.showFindForm();
    }

    alternateContact() {
        this.loginIdType = 'alternate';
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(rowData) {
        if (this.loginIdType) {
            if (this.loginIdType == 'primary') {
                this.findFormData.primaryContact = rowData[0].loginId;
            } else if (this.loginIdType == 'secondary') {
                this.findFormData.secondaryContact = rowData[0].loginId;
            } else if (this.loginIdType == 'alternate') {
                this.findFormData.alternateContact = rowData[0].loginId;
            }
            this.loginIdType = null;
        }
    }
}

type FindFormDataType = {
    locationCode?: string;
    description?: string;
    primaryContact?: string;
    secondaryContact?: string;
    alternateContact?: string;
}

export type LocationFindFormEvent = GLocationCodes[];
