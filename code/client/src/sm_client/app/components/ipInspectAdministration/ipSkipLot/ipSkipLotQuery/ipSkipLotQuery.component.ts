// LINT_TAG 8943A3AF656C8733B40C23203E0156D8DFF45A6086010C607BDBD001618CE050
'use strict';
import $log from 'hlog';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { Component, OnInit, OnDestroy, Inject, ViewChild } from '@angular/core';
import angular from 'angular';
import { FindFormParams, IpSkipLotCommonController } from '../ipSkipLotCommon.controller';
import BaseComponentController from '../../../baseComponent.controller';
import { IpSkipLotDomain } from '../ipSkipLot.domain';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { UIRouter } from '@uirouter/core';
import MessageDialogBoxController from '../../../messageDialogBox/messageDialogBox.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpSkipLotService } from '../ipSkipLot.service';
import { IpSkipLotListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSkipLotListRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from '../../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from '../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { IpSkipLotQueryService } from './ipSkipLotQuery.service';
import lodash from 'lodash';

@Component({
    selector: 'ip-skip-lot-query',
    templateUrl: './ipSkipLotQuery.html'
})
export class IpSkipLotQuery extends IpSkipLotCommonController implements OnInit, OnDestroy {
    dataService: DataService;
    domain: IpSkipLotDomain;
    partNumberMRUValues: any;
    ipSkipLotQueryService: IpSkipLotQueryService;
    partNumberFindFormComponent= new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    operationFindFormComponent= new LazyLoadedChildHelper<OperationFindFormComponent>();;
    partGroupFindFormComponent= new LazyLoadedChildHelper<PartGroupFindFormComponent>();;
    angularDataService: AngularDataService;

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormComponentInit(e: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(e);
    }

    @ViewChild(OperationFindFormComponent) set operationFindFormComponentInit(e: OperationFindFormComponent) {
        this.operationFindFormComponent.componentSetter(e);
    }

    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormComponentInit(e: PartGroupFindFormComponent) {
        this.partGroupFindFormComponent.componentSetter(e);
    }

    constructor(ipSkipLotQueryService: IpSkipLotQueryService, dataService: DataService, ipSkipLotDomain: IpSkipLotDomain, uiRouter: UIRouter,
        private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService,
        private ipSkipLotService: IpSkipLotService, @Inject('$rootScope') rootScope: any) {
        super("ipSkipLotQuery", dataService, uiRouter, ipSkipLotDomain, tipSharedService);
        this.dataService = dataService;
        this.domain = ipSkipLotDomain;
        this.ipSkipLotQueryService = ipSkipLotQueryService;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
    }

    ngOnInit(): void {
        super.onInit();
        // this.domain.clear();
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
            params[fieldName] = this.dateToFrmtDate(this.domain.queryData[fieldName]);
        });

        upperCaseFields.forEach(fieldName => {
            params[fieldName] = isNullOrEmpty(this.domain.queryData[fieldName]) ? null : this.domain.queryData[fieldName].toUpperCase();
        });

        if (params.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', params.partNumber);
        }

        this.ipSkipLotQueryService.getIpSkipLotList(params)
            .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partNumber = rowData[0].partNumber;
        }
    }

    openOperationFindForm() {
        this.operationFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    selectOperationFind(selectRow: OperationFindFormEvent) {
        if (selectRow && selectRow.length > 0) {
            this.domain.queryData.operationCode = selectRow[0].operationCode;
        }
    }

    openPartGroupFindForm() {
        this.partGroupFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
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
