// LINT_TAG 788E92044AC49B264FCA38355DED951CA51EA1EE96BB0227E42AE449C4F996EC
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaStatusQueryService } from './criteriaStatusQuery.service';
import { CriteriaStatusDomain } from '../criteriaStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { CriteriaStatusCommonController } from '../criteriaStatusCommon.controller';
import { CriteriaStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaStatusListRequestDTO.model';
import { GOperationStatus } from 'src/sm_client/app/common/dataservice/domain/gOperationStatus.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'criteria-status-query',
	templateUrl: './criteriaStatusQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],  })
export class CriteriaStatusQuery extends CriteriaStatusCommonController implements OnInit, OnDestroy {
    criteriaStatusQueryService: CriteriaStatusQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CriteriaStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(criteriaStatusQueryService: CriteriaStatusQueryService, angularDataService: AngularDataService, 
        criteriaStatusDomain: CriteriaStatusDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("criteriaStatusQuery", angularDataService, navigationService, criteriaStatusDomain, tipSharedService);

        this.criteriaStatusQueryService = criteriaStatusQueryService;
        this.domain = criteriaStatusDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {
            "active":        true,
            "usingChildren": false
        };
    }

    convertDataForQuery(item) {
        item.appliesToAm = prepareCheckboxParams(item, "appliesToAmValue");
        item.appliesToGt = prepareCheckboxParams(item, "appliesToGtValue");
        item.appliesToIp = prepareCheckboxParams(item, "appliesToIpValue");
        item.appliesToRi = prepareCheckboxParams(item, "appliesToRiValue");
        item.amComplete = prepareCheckboxParams(item, "amCompleteValue");
        item.gtComplete = prepareCheckboxParams(item, "gtCompleteValue");
        item.ipComplete = prepareCheckboxParams(item, "ipCompleteValue");
        item.riComplete = prepareCheckboxParams(item, "riCompleteValue");
        item.excludeCriteriaReportsAm = prepareCheckboxParams(item, "excludeCriteriaReportsAmValue");
        item.excludeCriteriaReportsIp = prepareCheckboxParams(item, "excludeCriteriaReportsIpValue");
        item.excludeCriteriaReportsRi = prepareCheckboxParams(item, "excludeCriteriaReportsRiValue");
        item.suppressCriteriaMeasureIp = prepareCheckboxParams(item, "suppressCriteriaMeasureIpValue");
        item.suppressCriteriaMeasureRi = prepareCheckboxParams(item, "suppressCriteriaMeasureRiValue");
        item.suppressCriteriaMeasureAm = prepareCheckboxParams(item, "suppressCriteriaMeasureAmValue");
        item.suppressCriteriaMeasureGt = prepareCheckboxParams(item, "suppressCriteriaMeasureGtValue");
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        this.convertDataForQuery(this.domain.queryData);
        let criteriaStatus = new GOperationStatus(this.domain.queryData);
        let params: CriteriaStatusListRequestDTO = {
            "criteriaStatus": criteriaStatus,
            "rStatus":        this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "queryLbu":       this.domain.queryData.usingChildren
        };
        this.criteriaStatusQueryService.getCriteriaStatusList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'criteriaStatusList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.criteriaStatusList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.navToListTab();
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
