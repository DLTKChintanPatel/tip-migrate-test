import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GageRRAppraiserService } from "./gageRRAppraiser.service";
import { GageRRCommonController } from "../../gageRRCommon.controller";
import { GageRRDomain } from "../../gageRR.domain";
import { GageRRDetailsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gageRRDetailsRequestDTO.model";
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { GtRrDetailsResultsDTO } from "src/sm_client/app/common/dataservice/dto/gtRrDetailsResultsDTO.model";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import * as lodash from 'lodash';
import { StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";

@Component({
    selector: 'gage-rr-appraiser',
    templateUrl: './gageRRAppraiser.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        LoginIdFindFormComponent,
        PartNumberFindFormComponent
    ],
})

export class GageRRAppraiser extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRAppraiserService: GageRRAppraiserService;
    angularDataService: AngularDataService;
    domain: GageRRDomain;
    dialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    idx: number;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    constructor(gageRRAppraiserService: GageRRAppraiserService, angularDataService: AngularDataService, gageRRDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router,
                private cdr: ChangeDetectorRef) {
        super("gageRRAppraiser", angularDataService, navigationService, gageRRDomain, tipSharedService, router);
        this.gageRRAppraiserService = gageRRAppraiserService;
        this.angularDataService = angularDataService;
        this.domain = gageRRDomain;
        this.dialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, (event) => {
            this.loadDetails();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, (event) => {
            this.cdr.detectChanges();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, (event) => {
            this.cdr.detectChanges();
        });

        $(document).on('wheel', 'input[type=number]', function (e) {
            return false;
        });

        $(document).on('keydown', 'input[type=number]', function (e) {
            if (e.keyCode === 38 || e.keyCode === 40) {
                e.preventDefault();
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.domain.recordCreationInProcess && this.domain.currentSelectedRecord) {
            this.loadDetails();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadDetails() {
        let params:GageRRDetailsRequestDTO = {};
        params.businessUnit = this.domain.currentSelectedRecord.businessUnit;
        params.gtrrsn = this.domain.currentSelectedRecord.gtrrsn;
        let self = this;
        this.gageRRAppraiserService.getGageRrDetailsResults(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getGageRrDetailsResults", data);
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.dialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.details = data.details;
                self.domain.origDetails = lodash.cloneDeep(self.domain.details);
                self.cdr.detectChanges();
            }
        });
    }

    computeTrialAvg(trial) {
        let cnt = 0;
        let total = 0;
        let fname = '';
        for (let i = 1; i <= 10; i++) {
            fname = 'test' + i;
            if (typeof trial[fname] != 'undefined' && trial[fname] != null ) {
                cnt++;
                total += trial[fname];
            }
        }
        trial.xbar = +(total / cnt).toFixed(6);
    }

    computeColVals(detail, cname) {
        let max = null;
        let min = null;
        let cnt = 0;
        let total = 0;
        let val;
        let suff = cname.substring(4);
        let aname = 'avg' + suff;
        let rname = 'range' + suff;
        for (let i = 0; i < 3; i++) {
            if (typeof detail.trial[i][cname] != 'undefined' && detail.trial[i][cname] != null) {
                val = detail.trial[i][cname];
                cnt++;
                total += val;
                if (val > max || max == null) {
                    max = val;
                }
                if (val < min || min == null) {
                    min = val;
                }
            }
        }
        if ( cnt > 0) {
            detail[aname] = +(total / cnt).toFixed(6);
            detail[rname] = +(max - min).toFixed(6);
        } else {
            detail[aname] = null;
            detail[rname] = null;
        }
    }

    computeDetailVals(detail) {
        let cnt = 0;
        let total = 0;
        let fname = '';
        for (let i = 1; i <= 10; i++) {
            fname = 'avg' + i;
            if (typeof detail[fname] != 'undefined' && detail[fname] != null) {
                cnt++;
                total += detail[fname];
            }
        }
        detail.xbar = +(total / cnt).toFixed(6);

        cnt = 0;
        total = 0;
        for (let i = 1; i <= 10; i++) {
            fname = 'range' + i;
            if (typeof detail[fname] != 'undefined' && detail[fname] != null) {
                cnt++;
                total += detail[fname];
            }
        }
        detail.rbar = +(total / cnt).toFixed(6);
    }

    testChanged(arr) {
        // TODO: Fix hlog usage - $log.info("testChanged:", arr);
        // recompute visible
        let detail = this.domain.details[arr[0]];
        let trial = detail.trial[arr[1]];
        let cname = arr[2];
        this.computeTrialAvg(trial);
        this.computeColVals(detail, cname);
        this.computeDetailVals(detail);
        this.markChanged();
    }

    openLoginFindForm(idx: number) {
        this.idx = idx;
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(selectedRowData: GtRrDetailsResultsDTO) {
        if (selectedRowData && selectedRowData[0].loginId) {
            this.domain.details[this.idx].loginid = selectedRowData[0].loginId;
            this.markChanged();
        }
    }

    openPartNumberFindForm(idx: number) {
        this.idx = idx;
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    partNumberFindFormGridClickOK (row: PartNumberFindFormEvent) {
        if (row && row[0].partNumber) {
            this.domain.details[this.idx].partNumber = row[0].partNumber;
            this.markChanged();
        }
    }

    cleanup(eventType, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.dataChanged && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}// Missing CommonModule export
