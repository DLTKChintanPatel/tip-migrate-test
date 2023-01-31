'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { SpecificCriteriaListService } from './specificCriteriaList.service';
import {SpecificCriteriaDomain, SpecificCriteriaDomainEventTypes} from '../specificCriteria.domain';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/IpCriteria.model';
import { SpecificCriteriaCommonController } from '../specificCriteriaCommon.controller';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';

@Component({
	selector: 'specific-criteria-list',
	templateUrl: './specificCriteriaList.html'
  })
export class SpecificCriteriaList extends SpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    specificCriteriaListService: SpecificCriteriaListService;
    domain: SpecificCriteriaDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<IpCriteria> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(specificCriteriaListService: SpecificCriteriaListService, specificCriteriaDomain: SpecificCriteriaDomain, tipSharedService: TipSharedService) {
        super("specificCriteriaList", specificCriteriaDomain, tipSharedService, specificCriteriaListService);

        this.specificCriteriaListService = specificCriteriaListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_LIST_GENERIC_NAME;
        this.domain = specificCriteriaDomain;
        this.dataService = tipSharedService.dataService;
        this.vari = this.dataService.languageObject;

        // if (this.$state.previousState.name.includes("workinstruction")) {
        //     if ($stateParams && $stateParams.accessType) {
        //         this.domain.accessType = $stateParams.accessType;
        //     }
        //     this.setReadOnlyFlags();
        //     this.domain.fromWorkInstruction = true;
        //     if (!this.$state.previousState.name.includes("workinstructionspecificcriteria")) {
        //         self.domain.selectedListRow = {};
        //         self.domain.modifiedCritRecord = null;
        //     }
        //     // this.domain.deleteDisable = true;
        //     // this.domain.createNewDisable = true;
        //     this.domain.saveDataDisable = true;
        //     this.updateHeaderInfo();
        //     $("#workInstructionIpSpecificCriteria").addClass("active");
        //     this.performQueryForWorkInsSpecCrit().then(() =>{
        //         this.loadListData();
        //     });
        // }
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<IpCriteria, SpecificCriteriaDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.specificCriteriaListService.getListGridColumns(this.vari[0]), 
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
            return firstValueFrom(this.specificCriteriaListService.getSpecificCriteriaList(params)).then(data =>{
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
