import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiMasterRelationDomain } from '../riMasterRelation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { showModal } from './../../../../utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RiMasterRelationCommonController } from '../riMasterRelationCommon.controller';
import { RiMasterRelationSkipLotService } from './riMasterRelationSkipLot.service';
import { RiFirstRcptSkipLotSampleListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFirstRcptSkipLotSampleListRequestDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RiSkipLotHist } from 'src/sm_client/app/common/dataservice/domain/riSkipLotHist.model';
import { RiMasterRelationService } from '../riMasterRelation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
@Component({
    selector: 'ri-master-relation-skip-lot',
    templateUrl: './riMasterRelationSkipLot.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        FormsModule,
        CommonModule,
        GridComponent,
        TipTrueFalseValueDirective,
        ValidateNumber
    ]
})
export class RiMasterRelationSkipLot extends RiMasterRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    domain: RiMasterRelationDomain;
    navigationService: NavigationService;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild('historyDataGrid') historyDataGrid: GridComponent;
    auditRiMasterRelationSkipLotGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    auditRiMasterRelationSkipLotGridGenericeName: GRID_CONTAINERS_GENERIC_NAMES;
    auditRiMasterRelationListGridHelper: GridHelper;
    skipLotHistoryListGridConfig: TipGridConfig<RiSkipLotHist>;
    skipLotHistoryList: RiSkipLotHist[];

    constructor(private riMasterRelationSkipLotService: RiMasterRelationSkipLotService, riMasterRelationDomain: RiMasterRelationDomain, 
        tipSharedService: TipSharedService, riMasterRelationService: RiMasterRelationService, router: Router) {
        super("riMasterRelationSkipLot", riMasterRelationDomain, tipSharedService, riMasterRelationService, router)

        this.domain = riMasterRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.auditRiMasterRelationSkipLotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SKIP_LOT_HISTORY_LIST_GRID_CONTAINER;
        this.auditRiMasterRelationSkipLotGridGenericeName = GRID_CONTAINERS_GENERIC_NAMES.SKIP_LOT_HISTORY_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.auditRiMasterRelationListGridHelper = new GridHelper(this.angularDataService, this.auditRiMasterRelationSkipLotGridContainer, 
            this.auditRiMasterRelationSkipLotGridGenericeName, this.historyDataGrid.getGridInstance());
    }

    getSkipLotAuditList() {
        let params: RiFirstRcptSkipLotSampleListRequestDTO = {
            "partNumber":   this.domain.currentSelectedRecord.partNumber,
            "partRevision": this.domain.currentSelectedRecord.partRevision,
            "supplier":     this.domain.currentSelectedRecord.supplier,
            "siteCode":     this.domain.currentSelectedRecord.siteCode,
            "manufacturer": this.domain.currentSelectedRecord.manufacturer,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.riMasterRelationSkipLotService.getRiSkipLotHistoryList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.skipLotHistoryListGridConfig = this.skipLotHistoryListGetGridConfig();
                this.skipLotHistoryList = data.riSkipLotHistList ? data.riSkipLotHistList : [];
                showModal("#skipLotAuditModal");
            }
        });
    }

    skipLotHistoryListGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditRiMasterRelationSkipLotGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riMasterRelationSkipLotService.getSkipLotAuditGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.stateStoring = this.auditRiMasterRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.auditRiMasterRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    verifyNumber(field: string) {
        if (!this.domain.isViewOnly()) {
            if (this.domain.currentSelectedRecord && (!this.domain.currentSelectedRecord[field] || this.domain.currentSelectedRecord[field] < 0)) {
                this.domain.currentSelectedRecord[field] = 0;
            }
        }
        this.actuallyDataChanged();
    }

    actuallyDataChanged () {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.domain.record.isSkipLotModified = true;
    }
}
