'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CaEscalationQueryService } from './caEscalationQuery.service';
import {CaEscalationDomain} from '../caEscalation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { CaType } from './src/sm_client/app/common/dataservice/domain/caType.model';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { CorrectiveActionFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'ca-escalation-query',
	templateUrl: './caEscalationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule,
        TipDateFieldModule
    ],
    
  })
export class CaEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    vari: any[];
    domain: CaEscalationDomain;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(CorrectiveActionFindFormComponent) correctiveActionFindFormComponent: CorrectiveActionFindFormComponent;
    caNumberMRUValues: any;

    constructor(private caEscalationQueryService: CaEscalationQueryService, 
        caEscalationDomain: CaEscalationDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("caEscalationQuery",  tipSharedService.angularDataService, navigationService, caEscalationDomain, tipSharedService);
        
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = caEscalationDomain;
        this.vari = this.angularDataService.languageObject;
        this.domain.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
    }

    ngOnInit(): void {
        super.onInit();
        this.getCaTypeList();
        this.caNumberMRUValues = this.angularDataService.getMRUList("caNumberMRU");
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
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
            this.angularDataService.addMRUEntry('caNumberMRU', this.domain.queryData.canumber);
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
                // TODO: Fix hlog usage - $log.info( 'caEscalationList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.caList;
                    this.prepareDateFieldsForUi();
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    prepareDateFieldsForUi() {
        this.domain.originalGridData.forEach(record => {
            this.domain.dateFields.forEach(dateField => {
                record[dateField] = dateToFrmtDateYyyyMmDd(record[dateField]);
            });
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
