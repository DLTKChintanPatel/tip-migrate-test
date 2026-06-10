'use strict';
import BaseComponentController from '../../../baseComponent.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AssetTransactionFormViewService } from './assetTransactionFormView.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetTransactionDomain } from '../assetTransaction.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { AssetTransactionService } from '../assetTransaction.service';
import * as lodash from 'lodash';
import { showModal } from '../../../../utils/htmlComponentUtils';
import { AssetTransactionComponent } from '../assetTransaction.component';
import { dateToFrmtDate, frmtDateToDate } from '../../../../utils/dateUtils';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { setHtmlConfigToComponent, getDefaultHtmlEditorConfig, removeFontOnPasteFromHtml} from '../../../../utils/dxUtils/dxHtmlUtils';
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
@Component({
	selector: 'asset-transaction-form-view',
    templateUrl: './assetTransactionFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        FormsModule,
        CustomerFindFormComponent,
        WorkOrderFindFormComponent,
        TipInfoDrilldownComponent
    ],})
export class AssetTransactionFormViewComponent extends BaseComponentController implements OnInit, OnDestroy {
    fromState: any;
    assetTransactionFormViewService: AssetTransactionFormViewService;
    assetTransactionService: AssetTransactionService;
    domain: AssetTransactionDomain;
    warningMessOkClickAction: any;
    isScreenReadOnly: boolean;
    record: any;
    angularDataService: AngularDataService;
    tipSharedService: TipSharedService;
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    customerNumberMRUValues: string[];
    inCommentsUpdated: any;
    outCommentsUpdated: any;
    inComments: any;
    outComments: any;
    assetTransactionComponent: AssetTransactionComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent : CustomerFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent: WorkOrderFindFormComponent;
    @ViewChild('outCommentsEditor') outCommentsEditor: DxHtmlEditorComponent;
    @ViewChild('inCommentsEditor') inCommentsEditor: DxHtmlEditorComponent;
    @ViewChild('updateCommentsEditor') updateCommentsEditor: DxHtmlEditorComponent;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    resultEditor: any;
    updateCommentsHeader: any;
    fromInComments: any;
    updateComments: string;

    constructor(assetTransactionFormViewService: AssetTransactionFormViewService, angularDataService: AngularDataService, assetTransactionDomain: AssetTransactionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, assetTransactionService: AssetTransactionService, assetTransactionComponent: AssetTransactionComponent, private route: ActivatedRoute, router: Router){
        super("assetTransactionformview", angularDataService, navigationService, assetTransactionDomain, tipSharedService, router);
        this.fromState = this.route.snapshot.params;
        this.assetTransactionFormViewService = assetTransactionFormViewService;
        this.assetTransactionService = assetTransactionService;
        this.domain = assetTransactionDomain;
        this.angularDataService = angularDataService;
        this.tipSharedService = tipSharedService;
        this.assetTransactionComponent = assetTransactionComponent;
        this.warningMessOkClickAction = null;
        this.userData = this.angularDataService.getUser().getUserData();
        if(this.userData.gtData?.gtPwadmin && this.userData.gtData?.gtAccessMap){
            this.isScreenReadOnly = this.userData.gtData.gtPwadmin.allowEditViewTransaction == "F" ||
                            this.userData.gtData.gtAccessMap.GTfrmViewToolGTTransactions233.accessType == "V";
        }
        
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.updateDateFormatsToJSFormat(this);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        }

        if (this.userData.restrictCustomer) {
            this.record.customerName = this.userData.restrictCustomer;
        }
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        let self = this;
        this.loadMemoTexts(this);

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            self.record = lodash.cloneDeep(self.domain.currentSelectedRecord);
            self.updateFields(self);
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (self.record.toolNum && self.record.toolNum != "") {
                self.updateDateToFrmtDate(self);
                let params = {
                    "gtTransRecordDTO":   self.record,
                    "inCommentsUpdated":  self.inCommentsUpdated,
                    "outCommentsUpdated": self.outCommentsUpdated,
                    "inComments":         self.inComments,
                    "outComments":        self.outComments,
                    "businessUnit":       self.userData.businessUnit
                };
                self.assetTransactionComponent.saveData(params);
            } else {
                self.warningMessage = self.lang().PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI; //ENTER_CATEGORY_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        this.doFocus("toolNum");
                    }, 500);
                };
                showModal('#warningMessAssetTransactionFormView');
            }
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            self.record = lodash.cloneDeep(self.domain.currentSelectedRecord);
            self.updateFields(self);
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
            self.clearComments();
        });
       
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            self.record = lodash.cloneDeep(self.domain.currentSelectedRecord);
            self.updateFields(self);
        });

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setEditorConfigForComments(this.outCommentsEditor);
        this.setEditorConfigForComments(this.inCommentsEditor);
        this.setEditorConfigForComments(this.updateCommentsEditor);
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }

    updateDateFormatsToJSFormat(selfRef) {
        selfRef.record.outDate = frmtDateToDate(selfRef.record.outDate);
        selfRef.record.inDate = frmtDateToDate(selfRef.record.inDate);
        selfRef.record.contractAuthDate = frmtDateToDate(selfRef.record.contractAuthDate);
        selfRef.record.contractDate = frmtDateToDate(selfRef.record.contractDate);
        selfRef.record.dueDate = frmtDateToDate(selfRef.record.dueDate);
    }

    openWorkOrderFindForm() {
        if (!this.isScreenReadOnly && this.record.gtStatusCode === 'OE') {
            this.workOrderFindFormComponent.showFindForm();
        }
    }
    workOrderFindFormOkClicked(rowData: WorkOrderFindFormEvent) {
        this.record.workOrder = rowData.workOrder;
        this.angularDataService.addMRUEntry("workOrderMRU", rowData.workOrder);
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.domain.recordIsEdited();
    }

    openCustomerFind() {
        if (!this.domain.screenIsViewOnly) {
            this.customerFindFormComponent.showFindForm();
        }
    }

    customerFindFormGridClickOK(rows) {
        //angular.element('#customerQuery').modal('hide');
        if (rows.length > 0) {
            this.record.customerName = rows[0].customer;
            this.domain.recordIsEdited();
        }
    }

    updateCheckInOutMemo(fromInComment) {
        this.updateCommentsHeader = fromInComment ? this.lang().ADDITIONAL_CHECK_IN_COMMENTS :
            this.lang().ADDITIONAL_CHECK_OUT_COMMENTS;
        this.fromInComments = fromInComment;
        this.updateComments = '';
        showModal('#updateCommentsModal');
    }

    updateCommentsModalOkClicked() {
        if (this.updateComments && this.updateComments != '') {
            if (this.fromInComments) {
                this.inCommentsUpdated = true;
                this.inComments += this.updateComments;
            } else {
                this.outCommentsUpdated = true;
                this.outComments += this.updateComments;
            }
            this.domain.recordEdited = true;
        }
    }

    loadMemoTexts(self) {
        this.inCommentsUpdated = false;
        this.outCommentsUpdated = false;
        self.clearComments(self);

        if (self.record.inMtsn && self.record.inMtsn > 0) {
            self.getMemoInOutTexts(self, self.record.inMtsn, true);
        }
        if (self.record.outMtsn && self.record.outMtsn > 0) {
            self.getMemoInOutTexts(self, self.record.outMtsn, false);
        }
    }

    getMemoInOutTexts(self, mtsn, isFRomIn) {
        let memoTextDto: MemoRequestDTO = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        this.angularDataService.getMemoText(memoTextDto).pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                self.warningMessage = data.message;    
                showModal('#warningMessAssetTransactionFormView');
            }

            if (isFRomIn) {
                self.inComments = data.memoHtml ? data.memoHtml : '';
            } else {
                self.outComments = data.memoHtml ? data.memoHtml : '';
            }
        });
    }

    updateFields(self) {
        self.updateDateFormatsToJSFormat(self);
        self.loadMemoTexts(self);
    }

    clearComments(self?) {
        self.inComments = '';
        self.outComments = '';
        self.updateComments = '';
    }

    updateDateToFrmtDate(selfRef) {
        selfRef.record.outDate = dateToFrmtDate(selfRef.record.outDate);
        selfRef.record.inDate = dateToFrmtDate(selfRef.record.inDate);
        selfRef.record.contractAuthDate = dateToFrmtDate(selfRef.record.contractAuthDate);
        selfRef.record.contractDate = dateToFrmtDate(selfRef.record.contractDate);
        selfRef.record.dueDate = dateToFrmtDate(selfRef.record.dueDate);
    }

    setEditorConfigForComments(component: DxHtmlEditorComponent): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(component, editorConfig);
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, caption, drilldownType);
        });
    }

}

