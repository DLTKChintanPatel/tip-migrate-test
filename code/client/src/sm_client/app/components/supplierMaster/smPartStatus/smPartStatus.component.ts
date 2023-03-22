import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmPartStatusService } from "./smPartStatus.service";
import { PartNumberFindFormComponent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';

@Component({
    selector: 'sm-part-status',
    template: '',
    // templateUrl: './smPartStatus.html'
})
export class SmPartStatusComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smPartStatusGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smPartStatusGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smPartStatusGridConfig: TipGridConfig<any>;
    smPartStatusGridHelper: GridHelper;
    smPartStatusGridData: any[];
    smRowData: any;
    stateName: any;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmPartStatusViewOnly: boolean;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    @ViewChild('smPartStatusGrid') smPartStatusGrid: GridComponent;

    constructor(public smPartStatusService: SmPartStatusService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smPartStatus", domain, tipSharedService, notificationService, supplierMasterService);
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