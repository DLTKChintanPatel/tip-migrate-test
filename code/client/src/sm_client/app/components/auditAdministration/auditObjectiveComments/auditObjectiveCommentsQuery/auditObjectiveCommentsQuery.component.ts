// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AuditObjectiveCommentsQueryService } from './auditObjectiveCommentsQuery.service';
import { AuditObjectiveCommentsDomain } from '../auditObjectiveComments.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AmObjectiveCommentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amObjectiveCommentsRequestDTO.model';
// TODO: Fix hlog import - import $log from "hlog";
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
    selector: 'audit-objective-comments-query',
    templateUrl: './auditObjectiveCommentsQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
})
export class AuditObjectiveCommentsQuery extends BaseComponentController implements OnInit, OnDestroy {
    auditObjectiveCommentsQueryService: AuditObjectiveCommentsQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AuditObjectiveCommentsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(auditObjectiveCommentsQueryService: AuditObjectiveCommentsQueryService, angularDataService: AngularDataService,
        auditObjectiveCommentsDomain: AuditObjectiveCommentsDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("auditObjectiveCommentsQuery", angularDataService, navigationService, auditObjectiveCommentsDomain, tipSharedService);

        this.auditObjectiveCommentsQueryService = auditObjectiveCommentsQueryService;
        this.angularDataService = angularDataService;
        this.domain = auditObjectiveCommentsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        let params: AmObjectiveCommentsRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.description = this.domain.queryData.descQuery;
        params.rStatus = this.domain.queryData.active == true ? "A" : "I",
            params.queryLbu = this.domain.queryData.usingChildren;

        this.auditObjectiveCommentsQueryService.getObjectiveComments(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getObjectiveComments results: ", data);
            if (data?.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data?.objectiveComments || [];
                if (this.domain.originalGridData && this.domain.originalGridData.length) {
                    this.domain.originalGridData.forEach(data => {
                        data.dateModified = dateToFrmtDateDetailed(data.dateModified);
                    });
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                } else {
                    this.domain.currentRecordIndex = -1;
                }
                if (data?.maxExceeded) {
                    let warningMessage = this.vari[0].RESULT_EXCEEDED_MAX_RECORD_COUNT;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}
