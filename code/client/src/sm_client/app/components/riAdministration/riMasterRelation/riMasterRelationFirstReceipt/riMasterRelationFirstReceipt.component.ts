import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiMasterRelationFirstReceiptService } from './riMasterRelationFirstReceipt.service';
import { RiMasterRelationDomain } from '../riMasterRelation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { showModal } from './../../../../utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RiMasterRelationCommonController } from '../riMasterRelationCommon.controller';
import { RiFirstRcptSkipLotSampleListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFirstRcptSkipLotSampleListRequestDTO.model';
import { RiFirstRcptHist } from 'src/sm_client/app/common/dataservice/domain/riFirstRcptHist.model';
import { RiMasterRelationService } from '../riMasterRelation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
    selector: 'ri-master-relation-first-receipt', 
    templateUrl: './riMasterRelationFirstReceipt.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldComponent,
        FormsModule,
        CommonModule,
        GridComponent,
        TipTrueFalseValueDirective,
        ValidateNumber
    ]
})
export class RiMasterRelationFirstReceipt extends RiMasterRelationCommonController implements AfterViewInit {
    angularDataService: AngularDataService;
    domain: RiMasterRelationDomain;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild('dataGridHist') dataGridHist: GridComponent;
    auditRiMasterRelationFirstReceiptGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    auditRiMasterRelationFirstReceiptGridGenericeName: GRID_CONTAINERS_GENERIC_NAMES;
    auditRiMasterRelationListGridHelper: GridHelper;
    firstReceiptHistoryListGridConfig: TipGridConfig<RiFirstRcptHist>;
    firstReceiptHistoryList: RiFirstRcptHist[];

    constructor(private riMasterRelationFirstReceiptService: RiMasterRelationFirstReceiptService, riMasterRelationDomain: RiMasterRelationDomain, 
        tipSharedService: TipSharedService, riMasterRelationService: RiMasterRelationService, router: Router) {
        super("riMasterRelationFirstReceipt", riMasterRelationDomain, tipSharedService, riMasterRelationService, router)

        this.domain = riMasterRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;        
        this.auditRiMasterRelationFirstReceiptGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FIRST_RECEIPT_HISTORY_LIST_GRID_CONTAINER;
        this.auditRiMasterRelationFirstReceiptGridGenericeName = GRID_CONTAINERS_GENERIC_NAMES.FIRST_RECEIPT_HISTORY_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.memoTextEdited = false;
        }
        this.auditRiMasterRelationListGridHelper = new GridHelper(this.angularDataService, this.auditRiMasterRelationFirstReceiptGridContainer, 
            this.auditRiMasterRelationFirstReceiptGridGenericeName, this.dataGridHist.getGridInstance());
    }

    getFirstReceiptAuditList() {
        let params: RiFirstRcptSkipLotSampleListRequestDTO = {
            "partNumber":   this.domain.currentSelectedRecord.partNumber,
            "partRevision": this.domain.currentSelectedRecord.partRevision,
            "supplier":     this.domain.currentSelectedRecord.supplier,
            "siteCode":     this.domain.currentSelectedRecord.siteCode,
            "manufacturer": this.domain.currentSelectedRecord.manufacturer,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.riMasterRelationFirstReceiptService.getRiFirstReceiptHistoryList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.firstReceiptHistoryListGridConfig = this.firstReceiptHistoryListGetGridConfig();
                this.firstReceiptHistoryList = data.riFirstRcptHistList ? data.riFirstRcptHistList : [];
                    showModal('#firstReceiptAuditModal');
            }
        });
    }

    firstReceiptHistoryListGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditRiMasterRelationFirstReceiptGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riMasterRelationFirstReceiptService.getRiMasterRelationAuditGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.stateStoring = this.auditRiMasterRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.auditRiMasterRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    actuallyDataChanged () {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.domain.record.isFirstReceiptModified = true;
    }
}
