import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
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
import { triStateCheckBoxToggled, prepareCheckboxParams } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { MfgPlanFindFormComponent } from '../mfgPlanFindForm/mfgPlanFindForm.component';
import { FindFormSaveQueryComponent } from 'src/sm_client/app/components/tipBasicComponents/findFormSaveQuery/findFormSaveQuery.component';
import * as lodash from 'lodash';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';

@Component({
  selector: 'tip-operation-find-form',
  templateUrl: './operationFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        DxCheckBoxModule,        
        FormsModule,
        FindFormSaveQueryComponent,
        MfgPlanFindFormComponent
    ]
})

export class OperationFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() lookupParams: any = {};
    @Output() onOkClicked= new EventEmitter<OperationFindFormEvent>();
    multiSelect: boolean = false;
    findForm: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GOperation> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(FindFormSaveQueryComponent) saveQueryFindForm : FindFormSaveQueryComponent;

    ocMRU: string[];
    methodTypes: any[];
    setupDone: boolean;
    fixedPlanNumber: boolean;
    disableAllAppliesToFields: boolean;
    fixedAppliesTo?: boolean;
    @ViewChild(MfgPlanFindFormComponent ) mfgPlanFindFormComponent  : MfgPlanFindFormComponent ;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findForm = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.ocMRU = this.angularDataService.getMRUList( "operationMRU" );
        this.setupDone = false;
        this.disableAllAppliesToFields = false;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.setup();
    }

    prepareGridInfo() {
		let gridContainer = 'operationFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    addOperationMethodOption(id: string, name: string) {
       let item = {
        "id": id,
        "name": name
       }
       this.methodTypes.push(item);
    }

    hasMethodTypeId(id: string) {
        return this.methodTypes.some(type => type.id === id);
    }

    setup () {
        // this.saveQueryFindForm.initializeFindFormSaveQuery("findForm");
        this.userData = this.angularDataService.getUser()?.getUserData();
        this.methodTypes = [];
        if (!this.lang) {
            this.lang = this.angularDataService.returnLanguage();
        }
        this.findForm = {};

        if ( !this.setupDone ) {

            this.ocMRU = this.angularDataService.getMRUList( "operationMRU" );
            this.addOperationMethodOption("","");
            this.addOperationMethodOption("I",  this.lang.IP_INSPECTION)
            this.addOperationMethodOption("S", this.lang.SIMPLE_PF_INSPECT);

            if (!(this.lookupParams?.launchExternalTypeList && this.lookupParams?.launchExternalTypeList?.length > 0)) {
                this.addOperationMethodOption("N", this.lang.NORMAL_MANUFACTURING);
                this.addOperationMethodOption("P", this.lang.PARENT_OPERATION);
            }
            this.setupDone = true;
        }

        this.setAppliesToCheckbox();
        this.findForm.operationCode = "";
        this.findForm.operationDesc = "";
        this.findForm.planNumber = this.lookupParams?.planNumber;
        this.findForm.launchExternalType = "";
        this.findForm.reworkStep = undefined;
        this.findForm.opControlInspection = undefined;
        this.findForm.opControlManufacturing = undefined;
        this.findForm.opControlOsp = undefined;
        this.fixedPlanNumber = this.lookupParams?.fixedPlanNumber;

        this.disableAllAppliesToFields = this.lookupParams?.disableAllAppliesToFields && this.lookupParams?.disableAllAppliesToFields == "T" ? true : false;
        if (this.lookupParams?.allowGrpOpCompletion) {
            this.findForm.allowGrpOpCompletion = this.lookupParams?.allowGrpOpCompletion;
        }
    }

    setAppliesToTrue(appliesTo: AppliesToType) {
        if (this.lookupParams.appliesTo == null) {
            this.lookupParams.appliesTo = [];
        }
        this.lookupParams.appliesTo.push(appliesTo);
    }

    setAppliesToValue(appliesTo: AppliesToType, value: boolean | undefined) {
        if (this.lookupParams.appliesToValuMap == null) {
            this.lookupParams.appliesToValuMap = new Map();
        }
        this.lookupParams.appliesToValuMap.set(appliesTo, value);
    }

    setOperationMethod(operationMethodId: string) {
        if (this.hasMethodTypeId(operationMethodId)) {
            this.lookupParams.operationMethodId = operationMethodId;
            this.findForm.launchExternalType = this.lookupParams.operationMethodId;
        }
    }

       setAppliesToCheckbox() {
        if (this.lookupParams?.appliesTo && this.lookupParams?.appliesTo?.length > 0) {
            this.fixedAppliesTo = true;
            this.findForm.appliesToIp = this.lookupParams?.appliesTo.indexOf("APPLIES_TO_IP") != -1 ? true : undefined;
            this.findForm.appliesToRouting = this.lookupParams?.appliesTo.indexOf("APPLIES_TO_ROUTING") != -1 ? true : undefined;
            // TWJ-2061 All applies to need to be set to ignore with the exception of the "Traceable Configuration" that needs to be set to 'F' when not launched as described below
            this.findForm.appliesToTc = this.lookupParams?.appliesTo.indexOf("APPLIES_TO_TC") != -1 ? true : false;
            this.findForm.appliesToNc = this.lookupParams?.appliesTo.indexOf("APPLIES_TO_NC") != -1 ? true : undefined;
            this.findForm.appliesToMfg = this.lookupParams?.appliesTo.indexOf("APPLIES_TO_MFG") != -1 ? true : undefined;
        } else if (!this.lookupParams?.unsetAll && this.lookupParams?.disableAllAppliesToFields != 'T') {
            this.fixedAppliesTo = undefined;
            this.findForm.appliesToIp = false;
            this.findForm.appliesToRouting = false;
            this.findForm.appliesToTc = false;
            this.findForm.appliesToNc = false;
            this.findForm.appliesToMfg = false;
        } else if(this.lookupParams?.unsetAll && this.lookupParams?.internalCustSerialNumRelQuery == 'T'){
            this.fixedAppliesTo = undefined;
            this.findForm.appliesToIp = undefined;
            this.findForm.appliesToRouting = undefined;
            this.findForm.appliesToTc = undefined;
            this.findForm.appliesToNc = undefined;
            this.findForm.appliesToMfg = undefined;
        }
        else {
            this.fixedAppliesTo = undefined;
            this.findForm.appliesToIp = undefined;
            this.findForm.appliesToRouting = undefined;
            // TWJ-2061 All applies to need to be set to ignore with the exception of the "Traceable Configuration" that needs to be set to 'F' when not launched as described below
            this.findForm.appliesToTc = false;
            this.findForm.appliesToNc = undefined;
            this.findForm.appliesToMfg = undefined;
        }
        if (this.lookupParams?.appliesToValuMap) {
            this.fixedAppliesTo = true;
            if (this.lookupParams.appliesToValuMap.has("APPLIES_TO_IP")) {
                this.findForm.appliesToIp = this.lookupParams.appliesToValuMap.get("APPLIES_TO_IP");
            }
            if (this.lookupParams.appliesToValuMap.has("APPLIES_TO_ROUTING")) {
                this.findForm.appliesToRouting = this.lookupParams.appliesToValuMap.get("APPLIES_TO_ROUTING");
            }
            if (this.lookupParams.appliesToValuMap.has("APPLIES_TO_TC")) {
                this.findForm.appliesToTc = this.lookupParams.appliesToValuMap.get("APPLIES_TO_TC");
            }
            if (this.lookupParams.appliesToValuMap.has("APPLIES_TO_NC")) {
                this.findForm.appliesToNc = this.lookupParams.appliesToValuMap.get("APPLIES_TO_NC");
            }
            if (this.lookupParams.appliesToValuMap.has("APPLIES_TO_MFG")) {
                this.findForm.appliesToMfg = this.lookupParams.appliesToValuMap.get("APPLIES_TO_MFG");
            }
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   this.lang.OPERATION_CODE,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "dataType":  'string',
                "caption":   this.lang.DESCRIPTION,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "dataType":  'number',
                "caption":   this.lang.PLAN_NUMBER,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "dataType":  'number',
                "caption":   this.lang.PLAN_REVISION,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "dataType":  'string',
                "caption":   this.lang.ALTERNATE,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "dataType":  'string',
                "caption":   this.lang.OPERATION_METHOD,
                "minWidth":  100
            },
            {
                "alignment":          'center',
                "dataField":          'commonOperation',
                "caption":            this.lang.COMMON_OPERATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.commonOperation == 'T' || data.commonOperation == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            this.lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            this.lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            this.lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            this.lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            this.lang.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRouting',
                "caption":            this.lang.APPLIES_TO_SERIALIZED_TEST_INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRouting == 'T' || data.appliesToRouting == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToTc',
                "caption":            this.lang.APPLIES_TO_TRACEABLE_CONFIGURATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToTc == 'T' || data.appliesToTc == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            this.lang.APPLIES_TO_NC_IDENTIFICATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToMfg',
                "caption":            this.lang.APPLIES_TO_MFG,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToMfg == 'T' || data.appliesToMfg == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
            },
            {
                "alignment":          'center',
                "dataField":          'useAsDevhistRec',
                "caption":            this.lang.USE_AS_HIST_FOR_IPSN,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useAsDevhistRec == 'T' || data.useAsDevhistRec == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": 100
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
        // Add query method here
        this.gridInfo.gridData = [];
       
        if (this.findForm.operationCode) {
            this.angularDataService.addMRUEntry("operationMRU", this.findForm.operationCode);
        }

            let params = {
                "businessUnit":           this.angularDataService.getUser().getUserData().businessUnit,
                "operationCode":          this.findForm.operationCode,
                "operationDesc":          this.findForm.operationDesc,
                "planNumber":             this.findForm.planNumber,
                "commonOperation":        prepareCheckboxParams(this.findForm, 'commonOperation'),
                "launchExternalType":     this.findForm.launchExternalType,
                "reworkStep":             prepareCheckboxParams(this.findForm, 'reworkStep'),
                "opControlInspection":    prepareCheckboxParams(this.findForm, 'opControlInspection'),
                "opControlManufacturing": prepareCheckboxParams(this.findForm, 'opControlManufacturing'),
                "opControlOsp":           prepareCheckboxParams(this.findForm, 'opControlOsp'),
                "appliesToIp":            prepareCheckboxParams(this.findForm, 'appliesToIp'),
                "appliesToRouting":       prepareCheckboxParams(this.findForm, 'appliesToRouting'),
                "appliesToNc":            prepareCheckboxParams(this.findForm, 'appliesToNc'),
                "appliesToTc":            prepareCheckboxParams(this.findForm, 'appliesToTc'),
                "appliesToMfg":           prepareCheckboxParams(this.findForm, 'appliesToMfg'),
                "useFactoryToOperation":  (this.lookupParams.useFactoryToOperation && this.lookupParams.useFactoryToOperation == "T") ? "T" : "F",
                "factory":                (this.lookupParams.factory) ? this.lookupParams.factory : "",
                "filterOpcodeFindForm":   (this.lookupParams.filterOpcodeFindForm && this.lookupParams.filterOpcodeFindForm == "T") ? "T" : "F",
                "workOrder":              (this.lookupParams.workOrder) ? this.lookupParams.workOrder : "",
                "onlyLBURecord":          this.lookupParams.onlyLBURecord,
                "nonUniqueOpcode":        this.lookupParams.nonUniqueOpcode,
                "allowGrpOpCompletion":   this.findForm.allowGrpOpCompletion,
                "launchExternalTypeList": this.lookupParams.launchExternalTypeList
            };

            this.angularDataService.findOperationList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.operationList;
                    this.findFormComponent.navigateToListTab();
                }
            });
      
    }

    clickOK() {
        const selectedRows = this.gridInfo.gridData.filter(data => 
            this.findFormGridComponent.getSelectedRows().some(row => 
                data.operationCode == row.operationCode &&
                data.planNumber == row.planNumber &&
                data.planRevision == row.planRevision &&
                data.businessUnit == row.businessUnit));
                this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(selectedRows);
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findForm = {};
        this.gridInfo.gridData = [];
        this.setAppliesToCheckbox();
        this.setOperationMethod(this.lookupParams.operationMethodId);
        this.findForm.planNumber = this.lookupParams.planNumber;
        if (this.lookupParams.allowGrpOpCompletion) {
            this.findForm.allowGrpOpCompletion = this.lookupParams.allowGrpOpCompletion;
        }
        this.saveQueryFindForm.clearSavedQuery();
    }

    showFindForm(multiSelect?: boolean) {
        this.setAppliesToCheckbox();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    openMfgPlanFindForm(): void {
        this.mfgPlanFindFormComponent.showFindForm();
    }

    mfgPlanFindFormGridClickOK (rows) {
            this.findForm.planNumber = rows[0].planNumber;
    }

    saveQueryChange(queryData) {
        if(!isNullOrEmpty(queryData)){
            this.findForm = lodash.cloneDeep(queryData);
        } else {
            this.findForm = {};
        }
       
    }

}

type FindFormDataType = {
    operationCode?: string;
    operationDesc?: string;
    launchExternalType?: string;
    reworkStep?: boolean;
    opControlInspection?: boolean;
    opControlManufacturing?: boolean;
    opControlOsp?: boolean;
    appliesToIp?: boolean;
    appliesToRouting?: boolean;
    appliesToNc?: boolean;
    appliesToSpc?: string;
    appliesToTc?: boolean;
    appliesToMfg?: boolean;
    useFactoryToOperation?: string;
    factory?: string;
    filterOpcodeFindForm?: string;
    workOrder?: string;
    onlyLBURecord?: boolean;
    planNumber?: number;
    commonOperation?: boolean;
    nonUniqueOpcode?: boolean;
    allowGrpOpCompletion?: string;
    launchExternalTypeList? : string[]
}

type AppliesToType = "APPLIES_TO_IP" | "APPLIES_TO_ROUTING" |"APPLIES_TO_TC" |"APPLIES_TO_NC" |"APPLIES_TO_MFG";

export type OperationFindFormEvent = GOperation[];// Missing CommonModule export
