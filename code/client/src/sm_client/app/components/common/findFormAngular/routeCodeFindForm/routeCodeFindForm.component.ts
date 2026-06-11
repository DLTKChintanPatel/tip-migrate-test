import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input, signal } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import lodash from 'lodash';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormRouteCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormRouteCodeRequestDTO.model';
import { GetRouteOperationStepsForMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRouteOperationStepsForMassupdateRequestDTO.model';
import { RouteCodeDTO } from 'src/sm_client/app/common/dataservice/dto/routeCodeDTO.model';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';

@Component({
  selector: 'tip-route-code-find-form',
  templateUrl: './routeCodeFindForm.html',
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

export class RouteCodeFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() previousState: string;
    @Input() launchExternalTypeList : string[] = [];
    @Input() planApprovalStatus: string;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    listGridInfo: FindFormGridInfo<any> = {};
    relationGridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild('listGrid') findFormListGridComponent : FindFormGridComponent;
    @ViewChild('relationGrid') findFormRelationGridComponent: FindFormGridComponent;

    isBUOracleERPIntegrated?: boolean = false;
    partNumberMRUValues: string[];
    ncNumberMRUValues: string[];
    routeCodeRowData: FindFormDataType;
    // Bug 2715533: the grid row-selection callback (setRouteCodeRowData) fires inside a
    // setTimeout, and this find form renders as a child of the OnPush Work Order component,
    // so the setTimeout tick stops at that non-dirty ancestor and never re-checks the
    // readonly Route Code field. Bumping this signal (read in the template) marks the view
    // for check so the field tracks the newly selected row. Same pattern as assetNumberFindForm.
    refreshDataSource = signal<number>(0);
    parentPlanNumber: number;
    currentBusinessUnitOnly?: boolean;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.isBUOracleERPIntegrated = this.getBUIntegratedInterfaceInfo("ORACLE");
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.ncNumberMRUValues = this.angularDataService.getMRUList("ncNumberMRU");
        this.routeCodeRowData = {};
	}

    ngOnInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = 'routeCodeListFindFormGridContainer';
        this.listGridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridListColumns(),
                                            this.multiSelect, this.routeCodeGridClickOK.bind(this), this.setRouteCodeRowData.bind(this)),
            "gridData":         []
        }

        gridContainer = 'routeCodeRelationFindFormGridContainer';
        this.relationGridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridRelationColumns(),
                                            this.multiSelect),
            "gridData":         []
        }
    }

    setRouteCodeRowData(data) {
        this.routeCodeRowData = data;
        this.refreshDataSource.set(this.refreshDataSource() + 1);
        this.loadRouteCodeStepOperations();
    }

    getGridListColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'routeCode',
                caption:   this.lang()?.ROUTING_CODE,
            },
            {
                alignment: 'center',
                dataField: 'auditTrailRevision',
                caption:   this.lang()?.AUDIT_TRAIL_REVISION,
            },
            {
                alignment: 'center',
                dataField: 'routeNumber',
                caption:   this.lang()?.ROUTING_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'routeDesc',
                caption:   this.lang()?.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'routingRevision',
                caption:   this.lang()?.ROUTING_REVISION,
            },
            {
                alignment: 'center',
                dataField: 'alternate',
                caption:   this.lang()?.ALTERNATE,
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption:   this.lang()?.HOST_ORGANIZATION,
            },
            {
                alignment: 'center',
                dataField: 'origRouteCode',
                caption:   this.lang()?.ORIGINAL_ROUTE_CODE,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            },
            {
                alignment: 'center',
                dataField: 'planNumber',
                caption:   this.lang()?.PLAN_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'planRevision',
                caption:   this.lang()?.PLAN_REVISION,
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption:   this.lang()?.PART_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption:   this.lang()?.PART_REVISION,
            },
            {
                alignment: 'center',
                dataField: 'hostManaged',
                caption:   this.lang()?.HOST_MANAGED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    return (data.hostManaged == 'T' || data.hostManaged == true) ? true : false;
                }
            }

        ];
        if (!this.isBUOracleERPIntegrated) {
            columns.push({
                alignment: 'center',
                dataField: 'routeReleased',
                caption:   this.lang()?.ROUTING_RELEASED
            });
        }

        return columns;
    }

    getGridRelationColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'stepOrder',
                caption:   this.lang()?.ROUTING_CODE,
            },
            {
                alignment: 'center',
                dataField: 'stepOrderSub',
                caption:   this.lang()?.SUB_STEP_ORDER,
            },
            {
                alignment: 'center',
                dataField: 'operationCode',
                caption:   this.lang()?.OPERATION_CODE,
            },
            {
                alignment: 'center',
                dataField: 'operationDesc',
                caption:   this.lang()?.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'routeNumber',
                caption:   this.lang()?.ROUTING_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'altOperation',
                caption:   this.lang()?.ALTERNATE_OPERATION,
            },
            {
                alignment: 'center',
                dataField: 'operationHours',
                caption:   this.lang()?.OPERATION_HOURS,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            },
            {
                alignment:          'center',
                dataField:          'fromHost',
                caption:            this.lang()?.FROM_HOST,
                dataType:           'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment:          'center',
                dataField:          'reworkStep',
                caption:            this.lang()?.REWORK_STEP,
                dataType:           'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'routingSequenceId',
                caption:   this.lang()?.ROUTING_SEQUENCE_ID,
            },

        ];

        return columns;
    }

    findRouteCode() {
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.ncNumber) {
            this.angularDataService.addMRUEntry("ncNumberMRU", this.findFormData.ncNumber);
        }

        this.listGridInfo.gridData = [];
        let params : FindFormRouteCodeRequestDTO = {
            routeCode:          this.findFormData.routeCode,
            routingNumber:      this.findFormData.routingNumber,
            description:        this.findFormData.description,
            routingRevision:        this.findFormData.routingRevision,
            alternate:          this.findFormData.alternate,
            hostOrganization:   this.findFormData.hostOrganization,
            orgRouteCode:       this.findFormData.originalRouteCode,
            ncNumber:           this.findFormData.ncNumber,
            routingType:        this.findFormData.routingType,
            routingReleased:    this.findFormData.routingReleased == true ? 'T' : (this.findFormData.routingReleased == false ? 'F' : this.findFormData.routingReleased),
            hostManaged:        this.findFormData.hostManaged === true ? 'T' : this.findFormData.hostManaged === false ? 'F' : '',
            businessUnit:       this.userData.businessUnit,
            planNumber:         this.findFormData.planNumber,
            planRevision:       this.findFormData.planRevision,
            partNumber:         this.findFormData.partNumber,
            partRevision:       this.findFormData.partRevision,
            parentPlanNumber:   this.parentPlanNumber,
            planApprovalStatus: this.planApprovalStatus,
            currentBusinessUnitOnly: this.currentBusinessUnitOnly ? true : undefined,
        };

        if (this.currentBusinessUnitOnly) {
            params.currentBusinessUnitOnly = true;
        }

        this.angularDataService.findRouteCodeList(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.listGridInfo.gridData = data.routeCodeList;
                this.routeCodeRowData = this.listGridInfo.gridData[0];
                this.loadRouteCodeStepOperations();
                this.findFormComponent.navigateToListTab();

                // After navigating to list tab, ensure list grid is the active one in service
                setTimeout(() => {
                    this.ensureListGridIsActive();
                }, 100);
            }
        });
    }

    // Helper method to ensure list grid is the active grid in the service
    ensureListGridIsActive() {
        if (this.findFormListGridComponent && this.findFormListGridComponent.dataGrid) {
            this.findFormListGridComponent.findFormService.setGridInstance(this.findFormListGridComponent.dataGrid);
            this.findFormListGridComponent.findFormService.setSelectionKey(this.listGridInfo?.rowSelectionKey);
        }
    }

    routeCodeGridClickOK() {
        // Ensure we're getting the selection from the list grid (first grid), not the relation grid
        this.findFormComponent.hideFindForm();
        if (this.findFormListGridComponent) {
            this.onOkClicked.emit(this.findFormListGridComponent.getSelectedRows());
        }
    }

    routeCodeGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.routeCodeRowData = {};
        this.listGridInfo.gridData = [];
        this.relationGridInfo.gridData = [];
    }

    prevRecord() {
        this.navigateNcRecord(-1);
    }

    nextRecord() {
        this.navigateNcRecord(1);
    }

    firstRecord() {
        this.navigateNcRecord(0);
    }

    lastRecord() {
        this.navigateNcRecord(this.listGridInfo?.gridData?.length);
    }

    navigateNcRecord(indexMove) {
        if (this.listGridInfo.gridData) {
            if (indexMove == 0) {
                this.selectNcGridRow(0);
            } else if (indexMove >= this.listGridInfo.gridData.length - 1) {
                this.selectNcGridRow(this.listGridInfo.gridData.length - 1);
            } else {
                // Error in getting correct index.
                this.selectNcGridRow(this.listGridInfo.gridData.indexOf(this.routeCodeRowData) + indexMove);
            }
        }
    }

    selectNcGridRow(index) {
        if (index > -1) {
            this.routeCodeRowData = this.listGridInfo.gridData[index];
            this.changeSelectedRow();
            this.loadRouteCodeStepOperations();
        }
    }

    changeSelectedRow() {
        let dataGrid = this.findFormListGridComponent.getGridInstance();
        if ( dataGrid ) {
            dataGrid.selectRows([this.routeCodeRowData], false);
        }
    }

    isPlanNumberDisabled() {
        // if (this.previousState.includes('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting')) {
        //     // return true;
        //     return false;
        // } else {
        //     return false;
        // }
        return false;
    }

    loadRouteCodeStepOperations() {
        if (this.routeCodeRowData && this.routeCodeRowData.routeCode) {
            let params : GetRouteOperationStepsForMassUpdateRequestDTO = {
                routeCode:              this.routeCodeRowData.routeCode,
                auditTrailRevision:               this.routeCodeRowData.auditTrailRevision,
                routeNumber:            this.routeCodeRowData.routeNumber,
                routingSequenceId:      this.routeCodeRowData.routingSequenceId,
                planNumber:             this.routeCodeRowData.planNumber,
                planRevision:           this.routeCodeRowData.planRevision,
                businessUnit:           this.routeCodeRowData.businessUnit ? this.routeCodeRowData.businessUnit : this.userData.businessUnit,
                routingRevision:            this.routeCodeRowData.routingRevision,
                launchExternalTypeList: this.launchExternalTypeList,
            };
            this.angularDataService.getRouteOpStepRelForWorkInstrcutionMassUpdate(params).subscribe(data => {
                    if (data?.message) {
                        let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                    } else if (data.routeOperationStepList) {
                        this.relationGridInfo.gridData = data.routeOperationStepList || [];
                    }
                });
        }
    }

    getBUIntegratedInterfaceInfo(mrpType) {
        let self = this;
        if (!self.userData.interfaceProfileListForCurrentBU) {
            let response: any = this.getBUIntegratedInterfaceInfoFromDBPromise();
            return response.then(result => {
                if (result.data) {
                    this.userData.interfaceProfileListForCurrentBU = lodash.cloneDeep(result.data.interfaceProfileToBuDTO);
                    return self.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false;
                }
            });
        } else {
            return self.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false;
        }
    }

    getBUIntegratedInterfaceInfoFromDBPromise() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.angularDataService.getInterFaceProfile(params);
    }

    // Also ensure list grid is active when form is shown
    showFindForm(currentBusinessUnitOnly?: boolean, multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormListGridComponent.dataGrid, this.listGridInfo?.rowSelectionKey, this.findFormRelationGridComponent.dataGrid);
        this.currentBusinessUnitOnly = currentBusinessUnitOnly;
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.listGridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    routeCode?: string;
    originalRouteCode?: string;
    routingNumber?: number;
    description?: string;
    routingRevision?: string;
    alternate?: string;
    hostOrganization?: string;
    orgRouteCode?: string;
    ncNumber?: string;
    routingType?: string;
    routingReleased?: boolean;
    hostManaged?: any;
    businessUnit?: string;
    planNumber?: number;
    planRevision?: number;
    partNumber?: string;
    partRevision?: string;
    auditTrailRevision?: number;
    routeNumber?: number;
    routingSequenceId?: number;
}

export type RouteCodeFindFormEvent = RouteCodeDTO[];
