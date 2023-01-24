// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import {UIRouter} from '@uirouter/angular';
import {TmSkillLevelService} from './tmSkillLevel.service';
import {TmSkillLevelDomain} from './tmSkillLevel.domain';
import { DeleteOrReactivateEventPayload, TmSkillLevelCommonController } from './tmSkillLevelCommonController';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS, GRID_CONTAINERS_GENERIC_NAMES, DOMAIN_EVENT_TYPES } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { FindFormSkillLevelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormSkillLevelRequestDTO.model';
import { SkillLevelHistoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/skillLevelHistoryResponseDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GInspSkillLevelAudit } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevelAudit.model';
import $log from 'hlog';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';

@Component({
	selector: 'tm-skill-level',
    templateUrl: './tmSkillLevel.html'
  })
export class TmSkillLevel extends TmSkillLevelCommonController implements OnInit, OnDestroy{
    tmSkillLevelService: TmSkillLevelService;
    dataService: DataService;
    vari: any[];
    skillLevelHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    skillLevelHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;

    domain: TmSkillLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild('skillLevelAuditTrailGrid') skillLevelHistoryDataGrid: GridComponent;
    skillLevelHistoryListGridConfig: TipGridConfig<GInspSkillLevelAudit>;
    skillLevelHistoryGridListHelper: GridHelper;

    constructor(tmSkillLevelService: TmSkillLevelService,
        tmSkillLevelDomain: TmSkillLevelDomain, tipSharedService: TipSharedService) {
        super("tmSkillLevel", tmSkillLevelDomain, tipSharedService, tmSkillLevelService);

        this.domain = tmSkillLevelDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmSkillLevelService = tmSkillLevelService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.skillLevelHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_SKILL_LEVEL_HISTORY_LIST_GRID_CONTAINER;
        this.skillLevelHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_SKILL_LEVEL_HISTORY_LIST_GENERIC_NAME;
        this.domain.skillLevelHistoryList = [];
        this.subscribeToEventQueueService(this.domain, "OPEN_AUDIT_TRAIL", ()=> {
            this.initiateAuditTrail();
        });

        this.subscribeToEventQueueService(this.domain, "DATA_DELETED_OR_REACTIVATED", (event) => {
            let payload: DeleteOrReactivateEventPayload = event.payload;
            this.deleteOrReactivateSelectedRecord(payload.isReactivating);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveDataToDb(false, false);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.cancelEdit();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TM_SKILL_LEVEL);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.saveDataToDb(false, true);
                }
            });
    }

    deleteSelectedRecord() {
        this.saveDataToDb(true, false);
    }
            

    deleteOrReactivateSelectedRecord(isReactivating: boolean): void {
        if(!isReactivating) {
            this.headerButtonRowComponent.removeFromGrid();
        }
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

    initiateAuditTrail(): void {
        this.skillLevelHistoryGridListHelper = new GridHelper(this.dataService, this.skillLevelHistoryListGridContainer, 
            this.skillLevelHistoryListGenericName, this.skillLevelHistoryDataGrid.getGridInstance());
        this.getSkillLevelHistoryListAndOpenAuditTrailModal();
    }
 
    getSkillLevelHistoryListAndOpenAuditTrailModal(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.ginspSkillLevelPk > 0 ) {
            let params: FindFormSkillLevelRequestDTO = {
                "skillLevel":   this.domain.currentSelectedRecord.skillLevel,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.tmSkillLevelService.getSkillLevelHistoryList(params).subscribe(data =>{
                let response: SkillLevelHistoryResponseDTO = data;
                if (response.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(response.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal('#skillLevelAuditModal');
                    this.skillLevelHistoryListGridConfig = this.getSkillLevelHistoryListGridConfig();
                    this.domain.skillLevelHistoryList = response.skillLevelHistoryList;
                    this.skillLevelHistoryDataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    getSkillLevelHistoryListGridConfig (  ): TipGridConfig<GInspSkillLevelAudit> {
        let gridConfig: TipGridConfig<GInspSkillLevelAudit> = GridComponent.getGridDefaultConfig(this.skillLevelHistoryListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillLevelService.getSkillLevelHistoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.paging = {
            pageSize: 10
        };
        // gridConfig.bindingOptions = {
        //     'dataSource':            'vm.results',
        //     'editing.allowUpdating': false,
        //     'editing.allowDeleting': false,
        //     'editing.allowAdding':   false,
        // };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = this.skillLevelHistoryGridListHelper.initGridStateStoring();
        gridConfig.toolbar = this.skillLevelHistoryGridListHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    

}
