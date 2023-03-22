import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmCommodityService } from "./smCommodity.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';

@Component({
    selector: 'sm-commodity',
    template: '',
    // templateUrl: './smCommodity.html'
})
export class SmCommodityComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smCommodityGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smCommodityGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smCommodityGridConfig: TipGridConfig<any>;
    smCommodityGridHelper: GridHelper;
    smCommodityGridData: any[];
    smRowData: any;
    stateName: any;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmCommodityViewOnly: boolean;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild('smCommodityGrid') smCommodityGrid: GridComponent;
    
    constructor(public smCommodityService: SmCommodityService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smCommodity", domain, tipSharedService, notificationService, supplierMasterService);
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