'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {DepartmentDomain} from "../department.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {DepartmentQueryService} from "./departmentQuery.service";
import {DepartmentCommonController} from "../departmentCommon.controller";
import {CodeMaintenanceDepartmentListRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeMaintenanceDepartmentListRequestDTO.model";
import { Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'department-query',
    templateUrl: './departmentQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        CapitalizeDirective,
        TipTrimSpaceModule
    ]
})

export class DepartmentQuery extends DepartmentCommonController implements OnInit, OnDestroy{
    departmentQueryService: DepartmentQueryService;
    domain: DepartmentDomain;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(departmentQueryService: DepartmentQueryService, angularDataService: AngularDataService, navigationService: NavigationService,
                tipSharedService: TipSharedService, departmentDomain: DepartmentDomain, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("departmentquery", angularDataService, navigationService, departmentDomain, messageDialogBoxService, tipSharedService, router);
        this.departmentQueryService = departmentQueryService;
        this.domain = departmentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery(){
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {
            deptNumber: "",
            deptCode: "",
            deptName: ""
        };
        this.domain.active = true;
        this.domain.includeChild = false;
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : CodeMaintenanceDepartmentListRequestDTO = {
            deptCode: this.domain.queryData.deptCode,
            deptNumber: this.domain.queryData.deptNumber,
            deptName: this.domain.queryData.deptName,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.includeChild
        };
        this.departmentQueryService.getDepartmentList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'departmentList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.departmentList;
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}
