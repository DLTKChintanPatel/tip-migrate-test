import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmPartCertificationService } from "./smPartCertification.service";
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

@Component({
    selector: 'sm-part-certification',
    template: '',
    // templateUrl: './smPartCertification.html'
})
export class SmPartCertificationComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smPartCertificationGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smPartCertificationGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smPartCertificationGridConfig: TipGridConfig<any>;
    smPartCertificationGridHelper: GridHelper;
    smPartCertificationGridData: any[];
    partListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    partListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    partListGridConfig: TipGridConfig<any>;
    partListGridHelper: GridHelper;
    partListGridData: any[];
    smRowData: any;
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmPartCertiViewOnly: boolean;
    @ViewChild("commentAttachment") commentAttachment: TipAttachmentBarComponent;
    @ViewChild("commentEditor") commentEditor: DxHtmlEditorComponent;
    @ViewChild('smPartCertificationGrid') smPartCertificationGrid: GridComponent;
    @ViewChild('partListGrid') partList: GridComponent;
    
    constructor(public smPartCertificationService: SmPartCertificationService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smPartCertification", domain, tipSharedService, notificationService, supplierMasterService);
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