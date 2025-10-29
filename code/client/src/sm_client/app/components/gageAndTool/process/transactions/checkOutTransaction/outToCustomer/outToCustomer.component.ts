'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GtTransUseInfoObj } from 'src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model';
import { InfoDrilldownRequestDTO, InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { dateToFrmtDate, dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CheckOutTransactionDomain } from '../checkOutTransaction.domain';
import { CheckOutTransactionService } from '../checkOutTransaction.service';
import { CheckOutTransactionCommonController } from '../checkOutTransactionCommon.controller';
import { OutToCustomerService } from './outToCustomer.service';
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'out-to-customer',
    templateUrl: './outToCustomer.html',
    standalone: true,
    imports: [
        TipTreeListComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        DxHtmlEditorModule,
        TipDateFieldComponent,
        TipAttributeDirectivesModule,
        TipInfoDrilldownComponent,
        CustomerFindFormComponent,
        ContractFindFormComponent,
        ProgramFindFormComponent
    ],
})

export class OutToCustomerComponent extends CheckOutTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    customerNumberMRUValues: string[];
    infoDrillDownCustomerType: INFO_DRILLDOWN_TYPE;

    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    @ViewChild("checkOutCustomerCommentsContainer") checkOutCommentsHtmlEditorComponent: DxHtmlEditorComponent;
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
        public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService, router: Router) {
        super("OutToCustomer", checkOutTransactionService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TO_CUSTOMER_TREE_LIST_CONTAINER;
        this.domain.treeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TO_CUSTOMER_TREE_LIST_GENERIC_NAME;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, GtTransUseInfoObj>();
        this.domain.childList = new Map<string, GtTransUseInfoObj[]>();
        this.domain.visited = new Map<string, boolean>();
        this.domain.header = {};
        this.domain.header.loginId = this.userData.loginId;
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutToCustomer";
        this.domain.outToCustomerInfo = {};
        this.domain.outToCustomerInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDateDetailed(this.domain.dateOfExpectedReturn) : null;
        this.domain.outToCustomerInfo.sendNotifToProgram = (this.domain.gtSetup && this.domain.gtSetup.sendProgramNotification == 'T') ? true : false;
        this.domain.outToCustomerInfo.dateSent = dateToFrmtDateDetailed(this.domain.transactionDate);
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.infoDrillDownCustomerType = INFO_DRILLDOWN_TYPE.CUSTOMER;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.treeHelper = new TipTreeListHelper(this.angularDataService, this.domain.treeListContainer, this.domain.treeListGenericName, this.treeListComponent.getTreeListInstance());
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
        this.setEditorConfig();
        this.resetDatesAndScreenData();
    }

    loadTreeList(): void {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.outToCustomerService.getTreeListColumns(this.vari[0]));
    }

    openCustomerFindFormModal (): void {
        showModal('#customerQuery');
        this.customerFindFormComponent.loadComponent().then(component => {
            component.showFindForm('GT', false);
        })
    }

    customerFindFormGridClickOK ( selectedRow: CustomerFindFormEvent ): void {
        hideModal('#customerQuery');
        this.domain.outToCustomerInfo.customer = selectedRow[0].customer;
    }

    openContractFindFormModal(): void {
        showModal('#contractQuery');
        this.contractFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }

    contractFindFormGridClickOK ( rowData: ContractFindFormEvent ): void {
        hideModal('#contractQuery');
        this.domain.outToCustomerInfo.contract = rowData[0].contract;
    }

    openProgramFindFormModal(): void {
        showModal('#programQuery');
        this.programFindFormComponent.loadComponent().then(component => {
            component.showFindForm(null, false);
        })
    }

    programFindFormGridClickOK ( selectedRow: ProgramFindFormEvent ): void {
        hideModal('#programQuery');
        this.domain.outToCustomerInfo.programCode = selectedRow[0].programCode;
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.bindingOptions = {
            "disabled": false
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.checkOutCommentsHtmlEditorComponent, editorConfig);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: InfoDrillDownType): void {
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
