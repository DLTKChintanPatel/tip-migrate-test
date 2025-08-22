'use strict';
import { SpecificCriteriaCommonController } from '../specificCriteriaCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SpecificCriteriaUsageService } from './specificCriteriaUsage.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SpecificCriteriaDomain } from '../specificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/ipCriteria.model';
import * as lodash from 'lodash';
import { CriteriaUsageListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaUsageListRequestDTO.model';
import { CriteriaUsageDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaUsageDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceFormViewComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
	selector: 'specific-criteria-usage',
	templateUrl: './specificCriteriaUsage.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class SpecificCriteriaUsage extends SpecificCriteriaCommonController implements OnInit, OnDestroy {
    specificCriteriaUsageService: SpecificCriteriaUsageService;
    domain: SpecificCriteriaDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    specificCriteriaUsageListGridConfig: TipGridConfig<any>;
    specificCriteriaUsageGridHelper: GridHelper;
    specificCriteriaUsageGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specificCriteriaUsageGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    specificCriteriaUsage: CriteriaUsageDTO[];

    constructor(specificCriteriaUsageService: SpecificCriteriaUsageService, specificCriteriaDomain: SpecificCriteriaDomain, tipSharedService: TipSharedService) {
        super("specificCriteriaUsage", specificCriteriaDomain, tipSharedService, specificCriteriaUsageService);
        
        this.specificCriteriaUsageService = specificCriteriaUsageService;
        this.domain = specificCriteriaDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.specificCriteriaUsageGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_USAGE_LIST_GRID_CONTAINER;
        this.specificCriteriaUsageGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_USAGE_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit() {
        this.specificCriteriaUsageGridHelper = new GridHelper(this.angularDataService, this.specificCriteriaUsageGridContainer, 
            this.specificCriteriaUsageGenericName, this.dataGrid.getGridInstance());
        this.specificCriteriaUsageListGridConfig = this.getSpecificCriteriaUsageGridConfig();
        this.loadListData(this.domain.getCurrentSelectedRecord());
    }

    recordChanged(record: IpCriteria) {
        this.loadListData(record);
    }

    loadListData(record: IpCriteria) {
        let critRecordCopy = lodash.cloneDeep(record);
        if (critRecordCopy && critRecordCopy.critSn > 0) {
            let params: CriteriaUsageListRequestDTO = {
                "businessUnit": critRecordCopy.businessUnit,
                "critSn":       critRecordCopy.critSn,
                "critCode":     critRecordCopy.critCode
            };
            this.specificCriteriaUsageService.getIpCriteriaUsageList(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.specificCriteriaUsage = data.criteriaUsageList;
                }
            });
        }
    }

    getSpecificCriteriaUsageGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.specificCriteriaUsageGridContainer);
        gridConfig.columns = this.specificCriteriaUsageService.getSpecificCriteriaUsageGridColumns( this.vari[0] );
        gridConfig.editing = {
            mode:           'cell',
            allowUpdating:  false
        };
        gridConfig.stateStoring = this.specificCriteriaUsageGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.specificCriteriaUsageGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }
}
