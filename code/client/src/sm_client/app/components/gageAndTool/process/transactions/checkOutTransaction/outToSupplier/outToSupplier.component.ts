// LINT_TAG 86CCFBAAFF8C20B80F937748DF03BC4E52E9A3C72660FCECF559A58ACC28069B
'use strict';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorComponent } from "devextreme-angular";
import dxTreeList from "devextreme/ui/tree_list";
import lodash from "lodash";
import { RiPoLineItemDTO } from "src/sm_client/app/common/dataservice/domain/riPoLineItemDTO.model";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty, isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { CheckOutTransactionDomain, OriginalTreeListDataInterface } from "../checkOutTransaction.domain";
import { CheckOutTransactionService } from "../checkOutTransaction.service";
import { CheckOutTransactionCommonController } from "../checkOutTransactionCommon.controller";
import { OutToSupplierService } from "./outToSupplier.service";

@Component({
    selector: 'out-to-supplier',
    templateUrl: './outToSupplier.html'
})

export class OutToSupplierComponent extends CheckOutTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    supplierMRUValues: string[];
    findFormLoaded: any; /* TODO: type check */
    siteCodeList: string[];
    infoDrillDownSupplierType: INFO_DRILLDOWN_TYPE;
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;

    supplierFindFormComponent = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    poNumberFindFormComponent = new LazyLoadedChildHelper<PoNumberFindFormComponent>();

    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindFormComponent.componentSetter(element);
    }
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindFormComponent.componentSetter(element);
    }

    @ViewChild("checkOutSupplierCommentsContainer") checkOutCommentsHtmlEditorComponent: DxHtmlEditorComponent;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }
    constructor(public checkOutTransactionService: CheckOutTransactionService, public outToSupplierService: OutToSupplierService,
        public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService) {
        super("OutToSupplier", checkOutTransactionService, domain, tipSharedService);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;

        // this.loadAssetStatus();
        // this.domain.header.loginId = this.userData.loginId;
        // this.priorityList = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TO_SUPPLIER_TREE_LIST_CONTAINER;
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
        this.findFormLoaded = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutToSupplier";
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.infoDrillDownSupplierType = INFO_DRILLDOWN_TYPE.SUPPLIER;
        this.domain.treeListComponent = this.treeListComponent;

        this.subscribeToEventQueueService(this.domain, 'DATE_OF_EXPECTED_RETURN', () => {
            this.domain.outToSupplierInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;
        })
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.setDefaultOutToSupplierInfo();
        this.loadTreeList();
        this.setEditorConfig();
    }

    setDefaultOutToSupplierInfo(): void {
        this.domain.supplierName = null;
        this.domain.outToSupplierInfo = {};
        this.domain.outToSupplierInfo.dateSent = dateToFrmtDate(this.domain.transactionDate);
        this.domain.outToSupplierInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;
        this.domain.outToSupplierInfo.poReleaseNum = 0;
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

    loadTreeList(): void {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.outToSupplierService.getTreeListColumns(this.vari[0]));
    }

    saveChanges(): void {
        let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: OriginalTreeListDataInterface = treeList.getNodeByKey(this.currentSelectedRecord.toolNum).data;

        // gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        // gridRow.location = this.currentSelectedRecord.location;

        // gridRow.gtStatusCode = this.currentSelectedRecord.gtStatusCode;
        // gridRow.assetCriticalityCode = this.currentSelectedRecord.assetCriticalityCode;
        // gridRow.priority = this.currentSelectedRecord.priority;
        // gridRow.maintenanceDetailsUpdated = true;
        super.cancelChanges();
    }

    openSupplierFindFormModal(): void {
        // angular.element('#supplierQuery').modal('show');
        showModal('#supplierQuery');
        let params = {
            "mfgOnly": (this.domain.gtSetup && this.domain.gtSetup.toolMfgOnly == 'T') ? true : false
        };
        // openSupplierFindForm(this, params);
        this.supplierFindFormComponent.loadComponent().then(component => {
            component.showFindForm(this, params);
        })
    }

    supplierFindFormGridClickOK(selectedRows: SupplierFindFormEvent): void {
        if (selectedRows != null) {
            this.domain.outToSupplierInfo.supplier = selectedRows[0].supplierNumber;
            this.domain.supplierName = selectedRows[0].vName;
        }
        hideModal('#supplierQuery');
    }

    updateSiteCode(): void {
        this.siteCodeList = [];
        this.domain.supplierName = null;
        if (this.domain.outToSupplierInfo && this.domain.outToSupplierInfo.supplier) {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        // Somehow siteCode was getting cleared on this server request
        let siteCode = this.domain.outToSupplierInfo.siteCode;
        if (this.domain.outToSupplierInfo.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.outToSupplierInfo.supplier
            };
            this.outToSupplierService.getSupplierName(params).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                this.domain.supplierName = data.supplierName;
                // Assign back previous siteCode
                this.domain.outToSupplierInfo.siteCode = siteCode;
                if (this.siteCodeList && this.domain.outToSupplierInfo.siteCode && this.siteCodeList.indexOf(this.domain.outToSupplierInfo.siteCode) < 0) {
                    this.domain.outToSupplierInfo.siteCode = "";
                }
                if (isNullOrUndefined(this.domain.outToSupplierInfo.siteCode)) {
                    this.domain.outToSupplierInfo.siteCode = "";
                }
            });
        } else {
            this.siteCodeList = [];
            this.domain.supplierName = null;
        }
    }

    openPoNumberFindFormModal (): void {
        showModal('#poNumberQuery');
        // openPoNumberFindForm( this );
        this.poNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(this, false);
        })
    }

    poNumberFindFormGridClickOK ( selectedRows: PoNumberFindFormEvent ): void {
        hideModal("#poNumberQuery");
        if (selectedRows && selectedRows[0] && selectedRows[0].poNumber) {
            this.domain.outToSupplierInfo.poNumber = selectedRows[0].poNumber;
            this.domain.outToSupplierInfo.poLineNumber = selectedRows[0].poLine;
            this.domain.outToSupplierInfo.poReleaseNum = selectedRows[0].releaseNum;
            this.domain.outToSupplierInfo.supplier = selectedRows[0].supplier;
            this.updateSiteCode();
        }
    }

    populatePoNumberFields(): void {
        let params = {
            "poNumber":     this.domain.outToSupplierInfo.poNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.outToSupplierService.getPoNumberList( params ).subscribe( data =>{
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                let poNumberListGridData: RiPoLineItemDTO[] = data.poLineItemList;
                if ( lodash.size(poNumberListGridData) > 0 ) {
                    this.domain.outToSupplierInfo.poLineNumber = poNumberListGridData[0].poLine;
                    this.domain.outToSupplierInfo.poReleaseNum = poNumberListGridData[0].releaseNum;
                    this.domain.outToSupplierInfo.supplier = poNumberListGridData[0].supplier;
                    this.updateSiteCode();
                }
            }
        } );
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = !this.domain.bySuppCommentEditable;
        editorConfig.bindingOptions = {
            "value":    this.domain.outToSupplierInfo.commentsText,
            "readOnly": !this.domain.bySuppCommentEditable,
            "disabled": false
        };
        setHtmlConfigToComponent(this.checkOutCommentsHtmlEditorComponent, editorConfig);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: InfoDrillDownType, fieldData2: string): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.findFormLoaded.infoDrillDown = true;
            /* this.timeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0); */
            this.infoDrillDownComponent.loadComponent().then(component => {
                component.showInfoDrilldown(caption, params);
            })
        }
    }
}
