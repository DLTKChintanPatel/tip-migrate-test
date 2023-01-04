// LINT_TAG DB3FB058D6A748E2F4DC5684AE8F7C6C445DEB506247ED2942A3536D5833A190
'use strict';
import { OnDestroy, OnInit, Inject, Component } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import $log from 'hlog';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import PartGroupDomain from '../partGroup.domain';
import { PartGroupCommonController } from '../partGroupCommon.controller';
import { PartGroupQueryService } from './partGroupQuery.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { PartGroupListRequestDTO } from '../../../../common/dataservice/dto/partGroupListRequestDTO.model';

@Component({
    selector: 'part-group-query',
    templateUrl: './partGroupQuery.html',
})

export class PartGroupQuery extends PartGroupCommonController implements OnInit, OnDestroy{
    partGroupQueryService: PartGroupQueryService;
    dataService: DataService;
    domain: PartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    constructor(partGroupQueryService: PartGroupQueryService, dataService: DataService,
        partGroupDomain: PartGroupDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
            super('partGroupQuery', dataService, uiRouter, partGroupDomain, tipSharedService);
        
            this.partGroupQueryService = partGroupQueryService;
            this.dataService = dataService;
            this.domain = partGroupDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.uiRouter = uiRouter;
            this.vari = this.dataService.languageObject;
        }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            $log.info('recordChanged');
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            usingChildren: false,
            partGroup: null,
            partGroupDesc: null,
            clauseCode: null,
        };
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params : PartGroupListRequestDTO = {
            partGroup:     this.domain.queryData.partGroup ? this.domain.queryData.partGroup : null,
            partGroupDesc: this.domain.queryData.partGroupDesc ? this.domain.queryData.partGroupDesc : null,
            clauseCode:    this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode : null,
            RStatus:       this.domain.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };
        this.partGroupQueryService.listPartGroups( params )
            .subscribe( data => {
                $log.info( 'listPartGroups: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.partGroupList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}
