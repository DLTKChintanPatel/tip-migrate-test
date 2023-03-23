import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmQualitativeAnalysisService } from "./smQualitativeAnalysis.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

@Component({
    selector: 'sm-qualitative-analysis',
    template: '',
    // templateUrl: './smQualitativeAnalysis.html'
})
export class SmQualitativeAnalysisComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smQAGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smQAGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smQAGridConfig: TipGridConfig<any>;
    smQAGridHelper: GridHelper;
    smQAGridData: any[];
    smQAAuditGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smQAAuditGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smQAAuditGridConfig: TipGridConfig<any>;
    smQAAuditGridHelper: GridHelper;
    smQAAuditGridData: any[];
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmQualitativeViewOnly: boolean;
    totalScore: number;
    totalWeigh: number;
    @ViewChild("commentAttachment") commentAttachment: TipAttachmentBarComponent;
    @ViewChild('smQAGrid') smQAGrid: GridComponent;
    @ViewChild('smQAAuditGrid') smQAAudit: GridComponent;
    
    constructor(public smQualitativeAnalysisService: SmQualitativeAnalysisService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smQualitativeAnalysis", domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
    }
}