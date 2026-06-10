import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ApprovalGroupDomain } from "../../approvalGroup.domain";
import { ApprovalGroupService } from "../../approvalGroup.service";
import { ApprovalGroupCommonController } from "../../approvalGroupCommon.controller";
import { ApprGrpRelationOverviewService } from "./apprGrpRelationOverview.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { ApprGroupsOverviewDTO } from "src/sm_client/app/common/dataservice/dto/apprGroupsOverviewDTO.model";
import { ApprGroupsRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprGroupsRequestDTO.model";
import { Router } from '@angular/router';

@Component({
    selector: 'appr-grp-relation-overview',
    templateUrl: './apprGrpRelationOverview.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class ApprGrpRelationOverviewComponent extends ApprovalGroupCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    apprGrpRelationOverviewGridData: ApprGroupsOverviewDTO[];
    gridListContainer: string;
    gridListGenericName: string;
    gridListConfig: TipGridConfig<ApprGroupsOverviewDTO>;
    gridHelper: GridHelper;

    @ViewChild(GridComponent) gridComponent: GridComponent;

    constructor(private apprGrpRelationOverviewService: ApprGrpRelationOverviewService,public  domain: ApprovalGroupDomain, tipSharedService: TipSharedService, approvalGroupService: ApprovalGroupService, router: Router) {
        super("apprgrprelationoverview", approvalGroupService, domain, tipSharedService, router);
        
    }
    ngOnInit(): void {
       super.onInit();
       this.onConstructor();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            if (this.domain.currentSelectedRecord) {
                this.loadApprGrpRelationOverviewGridData();
            } 
        })
    }
    ngAfterViewInit(): void {

        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer, this.gridListGenericName, this.gridComponent.getGridInstance());
        this.gridListConfig = this.getListGridConfigs(); 
       
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }

    onConstructor() {
   
        this.userData = this.angularDataService.getUser().getUserData();
        this.apprGrpRelationOverviewGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListGenericName = "gridListGeneric"
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.currentSelectedRecord) {
            this.loadApprGrpRelationOverviewGridData();
        }

    }

    loadApprGrpRelationOverviewGridData() {
        let params: ApprGroupsRequestDTO = {
            "businessUnit":  this.domain.currentSelectedRecord.businessUnit,
            "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
            "queryLbu":      this.domain.usingChildren
        };
        this.apprGrpRelationOverviewService.getApprGrpRelationOverview(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('apprGrpRelationOverviewGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.approvalGroupRelOverview) {
                        this.apprGrpRelationOverviewGridData = data.approvalGroupRelOverview;
                    } else {
                        this.apprGrpRelationOverviewGridData = [];
                    }
                }
            });
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.apprGrpRelationOverviewService.getListGridColumns(this.vari[0]);
        return gridConfig;
    }

}// Missing CommonModule export
