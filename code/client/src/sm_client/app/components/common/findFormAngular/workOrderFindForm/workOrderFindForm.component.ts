import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import $log from 'hlog';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';
import { SfeFindWorkOrderListRequestDTO } from '../../../../common/dataservice/dto/sfeFindWorkOrderRequestDTO.model';
import { ContractFindFormComponent } from '../contractFindForm/contractFindForm.component';
import { ProjectFindFormComponent } from '../projectFindForm/projectFindForm.component';
import { TipInfoDrilldownComponent } from '../../tipInfoDrilldown/tipInfoDrilldown.component';
import { SfeWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model';
import { FindPartNumberRequestDTO } from '../../../../common/dataservice/dto/findPartNumberRequestDTO.model';
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import { exportDataGrid } from 'devextreme/excel_exporter';

@Component({
  selector: 'tip-work-order-find-form',
  templateUrl: './workOrderFindForm.html'
})

export class WorkOrderFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() associatedWorkOrders?: string[]; // for filtering out the work orders that already exists in the parent component
    @Output() onOkClicked= new EventEmitter<WorkOrderFindFormEvent>();
    @Output() onOkClickedMultiple= new EventEmitter<WorkOrderFindFormListEvent>();
    @Output() onChildOkClicked= new EventEmitter<any>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    context: string = null;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<SfeWorkOrderDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(ContractFindFormComponent) contractFindForm : ContractFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindForm : ProjectFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldownComponent : TipInfoDrilldownComponent;
    
    isOKDisabled?: boolean;
    fromScreen?: any;
    excludeWorkOrderOpSteps?: boolean;
    partNumberMRUValues?: string[];
    workOrderMRUValues?: string[];
    routeTypes?: { id: string, name: string }[];
    OriginalfindFormData?: { alternate?: string, };
    typeList?: (objType)[];
    forcedPartNumber?: string;
    traceMethod?: string;
    clickTimer?: any;
    lastRowCLickedId?: any;
    toggleBtn?: string;
    allOpenStatusSelected?: boolean;
    woFindFormCustomStore: CustomStore;
    isExporting: boolean = false;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.isOKDisabled = true;
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList( "workOrderMRU" );
        this.findFormData.workOrderStatus = ["REL", "WIP"]
        this.allOpenStatusSelected = true;
        this.getWorkOrderTypeList();
	}

    ngOnInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = 'workOrderFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       this.getGridConfig(gridContainer),
            "gridData":         this.woFindFormCustomStore
        }
    }

     getGridConfig (gridContainer: string): TipGridConfig<SfeWorkOrderDTO> {
            const gridConfig = new FindFormGridUtils()
                                .getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams(gridContainer), this.getGridColumns(), this.multiSelect, this.clickWorkOrderOkFunction.bind(this));
            
            return gridConfig;
    }
    prepareGetGridConfigParams(gridContainer: string): TipGridConfigPreparationParams {
            return {
                "isListGrid": false,
                "dataSource": this.woFindFormCustomStore,
                "gridContainer": gridContainer,
            } as TipGridConfigPreparationParams;
        }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption:   this.lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption:   this.lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'adddate',
                dataType:  'date',
                caption:   this.lang.DATE_ADDED_TO_SYSTEM
            },
            {
                alignment: 'center',
                dataField: 'subjobNum',
                caption:   this.lang.SUBJOB_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'jobdate',
                dataType:  'date',
                caption:   this.lang.DATE_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption:   this.lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'orderQty',
                caption:   this.lang.ORDER_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption:   this.lang.PART_REVISION
            },
            {
                alignment:    'center',
                dataField:    'planner',
                caption:      this.lang.PLANNER,
                // cellTemplate: (container, options) => {
                //     if (options.data.workSupervisor) {
                //         container.append(`${options.data.workSupervisor} `);
                //         container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownPlanner(${options.rowIndex})"></i>`)(this.$scope));
                //     }
                // }
            },
            {
                alignment: 'center',
                dataField: 'schCompleteDate',
                dataType:  'date',
                caption:   this.lang.DATE_COMPLETE_SCHED
            },
            {
                alignment: 'center',
                dataField: 'templateRouteCodeUsed',
                caption:   this.lang.ROUTE_TEMPLATE
            },
            {
                alignment: 'center',
                dataField: 'templateRouteRevUsed',
                caption:   this.lang.ROUTE_TEMPLATE_REV
            },
            {
                alignment: 'center',
                dataField: 'customerId',
                caption:   this.lang.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'woPriority',
                caption:   this.lang.WORKORDER_PRIORITY
            },
            {
                alignment: 'center',
                dataField: 'woOffset',
                caption:   this.lang.WORKORDER_OFFSET
            },
            {
                alignment: 'center',
                dataField: 'workOrderType',
                caption:   this.lang.WORK_ORDER_TYPE
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang.BUSINESS_UNIT
            },
            {
                alignment:    'center',
                dataField:    'workSupervisor',
                caption:      this.lang.WORK_SUPERVISOR,
                // cellTemplate: (container, options) => {
                //     if (options.data.workSupervisor) {
                //         container.append(`${options.data.workSupervisor} `);
                //         container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownWorkSupervisor(${options.rowIndex})"></i>`)(this.$scope));
                //     }
                // }
            },
            {
                alignment: 'center',
                dataField: 'routeType',
                caption:   this.lang.ROUTING_TYPE
            },
            {
                alignment: 'center',
                dataField: 'routeReleased',
                caption:   this.lang.ROUTE_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'acctClassCode',
                caption:   this.lang.ACCT_CLASS_CODE
            },
            {
                alignment: 'center',
                dataField: 'templateRoutingSeqIdUsed',
                caption:   this.lang.ROUTE_SEQ_ID
            },
            {
                alignment: 'center',
                dataField: 'planNumber',
                caption:   this.lang.PLAN_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'planRevision',
                caption:   this.lang.PLAN_REVISION
            },
            {
                alignment: 'center',
                dataField: 'alternate',
                caption:   this.lang.ALTERNATE
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption:   this.lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'routeNumber',
                caption:   this.lang.ROUTING_NUMBER
            }

        ];

        return columns;
    }
    
    findWorkOrder() {
        this.gridInfo.gridData = [];

        if ( this.findFormData.workOrder ) {
            this.angularDataService.addMRUEntry( "workOrderMRU", this.findFormData.workOrder );
        }
        if ( this.findFormData.partNumber ) {
            this.angularDataService.addMRUEntry( "partNumberMRU", this.findFormData.partNumber );
        }

        const params = this.getFindWorkOrderQueryParams();
        this.gridInfo.gridData = this.getCustomStoreForPartNumberQuery(params);
        this.findFormComponent.navigateToListTab();
        // if ( !this.gridInfo.gridData || !( this.gridInfo.gridData.length > 0 ) ) {
        //     this.isOKDisabled = true;
        // } else {
        //     this.isOKDisabled = false;
        // }
         
        
        
        // let params : SfeFindWorkOrderListRequestDTO = {
        //     workOrder:                 this.findFormData.workOrder,
        //     partNumber:                this.findFormData.partNumber,
        //     serialnum:                 this.findFormData.serialnum,
        //     partRevision:              this.findFormData.partRevision,
        //     adddate:                   [ this.angularDataService.dateToFrmtDate( this.findFormData.adddate ), this.angularDataService.dateToFrmtDate( this.findFormData.adddate2 ) ],
        //     jobdate:                   [ this.angularDataService.dateToFrmtDate( this.findFormData.jobdate ), this.angularDataService.dateToFrmtDate( this.findFormData.jobdate2 ) ],
        //     project:                   this.findFormData.project,
        //     contract:                  this.findFormData.contract,
        //     priority:                  this.findFormData.priority,
        //     schCompleteDate:           [ this.angularDataService.dateToFrmtDate( this.findFormData.schCompleteDate ), this.angularDataService.dateToFrmtDate( this.findFormData.schCompleteDate2 ) ],
        //     workOrderType:             this.findFormData.workOrderType,
        //     acctClassCode:             this.findFormData.acctClassCode,
        //     orderQty:                  this.findFormData.orderQty,
        //     routeReleased:             this.findFormData.routeReleased == true ? 'T' : (this.findFormData.routeReleased == false ? 'F' : this.findFormData.routeReleased),
        //     workOrderStatus:           this.findFormData.workOrderStatus ? this.findFormData.workOrderStatus : [],
        //     planner:                   this.findFormData.planner,
        //     subjobNum:                 this.findFormData.subjobNum,
        //     customerId:                this.findFormData.customerId,
        //     woPriority:                this.findFormData.woPriority,
        //     woOffset:                  this.findFormData.woOffset,
        //     workSupervisor:            this.findFormData.workSupervisor,
        //     templateRouteCodeUsed:     this.findFormData.templateRouteCodeUsed,
        //     templateRouteRevUsed:      this.findFormData.templateRouteRevUsed,
        //     routeType:                 this.findFormData.routeType,
        //     traceMethod:               this.traceMethod,
        //     planNumber:                this.findFormData.planNumber,
        //     planRevision:              this.findFormData.planRevision,
        //     alternate:                 this.findFormData.alternate,
        //     excludeWorkOrderOpSteps:   this.excludeWorkOrderOpSteps,
        //     lotCode:                   this.findFormData.lotCode,
        //     excludingWorkOrders:       this.findFormData.excludingWorkOrders,
        //     checkAlternate:            this.findFormData.checkAlternate,
        //     projectId:                 this.findFormData.projectId,
        //     taskId:                    this.findFormData.taskId,
        //     planningGroup:             this.findFormData.planningGroup,
        //     warehouse:                 this.findFormData.warehouse,
        //     hostOrganization:          this.findFormData.hostOrganization,
        //     parametersNeedToBeChecked: this.findFormData.parametersNeedToBeChecked ? this.findFormData.parametersNeedToBeChecked : [],
        //     fromScreen:                this.fromScreen,
        //     routeNumber:               this.findFormData.routeNumber,
        //     supplierSiteCodeMap:       this.userData.supplierSiteCodeMap
        // };
        // this.angularDataService.findWorkOrderList( params ).subscribe( data => {
        //     if ( data?.message ) {
        //         let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
        //         this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
        //         if (data.messageType == "INFO") {
        //             this.gridInfo.gridData = data.list;
        //             this.findFormComponent.navigateToListTab();
        //             if ( !this.gridInfo.gridData || !( this.gridInfo.gridData.length > 0 ) ) {
        //                 this.isOKDisabled = true;
        //             } else {
        //                 this.isOKDisabled = false;
        //             }
        //         }
        //     } else {
        //         this.gridInfo.gridData = data.list;
        //         if(this.associatedWorkOrders && this.associatedWorkOrders.length>0){
        //             /**
        //              * This block of code will filter out the WorkOrders that exists in the associatedWorkOrders list
        //              * from the query data list,
        //              * if associatedWorkOrders is passed from the parent
        //              */
        //             let tempList = this.gridInfo.gridData.filter(data=>
        //                 this.associatedWorkOrders.every(wo=>data.workOrder!=wo));
        //             this.gridInfo.gridData = tempList;
        //         }
        //         this.findFormComponent.navigateToListTab();
        //         if ( !this.gridInfo.gridData || !( this.gridInfo.gridData.length > 0 ) ) {
        //             this.isOKDisabled = true;
        //         } else {
        //             this.isOKDisabled = false;
        //         }
        //     }
        // } );
    }
    getFindWorkOrderQueryParams() {
        let params : SfeFindWorkOrderListRequestDTO = {
            workOrder:                 this.findFormData.workOrder,
            partNumber:                this.findFormData.partNumber,
            serialnum:                 this.findFormData.serialnum,
            partRevision:              this.findFormData.partRevision,
            adddate:                   [ this.angularDataService.dateToFrmtDate( this.findFormData.adddate ), this.angularDataService.dateToFrmtDate( this.findFormData.adddate2 ) ],
            jobdate:                   [ this.angularDataService.dateToFrmtDate( this.findFormData.jobdate ), this.angularDataService.dateToFrmtDate( this.findFormData.jobdate2 ) ],
            project:                   this.findFormData.project,
            contract:                  this.findFormData.contract,
            priority:                  this.findFormData.priority,
            schCompleteDate:           [ this.angularDataService.dateToFrmtDate( this.findFormData.schCompleteDate ), this.angularDataService.dateToFrmtDate( this.findFormData.schCompleteDate2 ) ],
            workOrderType:             this.findFormData.workOrderType,
            acctClassCode:             this.findFormData.acctClassCode,
            orderQty:                  this.findFormData.orderQty,
            routeReleased:             this.findFormData.routeReleased == true ? 'T' : (this.findFormData.routeReleased == false ? 'F' : this.findFormData.routeReleased),
            workOrderStatus:           this.findFormData.workOrderStatus ? this.findFormData.workOrderStatus : [],
            planner:                   this.findFormData.planner,
            subjobNum:                 this.findFormData.subjobNum,
            customerId:                this.findFormData.customerId,
            woPriority:                this.findFormData.woPriority,
            woOffset:                  this.findFormData.woOffset,
            workSupervisor:            this.findFormData.workSupervisor,
            templateRouteCodeUsed:     this.findFormData.templateRouteCodeUsed,
            templateRouteRevUsed:      this.findFormData.templateRouteRevUsed,
            routeType:                 this.findFormData.routeType,
            traceMethod:               this.traceMethod,
            planNumber:                this.findFormData.planNumber,
            planRevision:              this.findFormData.planRevision,
            alternate:                 this.findFormData.alternate,
            excludeWorkOrderOpSteps:   this.excludeWorkOrderOpSteps,
            lotCode:                   this.findFormData.lotCode,
            excludingWorkOrders:       this.findFormData.excludingWorkOrders,
            checkAlternate:            this.findFormData.checkAlternate,
            projectId:                 this.findFormData.projectId,
            taskId:                    this.findFormData.taskId,
            planningGroup:             this.findFormData.planningGroup,
            warehouse:                 this.findFormData.warehouse,
            hostOrganization:          this.findFormData.hostOrganization,
            parametersNeedToBeChecked: this.findFormData.parametersNeedToBeChecked ? this.findFormData.parametersNeedToBeChecked : [],
            fromScreen:                this.fromScreen,
            routeNumber:               this.findFormData.routeNumber,
            supplierSiteCodeMap:       this.userData.supplierSiteCodeMap,
            exportingData:             this.isExporting
        };

        return params;
    }

    getCustomStoreForPartNumberQuery (params: SfeFindWorkOrderListRequestDTO): CustomStore {
            const customStore = this.findFormGridComponent.dataGrid.setupCustomStoreForQuery("workOrder", params, (params) => this.performWorkOrderQuery(params));
            return customStore;
    }


    performWorkOrderQuery(params: SfeFindWorkOrderListRequestDTO) {
        // The filter handling is already done by the GridHelper.replaceFilterSelectors method
        // which is called from the extractValidLoadOptionsAsPlainObject method in grid.component.ts
        // This automatically handles date filters correctly
        
        return firstValueFrom(this.angularDataService.getWorkOrderListWithPagination( params )).then(( data => {
            if ( data?.message ) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                if (data.messageType == "INFO") {
                    this.gridInfo.gridData = data.list;
                    return Promise.resolve({
                        "data":       data.list,
                        "totalCount": data.totalCount
                    });
                    
                }
            } else {
               // this.gridInfo.gridData = data.list;
                if(data.list && data.list.length > 0 && this.associatedWorkOrders && this.associatedWorkOrders.length > 0){
                    /**
                     * This block of code will filter out the WorkOrders that exists in the associatedWorkOrders list
                     * from the query data list,
                     * if associatedWorkOrders is passed from the parent
                     */
                    let tempList = data.list.filter(item =>
                        this.associatedWorkOrders.every(wo => item.workOrder != wo));
                    data.list = tempList;
                }
                
                return Promise.resolve({
                    "data":       data.list,
                    "totalCount": data.totalCount
                });
            }
        } )).catch(err => {
            this.messageDialogBoxService.show(err, new Enums().MESSAGE_DIALOG_BOX.OK);
			return Promise.resolve({
				"data":       [],
				"totalCount": 0
			});
        });

    }
    

    clickWorkOrderOkFunction() {
        let selectedRecord = this.multiSelect? this.findFormGridComponent.getSelectedRows() : this.findFormGridComponent.getSelectedRows()[0];
        if (this.context === 'child') {
            this.onChildOkClicked.emit(selectedRecord);
        } else if (this.context === 'parent') {
            this.onOkClicked.emit(selectedRecord);
        } else {
            if (this.multiSelect) {
                this.onOkClickedMultiple.emit(selectedRecord);
            } else {
                this.onOkClicked.emit(selectedRecord);
            }
        }
        
        this.findFormComponent.hideFindForm();
    }

    workOrderGridClickCancel() {
        this.onCancelClicked.emit();
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    showFindForm(multiSelect?: boolean, excludeWorkOrderOpSteps?: boolean, context?:string, traceMethod?:string, forcedPartNumber?:string, fromScreen?:any, findFormParams?: any) {
        this.clearFields();
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
        this.setup(forcedPartNumber, traceMethod);
        this.context = context;
        this.excludeWorkOrderOpSteps = excludeWorkOrderOpSteps;
        this.fromScreen = fromScreen;
        this.routeTypes = [
            {id: 'P', name: this.lang.PRIMARY},
            {id: 'S', name: this.lang.STANDARD},
            {id: 'R', name: this.lang.REWORK},
            {id: 'O', name: this.lang.OTHER},
        ];

        this.toggleBtn = this.lang.CLEAR;
        this.findFormData = {...findFormParams};

        if(this.forcedPartNumber) {
            this.findFormData = { ...this.findFormData, partNumber: this.forcedPartNumber };
        }
    }

    drilldownFormWorkSupervisor() {
        this.infoDrilldownComponent.viewInfoDrilldown(this.findFormData.workSupervisor, this.lang.WORK_SUPERVISOR, new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownPlanner(index) {
        let dataGrid = this.findFormGridComponent.getGridInstance();
        let key = dataGrid.getKeyByRowIndex(index);
        if(key) {
            dataGrid.byKey(key).then(data => {
                this.infoDrilldownComponent.viewInfoDrilldown(data.planner, this.lang.PLANNER, new Enums().INFO_DRILLDOWN_TYPE.PLANNER);
            })
        }
    }

    drilldownFormPlanner() {
        this.infoDrilldownComponent.viewInfoDrilldown(this.findFormData.planner, this.lang.PLANNER, new Enums().INFO_DRILLDOWN_TYPE.PLANNER);
    }

    openProjectFindForm() {
        this.findFormComponent.hideFindForm();
        this.projectFindForm.showFindForm();
    }

    projectFindFormGridClickOK(data) {
        this.findFormData.contract = data[0].contract;
        this.findFormData.project = data[0].project;
        this.findFormData.priority = data[0].priorityRating;
        this.findFormComponent.showFindForm();
    }

    projectFindFormClickCancel(data) {
        this.findFormComponent.showFindForm();
    }

    openContractFindForm() {
        this.findFormComponent.hideFindForm();
        this.contractFindForm.showFindForm();
    }

    contractFindFormGridClickOK(data) {
        this.findFormData.contract = data[0].contract;
        this.findFormData.project = data[0].project;
        this.findFormData.priority = data[0].priorityRating;
        this.findFormComponent.showFindForm();
    }

    contractFindFormGridClickCancel(data) {
        this.findFormComponent.showFindForm();
    }

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.findFormData.workOrderStatus = [ "REL", "WIP" ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.lang.CLEAR;
        } else {
            this.findFormData.workOrderStatus = [];
            this.toggleBtn = this.lang.ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

    getWorkOrderTypeList() {
        let params = {
            rStatus:      "A",
            businessUnit: this.userData.businessUnit,
        };

        this.angularDataService.getWorkOrderTypeListFindForm(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                let tempList = [{}];
                data.workRecordList.forEach(function(item) {
                    let obj : objType = {};
                    obj.id = item.workOrderType;
                    obj.name = item.workOrderType + (item.workOrderTypeDesc ? " - " + item.workOrderTypeDesc : "");
                    tempList.push(obj);
                });
                this.typeList = tempList;
            }
        });
    }

    setup ( forcedPartNumber, traceMethod ) {
        $log.info( "workOrderFindForm setup" );

        this.forcedPartNumber = forcedPartNumber ? forcedPartNumber : "";
        this.traceMethod = traceMethod ? traceMethod : "";
        this.clickTimer = null;
        this.lastRowCLickedId = null;

        this.clearFields();
    }

   
    isOkDisable() {
        return (!this.findFormGridComponent?.getGridInstance() || this.findFormGridComponent?.getGridInstance().getSelectedRowKeys().length == 0);
    }
    
    
}

// Used for getWorkOrderTypeList()
type objType = {
    id?: string;
    name?: string;
};

type FindFormDataType = {
    workOrder?: string;
    partNumber?: string;
    serialnum?: string;
    partRevision?: string;
    adddate?: Date;
    adddate2?: Date;
    jobdate?: Date;
    jobdate2?: Date;
    project?: string;
    contract?: string;
    priority?: string;
    schCompleteDate?: Date;
    schCompleteDate2?: Date;
    workOrderType?: string;
    acctClassCode?: string;
    orderQty?: number;
    routeReleased?: boolean;
    workOrderStatus?: string[];
    planner?: string;
    subjobNum?: string;
    customerId?: string;
    woPriority?: number;
    woOffset?: number;
    workSupervisor?: string;
    templateRouteCodeUsed?: string;
    templateRouteRevUsed?: number;
    routeType?: string;
    traceMethod?: string;
    planNumber?: number;            
    planRevision?: number; //skipped
    alternate?: string; // skipped
    excludeWorkOrderOpSteps?: boolean; //changed
    lotCode?: string;
    excludingWorkOrders?: string[];
    checkAlternate?: boolean;
    projectId?: number;
    taskId?: number;
    planningGroup?: string;
    warehouse?: string;
    hostOrganization?: string;
    parametersNeedToBeChecked?: string[];
    routeNumber?: number;

    // NOT BEING SET
    disableRouteNumber?: boolean;
    disableRouteCodeUsed?: boolean;
    disableAlternate?: boolean;
    disablePartRevision?: boolean;
    disablePartNumber?: boolean;
    excludeClsWorkOrders?: any;
}

export type WorkOrderFindFormListEvent = SfeWorkOrderDTO[];
export type WorkOrderFindFormEvent = SfeWorkOrderDTO;