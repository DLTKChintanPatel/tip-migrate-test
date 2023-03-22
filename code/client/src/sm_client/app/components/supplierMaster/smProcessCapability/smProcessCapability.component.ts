import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmProcessCapabilityService } from "./smProcessCapability.service";
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

@Component({
    selector: 'sm-process-capability',
    template: '',
    // templateUrl: './smProcessCapability.html'
})
export class SmProcessCapabilityComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smProcessCapabilityGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smProcessCapabilityGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smProcessCapabilityGridConfig: TipGridConfig<any>;
    smProcessCapabilityGridHelper: GridHelper;
    smProcessCapabilityGridData: any[];
    processCodesSelectGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    processCodesSelectGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    processCodesSelectGridConfig: TipGridConfig<any>;
    processCodesSelectGridHelper: GridHelper;
    processCodesSelectGridData: any[];
    smRowData: any;
    stateName: any;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmProcessViewOnly: boolean;
    @ViewChild("commentAttachment") commentAttachment: TipAttachmentBarComponent;
    @ViewChild("commentEditor") commentEditor: DxHtmlEditorComponent;
    @ViewChild('smProcessCapabilityGrid') smProcessCapabilityGrid: GridComponent;
    @ViewChild('processCodesSelecttGrid') processCodesSelect: GridComponent;
    
    constructor(public smProcessCapabilityService: SmProcessCapabilityService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smProcessCapability", domain, tipSharedService, notificationService, supplierMasterService);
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