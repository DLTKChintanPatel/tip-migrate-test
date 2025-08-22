'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiMasterRelationListService } from './riMasterRelationList.service';
import {RiMasterRelationDomain, RiMasterRelationDomainEventTypes} from '../riMasterRelation.domain';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { RiMasterRelationCommonController } from '../riMasterRelationCommon.controller';
import { RiMasterQueryResultRecordDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterQueryResultRecordDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { RiMasterMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterMassUpdateRequestDTO.model';
import { RiMaster } from 'src/sm_client/app/common/dataservice/domain/riMaster.model';
import { booleanToTf } from 'src/sm_client/app/utils/tipUtils';
import { RiMasterRelationService } from '../riMasterRelation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'ri-master-relation-list',
	templateUrl: './riMasterRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class RiMasterRelationList extends RiMasterRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: RiMasterRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RiMasterQueryResultRecordDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    multipleSelection: boolean;
    massUpdateParams: RiMaster;
    riMasterRelationList: RiMaster[];

    constructor(private riMasterRelationListService: RiMasterRelationListService, riMasterRelationDomain: RiMasterRelationDomain,
        tipSharedService: TipSharedService, riMasterRelationService: RiMasterRelationService) {
        super("riMasterRelationList", riMasterRelationDomain, tipSharedService, riMasterRelationService);

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_MASTER_RELATION_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_MASTER_RELATION_LIST_GENERIC_NAME;

        this.domain = riMasterRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.multipleSelection = false;
        this.riMasterRelationList = this.domain.currentGridResults ? this.domain.currentGridResults : [];
        this.setMassUpdateParams();
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RiMasterQueryResultRecordDTO, RiMasterRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riMasterRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    toggleSelection() {
        this.domain.getDataGrid().getGridInstance().option('selection.mode', this.multipleSelection ? 'multiple' : 'single');
        this.domain.getDataGrid().getGridInstance().option('selection.showCheckBoxesMode', this.multipleSelection ? 'always' : 'none');
    }

    setMassUpdateParams() {
        this.massUpdateParams = {
            useAsSkipLot:       undefined,
            allowSkipLotTmpl:   undefined,
            skipFrequency:      null,
            qualLotsReq:        null,
            overrideDays:       null,
            lotsSkipped:        null,
            qualLotsCompl:      null,
            skipChngReason:   "",
        }
    }

    massUpdatePopup() {
        this.setMassUpdateParams();
        let selectRows = this.domain.getDataGrid().getGridInstance().getSelectedRowKeys();
        if (selectRows && selectRows.length > 0) {
            showModal("#riMasterRelationMassUpdate");
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_SELECT_ONE_OR_MORE_RECORDS'), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    performMassUpdate() {
        let selectedGridRows: RiMaster[] = this.domain.getDataGrid().getGridInstance().getSelectedRowKeys();
        if (selectedGridRows && selectedGridRows.length > 0 && this.massUpdateParams.skipFrequency && this.massUpdateParams.skipChngReason) {
            for(let i=0; i<selectedGridRows.length; i++) {
                this.convertDataForServer(selectedGridRows[i]);
            }
            let params: RiMasterMassUpdateRequestDTO = {
                "massUpdateParams":   this.massUpdateParams,
                "riMasterRecordList": selectedGridRows
            };
            params.massUpdateParams.useAsSkipLot = booleanToTf(params.massUpdateParams.useAsSkipLot);
            params.massUpdateParams.allowSkipLotTmpl = booleanToTf(params.massUpdateParams.allowSkipLotTmpl);
            this.riMasterRelationListService.riMasterMassUpdate(params).subscribe(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleWarningClick(this.getVariMessage(data.message));
                    });
                } else {
                    for (let i = 0;i < selectedGridRows.length ;i++) {
                        let currentIndex = this.riMasterRelationList.findIndex(riMaster => riMaster.riMasterPk == selectedGridRows[i].riMasterPk);
                        this.riMasterRelationList[currentIndex] =  data.riMasterRecordList[i];
                        currentIndex = this.domain.currentGridResults.findIndex(riMaster => riMaster.riMasterPk == selectedGridRows[i].riMasterPk);
                        this.domain.currentGridResults[currentIndex] =  data.riMasterRecordList[i];
                        currentIndex = this.domain.originalGridData.findIndex(riMaster => riMaster.riMasterPk == selectedGridRows[i].riMasterPk);
                        this.domain.originalGridData[currentIndex] =  data.riMasterRecordList[i];
                    }
                    hideModal("#riMasterRelationMassUpdate");
                }
            });
            this.multipleSelection = false;
            this.toggleSelection();
        } else {
            if (!this.massUpdateParams.skipFrequency) {
                this.messageDialogBoxService.show(this.vari[0].SKIP_LOTS_MUST_BE_GREATER_THAN_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus("skipLotsFld");
                });
            } else if (!this.massUpdateParams.skipChngReason) {
                this.messageDialogBoxService.show(this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus("skipChngReasonFld");
                });
            }
        }
    }

    handleWarningClick(warningMessage: string) {
        if (warningMessage == this.vari[0].SKIP_LOTS_MUST_BE_GREATER_THAN_ZERO) {
            this.doFocus("skipLotsFld");
        } else if (warningMessage == this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING) {
            this.doFocus("skipChngReasonFld");
        }
    }
}// Missing CommonModule export
