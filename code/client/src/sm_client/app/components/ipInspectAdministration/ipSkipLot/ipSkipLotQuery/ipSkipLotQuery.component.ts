'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IpSkipLotCommonController } from '../ipSkipLotCommon.controller';
import { IpSkipLotDomain } from '../ipSkipLot.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpSkipLotListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSkipLotListRequestDTO.model';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { IpSkipLotQueryService } from './ipSkipLotQuery.service';
import * as lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'ip-skip-lot-query',
    templateUrl: './ipSkipLotQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        PartNumberFindFormComponent,
        OperationFindFormComponent,
        PartGroupFindFormComponent
    ],
})
export class IpSkipLotQuery extends IpSkipLotCommonController implements OnInit, OnDestroy {
    domain: IpSkipLotDomain;
    partNumberMRUValues: string[];
    ipSkipLotQueryService: IpSkipLotQueryService;
    partNumberFindFormComponent= new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    operationFindFormComponent= new LazyLoadedChildHelper<OperationFindFormComponent>();;
    partGroupFindFormComponent= new LazyLoadedChildHelper<PartGroupFindFormComponent>();;
    angularDataService: AngularDataService;
    operationFindFormParams: {};

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormComponentInit(e: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(e);
    }

    @ViewChild(OperationFindFormComponent) set operationFindFormComponentInit(e: OperationFindFormComponent) {
        this.operationFindFormComponent.componentSetter(e);
    }

    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormComponentInit(e: PartGroupFindFormComponent) {
        this.partGroupFindFormComponent.componentSetter(e);
    }

    constructor(ipSkipLotQueryService: IpSkipLotQueryService, ipSkipLotDomain: IpSkipLotDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("ipSkipLotQuery", ipSkipLotDomain, tipSharedService, router);
        this.domain = ipSkipLotDomain;
        this.ipSkipLotQueryService = ipSkipLotQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.partNumberMRUValues = tipSharedService.angularDataService.getMRUList("partNumberMRU");
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.active = true;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.active = true;
        this.domain.queryData = {};
    }

    querySkipLotList() {
        let params: IpSkipLotListRequestDTO = {
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
        };

        let numFields = [ 'lotsSkipped', 'qualLotsReq', 'overrideDays', 'currentSkipped', 'qualLotsCompl' ];
        let dateFields = [ 'lastSkipDate', 'lastInspection' ];
        let upperCaseFields = [ 'partNumber', 'operationCode', 'partRevision', 'partGroup' ];

        numFields.forEach(fieldName => {
            params[fieldName] = this.domain.queryData[fieldName];
        });

        dateFields.forEach(fieldName => {
            params[fieldName] = dateToFrmtDate(this.domain.queryData[fieldName]);
        });

        upperCaseFields.forEach(fieldName => {
            params[fieldName] = isNullOrEmpty(this.domain.queryData[fieldName]) ? null : this.domain.queryData[fieldName].toUpperCase();
        });

        if (params.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', params.partNumber);
        }

        this.ipSkipLotQueryService.getIpSkipLotList(params)
            .subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.firstLoad = true;
                this.domain.originalGridData = data.ipSkipLotList;
                this.domain.currentRecordIndex = null;
                this.domain.currentSelectedRecord = null;

                if (this.domain.originalGridData && this.domain.originalGridData.length == 1) {
                    this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalGridData[0]);
                    this.navToFormViewTab();
                } else {
                    this.navToListTab();
                }
            }
        });
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partNumber = rowData[0].partNumber;
        }
    }

    openOperationFindForm() {
        this.operationFindFormParams = {
            "appliesTo":                [],
            "unsetAll":                 true,
        };
        this.operationFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    selectOperationFind(selectRow: OperationFindFormEvent) {
        if (selectRow && selectRow.length > 0) {
            this.domain.queryData.operationCode = selectRow[0].operationCode;
        }
    }

    openPartGroupFindForm() {
        this.partGroupFindFormComponent.loadComponent().then(component => {
            component.showFindForm(true);
        });
    }

    partGroupFindFormGridClickOK(selectedRow: PartGroupFindFormEvent) {
        if (selectedRow && selectedRow[0].partGroup) {
            this.domain.queryData.partGroup = selectedRow[0].partGroup;
        }
    }

    clearPartGroup() {
        this.domain.queryData.partGroup = "";
    }

    partGroupChanged() {
        this.domain.queryData.partNumber = "";
        this.domain.queryData.operationCode = "";
        this.domain.queryData.partRevision = "";
    }
}
