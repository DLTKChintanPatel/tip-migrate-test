'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiSpecificCriteriaListService } from './riSpecificCriteriaList.service';
import {RiSpecificCriteriaDomain, RiSpecificCriteriaDomainEventTypes} from '../riSpecificCriteria.domain';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/RiCriteria.model';
import { RiSpecificCriteriaCommonController } from '../riSpecificCriteriaCommon.controller';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'specific-criteria-list',
	templateUrl: './riSpecificCriteriaList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class RiSpecificCriteriaList extends RiSpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    riSpecificCriteriaListService: RiSpecificCriteriaListService;
    domain: RiSpecificCriteriaDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RiCriteria> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(riSpecificCriteriaListService: RiSpecificCriteriaListService, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService) {
        super("riSpecificCriteriaList", riSpecificCriteriaDomain, tipSharedService, riSpecificCriteriaListService);

        this.riSpecificCriteriaListService = riSpecificCriteriaListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_SPECIFIC_CRITERIA_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_SPECIFIC_CRITERIA_LIST_GENERIC_NAME;
        this.domain = riSpecificCriteriaDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RiCriteria, RiSpecificCriteriaDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riSpecificCriteriaListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // Below Code is related to IP Spec Crit in SFE Work Instruction
    performQueryForWorkInsSpecCrit(): Promise<boolean> {
        if (this.domain.workInstructions.selectedOperationStep) {
            let currentRecord = this.domain.workInstructions.queryType == "routing" ? this.domain.workInstructions.selectedRouting  : this.domain.workInstructions.selectedWo;
            let selectedOperationStep = this.domain.workInstructions.selectedOperationStep;
            let params: IpSpecificCriteriaRequestDTO = {
                "operationCode": selectedOperationStep.operationCode,
                "stepOrderSub":  selectedOperationStep.stepOrderSub,
                "stepOrder":     selectedOperationStep.stepOrder,
                "businessUnit":  selectedOperationStep.businessUnit,
                "partNumber":    currentRecord ? currentRecord.partNumber : "",
            };
            return firstValueFrom(this.riSpecificCriteriaListService.getSpecificCriteriaList(params)).then(data =>{
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.domain.clear();
                    this.domain.setOriginalGridData(data.ipCriteriaList);
                    this.domain.setCurrentGridResults(data.ipCriteriaList);
                    return true;
                }
            });
        }
        return Promise.resolve(false);
    }
}
