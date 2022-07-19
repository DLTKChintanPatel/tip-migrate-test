'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import { CaEscalationQueryService } from './caEscalationQuery.service';
import {CaEscalationDomain} from '../caEscalation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import lodash from 'lodash';
import { CaType } from './../../../../../../common/dataservice/domain/caType.model';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd, frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
import { CorrectiveActionFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component';

@Component({
	selector: 'ca-escalation-query',
	templateUrl: './caEscalationQuery.html'
  })
export class CaEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    dataService: DataService;
    vari: any[];
    domain: CaEscalationDomain;
    uiRouter: UIRouter;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(CorrectiveActionFindFormComponent) correctiveActionFindFormComponent: CorrectiveActionFindFormComponent;
    caNumberMRUValues: any;

    constructor(private caEscalationQueryService: CaEscalationQueryService, dataService: DataService, 
        caEscalationDomain: CaEscalationDomain, private messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caEscalationQuery", dataService, uiRouter, caEscalationDomain, tipSharedService);
        
        this.dataService = dataService;
        this.domain = caEscalationDomain;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.domain.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
        this.caNumberMRUValues = this.dataService.getMRUList("caNumberMRU");
    }

    ngOnInit(): void {
        super.onInit();
        this.getCaTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getfullDescription(item: CaType) {
        return item.type + (item.typeDesc ? ' - ' + item.typeDesc : "");
    }

    getCaTypeList() {
        if (!lodash.get(this.domain, 'caTypeList.length')) {
            let request = {
                "businessUnit": this.userData.businessUnit
            };
            this.caEscalationQueryService.getCaTypeCurrentList(request)
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.uiRouter.stateService.go('error', { "data": data.message });
                    } else {
                        this.domain.caTypeList = data.caTypeList ? data.caTypeList : [];
                    }
                });
        }
    }

    queryData(){
        if (!this.domain.queryData.selectedStatus) {
            let warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (this.domain.queryData.canumber) {
            this.dataService.addMRUEntry('caNumberMRU', this.domain.queryData.canumber);
        }
        let params = {
            "selectedCaType":      this.domain.queryData.caType ? this.domain.queryData.caType : null,
            "canumber":            this.domain.queryData.canumber ? this.domain.queryData.canumber : null,
            "nextEscDate":         this.domain.queryData.nextEscDate ? dateToFrmtDate(this.domain.queryData.nextEscDate) : null,
            "businessUnit":        this.userData.businessUnit,
            "selectedNcStatus":    this.domain.queryData.selectedStatus,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };
        this.caEscalationQueryService.getCaListForEsca(params)
            .subscribe( data => {
                $log.info( 'caEscalationList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.caList;
                    this.domain.originalGridData.forEach(item => {
                        item.caFlwActionDue = dateToFrmtDateYyyyMmDd(item.caFlwActionDue);
                        item.caDateReq = dateToFrmtDateYyyyMmDd(item.caDateReq);
                        item.caExtension = dateToFrmtDateYyyyMmDd(item.caExtension);
                        item.customerDueDate = dateToFrmtDateYyyyMmDd(item.customerDueDate);
                        item.nextEscDate = dateToFrmtDateYyyyMmDd(item.nextEscDate);
                    });
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    selectAllOpenStatus() {
        if (!this.domain.allOpenStatusSelected) {
            this.domain.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
            this.domain.allOpenStatusSelected = true;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.allOpenStatusSelected = false;
        }
    }

    openCaFindForm() {
        this.correctiveActionFindFormComponent.showFindForm();
     }

     
     findFormOkClicked(rows) {
        this.domain.queryData.canumber = rows[0].canumber;
     }
}
