'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ProgramCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ProgramToNotificationRelationDomain } from '../programToNotificationRelation.domain';
import { ProgramToNotificationRelationService } from '../programToNotificationRelation.svc';
import { ProgramToNotificationRelationCommonController } from '../programToNotificationRelationCommon.controller';
import { ProgramToNotificationRelationQueryService } from './programToNotificationRelationQuery.svc';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector:    'program-to-notification-relation-query',
	templateUrl: './programToNotificationRelationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    ProgramFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    CapitalizeDirective
  ]
})
export class ProgramToNotificationRelationQueryComponent extends ProgramToNotificationRelationCommonController implements OnInit, OnDestroy {
    programFindFormComponent = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindFormComponent.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    programToNotificationRelationQueryService: ProgramToNotificationRelationQueryService;
    
    constructor(programToNotificationRelationQueryService: ProgramToNotificationRelationQueryService, programToNotificationRelationDomain: ProgramToNotificationRelationDomain, programToNotificationRelationService: ProgramToNotificationRelationService, tipSharedService: TipSharedService, router: Router) {
        super('programToNotificationRelationQuery', programToNotificationRelationDomain, programToNotificationRelationService, tipSharedService, router);
        this.programToNotificationRelationQueryService = programToNotificationRelationQueryService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryProgram() {
        let params: ProgramCodeListRequestDTO = {
            "programCode":  this.domain.queryData.programCode,
            "programDesc":  this.domain.queryData.programDesc,
            "businessUnit": this.userData.businessUnit,
        };
        this.programToNotificationRelationQueryService.getProgramCodeList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('ProgramList: ', data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.programCodes;
                    this.domain.currentSelectedRecord = null;
                    this.domain.currentRecordIndex = -1;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openProgramFindForm () {
        this.programFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    programFindFormGridClickOK (selectedRow: GProgramCode[]) {
        this.domain.queryData.programCode = selectedRow[0].programCode;
    }
}// Missing CommonModule export
