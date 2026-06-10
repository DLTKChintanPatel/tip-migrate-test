'use strict';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxHtmlEditorComponent } from "devextreme-angular";
import * as lodash from 'lodash';
import { GtTransUseInfoObj } from "src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model";
import { RiPoLineItemDTO } from "src/sm_client/app/common/dataservice/domain/riPoLineItemDTO.model";
import { FindFormPoListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormPoListRequestDTO.model";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty, isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { CheckOutTransactionDomain } from "../checkOutTransaction.domain";
import { CheckOutTransactionService } from "../checkOutTransaction.service";
import { CheckOutTransactionCommonController } from "../checkOutTransactionCommon.controller";
import { OutToSupplierService } from "./outToSupplier.service";
import { TipTreeListHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'out-to-supplier',
    templateUrl: './outToSupplier.html',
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
        SupplierFindFormComponent,
        PoNumberFindFormComponent
    ],
})

export class OutToSupplierComponent extends CheckOutTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    supplierMRUValues: string[];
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
        public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService, router: Router) {
        super("OutToSupplier", checkOutTransactionService, domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TO_SUPPLIER_TREE_LIST_CONTAINER;
        this.domain.treeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_TO_SUPPLIER_TREE_LIST_GENERIC_NAME;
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
        this.domain.screenName = "OutToSupplier";
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.infoDrillDownSupplierType = INFO_DRILLDOWN_TYPE.SUPPLIER;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.treeHelper = new TipTreeListHelper(this.angularDataService, this.domain.treeListContainer, this.domain.treeListGenericName, this.treeListComponent.getTreeListInstance());
        this.domain.treeListComponent = this.treeListComponent;
        this.setDefaultOutToSupplierInfo();
        this.loadTreeList();
        this.setEditorConfig();
        this.resetDatesAndScreenData();
    }

    setDefaultOutToSupplierInfo(): void {
        this.domain.supplierName = null;
        this.domain.outToSupplierInfo = {};
        this.domain.outToSupplierInfo.dateSent = dateToFrmtDateDetailed(this.domain.transactionDate);
        this.domain.outToSupplierInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDateDetailed(this.domain.dateOfExpectedReturn) : null;
        this.domain.outToSupplierInfo.poReleaseNum = 0;
    }

    loadTreeList(): void {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.outToSupplierService.getTreeListColumns(this.vari[0]));
    }

    openSupplierFindFormModal(): void {
        showModal('#supplierQuery');
        let params: any = {
            "mfgOnly": (this.domain.gtSetup && this.domain.gtSetup.toolMfgOnly == 'T') ? true : false
        };
        this.supplierFindFormComponent.loadComponent().then(component => {
            component.showFindForm(this, null);
        })
    }

    supplierFindFormGridClickOK(selectedRows: SupplierFindFormEvent): void {
        if (selectedRows != null) {
            this.domain.outToSupplierInfo.supplier = selectedRows[0].supplierNumber;
            this.domain.supplierName = selectedRows[0].vName;
            this.updateSiteCode();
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
        let siteCode: string = this.domain.outToSupplierInfo.siteCode;
        if (this.domain.outToSupplierInfo.supplier) {
            let params: SupplierNameRequestDTO = {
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
        let params: FindFormPoListRequestDTO = {
            "poNumber":     this.domain.outToSupplierInfo.poNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.outToSupplierService.getPoNumberList( params ).subscribe( data => {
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

    showInfoDrilldownFrom(fieldData: string, caption: string, type: InfoDrillDownType, fieldData2: string): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.infoDrillDownComponent.loadComponent().then(component => {
                component.showInfoDrilldown(caption, params);
            })
        }
    }
}
