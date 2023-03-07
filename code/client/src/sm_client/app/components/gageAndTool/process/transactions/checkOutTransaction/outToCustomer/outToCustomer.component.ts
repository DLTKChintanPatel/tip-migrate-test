// LINT_TAG 10B2A7143DC2A859D0682AC78479818B00716C7C976042906F69D87DDB1446C5
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import dxTreeList from 'devextreme/ui/tree_list';
import { InfoDrilldownRequestDTO, InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CheckOutTransactionDomain, OriginalTreeListDataInterface } from '../checkOutTransaction.domain';
import { CheckOutTransactionService } from '../checkOutTransaction.service';
import { CheckOutTransactionCommonController } from '../checkOutTransactionCommon.controller';
import { OutToCustomerService } from './outToCustomer.service';

@Component({
    selector: 'out-to-customer',
    templateUrl: './outToCustomer.html',
})

export class OutToCustomerComponent extends CheckOutTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    customerNumberMRUValues: string[];
    infoDrillDownCustomerType: INFO_DRILLDOWN_TYPE;

    @ViewChild("checkOutCustomerCommentsContainer") checkOutCommentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }

    customerFindFormComponent = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    contractFindFormComponent = new LazyLoadedChildHelper<ContractFindFormComponent>();
    programFindFormComponent = new LazyLoadedChildHelper<ProgramFindFormComponent>();

    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindFormComponent.componentSetter(element);
    }
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindFormComponent.componentSetter(element);
    }
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindFormComponent.componentSetter(element);
    }
    constructor(public outToCustomerService: OutToCustomerService, public checkOutTransactionService: CheckOutTransactionService,
        public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService) {
        super("OutToCustomer", checkOutTransactionService, domain, tipSharedService);
        // this.loadAssetStatus();
        // this.domain.header.loginId = this.userData.loginId;
        // this.priorityList = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TO_CUSTOMER_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, OriginalTreeListDataInterface>();
        this.domain.childList = new Map<string, OriginalTreeListDataInterface[]>();
        this.domain.visited = new Map<string, boolean>();
        this.domain.header = {};
        this.domain.header.loginId = this.userData.loginId;
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutToCustomer";
        this.domain.outToCustomerInfo = {};
        this.domain.outToCustomerInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;
        this.domain.outToCustomerInfo.sendNotifToProgram = (this.domain.gtSetup && this.domain.gtSetup.sendProgramNotification == 'T') ? true : false;
        this.domain.outToCustomerInfo.dateSent = dateToFrmtDate(this.domain.transactionDate);
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.infoDrillDownCustomerType = INFO_DRILLDOWN_TYPE.CUSTOMER;

        this.subscribeToEventQueueService(this.domain, 'DATE_OF_EXPECTED_RETURN', () => {
            this.domain.outToCustomerInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
        this.setEditorConfig();
    }

    // loadAssetStatus() {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     this.dataService.getAssetStatusList(params).then(data => {
    //         if (data.data.message) {
    //             this.showWarningMessage(data.data.message);
    //         } else {
    //             this.assetStatusList = data.data.statusList ? data.data.statusList : [];
    //             this.assetStatusList = this.assetStatusList.map(row => row.gtStatusCode).sort();
    //         }
    //     });
    // }

    loadTreeList() {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.outToCustomerService.getTreeListColumns(this.vari[0]));
    }

    saveChanges() {
        let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: OriginalTreeListDataInterface = treeList.getNodeByKey(this.currentSelectedRecord.toolNum /* TODO: check if toolNum is used as the key */).data;

        // gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        // gridRow.location = this.currentSelectedRecord.location;

        // gridRow.gtStatusCode = this.currentSelectedRecord.gtStatusCode;
        // gridRow.assetCriticalityCode = this.currentSelectedRecord.assetCriticalityCode;
        // gridRow.priority = this.currentSelectedRecord.priority;
        // gridRow.maintenanceDetailsUpdated = true;
        super.cancelChanges();
    }

    openCustomerFindFormModal () {
        // angular.element( '#customerQuery' ).modal( 'show' );
        showModal('#customerQuery');
        // openCustomerFindForm( this );
        this.customerFindFormComponent.loadComponent().then(component => {
            component.showFindForm('GT', false);
        })
    }

    customerFindFormGridClickOK ( selectedRow: CustomerFindFormEvent ) {
        hideModal('#customerQuery');
        this.domain.outToCustomerInfo.customer = selectedRow[0].customer;
    }

    openContractFindFormModal() {
        // openContractFindForm( this, false );
        showModal('#contractQuery');
        this.contractFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }

    contractFindFormGridClickOK ( rowData: ContractFindFormEvent ) {
        // angular.element( '#contractQuery' ).modal( 'hide' );
        hideModal('#contractQuery');
        this.domain.outToCustomerInfo.contract = rowData[0].contract;
        // this.recordIsEdited();
    }

    openProgramFindFormModal() {
        // angular.element( '#programQuery' ).modal( 'show' );
        showModal('#programQuery');
        // openProgramFindForm( this );
        this.programFindFormComponent.loadComponent().then(component => {
            component.showFindForm(null, false);
        })
    }

    programFindFormGridClickOK ( selectedRow: ProgramFindFormEvent ) {
        // angular.element( '#programQuery' ).modal( 'hide' );
        hideModal('#programQuery');
        this.domain.outToCustomerInfo.programCode = selectedRow[0].programCode;
        // this.recordIsEdited();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = !this.domain.byCustCommentEditable;
        editorConfig.bindingOptions = {
            "value":    this.domain.outToCustomerInfo.commentsText,
            "readOnly": !this.domain.byCustCommentEditable,
            "disabled": false
        };
        setHtmlConfigToComponent(this.checkOutCommentsHtmlEditorComponent, editorConfig);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: InfoDrillDownType) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrillDownComponent.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            });
        }
    }
}
