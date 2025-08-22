'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SpecificCriteriaListService } from './specificCriteriaList.service';
import {SpecificCriteriaDomain, SpecificCriteriaDomainEventTypes} from '../specificCriteria.domain';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/IpCriteria.model';
import { SpecificCriteriaCommonController } from '../specificCriteriaCommon.controller';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';
import { WorkInstructionDomain } from '../../../workInstruction/workInstruction.domain';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'specific-criteria-list',
	templateUrl: './specificCriteriaList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class SpecificCriteriaList extends SpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    specificCriteriaListService: SpecificCriteriaListService;
    domain: SpecificCriteriaDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<IpCriteria> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(specificCriteriaListService: SpecificCriteriaListService, specificCriteriaDomain: SpecificCriteriaDomain, tipSharedService: TipSharedService, 
            private workInstructionDomain: WorkInstructionDomain) {
        super("specificCriteriaList", specificCriteriaDomain, tipSharedService, specificCriteriaListService);

        this.specificCriteriaListService = specificCriteriaListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_LIST_GENERIC_NAME;
        this.domain = specificCriteriaDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.vari = this.angularDataService.languageObject;
        if(this.domain.fromWorkInstruction){
            this.domain.menuAccessKey = 'SFEfrmSfeWorkInstructions822';
        }else{
            this.domain.menuAccessKey = 'IPfrmIpCriteria121';
        }

    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<IpCriteria, SpecificCriteriaDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.specificCriteriaListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
        
        if (this.domain.fromWorkInstruction) {
            if (this.navigationService.getCurrentParams() && this.navigationService.getCurrentParams().accessType && this.navigationService.getCurrentParams().accessType != 'E') {
                this.domain.setViewOnly(true);
            }
            if (!this.tipSharedService.stateInfoService.getPreviousState().includes("workinstructionspecificcriteria")) {
                this.domain.currentSelectedRecord = {};
                this.domain.record = {};
            }
            // $("#workInstructionIpSpecificCriteria").addClass("active");
            this.performQueryForWorkInsSpecCrit();
        } 
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // Below Code is related to IP Spec Crit in SFE Work Instruction
    performQueryForWorkInsSpecCrit(): Promise<boolean> {
        if (this.workInstructionDomain.workInstructions.selectedOperationStep) {
            let currentRecord = this.workInstructionDomain.workInstructions.queryType == "routing" ? this.workInstructionDomain.workInstructions.selectedRouting 
                : this.workInstructionDomain.workInstructions.selectedWo;
            let selectedOperationStep = this.workInstructionDomain.workInstructions.selectedOperationStep;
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
                    this.domain.setOriginalGridData(data.ipCriteriaList);
                    this.domain.setCurrentGridResults(data.ipCriteriaList);
                    let copyRecord: IpCriteria = {};
                    if (data.ipCriteriaList && data.ipCriteriaList.length > 0) {
                        copyRecord = lodash.cloneDeep(data.ipCriteriaList[0]);
                    }
                    this.copyHeaderFromCurrentRecord(copyRecord);
                    return true;
                }
            });
        }
        return Promise.resolve(false);
    }
}
