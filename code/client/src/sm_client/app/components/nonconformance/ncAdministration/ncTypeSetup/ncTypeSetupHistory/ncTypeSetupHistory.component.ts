// LINT_TAG 7B6588E4865C41E60041C7468FC88657845836AE45222B848A2A188F59E9105A
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupHistoryService } from './ncTypeSetupHistory.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcTypeHist } from 'src/sm_client/app/common/dataservice/domain/ncTypeHist.model';
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GenericHistory } from 'src/sm_client/app/components/tipTypeParameterComponents/genericHistory/genericHistory.component';

@Component({
	selector: 'nc-type-setup-history',
	templateUrl: './ncTypeSetupHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericHistory
    ],    
  })
export class NcTypeSetupHistory extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    moduleType: string;
    commentMtsnFieldName: string;
    gridColumns: TipGridColumn[];
    gridScrollingMode: string;
    ncTypeHistoryListGridContainer: string;
    ncTypeHistoryListGenericName: string;
    ncTypeHistoryList: NcTypeHist[];
    @ViewChild(GenericHistory) genericHistoryComponent: GenericHistory;

    constructor(public ncTypeSetupHistoryService: NcTypeSetupHistoryService, ncTypeSetupDomain: NcTypeSetupDomain, 
        ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService) {
        super("ncTypeSetupHistory", ncTypeSetupService, ncTypeSetupDomain, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.moduleType='NC';
        this.commentMtsnFieldName = 'commentsMtsn';
        this.gridScrollingMode = 'virtual';
        this.ncTypeHistoryList = [];
        this.ncTypeHistoryListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_TYPE_HISTORY_LIST_GRID_CONTAINER;
        this.ncTypeHistoryListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_TYPE_HISTORY_LIST_GRID_GENERIC_NAME;
        this.gridColumns = this.ncTypeSetupHistoryService.getNcTypeHistoryListGridColumns(this.vari[0]);

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.genericHistoryComponent.reloadHistoryGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
           this.loadNcTypeHistory();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.loadNcTypeHistory();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.loadNcTypeHistory();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadNcTypeHistory() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "typeCode":     this.domain.ncType.typeCode
        };
        this.ncTypeSetupHistoryService.ncTypeHistoryList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncTypeHistoryList = data.ncTypeHistList;
            }
        });
    }
}
