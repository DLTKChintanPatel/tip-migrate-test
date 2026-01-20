'use strict';
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, OnDestroy, OnInit, Output, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { ReceivingInspectionProcessDomain } from '../../receivingInspectionProcess.domain';
import { RIInventoryMasterService } from './RIInventoryMaster.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AssociatedInventoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/associatedInventoryRequestDTO.model';
import { AssociatedInventoryRecordDTO } from 'src/sm_client/app/common/dataservice/dto/associatedInventoryRecordDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { firstValueFrom } from '../../../../utils/observableUtils';
import { map } from 'rxjs/operators';

@Component({
    selector: 'ri-inventory-master',
    templateUrl: './RIInventoryMaster.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class RIInventoryMaster extends BaseComponentController implements OnInit, OnDestroy {
    @Output() okfunction= new EventEmitter<any>();
    @Output() cancelfunction= new EventEmitter<any>();
    riInventoryListGridContainer: string;
    riInventoryListGridConfig: TipGridConfig<any>;
    riInventoryListGridData: AssociatedInventoryRecordDTO[];
    refreshDataSource = signal<number>(0);

    dataGrid = viewChild.required<GridComponent>(GridComponent);
    riinventorymastermodal = viewChild.required<ElementRef>('riinventorymastermodal');

    constructor(public riInventoryMasterService: RIInventoryMasterService, public domain: ReceivingInspectionProcessDomain, tipSharedService: TipSharedService, public navigationService: NavigationService, router: Router) {
        super("RIInventoryMaster", tipSharedService.angularDataService, navigationService, domain, tipSharedService, router);

    }
    ngOnInit(): void {
        this.riInventoryListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_INVENTORY_LIST_GRID_CONTAINER;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    async getAssociatedInventory() {
        const self = this;
        const params: AssociatedInventoryRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "poNumber":     this.domain.currentSelectedRI.poNumber,
            "poLine":       this.domain.currentSelectedRI.lineNumber,
            "poReleaseNum": this.domain.currentSelectedRI.releaseNum,
            "partNumber":   this.domain.currentSelectedRI.partNumber
        };

        let transactList = self.domain.riIdentRec.transactList ? self.domain.riIdentRec.transactList : [];

        params.lotCodeList = transactList.map(transact => transact.lotCode);
        if (!params.lotCodeList) {
            this.okfunction.emit({});
        }

        this.riInventoryListGridConfig = this.getRiInventoryListGridConfig();

      const result = await firstValueFrom(this.angularDataService.getAssociatedInventories(params).pipe(map(response => response.body)));
          if (result.message || (result.inventoryList && result.inventoryList.length === 0)) {
              this.okfunction.emit({});
          }else{
            self.riInventoryListGridData = result.inventoryList;
          }
          
    }

    getRiInventoryListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riInventoryListGridContainer);
        gridConfig.columns = this.riInventoryMasterService.getRiInventoryGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.selection.mode = 'multiple';
        return gridConfig;
    }

    clickOK() {
        let dataGrid = this.dataGrid().getGridInstance();
        this.okfunction.emit(dataGrid.getSelectedRowsData());
    }

    clickCancel() {
        this.cancelfunction.emit();
    }

    openRIInventoryMasterModal() {
        ($(this.riinventorymastermodal().nativeElement) as any).modal('show');
        setTimeout(() => {this.getAssociatedInventory()});
    }

    closeRIInventoryMasterModal() {
        ($(this.riinventorymastermodal().nativeElement) as any).modal('hide');
    }
}

