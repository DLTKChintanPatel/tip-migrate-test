import { Component, EventEmitter, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { TipInfoDrilldownComponent } from '../../tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { RiRecord } from 'src/sm_client/app/common/dataservice/domain/riRecord.model';
import CustomStore from 'devextreme/data/custom_store';
import { FindFormReceiverRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormReceiverRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { PaginatedGridQueryType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

export interface FindFormReceiverReqDTOForPagination extends FindFormReceiverRequestDTO , PaginatedGridQueryType {}

@Component({
  selector: 'tip-receiver-find-form',
  templateUrl: './receiverFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        TipInfoDrilldownComponent,
        TipAttributeDirectivesModule
    ]
})

export class ReceiverFindFormComponent implements AfterViewInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<ReceiverFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    findFormLoaded: boolean = true;
    multiSelect: boolean = false;
    findFormData: ReceiverFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<RiRecord> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldownComponent : TipInfoDrilldownComponent;
    receiverFindFormCustomStore: CustomStore;

    parentScope?: any;
    isSupplierReadOnly: boolean;
    isDataCompletedCheckDisabled: boolean;
    readOnlySupplierAndSite: boolean;
    isDateCompletedCheckDisabled: boolean;
    isPartNumReadOnly: boolean;
	partNumberMRUValues?: string[];
    receiverNumberMRUValues?: string[];
    customerNumberMRUValues?: string[];
    commodityCodeMRUValues?: string[];
    supplierMRUValues?: string[];
    isExporting: boolean;
    constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.receiverNumberMRUValues = this.angularDataService.getMRUList("receiverNumberMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
	}

    ngAfterViewInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = 'receiverFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       this.getGridConfig(gridContainer),
            "gridData":         this.receiverFindFormCustomStore
        }
    }

    getGridConfig (gridContainer: string): TipGridConfig<RiRecord> {
        const gridConfig = new FindFormGridUtils().getDefaultGridConfigWithPagination(this.findFormGridComponent.dataGrid,
            this.prepareGetGridConfigParams(gridContainer), this.getGridColumns(), this.multiSelect, this.receiverGridClickOK.bind(this));

		return gridConfig;
    }

	prepareGetGridConfigParams(gridContainer: string): TipGridConfigPreparationParams {
		return {
			"isListGrid": false,
			"dataSource": this.receiverFindFormCustomStore,
			"gridContainer": gridContainer,
		} as TipGridConfigPreparationParams;
	}

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'receiverNum',
                caption:   this.lang()?.RECEIVER_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption:   this.lang()?.PART_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'lineNumber',
                caption:   this.lang()?.LINE_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption:   this.lang()?.PO_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption:   this.lang()?.SUPPLIER,
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption:   this.lang()?.SITE_CODE,
            },
            {
                alignment: 'center',
                dataField: 'dateRec',
                dataType:  'date',
                caption:   this.lang()?.DATE_RECEIVED,
            },
            {
                alignment: 'center',
                dataField: 'dateInsp',
                dataType:  'date',
                caption:   this.lang()?.ROUTING_DATE_INSPECTION_STARTED,
            },
            {
                alignment:    'center',
                dataField:    'inspBy',
                caption:      this.lang()?.INSPECTED_BY,
                // cellTemplate: ( container, options ) => {
                //     if ( options.data.inspBy ) {
                //         container.append( `${options.data.inspBy} ` );
                //         container.append( this.$compile( `<i class="glyphicon glyphicon-info-sign show-pointer" (click)="drilldownInspectedBy(${options.rowIndex})"></i>` )( this ) );
                //     }
                // }
            },
            {
                alignment: 'center',
                dataField: 'dueDate',
                dataType:  'date',
                caption:   this.lang()?.DATE_DUE,
            },
            {
                alignment: 'center',
                dataField: 'wdsProject',
                caption:   this.lang()?.PROJECT,
            },
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                dataType:  'date',
                caption:   this.lang()?.DATE_INSPECTION_COMPLETED,
            },
            {
                alignment: 'center',
                dataField: 'lotQty',
                caption:   this.lang()?.LOT_QUANTITY,
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType:  'date',
                caption:   this.lang()?.DATE_MODIFIED,
            },
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption:   this.lang()?.PART_GROUP,
            },
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption:   this.lang()?.COMMODITY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption:   this.lang()?.PROGRAM_CODE,
            },
            {
                alignment: 'center',
                dataField: 'partCriticalityCode',
                caption:   this.lang()?.PART_CRITICALITY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption:   this.lang()?.CUSTOMER,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            },

        ];

        return columns;
    }

    findReceiver() {
        // Add query method here
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.receiverNumber) {
            this.angularDataService.addMRUEntry("receiverNumberMRU", this.findFormData.receiverNumber);
        }
        if (this.findFormData.supplier) {
            this.angularDataService.addMRUEntry("supplierMRU", this.findFormData.supplier);
        }
        if (this.findFormData.commodityCode) {
            this.angularDataService.addMRUEntry("commodityCodeMRU", this.findFormData.commodityCode);
        }
        if (this.findFormData.customer) {
            this.angularDataService.addMRUEntry("customerNumberMRU", this.findFormData.customer);
        }

        let params: FindFormReceiverReqDTOForPagination = {
            receiverNumber:      this.findFormData.receiverNumber,
            partNumber:          this.findFormData.partNumber,
            poNumber:            this.findFormData.poNumber,
            poLineNumber:        this.findFormData.poLineNumber,
            supplier:            this.findFormData.supplier,
            inspectedBy:         this.findFormData.inspectedBy,
            project:             this.findFormData.project,
            dateDue:             this.findFormData.dateDue,
            dateCompleted:       this.findFormData.dateCompleted,
            inspectionRequired:  this.findFormData.inspectionRequired,
            dateModified:        this.findFormData.dateModified,
            partGroup:           this.findFormData.partGroup,
            commodityCode:       this.findFormData.commodityCode,
            programCode:         this.findFormData.programCode,
            partCriticalityCode: this.findFormData.partCriticalityCode,
            customer:            this.findFormData.customer,
            siteCode:            this.findFormData.siteCode ? this.findFormData.siteCode : "",
            businessUnit:        this.userData.businessUnit,
            isNotTraceble:       false,
            isSerialized:        false,
            isLotControlled:     false,
            dateCompletedCheck:  this.findFormData.dateCompletedCheck,
            supplierSiteCodeMap: this.userData.supplierSiteCodeMap,
            exportingData:		 this.isExporting
        };

        if ( this.parentScope?.addNewReceiversFlag ) {
            if ( this.parentScope.ncRecord.ncSerials == "T" && this.parentScope.ncRecord.ncLotControlled == "T" ) {
                params.isNotTraceble = false;
                params.isSerialized = true;
                params.isLotControlled = true;
            } else if ( this.parentScope.ncRecord.ncSerials == "T" && this.parentScope.ncRecord.ncLotControlled == "F" ) {
                params.isSerialized = true;
                params.isNotTraceble = false;
                params.isLotControlled = false;
            } else if ( this.parentScope.ncRecord.ncSerials == "F" && this.parentScope.ncRecord.ncLotControlled == "T" ) {
                params.isSerialized = false;
                params.isNotTraceble = false;
                params.isLotControlled = true;
            } else {
                params.isSerialized = false;
                params.isNotTraceble = false;
                params.isLotControlled = false;
            }
        }

        if (this.findFormGridComponent.dataGrid && this.findFormGridComponent.dataGrid.getGridInstance() && !listNullOrEmpty(this.findFormGridComponent.dataGrid.getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.findFormGridComponent.dataGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.findFormGridComponent.dataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }

        this.gridInfo.gridData = this.getCustomStoreForReceiverNumberQuery(params);
        this.findFormComponent.navigateToListTab();

    }

    receiverGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.hideFindForm();
    }

    receiverGridClickCancel() {
        this.onCancelClicked.emit();
        this.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    drilldownInspectedByNonGrid () {
        this.viewInfoDrilldown( this.findFormData.inspectedBy, this.lang()?.INSPECTED_BY, new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    viewInfoDrilldown ( value, caption, type ) {
        if ( !this.isNullOrEmpty( value ) && type != null ) {
            let userData = this.angularDataService.getUser().getUserData();
            let params : InfoDrilldownRequestDTO = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrilldownComponent.showInfoDrilldown( caption, params );
        }
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    getSupplierInfo() {
        let supplierDetails : SupplierDetailsDataType = {};
        supplierDetails.singleSupplier = !this.doesMultipleSupplierExist();
        if (supplierDetails.singleSupplier) {
            supplierDetails.supplier = this.userData.suppliers[0];
            supplierDetails.siteCode = this.userData.supplierSiteCodeMap[this.userData.suppliers[0]][0];
        }
        return supplierDetails;
    }

    doesMultipleSupplierExist() {
        if (!this.userData.suppliers || this.userData.suppliers.length == 0) {
            return false;
        }
        return this.userData.suppliers.length > 1 ? true :
            (this.userData.supplierSiteCodeMap[this.userData.suppliers[0]].length > 1 ? true : false);
    }

    showFindForm(pageScope?: any, pnValue?: any, multiSelect?: boolean, supplier?: string, siteCode?: string) {
        this.clearFields();
        this.findFormLoaded = true;
        setTimeout(() => {
            this.prepareGridInfo();
            this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        });
        this.multiSelect = multiSelect ? multiSelect : false;
        this.parentScope = pageScope;
        this.isPartNumReadOnly = false;
        this.isSupplierReadOnly = false;
        this.isDateCompletedCheckDisabled = false;
        this.readOnlySupplierAndSite = false;
        if (!pnValue) {
            if ( this.parentScope?.addNewReceiversFlag == true ) {
                this.findFormData.partNumber = this.parentScope.ncRecord.ncPn;
                this.findFormData.supplier = this.parentScope.ncRecord.ncSupplier;
                this.findFormData.siteCode = this.parentScope.ncRecord.siteCode;
                this.isPartNumReadOnly = true;
                this.isSupplierReadOnly = true;
            } else {
                if (this.parentScope?.name == "smAssociatedDocuments") {
                    this.findFormData.supplier = this.parentScope.domain.currentSupplierNumber;
                    this.findFormData.siteCode = this.parentScope.domain.currentSiteCode;
                    this.isPartNumReadOnly = false;
                    this.isSupplierReadOnly = true;
                } else {
                    this.isPartNumReadOnly = false;
                    this.isSupplierReadOnly = false;
                    this.findFormData.partNumber = "";
                    this.findFormData.supplier = "";
                    this.findFormData.siteCode = "";
                }
            }
        } else if (pnValue) {
            this.findFormData.partNumber = pnValue;
            this.isPartNumReadOnly = true;
        }
        if (this.parentScope?.name == "rilotcertificationletter") {
            this.findFormData.dateCompletedCheck = true;
            this.isDateCompletedCheckDisabled = true;
        }
        if(!this.isNullOrEmpty(supplier) && !this.isNullOrEmpty(siteCode)) {
            this.findFormData.supplier = supplier;
            this.findFormData.siteCode = siteCode;
            this.isSupplierReadOnly = true;
            this.readOnlySupplierAndSite = true;
        } else if (!this.isNullOrEmpty(supplier)) {
            this.findFormData.supplier = supplier;
            this.isSupplierReadOnly = true;
        }

        if ( this.parentScope?.userData.restrictSupplier ) {
            let supplierDetails = this.getSupplierInfo();
            if (supplierDetails.singleSupplier) {
                this.readOnlySupplierAndSite = true;
                this.findFormData.supplier = supplierDetails.supplier;
            }
        }
    }

    isOkDisable() {
        return (!this.findFormGridComponent?.getGridInstance() || this.findFormGridComponent?.getGridInstance().getSelectedRowKeys().length == 0);
    }

    getCustomStoreForReceiverNumberQuery(params: FindFormReceiverRequestDTO): CustomStore {
        const customStore = this.findFormGridComponent.dataGrid.setupCustomStoreForQuery("receiverNum", params, (params) => this.performReceiverNumberQuery(params));
        return customStore;
    }

    performReceiverNumberQuery(params: FindFormReceiverRequestDTO) {
		return firstValueFrom(this.angularDataService.getReceiverListWithPagination(params)).then((data) => {
			if (data.message) {
				let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
				this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
			}

			return Promise.resolve({
				"data":       data.receiverList,
				"totalCount": data.totalCount
			});

		}).catch(err => {
			console.log(err);
			return Promise.resolve({
				"data":       [],
				"totalCount": 0
			});
		});
	}

    hideFindForm(): void {
        this.findFormComponent.hideFindForm();
        this.findFormLoaded = false;

    }
}

type SupplierDetailsDataType = {
    singleSupplier?: boolean;
    supplier?: string;
    siteCode?: string;
}

type ReceiverFindFormDataType = {
    receiverNumber?: string;
    partNumber?: string;
    poNumber?: string;
    poLineNumber?: number;
    supplier?: string;
    inspectedBy?: string;
    project?: string;
    dateDue?: string;
    dateCompleted?: string;
    inspectionRequired?: string;
    dateModified?: string;
    partGroup?: string;
    commodityCode?: string;
    programCode?: string;
    partCriticalityCode?: string;
    customer?: string;
    siteCode?: string;
    dateCompletedCheck?: boolean;
}

export type ReceiverFindFormEvent = RiRecord[];
