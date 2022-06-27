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
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { FindCustomElementsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findCustomElementsRequestDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';

@Component({
  selector: 'tip-data-segment-find-form',
  templateUrl: './dataSegmentFindForm.html'
})
export class DataSegmentFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<CustomElementDTO[]>();
    multiSelect: boolean = false;
    findFormData: DataSegmentFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<CustomElementDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    fromModule: Modules;
    disableAppliesToOperation: boolean;
    forEventType: string | null;
    forEventBusinessUnit: string | null;
    embeddedHtml: boolean;
    segmentTypeList: { id: string; name: any; }[];
    fromEmbeded: boolean;
    
	constructor(private dataService: DataService, private messageDialogBoxService: MessageDialogBoxService, private angularDataService: AngularDataService) {
		this.findFormData = {};
        this.fromModule = {};
        this.userData = dataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.segmentTypeList = this.getSegmentTypeList();
        if (this.embeddedHtml) {
            this.findFormData.dataCaptureLevel = "O";
            this.fromEmbeded = true;
        } else {
            this.fromEmbeded = false;
        }
        this.setDefaultValues();
        this.prepareGridInfo();
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    "dataSegmentListGridContainer",
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                this.gridInfo.gridContainer, 
                this.getDataSegmentListGridColumns(), 
                this.multiSelect,
                this.dataSegmentGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    getDataSegmentListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'label',
                "caption":   this.lang.SEGMENT_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'elementType',
                "caption":      this.lang.SEGMENT_TYPE,
                "calculateCellValue": (data) => {
                    let segmentType = this.segmentTypeList.find( x => x.id === data.elementType );
                    return data.elementType ? segmentType.name : "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'dataCaptureLevel',
                "caption":      this.lang.DATA_CAPTURE_LEVEL,
                "calculateCellValue": (data) => {
                    let segmentType = this.getSegmentTypeLevelList().find( x => x.type === data.dataCaptureLevel );
                    return segmentType ? segmentType.name : data.dataCaptureLevel;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToOperation',
                "caption":            this.lang.APPLIES_TO_OPERATION,
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToOperation == 'T' || data.appliesToOperation == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNC',
                "caption":            this.lang.APPLIES_TO_NC_NAME,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToNC == 'T' || data.appliesToNC == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRI',
                "caption":            this.lang.APPLIES_TO_RI,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToRI == 'T' || data.appliesToRI == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIP',
                "caption":            this.lang.APPLIES_TO_IP,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToIP == 'T' || data.appliesToIP == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCH',
                "caption":            this.lang.APPLIES_TO_CH,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToCH == 'T' || data.appliesToCH == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAM',
                "caption":            this.lang.APPLIES_TO_AM,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToAM == 'T' || data.appliesToAM == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToDM',
                "caption":            this.lang.APPLIES_TO_DM,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToDM == 'T' || data.appliesToDM == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToGT',
                "caption":            this.lang.APPLIES_TO_GT,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToGT == 'T' || data.appliesToGT == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCA',
                "caption":            this.lang.APPLIES_TO_CA,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToCA == 'T' || data.appliesToCA == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSR',
                "caption":            this.lang.APPLIES_TO_SR,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToSR == 'T' || data.appliesToSR == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAPQ',
                "caption":            this.lang.APPLIES_TO_APQ,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToAPQ == 'T' || data.appliesToAPQ == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRSK',
                "caption":            this.lang.APPLIES_TO_RSK,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToRSK == 'T' || data.appliesToRSK == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFME',
                "caption":            this.lang.APPLIES_TO_FME,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToFME == 'T' || data.appliesToFME == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFleetManagement',
                "caption":            this.lang.APPLIES_TO_FLEET_MANAGEMENT,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToFleetManagement == 'T' || data.appliesToFleetManagement == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSN',
                "caption":            this.lang.APPLIES_TO_SN,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.appliesToSN == 'T' || data.appliesToSN == true) ? true : false;
                    return cellvalue;
                }
            },
        ];

        return columns;
    }

    findDataSegment() {
        let elementType = this.findFormData.segmentType ? this.findFormData.segmentType : "";
        if (elementType == "datetimewithstamp") {
            elementType = 'datetime';
        }
        this.gridInfo.gridData = [];
        let params: FindCustomElementsRequestDTO = {
            "label":                    this.findFormData.segmentName,
            "elementType":              elementType,
            "businessUnit":             this.userData.businessUnit,
            "appliesToOperation":       prepareCheckboxParams(this.findFormData, "appliesToOperation"),
            "appliesToAM":              prepareCheckboxParams(this.findFormData, "appliesToAM"),
            "appliesToDM":              prepareCheckboxParams(this.findFormData, "appliesToDM"),
            "appliesToGT":              prepareCheckboxParams(this.findFormData, "appliesToGT"),
            "appliesToSN":              prepareCheckboxParams(this.findFormData, "appliesToSN"),
            "appliesToCA":              prepareCheckboxParams(this.findFormData, "appliesToCA"),
            "appliesToNC":              prepareCheckboxParams(this.findFormData, "appliesToNC"),
            "appliesToRI":              prepareCheckboxParams(this.findFormData, "appliesToRI"),
            "appliesToIP":              prepareCheckboxParams(this.findFormData, "appliesToIP"),
            "appliesToCH":              prepareCheckboxParams(this.findFormData, "appliesToCH"),
            "appliesToSR":              prepareCheckboxParams(this.findFormData, "appliesToSR"),
            "appliesToAPQ":             prepareCheckboxParams(this.findFormData, "appliesToAPQ"),
            "appliesToRSK":             prepareCheckboxParams(this.findFormData, "appliesToRSK"),
            "appliesToFME":             prepareCheckboxParams(this.findFormData, "appliesToFME"),
            "appliesToCM":              prepareCheckboxParams(this.findFormData, "appliesToCM"),
            "appliesToFleetManagement": prepareCheckboxParams(this.findFormData, "appliesToFleetManagement"),
            "forEventType":             this.forEventType,
            "forEventBusinessUnit":     this.forEventBusinessUnit,
            "dataCaptureLevel":         this.findFormData.dataCaptureLevel,
            "isFromDataSegmentQuery":   true,
            "machineCapable":           null
        };
        this.angularDataService.findCustomElement(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateElementType(data.customElements);
                    this.gridInfo.gridData = data.customElements;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    identify(index: number, item: { id: number; }): number{
        return item.id; 
    }

    updateElementType(customElements: CustomElementDTO[]): void {
        customElements.forEach(element => {
            if (element.elementType == 'datetime') {
                element.elementType = 'datetimewithstamp';
            }
        });
    }

    getSegmentTypeList(fromEngr?:boolean) {
        let elementTypes = fromEngr === true ? [
            { id: 'checkbox', name: this.lang.CHECK_BOX },
            { id: 'date', name: this.lang.DATE },
            { id: 'input', name: this.lang.TEXT_FIELD },
            { id: 'number', name: this.lang.NUMERIC_FIELD },
            { id: 'dropdown', name: this.lang.DROPDOWN_SELECT }
        ] : [
            { id: 'checkbox', name: this.lang.CHECK_BOX },
            { id: 'date', name: this.lang.DATE },
            { id: 'datetimewithstamp', name: this.lang.DATE_AND_TIME },
            { id: 'input', name: this.lang.TEXT_FIELD },
            { id: 'number', name: this.lang.NUMERIC_FIELD },
            { id: 'textarea', name: this.lang.TEXT_BOX },
            { id: 'attachmentbarWithTextarea', name: this.lang.TEXT_BOX_WITH_ATTACHMENT },
            { id: 'dropdown', name: this.lang.DROPDOWN_SELECT },
            { id: 'timeControlled', name: this.lang.TIME_CONTROLLED },
            { id: 'sectionHeader', name: this.lang.SECTION_HEADER },
            { id: 'radiogroup', name: this.lang.RADIO_SELECT },
            { id: 'timeLapseEvent', name: this.lang.TIME_LAPSE_EVENT },
            { id: 'spcDataEntry', name: this.lang.SPC_DATA_ENTRY },
            { id: 'customDataCalculation', name: this.lang.CUSTOM_DATA_CALCULATION },
            { id: 'recordAsset', name: this.lang.RECORD_ASSET_NUMBER_FAMILY },
            { id: 'receiverInterface', name: this.lang.RECEIVER_INTERFACE }
        ];
        elementTypes.sort((a, b) => a.name.localeCompare(b.name));
        return elementTypes;
    }

    getSegmentTypeLevelList() {
        let levelTypes = [
            { type: 'O', name: this.lang.OPERATION },
            { type: 'P', name: this.lang.PIECE }
        ];
        return levelTypes;
    }

    dataSegmentGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    dataSegmentGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
        this.findFormData.appliesToOperation = true;
        this.forEventType = null;
        this.forEventBusinessUnit = null;
        if (!this.fromEmbeded) {
            this.findFormData.dataCaptureLevel = "";
        }
        this.setDefaultValues();
    }

    setDefaultValues() {
        this.findFormData.appliesToAM = this.fromModule.AM ? true : undefined;
        this.findFormData.appliesToDM = this.fromModule.DM ? true : undefined;
        this.findFormData.appliesToGT = this.fromModule.GT ? true : undefined;
        this.findFormData.appliesToSN = this.fromModule.SN ? true : undefined;
        this.findFormData.appliesToCA = this.fromModule.CA ? true : undefined;
        this.findFormData.appliesToNC = this.fromModule.NC ? true : undefined;
        this.findFormData.appliesToCH = this.fromModule.CH ? true : undefined;
        this.findFormData.appliesToRI = this.fromModule.RI ? true : undefined;
        this.findFormData.appliesToIP = this.fromModule.IP ? true : undefined;
        this.findFormData.appliesToSR = this.fromModule.SR ? true : undefined;
        this.findFormData.appliesToAPQ = this.fromModule.APQ ? true : undefined;
        this.findFormData.appliesToCM = this.fromModule.CM ? true : undefined;
        this.findFormData.appliesToRSK = this.fromModule.RSK ? true : undefined;
        this.findFormData.appliesToFME = this.fromModule.FME ? true : undefined;
        this.findFormData.appliesToFleetManagement = this.fromModule.FleetManagement ? true : undefined;
        if (this.findFormData.appliesToAM || this.findFormData.appliesToDM || this.findFormData.appliesToGT || this.findFormData.appliesToSN || 
            this.findFormData.appliesToCA || this.findFormData.appliesToNC || this.findFormData.appliesToCH || this.findFormData.appliesToRI || 
            this.findFormData.appliesToIP || this.findFormData.appliesToSR || this.findFormData.appliesToAPQ || this.findFormData.appliesToRSK || 
            this.findFormData.appliesToFME || this.findFormData.appliesToFleetManagement || this.forEventType || this.findFormData.appliesToCM) {
            this.findFormData.appliesToOperation = undefined;
        } else if (this.fromModule.IM) {
            this.findFormData.appliesToOperation = false;
        }
        if (this.findFormData.appliesToAM || this.findFormData.appliesToDM || this.findFormData.appliesToGT || this.findFormData.appliesToSN || 
            this.findFormData.appliesToCA || this.findFormData.appliesToNC || this.findFormData.appliesToCH || this.findFormData.appliesToRI ||
            this.findFormData.appliesToIP || this.findFormData.appliesToSR || this.findFormData.appliesToAPQ || this.findFormData.appliesToRSK ||
            this.findFormData.appliesToFME || this.findFormData.appliesToOperation || this.forEventType || this.findFormData.appliesToCM) {
            this.findFormData.appliesToFleetManagement = undefined;
        } else if (this.fromModule.IM) {
            this.findFormData.appliesToFleetManagement = false;
        }
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(params: {appliesTo?: string, disableAppliesToOperation?: boolean, forEventType?: string, forEventBusinessUnit?: string, fromEngr?: boolean },fromOperationCode?: boolean, fromSpecificInstruction?: boolean, embedded?: boolean, multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
        if (embedded && embedded == true) {
            this.embeddedHtml = embedded;
        } else {
            this.embeddedHtml = false;
        }
        this.fromModule.SpecificInstruction = fromSpecificInstruction;
        this.fromModule.OperationCode = fromOperationCode;
        this.fromModule.NC = params && params.appliesTo == 'NC';
        this.fromModule.CA = params && params.appliesTo == 'CA';
        this.fromModule.AM = params && params.appliesTo == 'AM';
        this.fromModule.CH = params && params.appliesTo == 'CH';
        this.fromModule.DM = params && params.appliesTo == 'DM';
        this.fromModule.IP = params && params.appliesTo == 'IP';
        this.fromModule.RI = params && params.appliesTo == 'RI';
        this.fromModule.SN = params && params.appliesTo == 'SN';
        this.fromModule.GT = params && params.appliesTo == 'GT';
        this.fromModule.SR = params && params.appliesTo == 'SR';
        this.fromModule.APQ = params && params.appliesTo == 'APQ';
        this.fromModule.RSK = params && params.appliesTo == 'RSK';
        this.fromModule.FME = params && params.appliesTo == 'FME';
        this.fromModule.IM = params && params.appliesTo == 'IM';
        this.fromModule.CM = params && params.appliesTo == 'CM';
        this.fromModule.FleetManagement = params && params.appliesTo == 'fleetManagement';
        this.disableAppliesToOperation = params && params.disableAppliesToOperation;
        this.forEventType = params && params.forEventType ? params.forEventType : null;
        this.forEventBusinessUnit = params && params.forEventBusinessUnit ? params.forEventBusinessUnit : null;
        this.getSegmentTypeList(params.fromEngr);
        this.setDefaultValues();
    }
}

type DataSegmentFindFormType = {
    segmentType?: string;
    segmentName?: string;
    appliesToAM?: boolean;
    appliesToCA?: boolean;
    appliesToCH?: boolean;
    appliesToDM?: boolean;
    appliesToGT?: boolean;
    appliesToIP?: boolean;
    appliesToNC?: boolean;
    appliesToRI?: boolean;
    appliesToSR?: boolean;
    appliesToAPQ?: boolean;
    appliesToRSK?: boolean;
    appliesToFME?: boolean;
    appliesToSN?: boolean;
    appliesToCM?: boolean;
    appliesToFleetManagement?: boolean;
    appliesToOperation?: boolean;
    dataCaptureLevel?: string;
}

type Modules = {
    NC?: boolean;
    CA?: boolean;
    AM?: boolean;
    CH?: boolean;
    DM?: boolean;
    IP?: boolean;
    RI?: boolean;
    SN?: boolean;
    GT?: boolean;
    SR?: boolean;
    APQ?: boolean;
    RSK?: boolean;
    FME?: boolean;
    IM?: boolean;
    CM?: boolean;
    FleetManagement?: boolean;
    OperationCode?: boolean;
    SpecificInstruction?: boolean;
}