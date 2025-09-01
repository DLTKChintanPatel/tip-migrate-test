// LINT_TAG 35070666654FB5217F20B7E93FE4E0CA7885FC24754104D527A51B256BA2EBE3
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { WorkShiftCommonController} from "../workShiftCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { WorkShiftDomain} from "../workShift.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { WorkShiftQueryService} from "./workShiftQuery.service";
import { WorkShiftListRequestDTO} from "src/sm_client/app/common/dataservice/dto/workShiftListRequestDTO.model";

@Component({
    selector: 'work-shift-query',
    templateUrl: './workShiftQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],})

export class WorkShiftQuery extends WorkShiftCommonController implements OnInit, OnDestroy{
	workShiftQueryService: WorkShiftQueryService;
	angularDataService: AngularDataService;
	domain: WorkShiftDomain;
	messageDialogBoxService: MessageDialogBoxService;
	vari: any[];

	constructor(workShiftQueryService: WorkShiftQueryService, angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, workShiftDomain: WorkShiftDomain, messageDialogBoxService: MessageDialogBoxService, private router: Router) {
		super("programCodeQuery", angularDataService, navigationService, workShiftDomain, messageDialogBoxService, tipSharedService);
		this.workShiftQueryService = workShiftQueryService;
		this.domain = workShiftDomain;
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

    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.active = true;
        this.domain.userData = {
            usingChildren: false
        };
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info('queryData');
        let params: WorkShiftListRequestDTO = {
            workShift: this.domain.userData.workShift,
            workShiftDesc: this.domain.userData.workShiftDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.userData.usingChildren
        };
        this.workShiftQueryService.getWorkShiftList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info('workShiftList: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.workShiftList;
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
					this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.workshift.workshiftlist')]));
                }
            });
    }

}
